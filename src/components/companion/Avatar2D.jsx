import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MOOD_OVERLAY = {
  happy: { glow: 'from-amber-400/20 to-indigo-500/10', scale: 1.015 },
  excited: { glow: 'from-rose-400/20 to-amber-400/15', scale: 1.02 },
  calm: { glow: 'from-sky-400/15 to-emerald-400/10', scale: 1.0 },
  neutral: { glow: 'from-indigo-500/10 to-purple-500/10', scale: 1.0 },
  tired: { glow: 'from-indigo-900/30 to-slate-900/30', scale: 0.99 },
  stressed: { glow: 'from-purple-900/25 to-slate-900/25', scale: 1.0 },
  sad: { glow: 'from-blue-900/30 to-slate-900/30', scale: 0.995 }
};

export function Avatar2D({ companionId = 'ananya', state = 'idle', mood = 'neutral', name = 'Ananya' }) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const isArjun = companionId === 'arjun' || companionId === 'alex';
  const imgSrc = isArjun ? '/lumina/arjun.webp' : '/lumina/ananya.webp';
  const moodStyle = MOOD_OVERLAY[mood] || MOOD_OVERLAY.neutral;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-slate-900 select-none">
      {/* Subtle Breathing & Listening Tilt */}
      <motion.div
        animate={{
          scale: state === 'speaking' ? [1.02, 1.04, 1.02] : [moodStyle.scale, moodStyle.scale + 0.012, moodStyle.scale],
          rotate: state === 'listening' ? 1.5 : state === 'thinking' ? -2 : 0,
          y: state === 'speaking' ? [0, -2, 0] : [0, -1.5, 0]
        }}
        transition={{ duration: state === 'speaking' ? 1.2 : 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full"
      >
        <img
          src={imgSrc}
          alt={`${name} AI Companion (${state})`}
          className="w-full h-full object-cover object-[50%_22%]"
        />

        {/* Atmospheric emotional tint */}
        <div className={`absolute inset-0 bg-gradient-to-t ${moodStyle.glow} pointer-events-none transition-colors duration-500`} />

        {/* Subtle blink vignette pulse for alive feel when WebGL is unavailable */}
        {blink && (
          <div className="absolute inset-x-0 top-[24%] h-[12%] bg-black/15 blur-md pointer-events-none transition-opacity" />
        )}
      </motion.div>

      {/* Listening / Speaking Ring */}
      {(state === 'listening' || state === 'speaking') && (
        <motion.div
          animate={{ opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 1.3, repeat: Infinity }}
          className="absolute inset-0 ring-2 ring-inset ring-indigo-400/60 pointer-events-none"
        />
      )}
    </div>
  );
}
