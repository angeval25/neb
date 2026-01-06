
import React, { useState } from 'react';
import { PAYMENTS_HISTORY } from '../../constants';

const AdminPayments: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-8">
      <div className="bg-surface border border-surface-border p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">Gestión de Pagos</h2>
          <p className="text-text-muted">Registra y monitorea las mensualidades de los alumnos.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary text-background px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">add</span> Registrar Pago Manual
        </button>
      </div>

      <div className="bg-surface border border-surface-border rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-surface-border flex items-center justify-between">
          <div className="flex gap-4">
            <select className="bg-background border border-surface-border rounded-lg px-4 h-10 text-sm">
              <option>Todos los meses</option>
              <option>Marzo</option>
              <option>Abril</option>
            </select>
            <select className="bg-background border border-surface-border rounded-lg px-4 h-10 text-sm">
              <option>Todos los estados</option>
              <option>Pagado</option>
              <option>Pendiente</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background border-b border-surface-border text-xs uppercase font-black text-text-muted tracking-widest">
                <th className="px-6 py-4">Jugador</th>
                <th className="px-6 py-4">Mes</th>
                <th className="px-6 py-4">Monto</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {PAYMENTS_HISTORY.map(payment => (
                <tr key={payment.id} className="hover:bg-background/40">
                  <td className="px-6 py-4 font-bold">{payment.playerName}</td>
                  <td className="px-6 py-4">{payment.month}</td>
                  <td className="px-6 py-4 font-medium">${payment.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      payment.status === 'paid' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                    }`}>
                      {payment.status === 'paid' ? 'Completado' : 'Pendiente'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-text-muted hover:text-white transition-colors">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="text-text-muted hover:text-red-500 transition-colors ml-4">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Payment Modal Simulation */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="bg-surface border border-surface-border w-full max-w-lg rounded-3xl p-8 space-y-6 animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold">Registrar Pago Manual</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Buscar Alumno</label>
                <input type="text" className="w-full bg-background border border-surface-border rounded-xl h-12 px-4 outline-none" placeholder="Ej. Santiago Pérez" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Mes</label>
                  <select className="w-full bg-background border border-surface-border rounded-xl h-12 px-4 outline-none">
                    <option>Marzo</option>
                    <option>Abril</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Monto ($)</label>
                  <input type="number" className="w-full bg-background border border-surface-border rounded-xl h-12 px-4 outline-none" defaultValue="80" />
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <button onClick={() => setShowModal(false)} className="flex-1 h-12 rounded-xl bg-surface-border font-bold hover:bg-surface-border/50">Cancelar</button>
              <button onClick={() => {setShowModal(false); alert('Pago guardado exitosamente')}} className="flex-1 h-12 rounded-xl bg-primary text-background font-bold hover:bg-primary-hover">Guardar Pago</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPayments;
