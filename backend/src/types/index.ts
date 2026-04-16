// Tipos de Usuario
export enum UserRole {
  TECNICO = 'TECNICO',
  TELEFONISTA = 'TELEFONISTA',
  SUPERVISOR = 'SUPERVISOR',
}

export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  role: UserRole;
  activo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  role: UserRole;
}

// Tipos de Visita
export enum TipoVisita {
  INSTALACION = 'INSTALACION',
  SERVICE = 'SERVICE',
}

export enum EstadoVisita {
  PENDIENTE = 'PENDIENTE',
  ASIGNADA = 'ASIGNADA',
  EN_CAMINO = 'EN_CAMINO',
  EN_SITIO = 'EN_SITIO',
  COMPLETADA = 'COMPLETADA',
  CANCELADA = 'CANCELADA',
  PENDIENTE_REPUESTO = 'PENDIENTE_REPUESTO',
}

export interface Visita {
  id: string;
  clienteNombre: string;
  clienteTelefono?: string;
  clienteEmail?: string;
  direccion: string;
  latitud?: number;
  longitud?: number;
  tipoVisita: TipoVisita;
  descripcion?: string;
  notasTelefonista?: string;
  estado: EstadoVisita;
  fechaProgramada: Date;
  fechaCreacion: Date;
  fechaAsignacion?: Date;
  fechaInicio?: Date;
  fechaCompletada?: Date;
  tecnicoId?: string;
  telefonistaId: string;
}

export interface CreateVisitaInput {
  clienteNombre: string;
  clienteTelefono?: string;
  clienteEmail?: string;
  direccion: string;
  tipoVisita: TipoVisita;
  descripcion?: string;
  notasTelefonista?: string;
  fechaProgramada: Date;
  tecnicoId?: string;
}

// Tipos de Material
export interface Material {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria?: string;
  stock: number;
  unidad: string;
  precioUnitario?: number;
  activo: boolean;
}

export interface CreateMaterialInput {
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria?: string;
  stock: number;
  unidad: string;
  precioUnitario?: number;
}

// Respuestas API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// JWT Payload
export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}