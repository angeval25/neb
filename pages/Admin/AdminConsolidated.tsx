
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Ene', income: 4000, expenses: 3200 },
  { name: 'Feb', income: 4500, expenses: 3400 },
  { name: 'Mar', income: 5200, expenses: 3500 },
  { name: 'Abr', income: 4800, expenses: 3600 },
];

const pieData = [
  { name: 'Sueldos Coaches', value: 45 },
  { name: 'Alquiler Cancha', value: 30 },
  { name: 'Equipamiento', value: 15 },
  { name: 'Marketing', value: 10 },
];

const COLORS = ['#f27f0d', '#3b82f6', '#10b981', '#ef4444'];

const AdminConsolidated: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-primary/10 border border-primary/20 p-8 rounded-3xl flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black">Consolidado Financiero 2024</h2>
          <p className="text-text-muted">Balance general y proyección de gastos operativos.</p>
        </div>
        <button className="bg-primary text-background px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          <span className="material-symbols-outlined">picture_as_pdf</span> Exportar Reporte
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Income vs Expenses */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Flujo de Caja</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f27f0d" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f27f0d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#393028" vertical={false} />
                <XAxis dataKey="name" stroke="#baab9c" />
                <YAxis stroke="#baab9c" />
                <Tooltip contentStyle={{ backgroundColor: '#27211b', borderColor: '#393028' }} />
                <Area type="monotone" dataKey="income" stroke="#f27f0d" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
                <Area type="monotone" dataKey="expenses" stroke="#ef4444" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-text-muted justify-center">
            <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-primary" /> Ingresos</span>
            <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-red-500" /> Egresos</span>
          </div>
        </div>

        {/* Expense Distribution */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Distribución de Gastos</h3>
          <div className="h-[350px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#27211b', borderColor: '#393028' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            {pieData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="size-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-text-muted">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminConsolidated;
