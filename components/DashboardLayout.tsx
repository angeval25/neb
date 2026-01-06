
import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { User, UserRole } from '../types';

interface DashboardLayoutProps {
  user: User | null;
  onLogout: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  if (!user) return <Navigate to="/login" replace />;

  const navItems = {
    [UserRole.PLAYER]: [
      { label: 'Mi Perfil', path: '/dashboard/player', icon: 'person' },
      { label: 'Mis Pagos', path: '/dashboard/player/payments', icon: 'payments' },
    ],
    [UserRole.COACH]: [
      { label: 'General', path: '/dashboard/coach', icon: 'dashboard' },
      { label: 'Inscripciones', path: '/dashboard/coach/enrollments', icon: 'person_add' },
    ],
    [UserRole.ADMIN]: [
      { label: 'Métricas', path: '/dashboard/admin', icon: 'admin_panel_settings' },
      { label: 'Registrar Pagos', path: '/dashboard/admin/payments', icon: 'account_balance_wallet' },
      { label: 'Consolidados', path: '/dashboard/admin/consolidated', icon: 'analytics' },
      { label: 'Landing Info', path: '/dashboard/admin/config', icon: 'settings' },
    ],
    [UserRole.MASTER]: [
      { label: 'Panel Master', path: '/dashboard/admin', icon: 'stars' },
      { label: 'Control Pagos', path: '/dashboard/admin/payments', icon: 'account_balance_wallet' },
      { label: 'Inscripciones', path: '/dashboard/coach/enrollments', icon: 'person_add' },
      { label: 'Reportes Financieros', path: '/dashboard/admin/consolidated', icon: 'monitoring' },
      { label: 'Configuracion CMS', path: '/dashboard/admin/config', icon: 'settings' },
    ]
  };

  const items = navItems[user.role] || [];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-surface border-r border-surface-border transition-all duration-300 flex flex-col z-50`}>
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined font-bold">sports_basketball</span>
          </div>
          {isSidebarOpen && <span className="font-bold text-lg tracking-tight">NEB Deivis Seide</span>}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto" aria-label="Navegación principal">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
                location.pathname === item.path ? 'bg-primary text-background font-bold' : 'text-text-muted hover:bg-surface-border hover:text-white'
              }`}
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
              {isSidebarOpen && <span className="truncate">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-surface-border">
          <button 
            onClick={() => { onLogout(); navigate('/'); }} 
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
            aria-label="Cerrar sesión"
          >
            <span className="material-symbols-outlined" aria-hidden="true">logout</span>
            {isSidebarOpen && <span>Salir</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 border-b border-surface-border flex items-center justify-between px-8 bg-surface/50 backdrop-blur-md">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)} 
            className="text-text-muted hover:text-white focus:outline-none focus:ring-2 focus:ring-primary rounded p-1 transition-all"
            aria-label={isSidebarOpen ? 'Ocultar menú' : 'Mostrar menú'}
            aria-expanded={isSidebarOpen}
          >
            <span className="material-symbols-outlined" aria-hidden="true">menu</span>
          </button>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs text-text-muted capitalize">{user.role}</p>
            </div>
            <div className="size-10 rounded-full bg-surface-border border border-primary/20 flex items-center justify-center overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${user.id}/100/100`} 
                alt={`Avatar de ${user.name}`}
                loading="lazy"
              />
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8"><Outlet /></div>
      </main>
    </div>
  );
};

export default DashboardLayout;
