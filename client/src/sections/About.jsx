import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { calculateAge } from '../utils/date';
import { Calendar, MapPin, Ruler, Flag, Award, Eye } from 'lucide-react';
import russellHelmet from '../assets/russell_helmet.jpg';
import russellNoHelmet from '../assets/russell_no_helmet.jpg';

export const About = () => {
  const birthday = '1998-02-15';
  const age = calculateAge(birthday);

  const containerRef = useRef(null);
  const mX = useMotionValue(0);
  const mY = useMotionValue(0);
  const mRadius = useMotionValue(0);

  const springX = useSpring(mX, { stiffness: 220, damping: 26 });
  const springY = useSpring(mY, { stiffness: 220, damping: 26 });
  const springRadius = useSpring(mRadius, { stiffness: 140, damping: 20 });

  const clipPath = useTransform(
    [springX, springY, springRadius],
    ([xVal, yVal, rVal]) => `circle(${rVal}px at ${xVal}px ${yVal}px)`
  );

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;
    mX.set(relativeX);
    mY.set(relativeY);
  };

  const handleMouseEnter = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;
    mX.set(relativeX);
    mY.set(relativeY);
    mRadius.set(110); // Reveal radius (110px)
  };

  const handleMouseLeave = () => {
    mRadius.set(0);
  };

  const profileDetails = [
    { label: 'Full Name', value: 'George William Russell', icon: Award },
    { label: 'Date of Birth', value: '15 February 1998', icon: Calendar },
    { label: 'Age', value: `${age} Years Old`, icon: Calendar },
    { label: 'Birthplace', value: "King's Lynn, Norfolk, England", icon: MapPin },
    { label: 'Nationality', value: 'British', icon: Flag },
    { label: 'Height', value: '6 ft 1 in (1.85 m)', icon: Ruler },
    { label: 'Driver Number', value: '63', icon: Award },
    { label: 'Formula One Debut', value: '2019 Australian Grand Prix', icon: Eye },
    { label: 'Current Team', value: 'Mercedes-AMG Petronas F1 Team', icon: Award },
    { label: 'Previous Team', value: 'Williams Racing', icon: Award },
  ];

  return (
    <section id="about" className="py-24 relative z-10 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-display text-[#00A19B] tracking-[0.2em] text-xs uppercase font-bold">
            BIOGRAPHY
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl mt-2 tracking-tight">
            ABOUT <span className="text-[#E2E8F0] text-glow-silver">GEORGE</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Driver Portrait Placeholder replaced with Interactive Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="relative group w-full max-w-[400px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-blue-950/20 border border-white/10 cursor-crosshair select-none bg-slate-900"
            >
              {/* Base Image: No Helmet */}
              <img
                src={russellNoHelmet}
                alt="George Russell"
                className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-102"
              />

              {/* Reveal Image: Helmet (clipped) */}
              <motion.img
                src={russellHelmet}
                alt="George Russell in Helmet"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ clipPath }}
              />

              {/* Glowing Scanner Ring follows cursor */}
              <motion.div
                className="absolute pointer-events-none rounded-full border-2 border-[#00A19B] shadow-[0_0_20px_#00A19B] mix-blend-screen"
                style={{
                  width: 220, // 2 * radius (110px)
                  height: 220,
                  left: springX,
                  top: springY,
                  x: '-50%',
                  y: '-50%',
                  scale: useTransform(springRadius, (r) => r / 110),
                  opacity: useTransform(springRadius, (r) => r / 110),
                }}
              />
            </div>
          </motion.div>

          {/* Biography details card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="font-display font-bold text-2xl mb-6 text-white tracking-wide border-b border-white/5 pb-4 flex items-center justify-between">
                <span>DRIVER PROFILE</span>
                <span className="text-[#00A19B] font-black text-3xl">#63</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                {profileDetails.map((detail, idx) => {
                  const Icon = detail.icon;
                  return (
                    <div key={idx} className="flex flex-col border-b border-white/5 pb-2">
                      <span className="text-slate-400 text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5 font-medium">
                        <Icon size={12} className="text-[#00A19B]" />
                        {detail.label}
                      </span>
                      <span className="text-white font-semibold text-sm sm:text-base tracking-wide">
                        {detail.value}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 text-slate-350 text-sm leading-relaxed border-t border-white/5 pt-6">
                <p>
                  George Russell has established himself as one of the grid's most formidable talents. Known for his exceptional speed over a single lap, precise race craft, and methodical engineering mindset, Russell represents the future of Mercedes-AMG Petronas. His meticulous presentation of himself both on and off track has earned him the respect of champions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
