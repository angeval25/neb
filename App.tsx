
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserRole } from './types';
import { UserProvider, useUser } from './contexts/UserContext';
import ErrorBoundary from './components/ErrorBoundary';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import EnrollmentPage from './pages/EnrollmentPage';
import DashboardLayout from './components/DashboardLayout';
import PlayerDashboard from './pages/Player/PlayerDashboard';
import PlayerPayments from './pages/Player/PlayerPayments';
import CoachDashboard from './pages/Coach/CoachDashboard';
import CoachEnrollments from './pages/Coach/CoachEnrollments';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminPayments from './pages/Admin/AdminPayments';
import AdminConsolidated from './pages/Admin/AdminConsolidated';
import LandingConfig from './pages/Admin/LandingConfig';

const AppRoutes: React.FC = () => {
  const { user, login, logout, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-text-muted">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="min-h-screen bg-background text-white font-body">
        
        {/* Helper Debug Nav */}
        {!user && (
          <div className="fixed bottom-4 left-4 z-[100] bg-surface border border-surface-border p-2 rounded-lg shadow-xl flex gap-2">
            <button 
              onClick={() => login(UserRole.PLAYER)} 
              className="text-[10px] bg-blue-600/20 text-blue-400 px-2 py-1 rounded hover:bg-blue-600/30 transition-colors"
              aria-label="Login como Jugador"
            >
              Jugador
            </button>
            <button 
              onClick={() => login(UserRole.COACH)} 
              className="text-[10px] bg-green-600/20 text-green-400 px-2 py-1 rounded hover:bg-green-600/30 transition-colors"
              aria-label="Login como Coach"
            >
              Coach
            </button>
            <button 
              onClick={() => login(UserRole.ADMIN)} 
              className="text-[10px] bg-orange-600/20 text-orange-400 px-2 py-1 rounded hover:bg-orange-600/30 transition-colors"
              aria-label="Login como Admin"
            >
              Admin
            </button>
            <button 
              onClick={() => login(UserRole.MASTER)} 
              className="text-[10px] bg-purple-600/20 text-purple-400 px-2 py-1 rounded hover:bg-purple-600/30 transition-colors"
              aria-label="Login como Master"
            >
              Master
            </button>
          </div>
        )}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage onLogin={login} />} />
          <Route path="/inscripcion" element={<EnrollmentPage />} />

          <Route element={<DashboardLayout user={user} onLogout={logout} />}>
            {/* Rutas Jugador */}
            <Route path="/dashboard/player" element={user?.role === UserRole.PLAYER ? <PlayerDashboard /> : <Navigate to="/" />} />
            <Route path="/dashboard/player/payments" element={user?.role === UserRole.PLAYER ? <PlayerPayments /> : <Navigate to="/" />} />
            
            {/* Rutas Coach */}
            <Route path="/dashboard/coach" element={user?.role === UserRole.COACH || user?.role === UserRole.MASTER ? <CoachDashboard /> : <Navigate to="/" />} />
            <Route path="/dashboard/coach/enrollments" element={user?.role === UserRole.COACH || user?.role === UserRole.MASTER || user?.role === UserRole.ADMIN ? <CoachEnrollments /> : <Navigate to="/" />} />
            
            {/* Rutas Admin/Master */}
            <Route path="/dashboard/admin" element={user?.role === UserRole.ADMIN || user?.role === UserRole.MASTER ? <AdminDashboard /> : <Navigate to="/" />} />
            <Route path="/dashboard/admin/payments" element={user?.role === UserRole.ADMIN || user?.role === UserRole.MASTER ? <AdminPayments /> : <Navigate to="/" />} />
            <Route path="/dashboard/admin/consolidated" element={user?.role === UserRole.ADMIN || user?.role === UserRole.MASTER ? <AdminConsolidated /> : <Navigate to="/" />} />
            <Route path="/dashboard/admin/config" element={user?.role === UserRole.ADMIN || user?.role === UserRole.MASTER ? <LandingConfig /> : <Navigate to="/" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <UserProvider>
        <AppRoutes />
      </UserProvider>
    </ErrorBoundary>
  );
};

export default App;
