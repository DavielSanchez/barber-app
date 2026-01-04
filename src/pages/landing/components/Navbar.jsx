import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faScissors, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-[150] transition-all duration-500 ${
      isScrolled ? 'py-4 bg-bg/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-bg shadow-lg shadow-primary/20">
            <FontAwesomeIcon icon={faScissors} />
          </div>
          <span className="font-black italic text-2xl uppercase tracking-tighter text-white">
            BARBER<span className="text-primary">PRO</span>
          </span>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          {['Inicio', 'Features', 'Pricing', 'Soporte'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted hover:text-primary transition-colors">
              {item}
            </a>
          ))}
          <Link to="/auth" className="bg-white text-bg px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary transition-all active:scale-95">
            Login Master
          </Link>
        </div>

        {/* MOBILE TRIGGER */}
        <button onClick={() => setMobileMenu(true)} className="md:hidden text-white text-xl">
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="fixed inset-0 bg-bg z-[200] p-10 flex flex-col justify-center items-center gap-8"
          >
            <button onClick={() => setMobileMenu(false)} className="absolute top-10 right-10 text-2xl">
              <FontAwesomeIcon icon={faTimes} />
            </button>
            {['Features', 'Pricing', 'Soporte'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="text-4xl font-black italic uppercase text-white hover:text-primary transition-colors">
                {item}
              </a>
            ))}
            <Link to="/auth" className="mt-10 bg-primary text-bg px-12 py-5 rounded-2xl font-black uppercase italic tracking-widest">
              Empezar Ahora
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;