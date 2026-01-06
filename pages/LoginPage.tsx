
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Login unificado: todos los usuarios usan el mismo proceso
    // El sistema determinará el rol según la cuenta registrada
    // Por ahora, simula login exitoso y redirige según el usuario guardado
    try {
      const savedUser = localStorage.getItem('neb_user');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        // Redirigir según el rol del usuario guardado
        switch (user.role) {
          case UserRole.MASTER:
          case UserRole.ADMIN:
            navigate('/dashboard/admin');
            break;
          case UserRole.COACH:
            navigate('/dashboard/coach');
            break;
          case UserRole.PLAYER:
            navigate('/dashboard/player');
            break;
          default:
            navigate('/dashboard/player');
        }
      } else {
        // Si no hay usuario guardado, redirigir a inscripción
        navigate('/inscripcion');
      }
    } catch (error) {
      console.error('NEB LoginPage: Error en login:', error);
      navigate('/inscripcion');
    }
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Left Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 sm:px-12 lg:px-24">
        <div className="w-full max-w-[440px]">
          <div className="flex items-center gap-3 mb-12">
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined font-bold">sports_basketball</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">NEB Deivis Seide</h2>
          </div>

          <div className="mb-10">
            <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
            <p className="text-text-muted">Sign in to manage your team and access the dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted material-symbols-outlined" aria-hidden="true">mail</span>
                <input 
                  id="email"
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="coach@baloncestoneb.com"
                  className="w-full h-14 bg-surface border border-surface-border rounded-xl pl-12 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                  autoComplete="email"
                  aria-required="true"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted material-symbols-outlined" aria-hidden="true">lock</span>
                <input 
                  id="password"
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-14 bg-surface border border-surface-border rounded-xl pl-12 pr-12 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                  autoComplete="current-password"
                  aria-required="true"
                />
                <button 
                  type="button" 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  aria-label="Mostrar contraseña"
                >
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="size-5 rounded bg-surface border-surface-border text-primary focus:ring-primary focus:ring-offset-background transition-all"
                  aria-label="Recordar sesión"
                />
                <span className="text-sm text-text-muted group-hover:text-white">Remember me</span>
              </label>
              <button 
                type="button" 
                className="text-sm font-bold text-primary hover:text-primary-hover focus:outline-none focus:ring-2 focus:ring-primary rounded px-1"
                aria-label="Recuperar contraseña"
              >
                Forgot password?
              </button>
            </div>

            <button 
              type="submit" 
              className="w-full h-14 bg-primary text-background rounded-xl font-bold text-lg hover:bg-primary-hover active:scale-[0.98] transition-all shadow-xl shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              aria-label="Iniciar sesión"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <p className="text-text-muted">Don't have an account? <Link to="/inscripcion" className="font-bold text-primary hover:text-primary-hover">Crear cuenta</Link></p>
          </div>

          <div className="mt-12 text-center text-xs text-surface-border font-bold">
            © 2024 Escuela Nueva Esperanza del Baloncesto NEB Deivis Seide. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Visual */}
      <div className="hidden lg:block w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1519766304817-4f37bda74a26?q=80&w=2070&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Basketball arena"
        />
        <div className="relative z-20 h-full flex flex-col justify-end p-20 max-w-2xl">
          <div className="size-16 rounded-2xl bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center text-primary mb-8">
            <span className="material-symbols-outlined text-[40px]">trophy</span>
          </div>
          <h2 className="text-4xl font-black mb-4 leading-tight">"Success is where preparation and opportunity meet."</h2>
          <p className="text-xl text-gray-300 font-light">Manage your players, track stats, and build the future of basketball with the NEB platform.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
