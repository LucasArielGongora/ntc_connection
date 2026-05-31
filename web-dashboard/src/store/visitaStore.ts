import { create } from 'zustand';
import { api } from '../services/api';
import { Visita, EstadoVisita, DashboardStats } from '../types';

interface VisitaState {
  visitas: Visita[];
  visitaActual: Visita | null;
  stats: DashboardStats | null;
  isLoading: boolean;
  error: string | null;
  
  fetchVisitas: (filtros?: { estado?: string; tecnicoId?: string }) => Promise<void>;
  fetchVisita: (id: string) => Promise<void>;
  createVisita: (data: Partial<Visita>) => Promise<boolean>;
  updateVisita: (id: string, data: Partial<Visita>) => Promise<boolean>;
  asignarTecnico: (id: string, tecnicoId: string) => Promise<boolean>;
  cambiarEstado: (id: string, estado: EstadoVisita) => Promise<boolean>;
  cancelarVisita: (id: string) => Promise<boolean>;
  fetchStats: () => Promise<void>;
  clearError: () => void;
}

export const useVisitaStore = create<VisitaState>((set, get) => ({
  visitas: [],
  visitaActual: null,
  stats: null,
  isLoading: false,
  error: null,

  fetchVisitas: async (filtros) => {
    set({ isLoading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (filtros?.estado) params.append('estado', filtros.estado);
      if (filtros?.tecnicoId) params.append('tecnicoId', filtros.tecnicoId);
      
      const response = await api.get(`/visitas?${params}`);
      set({ visitas: response.data.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al cargar visitas', isLoading: false });
    }
  },

  fetchVisita: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/visitas/${id}`);
      set({ visitaActual: response.data.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al cargar visita', isLoading: false });
    }
  },

  createVisita: async (data) => {
    set({ isLoading: true, error: null });
    try {
      await api.post('/visitas', data);
      await get().fetchVisitas();
      return true;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al crear visita', isLoading: false });
      return false;
    }
  },

  updateVisita: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      await api.put(`/visitas/${id}`, data);
      await get().fetchVisitas();
      return true;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al actualizar visita', isLoading: false });
      return false;
    }
  },

  asignarTecnico: async (id, tecnicoId) => {
    set({ isLoading: true, error: null });
    try {
      await api.put(`/visitas/${id}/asignar`, { tecnicoId });
      await get().fetchVisitas();
      return true;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al asignar técnico', isLoading: false });
      return false;
    }
  },

  cambiarEstado: async (id, estado) => {
    set({ isLoading: true, error: null });
    try {
      await api.put(`/visitas/${id}/estado`, { estado });
      await get().fetchVisitas();
      return true;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al cambiar estado', isLoading: false });
      return false;
    }
  },

  cancelarVisita: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/visitas/${id}`);
      await get().fetchVisitas();
      return true;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al cancelar visita', isLoading: false });
      return false;
    }
  },

  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/dashboard/stats');
      set({ stats: response.data.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al cargar estadísticas', isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));