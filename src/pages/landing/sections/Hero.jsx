import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden bg-[#0A0A0A]">
      
     <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-auto">
  <iframe
    title="Barbers Chair"
    src="https://sketchfab.com/models/ed96ff77773844c186b716390be755f8/embed?autostart=1&preload=1&transparent=1&ui_controls=0&ui_infos=0&ui_watermark=0&ui_hint=0&orbit=1"
    className="absolute"
    style={{
      // Hacemos el iframe un 20% más grande que el contenedor
      width: '120%',
      height: '120%',
      // Lo centramos y subimos un poco para esconder la barra superior de autor
      top: '-10%',
      left: '-10%',
      border: 'none',
      // Filtros para que se vea más Élite y combine con tu negro
      filter: 'contrast(1.2) brightness(0.7) saturate(0.8)',
    }}
    allow="autoplay; fullscreen; xr-spatial-tracking"
  ></iframe>
  
  {/* Capa de degradado superior para esconder cualquier rastro de la barra */}
  <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
</div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <span className="inline-block py-2 px-6 rounded-full border border-primary/20 bg-primary/5 text-primary text-[9px] font-black uppercase tracking-[0.5em] mb-12 backdrop-blur-sm">
          Plataforma de Gestión Élite
        </span>
        
        <h1 className="text-7xl md:text-[10rem] font-black italic uppercase tracking-tighter leading-[0.85] text-white">
          BARBER<span className="text-transparent bg-clip-text bg-gradient-to-b from-primary to-[#8A6D3B]">PRO</span><br />
          MASTER
        </h1>

        <p className="mt-10 max-w-xl mx-auto text-white/60 font-bold uppercase italic tracking-[0.2em] text-[10px] md:text-xs leading-relaxed">
          Transforma tu barbería en un negocio de alto rendimiento. 
          Agendamiento, finanzas y staff bajo tu control absoluto.
        </p>

        <div className="mt-14 flex flex-col sm:flex-row gap-8 items-center justify-center">
          <Link to="/auth" className="px-12 py-6 bg-primary text-black font-black italic uppercase text-[10px] tracking-[0.3em] rounded-2xl hover:scale-105 transition-transform shadow-2xl shadow-primary/20">
            Iniciar Imperio
          </Link>
          
          <button className="flex items-center gap-4 group">
            <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-500">
              <FontAwesomeIcon icon={faPlay} className="text-xs" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest italic border-b border-primary/20 pb-1 group-hover:text-primary transition-colors text-white">Ver Demo</span>
          </button>
        </div>
      </motion.div>

      {/* Degradado para que la silla se funda con el fondo negro abajo */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#0A0A0A] to-transparent z-5" />
    </section>
  );
};

export default Hero;