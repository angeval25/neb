
import React from 'react';
import { Link } from 'react-router-dom';
import { PROFESSIONAL_PLAYERS } from '../constants';

const HomePage: React.FC = () => {
  const categories = [
    { title: 'Pre mini', age: '5 - 7 años', desc: 'Iniciación lúdica al baloncesto y desarrollo de habilidades motrices básicas.' },
    { title: 'Mini', age: '8 - 10 años', desc: 'Fundamentos técnicos iniciales y fomento del trabajo en equipo.' },
    { title: 'Sub 13', age: '11 - 12 años', desc: 'Transición a cancha reglamentaria y profundización en técnica individual.' },
    { title: 'Infantil', age: '13 - 14 años', desc: 'Desarrollo de tácticas de juego y fortalecimiento físico especializado.' },
    { title: 'Cadete', age: '15 - 16 años', desc: 'Competencia de alto nivel y perfeccionamiento de roles en el campo.' },
    { title: 'Juvenil', age: '17+ años', desc: 'Preparación para el baloncesto universitario y ligas semi-profesionales.' },
    { title: 'Sub 18', age: '17 - 18 años', desc: 'Fase final de formación juvenil con enfoque en rendimiento de élite.' },
    { title: 'Sub 20', age: '19 - 20 años', desc: 'Proyección profesional y consolidación de sistemas tácticos complejos.' }
  ];

  return (
    <div className="relative">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[28px]">sports_basketball</span>
            </div>
            <span className="text-xl font-bold font-display">NEB Deivis Seide</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-primary transition-colors">Nosotros</a>
            <a href="#categories" className="hover:text-primary transition-colors">Categorías</a>
            <a href="#gallery" className="hover:text-primary transition-colors">Galería</a>
            <a href="#players" className="hover:text-primary transition-colors">Jugadores Prof</a>
            <a href="#location" className="hover:text-primary transition-colors">Ubicación</a>
            <Link to="/login" className="hover:text-primary transition-colors">Login</Link>
            <Link to="/inscripcion" className="bg-primary text-background px-6 py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-all">Inscríbete</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen relative flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" alt="Court" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-20">
          <div className="max-w-3xl space-y-8 animate-in slide-in-from-bottom-10 duration-1000">
            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tight">Formando <span className="text-primary">Élite</span></h1>
            <p className="text-xl text-text-muted leading-relaxed">Escuela Nueva Esperanza del Baloncesto NEB Deivis Seide: Una escuela formativa y competitiva donde el talento se encuentra con la disciplina. Formamos los próximos campeones del baloncesto con experiencia internacional en ramas masculina y femenina.</p>
            <div className="flex gap-4">
              <Link to="/inscripcion" className="bg-primary text-background px-10 py-4 rounded-xl font-black text-lg shadow-2xl shadow-primary/20 hover:scale-105 transition-all">Comienza Hoy</Link>
              <a href="#categories" className="bg-surface border border-surface-border px-10 py-4 rounded-xl font-bold text-lg hover:bg-surface-border transition-all">Ver Programas</a>
            </div>
          </div>
        </div>
      </section>

      {/* Nosotros / Logros (#about) */}
      <section id="about" className="py-24 bg-background border-y border-surface-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nuestra Trayectoria</h2>
            <p className="text-text-muted">11 años en Colombia como escuela formativa y competitiva, transformando jóvenes en atletas de alto rendimiento con experiencia internacional.</p>
          </div>
          
          {/* Logros destacados */}
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="text-center space-y-4 p-8 bg-surface rounded-3xl border border-surface-border hover:border-primary/50 transition-all">
              <span className="material-symbols-outlined text-primary text-6xl">emoji_events</span>
              <h3 className="text-2xl font-bold">Múltiples Campeonatos</h3>
              <p className="text-text-muted">Campeones en torneos internacionales en Chile, Argentina, Uruguay, España y República Dominicana.</p>
            </div>
            <div className="text-center space-y-4 p-8 bg-surface rounded-3xl border border-surface-border hover:border-primary/50 transition-all">
              <span className="material-symbols-outlined text-primary text-6xl">flight_takeoff</span>
              <h3 className="text-2xl font-bold">Experiencia Internacional</h3>
              <p className="text-text-muted">Más de 15 años participando en torneos internacionales en 6 países diferentes.</p>
            </div>
            <div className="text-center space-y-4 p-8 bg-surface rounded-3xl border border-surface-border hover:border-primary/50 transition-all">
              <span className="material-symbols-outlined text-primary text-6xl">sports_basketball</span>
              <h3 className="text-2xl font-bold">Formación Integral</h3>
              <p className="text-text-muted">Escuela formativa y competitiva que prepara jugadores desde categorías Mini hasta Sub 22.</p>
            </div>
          </div>

          {/* Historia de logros y viajes */}
          <div className="bg-surface border border-surface-border rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl font-bold mb-8 text-center">Nuestros Logros y Viajes Internacionales</h3>
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                {/* 2007 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2007</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22 Puente Alto</p>
                    </div>
                  </div>
                  <p className="text-sm">5to lugar en Colombia (26 de octubre 2014)</p>
                </div>

                {/* 2008 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2008</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22 Antofagasta</p>
                    </div>
                  </div>
                  <p className="text-sm mb-2">Enero: 4to lugar</p>
                  <p className="text-sm text-green-400 font-bold">Octubre: Argentina - Mundialito de Bariloche</p>
                  <p className="text-sm">🏆 Campeón U14 y U16 Masculino</p>
                </div>

                {/* 2009 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2009</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22</p>
                    </div>
                  </div>
                  <p className="text-sm mb-2">Enero: 4to lugar</p>
                  <p className="text-sm text-green-400 font-bold">Julio: España - Eurobasket</p>
                  <p className="text-sm">🥈 Sub Campeón Categoría U15</p>
                </div>

                {/* 2010 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2010</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22</p>
                    </div>
                  </div>
                  <p className="text-sm mb-2">Enero: 3er lugar</p>
                  <p className="text-sm">Marzo: Argentina - Mar del Plata</p>
                  <p className="text-sm">5to lugar Categoría Mini</p>
                  <p className="text-sm text-blue-400 font-bold mt-2">Febrero 11-14: Campamento Orlando Magic NBA</p>
                </div>

                {/* 2011 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2011</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22</p>
                    </div>
                  </div>
                  <p className="text-sm mb-2">Enero: 3er lugar</p>
                  <p className="text-sm text-green-400 font-bold">Octubre: Chile - Rokoleta Santiago</p>
                  <p className="text-sm">🏆 Campeón U14 y U16</p>
                </div>

                {/* 2012 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2012</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22 Puente Alto</p>
                    </div>
                  </div>
                  <p className="text-sm mb-2">Enero: 5to lugar</p>
                  <p className="text-sm text-green-400 font-bold">Junio: Uruguay</p>
                  <p className="text-sm">🏆 Campeón Categoría U19</p>
                </div>

                {/* 2014 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2014</p>
                      <p className="text-sm text-text-muted">Chile - Torneo SUB22</p>
                    </div>
                  </div>
                  <p className="text-sm text-green-400 font-bold">Enero: 🏆 Campeón Invicto</p>
                </div>

                {/* 2022 */}
                <div className="bg-background p-6 rounded-2xl border border-surface-border">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                    <div>
                      <p className="font-bold text-primary">2022</p>
                      <p className="text-sm text-text-muted">República Dominicana</p>
                    </div>
                  </div>
                  <p className="text-sm text-green-400 font-bold">Diciembre: 🥈 Sub Campeón</p>
                  <p className="text-sm">Categorías U14, U16, U21</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías (#categories) */}
      <section id="categories" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold mb-4">Programas de Formación</h2>
              <p className="text-text-muted">Categorías disponibles para ramas <strong>Masculina y Femenina</strong>. Entrenamientos adaptados a cada etapa del desarrollo.</p>
            </div>
            <Link to="/inscripcion" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Inscribirse ahora <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <div key={i} className="group bg-surface p-6 rounded-[32px] border border-surface-border hover:bg-primary/5 transition-all">
                <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">sports_basketball</span>
                </div>
                <h3 className="text-xl font-bold mb-1">{cat.title}</h3>
                <span className="text-primary text-[10px] font-black uppercase tracking-widest">{cat.age}</span>
                <p className="text-text-muted mt-3 text-sm leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería (#gallery) */}
      <section id="gallery" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nuestra Escuela en Acción</h2>
            <p className="text-text-muted">Momentos capturados durante nuestros entrenamientos y torneos oficiales.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="aspect-square overflow-hidden rounded-2xl group relative cursor-pointer">
                <img src={`https://picsum.photos/seed/neb-${i}/500/500`} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Gallery" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-4xl">zoom_in</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jugadores Profesionales (#players) */}
      <section id="players" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nuestros Jugadores Profesionales</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Formamos talentos que hoy brillan en ligas profesionales de toda América. Estos son algunos de nuestros egresados que han alcanzado el nivel profesional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROFESSIONAL_PLAYERS.map((player) => (
              <div 
                key={player.id} 
                className="bg-surface border border-surface-border rounded-3xl overflow-hidden hover:border-primary/50 transition-all group"
              >
                {/* Foto del jugador */}
                <div className="relative h-64 bg-gradient-to-br from-primary/20 to-background overflow-hidden">
                  <img 
                    src={player.photoUrl || `https://picsum.photos/seed/${player.id}/400/400`} 
                    alt={player.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-black mb-1">{player.name}</h3>
                    <p className="text-primary font-bold text-sm">{player.position}</p>
                  </div>
                </div>

                {/* Información del jugador */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-text-muted text-sm">
                      <span className="material-symbols-outlined text-base">sports_basketball</span>
                      <span className="font-bold">{player.currentTeam}</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-muted text-sm">
                      <span className="material-symbols-outlined text-base">flag</span>
                      <span>{player.league} {player.country && `• ${player.country}`}</span>
                    </div>
                    {player.graduationYear && (
                      <div className="flex items-center gap-2 text-text-muted text-sm">
                        <span className="material-symbols-outlined text-base">school</span>
                        <span>Egresado {player.graduationYear}</span>
                      </div>
                    )}
                  </div>

                  {/* Estadísticas */}
                  {player.stats && (
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-surface-border">
                      <div className="text-center">
                        <p className="text-2xl font-black text-primary">{player.stats.points || '-'}</p>
                        <p className="text-xs text-text-muted uppercase tracking-wider">PTS</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-black text-primary">{player.stats.rebounds || '-'}</p>
                        <p className="text-xs text-text-muted uppercase tracking-wider">REB</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-black text-primary">{player.stats.assists || '-'}</p>
                        <p className="text-xs text-text-muted uppercase tracking-wider">AST</p>
                      </div>
                    </div>
                  )}

                  {/* Logros */}
                  {player.achievements && player.achievements.length > 0 && (
                    <div className="pt-4 border-t border-surface-border">
                      <p className="text-xs font-bold text-text-muted uppercase mb-2">Logros</p>
                      <div className="flex flex-wrap gap-2">
                        {player.achievements.map((achievement, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-text-muted mb-6">
              ¿Quieres ser el próximo en esta lista? Únete a nuestra escuela formativa y competitiva.
            </p>
            <Link 
              to="/inscripcion" 
              className="inline-flex items-center gap-2 bg-primary text-background px-8 py-4 rounded-xl font-black hover:bg-primary-hover transition-all shadow-xl shadow-primary/20"
            >
              Inscríbete Ahora
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Ubicación y Contacto (#location) */}
      <section id="location" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold">Ubícanos</h2>
            <p className="text-text-muted">Con 11 años de experiencia en Colombia, visítanos en nuestras instalaciones en Barranquilla para conocer a los entrenadores y ver una sesión en vivo.</p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <p className="text-lg">Parque las Américas, Carrera 50 con 64, Barranquilla, Colombia</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <p className="text-lg">+57 300 000 0000</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <p className="text-lg">contacto@baloncestoneb.com</p>
              </div>
            </div>
            <div className="h-64 bg-surface rounded-3xl overflow-hidden border border-surface-border">
               <div className="w-full h-full flex items-center justify-center text-text-muted flex-col gap-2">
                 <span className="material-symbols-outlined text-5xl">map</span>
                 <p className="text-sm font-bold">Mapa Interactivo Cargando...</p>
               </div>
            </div>
          </div>
          <div className="bg-surface p-10 rounded-[40px] border border-surface-border shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Solicitar Información</h3>
            <form 
              className="space-y-4" 
              onSubmit={(e) => {
                e.preventDefault();
                alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Nombre" 
                  required
                  className="w-full bg-background border border-surface-border rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary"
                  aria-label="Nombre completo"
                />
                <input 
                  type="tel" 
                  placeholder="Teléfono" 
                  required
                  className="w-full bg-background border border-surface-border rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary"
                  aria-label="Número de teléfono"
                />
              </div>
              <input 
                type="email" 
                placeholder="Correo electrónico" 
                required
                className="w-full bg-background border border-surface-border rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary"
                aria-label="Correo electrónico"
              />
              <textarea 
                placeholder="¿En qué podemos ayudarte?" 
                required
                maxLength={500}
                className="w-full bg-background border border-surface-border rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary h-32 resize-none"
                aria-label="Mensaje"
              />
              <button 
                type="submit"
                className="w-full bg-primary text-background font-black py-4 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-surface-border text-center text-text-muted">
        <p>© 2024 Escuela Nueva Esperanza del Baloncesto NEB Deivis Seide. Disciplina y Gloria.</p>
      </footer>
    </div>
  );
};

export default HomePage;
