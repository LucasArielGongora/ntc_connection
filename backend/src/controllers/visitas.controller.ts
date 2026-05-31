import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/errorHandler';
import { mapsService } from '../services/maps.service';
import { EstadoVisita, TipoVisita } from '../types';

const prisma = new PrismaClient();

// GET /api/visitas
export const getVisitas = asyncHandler(async (req: Request, res: Response) => {
  const { estado, tecnicoId, fechaDesde, fechaHasta, tipo } = req.query;
  const user = req.user!;

  let where: any = {};

  // Filtros
  if (estado) where.estado = estado;
  if (tecnicoId) where.tecnicoId = tecnicoId;
  if (tipo) where.tipoVisita = tipo;
  if (fechaDesde || fechaHasta) {
    where.fechaProgramada = {};
    if (fechaDesde) where.fechaProgramada.gte = new Date(fechaDesde as string);
    if (fechaHasta) where.fechaProgramada.lte = new Date(fechaHasta as string);
  }

  // Rol TECNICO: solo ve sus visitas
  if (user.role === 'TECNICO') {
    where.tecnicoId = user.userId;
  }

  const visitas = await prisma.visita.findMany({
    where,
    include: {
      tecnico: { select: { id: true, nombre: true, apellido: true } },
      telefonista: { select: { id: true, nombre: true, apellido: true } },
      materialesAsignados: {
        include: {
          material: { select: { id: true, codigo: true, nombre: true, unidad: true } },
        },
      },
      _count: { select: { fotos: true } },
    },
    orderBy: { fechaProgramada: 'asc' },
  });

  res.json({ success: true, data: visitas });
});

// POST /api/visitas
export const createVisita = asyncHandler(async (req: Request, res: Response) => {
  const {
    clienteNombre,
    clienteTelefono,
    clienteEmail,
    direccion,
    tipoVisita,
    descripcion,
    notasTelefonista,
    fechaProgramada,
    tecnicoId,
  } = req.body;

  if (!clienteNombre || !direccion || !tipoVisita || !fechaProgramada) {
    res.status(400).json({ success: false, error: 'Faltan campos requeridos' });
    return;
  }

  // Geocodificar direccion
  let latitud: number | null = null;
  let longitud: number | null = null;

  const geoResult = await mapsService.geocodeAddress(direccion);
  if (geoResult) {
    latitud = geoResult.lat;
    longitud = geoResult.lng;
  }

  const visita = await prisma.visita.create({
    data: {
      clienteNombre,
      clienteTelefono,
      clienteEmail,
      direccion,
      latitud: latitud ? latitud.toString() : null,
      longitud: longitud ? longitud.toString() : null,
      tipoVisita: tipoVisita as TipoVisita,
      descripcion,
      notasTelefonista,
      fechaProgramada: new Date(fechaProgramada),
      estado: tecnicoId ? EstadoVisita.ASIGNADA : EstadoVisita.PENDIENTE,
      fechaAsignacion: tecnicoId ? new Date() : null,
      tecnicoId: tecnicoId || null,
      telefonistaId: req.user!.userId,
    },
    include: {
      tecnico: { select: { id: true, nombre: true, apellido: true } },
      telefonista: { select: { id: true, nombre: true, apellido: true } },
    },
  });

  res.status(201).json({ success: true, data: visita });
});

// GET /api/visitas/:id
export const getVisitaById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const visita = await prisma.visita.findUnique({
    where: { id },
    include: {
      tecnico: { select: { id: true, nombre: true, apellido: true, telefono: true } },
      telefonista: { select: { id: true, nombre: true, apellido: true } },
      materialesAsignados: {
        include: {
          material: { select: { id: true, codigo: true, nombre: true, stock: true, unidad: true } },
        },
      },
      resultado: true,
      fotos: true,
    },
  });

  if (!visita) {
    res.status(404).json({ success: false, error: 'Visita no encontrada' });
    return;
  }

  res.json({ success: true, data: visita });
});

// PUT /api/visitas/:id
export const updateVisita = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;

  // Si cambia la direccion, re-geocodificar
  if (updateData.direccion) {
    const geoResult = await mapsService.geocodeAddress(updateData.direccion);
    if (geoResult) {
      updateData.latitud = geoResult.lat.toString();
      updateData.longitud = geoResult.lng.toString();
    }
  }

  const visita = await prisma.visita.update({
    where: { id },
    data: {
      ...updateData,
      fechaProgramada: updateData.fechaProgramada ? new Date(updateData.fechaProgramada) : undefined,
    },
    include: {
      tecnico: { select: { id: true, nombre: true, apellido: true } },
      telefonista: { select: { id: true, nombre: true, apellido: true } },
    },
  });

  res.json({ success: true, data: visita });
});

// PUT /api/visitas/:id/asignar
export const asignarTecnico = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { tecnicoId } = req.body;

  if (!tecnicoId) {
    res.status(400).json({ success: false, error: 'tecnicoId requerido' });
    return;
  }

  // Verificar que el tecnico existe y es TECNICO
  const tecnico = await prisma.user.findFirst({
    where: { id: tecnicoId, role: 'TECNICO', activo: true },
  });

  if (!tecnico) {
    res.status(400).json({ success: false, error: 'Tecnico no valido' });
    return;
  }

  const visita = await prisma.visita.update({
    where: { id },
    data: {
      tecnicoId,
      estado: EstadoVisita.ASIGNADA,
      fechaAsignacion: new Date(),
    },
    include: {
      tecnico: { select: { id: true, nombre: true, apellido: true } },
    },
  });

  res.json({ success: true, data: visita });
});

// PUT /api/visitas/:id/estado
export const cambiarEstado = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { estado } = req.body;
  const user = req.user!;

  if (!estado || !Object.values(EstadoVisita).includes(estado)) {
    res.status(400).json({ success: false, error: 'Estado no valido' });
    return;
  }

  const updateData: any = { estado };

  // Setear fechas segun el estado
  if (estado === EstadoVisita.EN_CAMINO) updateData.fechaInicio = new Date();
  if (estado === EstadoVisita.COMPLETADA) updateData.fechaCompletada = new Date();

  // Tecnico solo puede cambiar ciertos estados
  if (user.role === 'TECNICO') {
    const visita = await prisma.visita.findUnique({ where: { id } });
    if (!visita || visita.tecnicoId !== user.userId) {
      res.status(403).json({ success: false, error: 'No autorizado' });
      return;
    }
    const estadosPermitidos = [EstadoVisita.EN_CAMINO, EstadoVisita.EN_SITIO, EstadoVisita.COMPLETADA];
    if (!estadosPermitidos.includes(estado)) {
      res.status(403).json({ success: false, error: 'Estado no permitido para tecnicos' });
      return;
    }
  }

  const visita = await prisma.visita.update({
    where: { id },
    data: updateData,
    include: {
      tecnico: { select: { id: true, nombre: true, apellido: true } },
    },
  });

  res.json({ success: true, data: visita });
});

// DELETE /api/visitas/:id (soft delete = cancelar)
export const cancelarVisita = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const visita = await prisma.visita.update({
    where: { id },
    data: { estado: EstadoVisita.CANCELADA },
  });

  res.json({ success: true, data: visita });
});