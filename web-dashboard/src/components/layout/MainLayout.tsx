import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LayoutDashboard, Calendar, Package, Users, LogOut } from 'lucide-react';

export const MainLayout = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Visitas', href: '/visitas', icon: Calendar },
    { name: 'Materiales', href: '/materiales', icon: Package },
    { name: 'Usuarios', href: '/usuarios', icon: Users },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-ntc-light flex">
      {/* Sidebar azul oscuro */}
      <aside className="w-64 bg-ntc-dark text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold">NTC Connection</h1>
          <p className="text-xs text-gray-400">Sistema de Gestión</p>
        </div>

        {/* Navegación */}
        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-ntc-primary text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Usuario */}
        <div className="p-4 border-t border-gray-700">
          <p className="text-sm font-medium">{user?.nombre} {user?.apellido}</p>
          <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          <button 
            onClick={logout}
            className="mt-3 flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};