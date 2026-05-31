import { useEffect } from 'react';
import { KpiCard } from '../../components/common/KpiCard';
import { useVisitaStore } from '../../store/visitaStore';
import { useAuthStore } from '../../store/authStore';
import { Calendar, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

export const DashboardPage = () => {
  const { stats, fetchStats, visitas, fetchVisitas, isLoading } = useVisitaStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchStats();
    fetchVisitas();
    
    // Actualizar cada 30 segundos
    const interval = setInterval(() => {
      fetchStats();
      fetchVisitas();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [fetchStats, fetchVisitas]);

  const kpis = stats?.kpis;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">
          Bienvenido, {user?.nombre} {user?.apellido}
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Visitas Hoy" 
          value={kpis?.visitasHoy ?? 0} 
          icon={Calendar} 
          color="primary" 
        />
        <KpiCard 
          title="Pendientes" 
          value={kpis?.pendientes ?? 0} 
          icon={AlertCircle} 
          color="warning" 
        />
        <KpiCard 
          title="En Camino" 
          value={kpis?.enCamino ?? 0} 
          icon={Clock} 
          color="primary" 
        />
        <KpiCard 
          title="Completadas Hoy" 
          value={kpis?.completadasHoy ?? 0} 
          icon={CheckCircle} 
          color="success" 
        />
      </div>

      {/* Stats adicionales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Tasa de Éxito</h3>
          <p className="text-3xl font-bold text-gray-800">{kpis?.tasaExito ?? 0}%</p>
          <p className="text-sm text-gray-500">Este mes</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Total del Mes</h3>
          <p className="text-3xl font-bold text-gray-800">{kpis?.totalMes ?? 0}</p>
          <p className="text-sm text-gray-500">Visitas programadas</p>
        </div>
      </div>

      {/* Actividad reciente */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Visitas Recientes</h2>
        {isLoading ? (
          <p className="text-gray-500">Cargando...</p>
        ) : visitas.length === 0 ? (
          <p className="text-gray-500">No hay visitas</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Cliente</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Estado</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {visitas.slice(0, 5).map((visita) => (
                  <tr key={visita.id}>
                    <td className="px-4 py-3 text-sm text-gray-800">{visita.clienteNombre}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        visita.estado === 'COMPLETADA' ? 'bg-green-100 text-green-800' :
                        visita.estado === 'PENDIENTE' ? 'bg-gray-100 text-gray-800' :
                        visita.estado === 'EN_CAMINO' ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {visita.estado.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {new Date(visita.fechaProgramada).toLocaleDateString('es-AR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};