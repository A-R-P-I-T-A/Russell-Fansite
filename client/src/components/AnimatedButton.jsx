import React from 'react';
import { motion } from 'framer-motion';

export const AnimatedButton = ({ onClick, children }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative px-8 py-4 bg-transparent font-display text-lg font-bold uppercase tracking-wider text-white border border-[#00A19B] rounded-sm cursor-pointer overflow-hidden group shadow-lg shadow-[#00A19B]/10 hover:shadow-[#00A19B]/35 transition-all duration-300"
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#00A19B] via-[#00c9c1] to-[#00A19B] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
      <span className="absolute inset-0 border border-white/20 group-hover:border-white/40 transition-colors duration-300 pointer-events-none" />
      <span className="absolute inset-0 bg-white/15 opacity-0 group-hover:animate-ping pointer-events-none rounded-sm" />
      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-black transition-colors duration-300">
        {children}
      </span>
    </motion.button>
  );
};
