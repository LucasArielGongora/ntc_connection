import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/errorHandler';
import { UserRole, JwtPayload } from '../types';

const prisma = new PrismaClient();

// POST /api/auth/login
export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ success: false, error: 'Email y password requeridos' });
    return;
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.activo) {
    res.status(401).json({ success: false, error: 'Credenciales invalidas' });
    return;
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    res.status(401).json({ success: false, error: 'Credenciales invalidas' });
    return;
  }

  const payload: JwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role as UserRole,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  res.json({
    success: true,
    data: {
      token,
      user: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        apellido: user.apellido,
        telefono: user.telefono,
        role: user.role,
      },
    },
  });
});

// GET /api/auth/me
export const getMe = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ success: false, error: 'No autenticado' });
    return;
  }

  const user = await prisma.user.findUnique({
    where: { id: req.user.userId },
    select: {
      id: true,
      email: true,
      nombre: true,
      apellido: true,
      telefono: true,
      role: true,
      activo: true,
      createdAt: true,
    },
  });

  if (!user) {
    res.status(404).json({ success: false, error: 'Usuario no encontrado' });
    return;
  }

  res.json({ success: true, data: user });
});