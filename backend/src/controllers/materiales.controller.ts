import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/errorHandler';

const prisma = new PrismaClient();

// GET /api/materiales
export const getMateriales = asyncHandler(async (req: Request, res: Response) => {
  const { categoria, activo, search } = req.query;

  let where: any = {};

  if (categoria) where.categoria = categoria;
  if (activo !== undefined) where.activo = activo === 'true';
  if (search) {
    where.OR = [
      { nombre: { contains: search as string, mode: 'insensitive' } },
      { codigo: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const materiales = await prisma.material.findMany({
    where,
    orderBy: { nombre: 'asc' },
  });

  res.json({ success: true, data: materiales });
});

// POST /api/materiales
export const createMaterial = asyncHandler(async (req: Request, res: Response) => {
  const { codigo, nombre, descripcion, categoria, stock, unidad, precioUnitario } = req.body;

  if (!codigo || !nombre || !unidad || stock === undefined) {
    res.status(400).json({ success: false, error: 'Faltan campos requeridos' });
    return;
  }

  const material = await prisma.material.create({
    data: {
      codigo,
      nombre,
      descripcion,
      categoria,
      stock: parseInt(stock),
      unidad,
      precioUnitario: precioUnitario ? parseFloat(precioUnitario) : null,
    },
  });

  res.status(201).json({ success: true, data: material });
});

// PUT /api/materiales/:id
export const updateMaterial = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;

  if (updateData.stock !== undefined) updateData.stock = parseInt(updateData.stock);
  if (updateData.precioUnitario !== undefined) updateData.precioUnitario = parseFloat(updateData.precioUnitario);

  const material = await prisma.material.update({
    where: { id },
    data: updateData,
  });

  res.json({ success: true, data: material });
});

// POST /api/visitas/:id/materiales
export const asignarMaterial = asyncHandler(async (req: Request, res: Response) => {
  const { id: visitaId } = req.params;
  const { materialId, cantidadAsignada } = req.body;

  if (!materialId || !cantidadAsignada) {
    res.status(400).json({ success: false, error: 'materialId y cantidadAsignada requeridos' });
    return;
  }

  // Verificar stock
  const material = await prisma.material.findUnique({ where: { id: materialId } });
  if (!material || material.stock < cantidadAsignada) {
    res.status(400).json({ success: false, error: 'Stock insuficiente' });
    return;
  }

  const asignacion = await prisma.visitaMaterial.create({
    data: {
      visitaId,
      materialId,
      cantidadAsignada: parseInt(cantidadAsignada),
      cantidadUsada: 0,
    },
    include: {
      material: { select: { id: true, codigo: true, nombre: true, unidad: true, stock: true } },
    },
  });

  res.status(201).json({ success: true, data: asignacion });
});