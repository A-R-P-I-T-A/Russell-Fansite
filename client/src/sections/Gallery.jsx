import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Smile, Play, Pause } from 'lucide-react';

export const Gallery = () => {
  const photos = [
    {
      name: 'Red Placeholder',
      src: '/photos/redplaceholder.jpg',
      label: 'The 2020 Sakhir Grand Prix',
      description: 'Stepping in at the last minute to replace Lewis Hamilton (who tested positive for COVID-19), Russell was thrust into the championship-winning Mercedes. Despite driving a car not tailored for his physique—and famously wearing boots a size too small—he narrowly missed pole position by just 0.026 seconds. He dominated most of the race before a botched pit stop and a late puncture tragically cost him his first win, though it firmly established his credentials as a future star.'
    },
    {
      name: 'Emerald Placeholder',
      src: '/photos/emeraldplaceholder.jpg',
      label: 'The 2022 São Paulo Grand Prix',
      description: 'After a challenging first season with Mercedes under the new regulations, Russell delivered a flawless weekend at Interlagos. He won the Saturday Sprint race, securing pole position for the Grand Prix. Under immense pressure on Sunday, he drove a lights-to-flag victory to claim his maiden Formula 1 win, leading home a Mercedes 1–2 finish ahead of his teammate.'
    },
    {
      name: 'Blue Placeholder',
      src: '/photos/blueplaceholder.jpg',
      label: 'The 2024 British Grand Prix',
      description: 'Russell thrilled his home crowd at Silverstone by securing pole position in a spectacular qualifying session. In mixed and treacherous conditions, he led the early stages of the race before a water system issue forced his retirement. His sensational pole lap and race-leading pace at his home circuit remained one of the highlights of his career.'
    },
    {
      name: 'Silver Placeholder',
      src: '/photos/silverplaceholder.jpg',
      label: 'Formula 1 Debut',
      description: 'George Russell made his official Formula 1 race debut at the 2019 Australian Grand Prix on 17 March 2019, driving for Williams. He qualified 19th and finished 16th. Prior to his debut season, he also participated in FP1 for Force India during the 2017 Brazilian Grand Prix, gaining his first experience of an F1 race weekend.'
    },
    {
      name: 'Purple Placeholder',
      src: '/photos/purpleplaceholder.jpg',
      label: 'Gallery Placeholder 5 - Purple',
      description: 'George Russell displaying his premium lifestyle, representing Mercedes-AMG Petronas off-track.'
    },
    {
      name: 'Orange Placeholder',
      src: '/photos/orangeplaceholder.jpg',
      label: 'Gallery Placeholder 6 - Orange',
      description: 'Adrenaline and speed: George Russell on grid focus before a race starts.'
    },
  ];

  const memes = [
    { name: 'Yellow Meme Placeholder', src: '/videos/yellowplaceholder.mp4', label: 'George Russell PPT template' },
    { name: 'Pink Meme Placeholder', src: '/videos/pinkplaceholder.mp4', label: 'T-pose pose grid meme' },
    { name: 'Lime Meme Placeholder', src: '/videos/limeplaceholder.mp4', label: 'Sweating engineering meme' },
  ];

  return (
    <section id="gallery" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-display text-[#00A19B] tracking-[0.2em] text-xs uppercase font-bold">
            VISUAL ARCHIVE
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl mt-2 tracking-tight">
            MEDIA <span className="text-[#E2E8F0] text-glow-silver">PADDOCK</span>
          </h2>
        </motion.div>

        {/* Photos Grid */}
        <h3 className="font-display font-bold text-xl text-white mb-6 uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-3">
          <Image size={20} className="text-[#00A19B]" />
          <span>Gallery Portfolios</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-20">
          {photos.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="aspect-video sm:aspect-square rounded-2xl relative overflow-hidden group shadow-lg border border-white/10 cursor-pointer bg-slate-950"
            >
              {/* Media Image */}
              <img
                src={item.src}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 pointer-events-none"
              />

              {/* Dynamic Overlay details cards on Hover */}
              <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 pointer-events-none">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out"
                >
                  <h4 className="font-display font-bold text-sm sm:text-base text-[#00A19B] tracking-wide mb-2 uppercase">
                    {item.label}
                  </h4>
                  <p className="text-slate-300 text-[10px] sm:text-xs leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              </div>

              {/* Highlighting scanner lines */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-[#00A19B]/10 group-hover:bg-[#00A19B]/40 group-hover:animate-bounce pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Memes Grid */}
        <h3 className="font-display font-bold text-xl text-white mb-6 uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-3">
          <Smile size={20} className="text-[#00A19B]" />
          <span>F1 Memes Section</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {memes.map((item, idx) => {
            return (
              <MemeCard key={idx} item={item} index={idx} />
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* Self-contained Meme Video Player card to handle local react state triggers */
const MemeCard = ({ item, index }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error('[Memes] Video play error:', err));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={togglePlay}
      className="aspect-video rounded-2xl relative overflow-hidden group shadow-md border border-white/10 cursor-pointer bg-slate-900"
    >
      <video
        ref={videoRef}
        src={item.src}
        preload="metadata"
        playsInline
        controls={isPlaying}
        className="w-full h-full object-cover"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Play Overlay when paused */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-4 pointer-events-none"
          >
            <div className="p-3 bg-[#00A19B]/90 text-white rounded-full shadow-lg shadow-[#00A19B]/30 transform group-hover:scale-110 transition-transform duration-300">
              <Play size={20} fill="white" />
            </div>
            <span className="font-display font-bold text-xs uppercase text-slate-200 tracking-wider mt-3 select-none">
              {item.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
