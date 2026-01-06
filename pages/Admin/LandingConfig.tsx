
import React, { useState } from 'react';

const LandingConfig: React.FC = () => {
  const [config, setConfig] = useState({
    name: 'Escuela Nueva Esperanza del Baloncesto NEB Deivis Seide',
    phone: '+57 300 000 0000',
    location: 'Parque las Américas, Carrera 50 con 64, Barranquilla, Colombia',
    gallery: [
      'https://picsum.photos/seed/neb-1/500/500',
      'https://picsum.photos/seed/neb-2/500/500'
    ]
  });

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="bg-surface border border-surface-border p-8 rounded-3xl space-y-8">
        <h2 className="text-3xl font-black">Configuración General (CMS)</h2>
        
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted uppercase">Nombre de la Escuela</label>
              <input type="text" value={config.name} className="w-full bg-background border border-surface-border rounded-xl h-12 px-4 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted uppercase">Teléfono de Contacto</label>
              <input type="text" value={config.phone} className="w-full bg-background border border-surface-border rounded-xl h-12 px-4 outline-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted uppercase">Ubicación (Mapa/Dirección)</label>
            <textarea value={config.location} className="w-full bg-background border border-surface-border rounded-xl p-4 h-24 outline-none resize-none" />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Gestión de Galería</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {config.gallery.map((img, i) => (
                <div key={i} className="aspect-square bg-background rounded-xl border border-surface-border relative group overflow-hidden">
                  <img src={img} className="w-full h-full object-cover" alt="Gallery" />
                  <button className="absolute top-2 right-2 size-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              ))}
              <button className="aspect-square bg-background border-2 border-dashed border-surface-border rounded-xl flex flex-col items-center justify-center text-text-muted gap-2 hover:border-primary transition-colors">
                <span className="material-symbols-outlined">add_photo_alternate</span>
                <span className="text-[10px] font-bold">Añadir Foto</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-surface-border flex justify-end">
          <button onClick={() => alert('Cambios publicados en el sitio público.')} className="bg-primary text-background px-10 py-4 rounded-xl font-black shadow-xl shadow-primary/20 transition-all hover:scale-105">
            Publicar en el Landing
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingConfig;
