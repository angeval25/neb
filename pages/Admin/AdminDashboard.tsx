
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Ene', income: 4000, students: 110 },
  { name: 'Feb', income: 4500, students: 115 },
  { name: 'Mar', income: 5200, students: 124 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Financial Pulse */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-surface p-8 rounded-3xl border border-surface-border relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-text-muted font-bold text-sm uppercase tracking-widest mb-2">Ingresos Mes Actual</p>
            <p className="text-4xl font-black text-primary">$5,200.00</p>
            <p className="text-green-500 text-xs font-bold flex items-center gap-1 mt-2">
              <span className="material-symbols-outlined text-xs">trending_up</span> +12% vs mes pasado
            </p>
          </div>
          <span className="absolute -bottom-4 -right-4 material-symbols-outlined text-8xl text-surface-border opacity-50">payments</span>
        </div>
        <div className="bg-surface p-8 rounded-3xl border border-surface-border relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-text-muted font-bold text-sm uppercase tracking-widest mb-2">Cobros Pendientes</p>
            <p className="text-4xl font-black text-orange-500">24</p>
            <p className="text-text-muted text-xs font-bold mt-2">Por un total de $1,920.00</p>
          </div>
          <span className="absolute -bottom-4 -right-4 material-symbols-outlined text-8xl text-surface-border opacity-50">warning</span>
        </div>
        <div className="bg-surface p-8 rounded-3xl border border-surface-border relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-text-muted font-bold text-sm uppercase tracking-widest mb-2">Tasa de Crecimiento</p>
            <p className="text-4xl font-black text-blue-500">+8%</p>
            <p className="text-text-muted text-xs font-bold mt-2">9 alumnos nuevos esta semana</p>
          </div>
          <span className="absolute -bottom-4 -right-4 material-symbols-outlined text-8xl text-surface-border opacity-50">insights</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Charts */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Crecimiento de Matrícula</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#393028" />
                <XAxis dataKey="name" stroke="#baab9c" />
                <YAxis stroke="#baab9c" />
                <Tooltip contentStyle={{ backgroundColor: '#27211b', borderColor: '#393028' }} />
                <Line type="monotone" dataKey="students" stroke="#f27f0d" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Logs */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Actividad Reciente</h3>
          <div className="space-y-4">
            {[
              { text: 'Nuevo pago registrado: Santiago Pérez', time: 'hace 5 min', icon: 'check_circle', color: 'text-green-500' },
              { text: 'Inscripción aceptada: Mateo Rojas', time: 'hace 1 hora', icon: 'person_add', color: 'text-blue-500' },
              { text: 'Landing page actualizada por Admin', time: 'hace 3 horas', icon: 'edit', color: 'text-primary' },
              { text: 'Recordatorio de pago enviado masivo', time: 'hace 5 horas', icon: 'mail', color: 'text-orange-500' },
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-background transition-colors cursor-default">
                <span className={`material-symbols-outlined ${log.color}`}>{log.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-bold">{log.text}</p>
                  <p className="text-xs text-text-muted">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
