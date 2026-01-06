
import React from 'react';

const CoachDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Jugadores Activos', value: '124', icon: 'groups', color: 'primary' },
          { label: 'Entrenamientos Hoy', value: '4', icon: 'schedule', color: 'blue-500' },
          { label: 'Pendientes Inscrip.', value: '12', icon: 'person_add', color: 'orange-500' },
          { label: 'Asistencia Semanal', value: '92%', icon: 'checklist', color: 'green-500' },
        ].map(stat => (
          <div key={stat.label} className="bg-surface border border-surface-border p-6 rounded-2xl">
            <div className={`size-10 rounded-lg bg-${stat.color}/10 text-${stat.color} flex items-center justify-center mb-4`}>
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <p className="text-3xl font-black">{stat.value}</p>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Active Teams */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Mis Equipos</h3>
          <div className="space-y-4">
            {['Juvenil A', 'Infantil B', 'Mini Basket Elite'].map(team => (
              <div key={team} className="p-4 rounded-2xl bg-background border border-surface-border flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-all">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-xl bg-surface-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                    <span className="material-symbols-outlined">shield</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">{team}</p>
                    <p className="text-xs text-text-muted">15 Jugadores • Próx: Sábado 10:00</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-text-muted">chevron_right</span>
              </div>
            ))}
          </div>
        </div>

        {/* Player Alerts */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Alertas de Rendimiento</h3>
          <div className="space-y-4">
            {[
              { player: 'Mateo Lopez', alert: 'Baja asistencia esta semana', type: 'warning', icon: 'warning' },
              { player: 'Sofía Mendez', alert: 'Progreso destacado en tiro libre', type: 'success', icon: 'trending_up' },
              { player: 'Juan Rojas', alert: 'Reporte de lesión leve', type: 'info', icon: 'info' },
            ].map((alert, i) => (
              <div key={i} className={`p-4 rounded-2xl border flex items-center gap-4 ${
                alert.type === 'warning' ? 'border-orange-500/20 bg-orange-500/5' : 
                alert.type === 'success' ? 'border-green-500/20 bg-green-500/5' : 'border-blue-500/20 bg-blue-500/5'
              }`}>
                <span className={`material-symbols-outlined ${
                  alert.type === 'warning' ? 'text-orange-500' : 
                  alert.type === 'success' ? 'text-green-500' : 'text-blue-500'
                }`}>{alert.icon}</span>
                <div>
                  <p className="text-sm font-bold">{alert.player}</p>
                  <p className="text-xs text-text-muted">{alert.alert}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachDashboard;
