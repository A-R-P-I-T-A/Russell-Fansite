import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, ShieldCheck, Flame, Compass, Dumbbell, Award, Monitor } from 'lucide-react';

export const Interests = () => {
  const interestsList = [
    {
      title: 'Coffee Enthusiast',
      description: 'George is a self-proclaimed coffee perfectionist. He frequently documents his passion for brewing and drinking specialty coffee, stating that discovering local espresso bars around the world is one of his favorite race weekend rituals. He is known to enjoy a classic Flat White.',
      icon: Coffee
    },
    {
      title: 'Fitness & Squash',
      description: 'Physical preparation is paramount for Russell. He spends hours cycling, running, and in the gym. Outside of core F1 training, he is an avid squash player, often engaging in highly competitive matches with his trainer and friends to build reaction speeds and stamina.',
      icon: Dumbbell
    },
    {
      title: 'Sim Racing & Gaming',
      description: 'During the 2020 lockdowns, George dominated the F1 Virtual Grand Prix series, winning the unofficial title. He continues to use sim racing as both a training tool and a competitive hobby, analyzing telemetry data to refine his real-world driving lines.',
      icon: Monitor
    },
    {
      title: 'Travel & Winter Sports',
      description: 'While racing keeps him on the road constantly, during the off-season George loves traveling to Mallorca, Spain for summer cycling and heading to the Alps for winter skiing. He finds the physical demands of downhill skiing a great way to disconnect.',
      icon: Compass
    },
    {
      title: 'Fashion & Partnerships',
      description: 'Off-track, George has built a profile as a style icon, appearing in campaigns for Mercedes-sponsor Tommy Hilfiger and sporting bespoke premium apparel. He values clean, classic British style with a modern, high-end twist.',
      icon: Flame
    },
    {
      title: 'The PowerPoint Mindset',
      description: 'Known for his analytical approach, George famously prepared a PowerPoint presentation to convince Williams team principal Claire Williams to sign him for 2019. He applies this same meticulous, detail-oriented approach to race debriefs and setup analyses.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="interests" className="py-24 relative z-10 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-display text-[#00A19B] tracking-[0.2em] text-xs uppercase font-bold">
            LIFE OFF TRACK
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl mt-2 tracking-tight">
            INTERESTS & <span className="text-[#E2E8F0] text-glow-silver">PASSIONS</span>
          </h2>
        </motion.div>

        {/* Video Player replacing Purple Placeholder */}
        <div className="relative w-full max-h-[350px] aspect-[16/6] rounded-2xl overflow-hidden shadow-xl border border-white/10 mb-12 bg-slate-900">
          <video
            src="/videos/purple.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover pointer-events-none"
          />
          {/* Subtle overlay gradient to blend with the theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-brand-dark/20 pointer-events-none" />
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interestsList.map((interest, idx) => {
            const Icon = interest.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden"
              >
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#00A19B]/5 rounded-full pointer-events-none" />
                <div className="p-3 bg-slate-900 border border-white/5 text-[#00A19B] rounded-lg w-fit mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2 tracking-wide uppercase">
                  {interest.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {interest.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
