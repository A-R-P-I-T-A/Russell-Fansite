import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShieldAlert, Heart, Landmark } from 'lucide-react';

export const Family = () => {
  const members = [
    { role: 'Father', name: 'Steve Russell' },
    { role: 'Mother', name: 'Alison Russell' },
    { role: 'Older Brother', name: 'Benji Russell' },
    { role: 'Older Sister', name: 'Cara Russell' },
  ];

  return (
    <section id="family" className="py-24 relative z-10 border-b border-white/5 bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-display text-[#00A19B] tracking-[0.2em] text-xs uppercase font-bold">
            FOUNDATION
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl mt-2 tracking-tight">
            FAMILY & <span className="text-[#E2E8F0] text-glow-silver">SACRIFICES</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Narrative Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#00A19B]/5 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="font-display font-bold text-2xl mb-6 text-white tracking-wide border-b border-white/5 pb-4 flex items-center gap-2.5">
                <Heart size={22} className="text-[#00A19B]" />
                <span>The Road to Formula One</span>
              </h3>

              <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
                <p>
                  Before the glitz and glamour of modern Formula One grids, George Russell's career was forged in the cold, wet paddock areas of British and European karting. His ascent to the pinnacle of motorsport is not a tale of corporate sponsorship or astronomical wealth, but rather a story of relentless sacrifice, hard work, and the absolute devotion of his family.
                </p>
                <p>
                  His father, <strong>Steve Russell</strong>, who owned a small mobile phone accessory business, committed both his time and family savings to support George. Alongside George's mother, <strong>Alison</strong>, the family purchased a motorhome and spent their weekends traveling across the United Kingdom and Europe to karting tracks, sleeping inside the vehicle to save on hotel costs. Steve served as George's mechanic in those early days, tuning engines and adjusting tire pressures late into the night.
                </p>
                <p>
                  Further sacrifices came from George's siblings. His older brother, <strong>Benji</strong>, was himself a highly promising karting driver who had won championships. In order to channel the family's limited financial and emotional resources towards George's growing talent, Benji stepped back from his own competitive aspirations. Instead, he became George's driver coach, spotting lines, offering advice, and ensuring his younger brother succeeded. His sister, <strong>Cara</strong>, also shared in the family sacrifices, offering support during long, exhausting race weekends.
                </p>
                <p>
                  Without this closely knit support structure and their shared belief in his potential, the Mercedes-AMG driver would not be where he is today. Every victory on track remains a testament to the sacrifices of the Russell family.
                </p>
              </div>

              {/* Sacrifices tags */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 text-xs">
                <div className="flex items-start gap-2">
                  <Landmark className="text-[#00A19B] mt-0.5" size={16} />
                  <div>
                    <h4 className="text-white font-semibold uppercase tracking-wider">Financial Sacrifice</h4>
                    <p className="text-slate-400 mt-0.5">Self-funded business resources diverted to karting machinery and travel.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="text-[#00A19B] mt-0.5" size={16} />
                  <div>
                    <h4 className="text-white font-semibold uppercase tracking-wider">Brotherly Support</h4>
                    <p className="text-slate-400 mt-0.5">Benji Russell stepped down from karting to coach and mechanic for George.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Family Members and Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* DarkGreen Image Placeholder populated with actual image */}
            <div className="relative group w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="/photos/darkgreenplaceholder.jpg"
                alt="George Russell Family"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              <div className="absolute inset-0 border border-white/0 group-hover:border-[#00A19B]/30 transition-all duration-500 rounded-2xl pointer-events-none" />
            </div>

            {/* Family Members Grid */}
            <div className="grid grid-cols-2 gap-4">
              {members.map((member, idx) => (
                <div key={idx} className="glass-card rounded-xl p-4 flex flex-col justify-between border-l-2 border-l-[#00A19B] bg-slate-900/40">
                  <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold">
                    {member.role}
                  </span>
                  <span className="text-white font-bold text-sm sm:text-base mt-1">
                    {member.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
