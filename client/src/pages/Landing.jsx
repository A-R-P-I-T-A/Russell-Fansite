import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedButton } from '../components/AnimatedButton';
import { ChevronRight } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-brand-dark overflow-hidden hero-gradient">
      {/* Background Telemetry Grid Graphic */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] z-0" />

      {/* Futuristic Scan Lines */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-blue-950/5 to-transparent bg-[size:100%_4px] z-10" />

      {/* Hero Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          className="w-full h-full object-cover opacity-40"
          src="/videos/heroplaceholder.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-brand-dark/50" />
      </div>

      {/* Main Hero Card */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-4xl px-6">
        {/* Mercedes Silver Emblem / Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-[1px] w-8 bg-slate-600" />
          <span className="font-display text-[#C0C0C0] text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-glow-silver">
            Official Fan Tribute
          </span>
          <span className="h-[1px] w-8 bg-slate-600" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-6xl sm:text-8xl md:text-[9.5rem] leading-none tracking-tighter text-white uppercase select-none"
        >
          GEORGE
          <br />
          <span className="text-[#00A19B] text-glow">RUSSELL</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display text-slate-400 text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] mt-6 max-w-xl"
        >
          Mercedes-AMG Petronas Formula One Team
        </motion.p>

        {/* Enter Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12"
        >
          <AnimatedButton onClick={() => navigate('/paddock')}>
            <span>Enter the Paddock</span>
            <ChevronRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </AnimatedButton>
        </motion.div>
      </div>

      {/* Decorative Corner Decals */}
      <div className="absolute top-8 left-8 hidden md:block text-[9px] font-display text-slate-600 tracking-widest font-mono">
        SYS.LOC: W0.L63.SEC1
      </div>
      <div className="absolute bottom-8 right-8 hidden md:block text-[9px] font-display text-slate-600 tracking-widest font-mono">
        CAR: W17.AMG.PETRONAS
      </div>
    </div>
  );
};