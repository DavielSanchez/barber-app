import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faCalendarCheck, faCut, faStar, 
  faMapMarkerAlt, faMagic, faCrown, faClock,
  faChevronRight, faHistory, faStarHalfAlt,
  faArrowRight
} from "@fortawesome/free-solid-svg-icons";

const ClienteIndexView = () => {
  const services = [
    { n: "Corte Master", p: "800", t: "30 min", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400", d: "Corte premium con acabado a navaja y servicio de toalla caliente." },
    { n: "Combo Pro", p: "1,200", t: "50 min", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400", d: "Nuestro servicio insignia: Corte de autor y diseño de barba completa." },
    { n: "Limpieza Facial", p: "1,500", t: "40 min", img: "https://images.unsplash.com/photo-1512690196162-7c7d91f01e85?q=80&w=400", d: "Exfoliación profunda y mascarilla hidratante para caballeros." },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-primary selection:text-bg">
      
      {/* --- SECCIÓN 1: HERO (IMPACTO VISUAL CON LA IMAGEN ELEGIDA) --- */}
      <header className="relative h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1600')] bg-cover bg-center transition-transform duration-[10s] hover:scale-105" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        
        <div className="relative z-10 text-center space-y-6 px-6 max-w-5xl">
          <div className="flex items-center justify-center gap-3 mb-2 animate-fade-in">
            <div className="h-[1px] w-12 bg-primary" />
            <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] italic text-shadow-glow">Estudio Elite</span>
            <div className="h-[1px] w-12 bg-primary" />
          </div>
          <h2 className="text-7xl md:text-[11rem] font-black italic uppercase tracking-[-0.05em] leading-[0.8] mb-8">
            THE<br /><span className="text-primary">EXPERIENCE</span>
          </h2>
          <p className="max-w-xl mx-auto text-sm font-medium uppercase tracking-widest text-white/60 leading-relaxed">
            Redefiniendo el estilo masculino con precisión artesanal en el corazón de Santo Domingo.
          </p>
          <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => window.location.href = '/book'}
              className="bg-primary text-bg px-14 py-6 rounded-full font-black uppercase italic text-xs tracking-[0.2em] flex items-center gap-4 hover:scale-105 transition-all shadow-[0_20px_40px_-15px_rgba(190,155,100,0.4)]"
            >
              Agendar Ahora <FontAwesomeIcon icon={faArrowRight} />
            </button>
            <button 
              onClick={() => window.location.href = '/appointments'}
              className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-6 rounded-full font-black uppercase italic text-xs tracking-[0.2em] hover:bg-white hover:text-bg transition-all"
            >
              Ver Mis Citas
            </button>
          </div>
        </div>

        {/* Decoración lateral de texto */}
        <div className="absolute right-10 bottom-20 vertical-rl hidden lg:block">
           <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic">Blue Mall • Santo Domingo • RD</p>
        </div>
      </header>

      {/* --- SECCIÓN 2: STATUS DEL CLIENTE (BENTO REFINADO) --- */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Perfil */}
          <div className="md:col-span-2 bg-surface/20 p-10 rounded-[3rem] border border-white/5 flex flex-col justify-between group hover:border-primary/30 transition-all">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                  <FontAwesomeIcon icon={faCrown} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-white/40 tracking-widest">Estado de Miembro</p>
                  <p className="text-sm font-bold text-primary uppercase italic">Premium Gold</p>
                </div>
              </div>
              <h3 className="text-4xl font-black italic uppercase">Carlos R.</h3>
            </div>
            <div className="mt-12 flex gap-8 border-t border-white/5 pt-8">
               <div>
                  <p className="text-[9px] font-black uppercase text-white/30 tracking-widest mb-1 italic">Puntos Acumulados</p>
                  <p className="text-3xl font-black text-white italic">150 <span className="text-[10px] text-primary">pts</span></p>
               </div>
               <div>
                  <p className="text-[9px] font-black uppercase text-white/30 tracking-widest mb-1 italic">Visitas Totales</p>
                  <p className="text-3xl font-black text-white italic">24</p>
               </div>
            </div>
          </div>

          {/* Próxima Cita (Callout) */}
          <div className="md:col-span-2 bg-primary p-10 rounded-[3rem] text-bg flex flex-col justify-between shadow-[0_30px_60px_-15px_rgba(190,155,100,0.3)] hover:scale-[1.02] transition-transform">
             <div className="flex justify-between items-start">
               <FontAwesomeIcon icon={faClock} size="2x" className="opacity-20" />
               <span className="bg-bg text-white text-[9px] font-black uppercase px-4 py-2 rounded-full italic tracking-widest">Mañana</span>
             </div>
             <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 italic mb-1">Próximo Turno Confirmado</p>
                <h4 className="text-5xl font-black italic uppercase tracking-tighter">10:30 AM</h4>
                <p className="text-sm font-bold uppercase tracking-widest mt-2 border-b-2 border-bg/20 pb-4">Corte Master & Barba</p>
             </div>
             <button onClick={() => window.location.href = '/appointments'} className="w-full bg-bg text-white py-4 rounded-2xl font-black uppercase italic text-[10px] tracking-widest hover:opacity-90 transition-opacity">
               Gestionar Reserva
             </button>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 3: EL CATÁLOGO (ESTILO REVISTA) --- */}
      <section className="max-w-7xl mx-auto px-6 py-24 pb-48">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
           <div className="space-y-6">
              <h3 className="text-primary text-[10px] font-black uppercase tracking-[0.4em] italic border-l-4 border-primary pl-4">Menú de Cortes</h3>
              <h2 className="text-6xl md:text-8xl font-black italic uppercase leading-[0.8]">SERVICIOS<br /><span className="text-white/10">EXCLUSIVOS</span></h2>
           </div>
           <p className="max-w-sm text-white/40 text-xs font-medium uppercase tracking-[0.2em] leading-loose italic">
             Combinamos la barbería clásica de la vieja escuela con las tendencias más modernas de New York y Milán.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {services.map((s, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-[3rem] aspect-[4/5] mb-10 border border-white/5">
                <img src={s.img} alt={s.n} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8">
                   <div className="flex justify-between items-center">
                      <p className="text-3xl font-black italic text-white uppercase tracking-tighter">RD${s.p}</p>
                      <div className="h-[1px] flex-1 bg-white/20 mx-4" />
                      <span className="text-[10px] font-black uppercase text-primary italic tracking-widest">{s.t}</span>
                   </div>
                </div>
              </div>
              <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-4 group-hover:text-primary transition-colors">{s.n}</h4>
              <p className="text-[11px] text-white/40 font-bold uppercase tracking-[0.15em] leading-relaxed italic">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .vertical-rl { writing-mode: vertical-rl; }
        .text-shadow-glow { text-shadow: 0 0 10px rgba(190, 155, 100, 0.5); }
      `}</style>
    </div>
  );
};

export default ClienteIndexView;