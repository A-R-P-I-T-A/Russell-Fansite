import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'stats', label: 'Live Data' },
    { id: 'about', label: 'About' },
    { id: 'family', label: 'Family' },
    { id: 'interests', label: 'Interests' },
    { id: 'history', label: 'History' },
    { id: 'gallery', label: 'Gallery' },
  ];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-dark/85 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="font-display font-black text-2xl tracking-tighter text-white">
            GR<span className="text-[#00A19B]">63</span>
          </span>
          <span className="text-[10px] uppercase font-display tracking-widest text-slate-400 border border-slate-700/60 px-2 py-0.5 rounded-sm">
            Paddock
          </span>
        </div>

        <ul className="flex items-center gap-1 sm:gap-2 md:gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <button
                  onClick={() => handleScrollTo(item.id)}
                  className={`font-display text-[10px] sm:text-xs md:text-sm uppercase tracking-widest font-semibold transition-colors duration-300 py-1.5 px-3 rounded-md ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#00A19B] shadow-[0_0_8px_#00A19B]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
};
