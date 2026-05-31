import { useEffect, useState } from 'react';
import { useVisitaStore } from '../store/visitaStore';
import { EstadoVisita } from '../types';
import { Plus, Search, Filter } from 'lucide-react';

const estadoColors: Record<string, string> = {
  PENDIENTE: 'bg-gray-100 text-gray-800',
  ASIGNADA: 'bg-blue-100 text-blue-800',
  EN_CAMINO: 'bg-orange-100 text-orange-800',
  EN_SITIO: 'bg-yellow-100 text-yellow-800',
  COMPLETADA: 'bg-green-100 text-green-800',
  CANCELADA: 'bg-red-100 text-red-800',
  PENDIENTE_REPUESTO: 'bg-purple-100 text-purple-800',
};

export default function VisitasPage() {
  const { visitas, fetchVisitas, isLoading } = useVisitaStore();
  const [filtroEstado, setFiltroEstado] = useState<string>('');
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    fetchVisitas(filtroEstado ? { estado: filtroEstado } : undefined);
  }, [filtroEstado, fetchVisitas]);

  const visitasFiltradas = visitas.filter(v => 
    v.clienteNombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    v.direccion.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Visitas</h1>
          <p className="text-gray-500 mt-1">
            {visitas.length} visitas en total
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={20} />
          Nueva Visita
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por cliente o dirección..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-400" />
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Todos los estados</option>
            {Object.values(EstadoVisita).map((estado) => (
              <option key={estado} value={estado}>
                {estado.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Cargando...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dirección</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Técnico</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {visitasFiltradas.map((visita) => (
                  <tr key={visita.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-800">{visita.clienteNombre}</div>
                      {visita.clienteTelefono && (
                        <div className="text-sm text-gray-500">{visita.clienteTelefono}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                      {visita.direccion}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        visita.tipoVisita === 'INSTALACION' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {visita.tipoVisita}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${estadoColors[visita.estado]}`}>
                        {visita.estado.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {visita.tecnico 
                        ? `${visita.tecnico.nombre} ${visita.tecnico.apellido}`
                        : <span className="text-orange-500 font-medium">Sin asignar</span>
                      }
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                      {new Date(visita.fechaProgramada).toLocaleDateString('es-AR', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {visitasFiltradas.length === 0 && !isLoading && (
          <div className="p-8 text-center text-gray-500">
            No se encontraron visitas
          </div>
        )}
      </div>
    </div>
  );
}