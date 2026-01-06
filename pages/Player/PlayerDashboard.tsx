
import React, { useEffect, useState } from 'react';
import { getAIFeedback } from '../../services/geminiService';
import { SCHEDULE } from '../../constants';

const PlayerDashboard: React.FC = () => {
  const [aiTip, setAiTip] = useState('Cargando consejo del coach IA...');
  const [isLoadingTip, setIsLoadingTip] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAIFeedback = async () => {
      setIsLoadingTip(true);
      setError(null);
      try {
        const stats = { ppg: 12.5, rpg: 4.2, apg: 2.1 };
        const feedback = await getAIFeedback(stats);
        setAiTip(feedback);
      } catch (err) {
        console.error('NEB PlayerDashboard: Error loading AI feedback:', err);
        setError('No se pudo cargar el consejo del coach IA');
        setAiTip('¡Sigue esforzándote! La práctica hace al maestro.');
      } finally {
        setIsLoadingTip(false);
      }
    };

    loadAIFeedback();
  }, []);

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-surface border border-surface-border p-6 rounded-2xl flex items-center gap-4">
          <div className="size-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
            <span className="material-symbols-outlined">sports_basketball</span>
          </div>
          <div>
            <p className="text-2xl font-black">12.5</p>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Prom. Puntos</p>
          </div>
        </div>
        <div className="bg-surface border border-surface-border p-6 rounded-2xl flex items-center gap-4">
          <div className="size-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div>
            <p className="text-2xl font-black">4.2</p>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Rebotes</p>
          </div>
        </div>
        <div className="bg-surface border border-surface-border p-6 rounded-2xl flex items-center gap-4">
          <div className="size-12 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center">
            <span className="material-symbols-outlined">bolt</span>
          </div>
          <div>
            <p className="text-2xl font-black">88%</p>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Asistencia</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Training Schedule */}
        <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Próximos Entrenamientos</h3>
            <span className="text-xs text-primary font-bold">Ver Calendario</span>
          </div>
          <div className="space-y-4">
            {SCHEDULE.map(session => (
              <div key={session.id} className="flex items-center gap-4 p-4 rounded-xl bg-background border border-surface-border hover:border-primary/40 transition-all group">
                <div className="size-14 rounded-lg bg-surface-border flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] uppercase font-bold text-text-muted">HOY</span>
                  <span className="text-lg font-black text-primary">24</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold">{session.title}</p>
                  <p className="text-sm text-text-muted">{session.time} • {session.location}</p>
                </div>
                <span className="material-symbols-outlined text-text-muted group-hover:text-primary transition-colors">info</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Coach Feedback */}
        <div className="bg-primary text-background p-8 rounded-3xl space-y-6 relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 size-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="size-12 rounded-full bg-background flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <h3 className="text-xl font-black italic">Gemini Coach AI</h3>
          </div>
          {isLoadingTip ? (
            <div className="flex items-center gap-3 text-background/80 relative z-10">
              <div className="size-5 border-2 border-background/30 border-t-background rounded-full animate-spin"></div>
              <p className="text-sm">Generando consejo personalizado...</p>
            </div>
          ) : error ? (
            <div className="relative z-10">
              <p className="text-background/80 text-sm mb-2">{error}</p>
              <blockquote className="text-lg font-medium leading-relaxed italic">
                "{aiTip}"
              </blockquote>
            </div>
          ) : (
            <blockquote className="text-lg font-medium leading-relaxed italic relative z-10">
              "{aiTip}"
            </blockquote>
          )}
          <div className="pt-4 border-t border-background/20 relative z-10">
            <button 
              className="flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:gap-4 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoadingTip}
              aria-label="Solicitar rutina técnica personalizada"
            >
              Pedir rutina técnica <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerDashboard;
