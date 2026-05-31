import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/errorHandler';
import { EstadoVisita } from '../types';

const prisma = new PrismaClient();

// GET /api/dashboard/stats
export const getStats = asyncHandler(async (req: Request, res: Response) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  // Visitas hoy
  const visitasHoy = await prisma.visita.count({
    where: {
      fechaProgramada: { gte: today, lt: tomorrow },
    },
  });

  // Pendientes
  const pendientes = await prisma.visita.count({
    where: { estado: EstadoVisita.PENDIENTE },
  });

  // En camino
  const enCamino = await prisma.visita.count({
    where: { estado: EstadoVisita.EN_CAMINO },
  });

  // Completadas hoy
  const completadasHoy = await prisma.visita.count({
    where: {
      estado: EstadoVisita.COMPLETADA,
      fechaCompletada: { gte: today, lt: tomorrow },
    },
  });

  // Total del mes
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const totalMes = await prisma.visita.count({
    where: { fechaProgramada: { gte: firstDayOfMonth } },
  });

  // Tasa de exito
  const completadasMes = await prisma.visita.count({
    where: {
      estado: EstadoVisita.COMPLETADA,
      fechaCompletada: { gte: firstDayOfMonth },
    },
  });

  const tasaExito = totalMes > 0 ? Math.round((completadasMes / totalMes) * 100) : 0;

  // Visitas por estado (para grafico)
  const porEstado = await prisma.visita.groupBy({
    by: ['estado'],
    _count: { estado: true },
  });

  res.json({
    success: true,
    data: {
      kpis: {
        visitasHoy,
        pendientes,
        enCamino,
        completadasHoy,
        tasaExito,
        totalMes,
      },
      porEstado: porEstado.map((e) => ({
        estado: e.estado,
        cantidad: e._count.estado,
      })),
    },
  });
});

// GET /api/dashboard/tecnicos
export const getTecnicosPerformance = asyncHandler(async (req: Request, res: Response) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tecnicos = await prisma.user.findMany({
    where: { role: 'TECNICO', activo: true },
    select: {
      id: true,
      nombre: true,
      apellido: true,
      _count: {
        select: {
          visitasAsignadas: {
            where: {
              estado: EstadoVisita.COMPLETADA,
              fechaCompletada: { gte: today },
            },
          },
        },
      },
    },
  });

  const resultado = tecnicos.map((t) => ({
    id: t.id,
    nombre: `${t.nombre} ${t.apellido}`,
    completadasHoy: t._count.visitasAsignadas,
  }));

  res.json({ success: true, data: resultado });
});