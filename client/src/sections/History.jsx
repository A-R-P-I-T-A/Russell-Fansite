import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Award, Star } from 'lucide-react';

export const History = () => {
  const timelineEvents = [
    {
      year: '2006 - 2013',
      title: 'Karting Dominance',
      subtitle: 'Starting the Journey',
      description: 'George starts karting at age 8. He goes on to win the MSA Cadet Championship, British Open Championship, Kartmasters British GP, and successive CIK-FIA European Championship titles in KF3 (2012, 2013).',
      icon: Trophy,
    },
    {
      year: '2014',
      title: 'BRDC Formula 4 Champion',
      subtitle: 'Car Racing Debut',
      description: 'Progresses to single-seaters and wins the BRDC Formula 4 Championship on his first attempt with Lanan Racing. He is awarded the prestigious McLaren Autosport BRDC Award.',
      icon: Award,
    },
    {
      year: '2015 - 2016',
      title: 'Formula 3 Progression',
      subtitle: 'Testing the Waters',
      description: 'Competes in the FIA Formula 3 European Championship, claiming race wins and finishing 6th in 2015 and 3rd in 2016, proving his speed against elite international talent.',
      icon: Star,
    },
    {
      year: '2017',
      title: 'GP3 Champion & Mercedes Junior',
      subtitle: 'Fast-Track to F1',
      description: 'Officially joins the Mercedes-AMG Junior Programme. Moves to GP3 with ART Grand Prix and secures the championship with four wins, three poles, and five podiums.',
      icon: Trophy,
    },
    {
      year: '2018',
      title: 'FIA Formula 2 Champion',
      subtitle: 'Ultimate Feeder Series',
      description: 'Steps up to Formula 2 with ART Grand Prix. Secures the world title in a highly competitive grid, beating rivals Lando Norris and Alex Albon with 7 race wins.',
      icon: Trophy,
    },
    {
      year: '2019 - 2020',
      title: 'F1 Debut & Sakhir GP Masterclass',
      subtitle: 'Williams Racing & Mercedes Cameo',
      description: 'Signs with Williams Racing, making his F1 debut at the 2019 Australian Grand Prix. In late 2020, he stands in for Lewis Hamilton at Mercedes for the Sakhir GP, qualifying 2nd, leading most of the race, but finishing 9th due to team tire errors and a late puncture.',
      icon: Award,
    },
    {
      year: '2021',
      title: 'First Williams Points & Spa Podium',
      subtitle: 'Mr. Saturday Earns His Wings',
      description: 'Drives exceptionally in wet conditions to qualify 2nd at the Belgian GP, securing his first F1 podium. He scores his first points for Williams at Hungary and finishes the season on a high.',
      icon: Award,
    },
    {
      year: '2022',
      title: 'Mercedes Seat, Pole Position & First F1 Win',
      subtitle: 'Joining the Silver Arrows',
      description: 'Promoted to Mercedes-AMG Petronas F1 Team alongside Lewis Hamilton. Claims his first pole position at the Hungarian GP and wins the Brazilian Grand Prix (Sprint and main race), finishing 4th in the overall championship.',
      icon: Trophy,
    },
    {
      year: '2024 - 2025',
      title: 'Austrian GP Victory & Leadership',
      subtitle: 'Solidifying His Place',
      description: 'Russell wins the 2024 Austrian Grand Prix and follows up in the 2025 season with 2 victories and 9 podium finishes, guiding Mercedes in a transition era to finish 4th in the standings.',
      icon: Trophy,
    },
    {
      year: '2026',
      title: 'Championship Title Challenger',
      subtitle: 'The Present Day',
      description: 'Locked in a fierce teammate battle for the World Championship, Russell wins in Australia and Austria, accumulating 131 points and sitting 2nd in the standings as Mercedes leads the charge.',
      icon: Star,
    },
  ];

  return (
    <section id="history" className="py-24 relative z-10 border-b border-white/5 bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-display text-[#00A19B] tracking-[0.2em] text-xs uppercase font-bold">
            CAREER ROADMAP
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl mt-2 tracking-tight">
            MOTORSPORT <span className="text-[#E2E8F0] text-glow-silver">JOURNEY</span>
          </h2>
        </motion.div>

        {/* Navy Image Placeholder populated with actual video */}
        <div className="relative group w-full max-h-[350px] aspect-[16/6] rounded-2xl overflow-hidden shadow-xl border border-white/10 mb-20 bg-slate-900">
          <video
            src="/videos/navyplaceholder.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-brand-dark/20 pointer-events-none" />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-slate-800/80 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-[1px] md:before:bg-slate-800/80 max-w-5xl mx-auto">
          {timelineEvents.map((event, idx) => {
            const Icon = event.icon;
            const isLeft = idx % 2 === 0;

            return (
              <div key={idx} className="relative mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-center w-full">
                
                {/* Node circle */}
                <div className="absolute -left-[6px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 bg-brand-dark border-2 border-[#00A19B] rounded-full z-20 shadow-[0_0_8px_#00A19B]" />

                {/* Left space/card */}
                <div className={`w-full md:w-[45%] pl-6 md:pl-0 ${isLeft ? 'md:text-right md:order-1' : 'md:order-2'}`}>
                  {isLeft && (
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.5 }}
                      className="glass-card rounded-2xl p-6 bg-slate-900/40 relative"
                    >
                      <span className="font-display text-[#00A19B] font-black text-sm tracking-wide block mb-1">
                        {event.year}
                      </span>
                      <h3 className="font-display font-bold text-lg text-white mb-1 uppercase tracking-wide">
                        {event.title}
                      </h3>
                      <h4 className="text-slate-400 text-xs font-semibold mb-3 tracking-wide italic">
                        {event.subtitle}
                      </h4>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Center Spacer for MD views */}
                <div className="hidden md:block w-[10%] order-3 text-center">
                  <div className="p-2 bg-slate-900 border border-slate-700/60 text-[#00A19B] rounded-full inline-flex">
                    <Icon size={16} />
                  </div>
                </div>

                {/* Right space/card */}
                <div className={`w-full md:w-[45%] pl-6 md:pl-0 ${isLeft ? 'md:order-2' : 'md:text-left md:order-1'}`}>
                  {!isLeft && (
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.5 }}
                      className="glass-card rounded-2xl p-6 bg-slate-900/40 relative"
                    >
                      <span className="font-display text-[#00A19B] font-black text-sm tracking-wide block mb-1">
                        {event.year}
                      </span>
                      <h3 className="font-display font-bold text-lg text-white mb-1 uppercase tracking-wide">
                        {event.title}
                      </h3>
                      <h4 className="text-slate-400 text-xs font-semibold mb-3 tracking-wide italic">
                        {event.subtitle}
                      </h4>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </motion.div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
