import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';

const LandingLayout = ({ children }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stagger: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-[#0A0A0A] text-white selection:bg-primary selection:text-bg overflow-x-hidden">
      {/* Barra de Progreso Superior */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[200] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        {children}
      </main>

      {/* Footer Simple Premium */}
      <footer className="py-20 border-t border-white/5 bg-black/50 backdrop-blur-md text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-text-muted italic">
          BarberPro © 2026 — El Estándar de Oro en Gestión
        </p>
      </footer>
    </div>
  );
};

export default LandingLayout;