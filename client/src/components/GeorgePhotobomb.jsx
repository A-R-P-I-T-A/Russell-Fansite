import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const directions = {
  'left-to-right': {
    initial: { x: '-100vw', y: '0%', scale: 0.6, rotate: -5, filter: 'blur(0px)' },
    animate: {
      x: ['-100vw', '0vw', '100vw'],
      y: ['0%', '0%', '0%'],
      scale: [0.6, 1.4, 0.8],
      filter: ['blur(0px)', 'blur(4px)', 'blur(0px)'],
    }
  },
  'right-to-left': {
    initial: { x: '100vw', y: '0%', scale: 0.6, rotate: 5, filter: 'blur(0px)' },
    animate: {
      x: ['100vw', '0vw', '-100vw'],
      y: ['0%', '0%', '0%'],
      scale: [0.6, 1.4, 0.8],
      filter: ['blur(0px)', 'blur(5px)', 'blur(0px)'],
    }
  },
  'top-to-bottom': {
    initial: { x: '0%', y: '-100vh', scale: 0.6, rotate: -3, filter: 'blur(0px)' },
    animate: {
      x: ['0%', '0%', '0%'],
      y: ['-100vh', '0vh', '100vh'],
      scale: [0.6, 1.4, 0.8],
      filter: ['blur(0px)', 'blur(5px)', 'blur(0px)'],
    }
  },
  'bottom-to-top': {
    initial: { x: '0%', y: '100vh', scale: 0.6, rotate: 3, filter: 'blur(0px)' },
    animate: {
      x: ['0%', '0%', '0%'],
      y: ['100vh', '0vh', '-100vh'],
      scale: [0.6, 1.4, 0.8],
      filter: ['blur(0px)', 'blur(5px)', 'blur(0px)'],
    }
  }
};

export const GeorgePhotobomb = () => {
  const [active, setActive] = useState(false);
  const [direction, setDirection] = useState('left-to-right');
  const [duration, setDuration] = useState(1); // default fallback

  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const isPendingPlayRef = useRef(false);
  const isMountedRef = useRef(true);

  const directionList = ['left-to-right', 'right-to-left', 'top-to-bottom', 'bottom-to-top'];

  const scheduleNextPhotobomb = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!isMountedRef.current) return;

    // Random duration between 45 and 120 seconds
    const delay = Math.floor(Math.random() * (120 - 45 + 1) + 45) * 1000;
    console.log(`[Easter Egg] Next photobomb in ${(delay / 1000).toFixed(1)} seconds.`);

    timerRef.current = setTimeout(() => {
      triggerPhotobomb();
    }, delay);
  };

  const triggerPhotobomb = () => {
    if (!isMountedRef.current) return;

    // Choose random direction
    const randomDir = directionList[Math.floor(Math.random() * directionList.length)];
    setDirection(randomDir);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .then(() => {
          isPendingPlayRef.current = false;
        })
        .catch((err) => {
          console.warn('[Easter Egg] Autoplay blocked by browser. Queued for next user interaction.', err.message);
          isPendingPlayRef.current = true;
        });
    }
  };

  const handleUserInteraction = () => {
    if (isPendingPlayRef.current && audioRef.current) {
      console.log('[Easter Egg] Autoplay trigger active on user interaction.');
      isPendingPlayRef.current = false;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(err => {
        console.error('[Easter Egg] Playback failed after user interaction:', err);
      });
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && isMountedRef.current) {
      setDuration(audioRef.current.duration || 1);
      console.log(`[Easter Egg] Loaded audio metadata. Duration: ${audioRef.current.duration}s`);
    }
  };

  const handleAudioPlay = () => {
    if (isMountedRef.current) {
      setActive(true);
    }
  };

  const handleAudioEnded = () => {
    if (isMountedRef.current) {
      setActive(false);
      scheduleNextPhotobomb();
    }
  };

  const handleAudioError = (e) => {
    console.error('[Easter Egg] Audio load error:', e);
    if (isMountedRef.current) {
      setActive(false);
      scheduleNextPhotobomb();
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    scheduleNextPhotobomb();

    window.addEventListener('click', handleUserInteraction);
    window.addEventListener('keydown', handleUserInteraction);
    window.addEventListener('touchstart', handleUserInteraction);

    return () => {
      isMountedRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const animationVariant = directions[direction];

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/rollaudio.aac"
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={handleAudioPlay}
        onEnded={handleAudioEnded}
        onPause={() => {
          if (isMountedRef.current) setActive(false);
        }}
        onError={handleAudioError}
        preload="auto"
      />

      <AnimatePresence>
        {active && (
          <motion.div
            initial={animationVariant.initial}
            animate={animationVariant.animate}
            exit={animationVariant.initial}
            transition={{
              duration: duration,
              ease: 'easeInOut',
            }}
            className="fixed inset-0 pointer-events-none select-none z-[9999] flex items-center justify-center overflow-hidden"
          >
            <div className="w-[45vw] sm:w-[30vw] md:w-[20vw] aspect-[3/4]">
              <img
                src="/photos/rollpic.jpeg"
                alt="George Russell Photobomb"
                className="w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_15px_30px_rgba(0,161,155,0.45)]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
