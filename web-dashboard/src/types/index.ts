// Enums
export enum UserRole {
  TECNICO = 'TECNICO',
  TELEFONISTA = 'TELEFONISTA',
  SUPERVISOR = 'SUPERVISOR',
}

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

// Interfaces
export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  role: UserRole;
  activo: boolean;
  createdAt: string;
}

export interface Visita {
  id: string;
  clienteNombre: string;
  clienteTelefono?: string;
  clienteEmail?: string;
  direccion: string;
  latitud?: string;
  longitud?: string;
  tipoVisita: TipoVisita;
  descripcion?: string;
  notasTelefonista?: string;
  estado: EstadoVisita;
  fechaProgramada: string;
  fechaCreacion: string;
  fechaAsignacion?: string;
  fechaInicio?: string;
  fechaCompletada?: string;
  tecnicoId?: string;
  telefonistaId: string;
  tecnico?: { id: string; nombre: string; apellido: string };
  telefonista?: { id: string; nombre: string; apellido: string };
  materialesAsignados?: VisitaMaterial[];
  _count?: { fotos: number };
}

export interface VisitaMaterial {
  id: string;
  visitaId: string;
  materialId: string;
  material: {
    id: string;
    codigo: string;
    nombre: string;
    stock: number;
    unidad: string;
  };
  cantidadAsignada: number;
  cantidadUsada: number;
}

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

export interface DashboardStats {
  kpis: {
    visitasHoy: number;
    pendientes: number;
    enCamino: number;
    completadasHoy: number;
    tasaExito: number;
    totalMes: number;
  };
  porEstado: { estado: EstadoVisita; cantidad: number }[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}