
import React from 'react';
import { PAYMENTS_HISTORY } from '../../constants';

const PlayerPayments: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl">
      <div className="bg-surface border border-surface-border p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="size-16 rounded-2xl bg-green-500/10 text-green-500 flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl">check_circle</span>
          </div>
          <div>
            <h3 className="text-2xl font-black">Cuenta al Día</h3>
            <p className="text-text-muted">Tu próximo pago vence el 05 de Abril.</p>
          </div>
        </div>
        <button className="bg-primary text-background px-8 py-3 rounded-xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all">
          Pagar Ahora (Online)
        </button>
      </div>

      <div className="bg-surface border border-surface-border rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-surface-border flex items-center justify-between">
          <h3 className="text-xl font-bold">Historial de Pagos</h3>
          <span className="material-symbols-outlined text-text-muted cursor-pointer">filter_list</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background/50 border-b border-surface-border text-xs uppercase tracking-widest font-black text-text-muted">
                <th className="px-6 py-4">Concepto / Mes</th>
                <th className="px-6 py-4">Monto</th>
                <th className="px-6 py-4">Fecha Pago</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Recibo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {PAYMENTS_HISTORY.filter(p => p.playerId === 'u1').map(payment => (
                <tr key={payment.id} className="hover:bg-background/30 transition-colors">
                  <td className="px-6 py-4 font-bold">Mensualidad {payment.month}</td>
                  <td className="px-6 py-4 font-medium">${payment.amount}</td>
                  {/* Fixed: Use paymentDate instead of non-existent date property */}
                  <td className="px-6 py-4 text-sm text-text-muted">{payment.paymentDate || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                      payment.status === 'paid' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                    }`}>
                      <span className={`size-1.5 rounded-full ${payment.status === 'paid' ? 'bg-green-500' : 'bg-orange-500'}`} />
                      {payment.status === 'paid' ? 'Pagado' : 'Pendiente'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary-hover transition-colors">
                      <span className="material-symbols-outlined">download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlayerPayments;
