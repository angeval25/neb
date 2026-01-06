
import React, { useState } from 'react';
import { PENDING_ENROLLMENTS } from '../../constants';

const CoachEnrollments: React.FC = () => {
  const [enrollments, setEnrollments] = useState(PENDING_ENROLLMENTS);

  const handleAction = (playerName: string, id: string, status: 'accepted' | 'rejected') => {
    setEnrollments(prev => prev.filter(e => e.id !== id));
    if (status === 'accepted') {
      alert(`¡${playerName} ha sido aceptado! El sistema ha creado su usuario. Su contraseña es su número de identificación.`);
    } else {
      alert(`Inscripción de ${playerName} rechazada.`);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex justify-between items-center bg-surface border border-surface-border p-8 rounded-3xl">
        <div>
          <h2 className="text-3xl font-black">Validación de Aspirantes</h2>
          <p className="text-text-muted">Revisa los perfiles y aprueba nuevos ingresos.</p>
        </div>
        <div className="size-16 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-3xl">how_to_reg</span>
        </div>
      </div>

      <div className="grid gap-6">
        {enrollments.length === 0 ? (
          <div className="py-20 text-center bg-surface border-2 border-dashed border-surface-border rounded-3xl text-text-muted">
            <span className="material-symbols-outlined text-6xl mb-4">inbox</span>
            <p className="text-xl font-bold">Sin solicitudes pendientes</p>
          </div>
        ) : enrollments.map(e => (
          <div key={e.id} className="bg-surface border border-surface-border p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center group hover:border-primary/50 transition-all">
            <div className="size-24 rounded-2xl bg-background border border-surface-border overflow-hidden shrink-0">
               <img src={`https://picsum.photos/seed/${e.id}/200/200`} className="w-full h-full object-cover" alt="Profile" />
            </div>
            <div className="flex-1 space-y-2 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <h3 className="text-2xl font-bold">{e.playerName}</h3>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase">{e.category}</span>
              </div>
              <p className="text-text-muted text-sm italic">ID: {e.playerCedula} • Acudiente: {e.parentName}</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
                <span className="flex items-center gap-1 text-xs text-text-muted"><span className="material-symbols-outlined text-sm">call</span> {e.parentPhone}</span>
                <span className="flex items-center gap-1 text-xs text-text-muted"><span className="material-symbols-outlined text-sm">event</span> {e.date}</span>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button 
                onClick={() => handleAction(e.playerName, e.id, 'accepted')}
                className="flex-1 md:px-6 py-3 bg-green-500/10 text-green-500 rounded-xl font-bold hover:bg-green-500 hover:text-background transition-all"
              >
                Aceptar
              </button>
              <button 
                onClick={() => handleAction(e.playerName, e.id, 'rejected')}
                className="flex-1 md:px-6 py-3 bg-red-500/10 text-red-500 rounded-xl font-bold hover:bg-red-500 hover:text-background transition-all"
              >
                Rechazar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoachEnrollments;
