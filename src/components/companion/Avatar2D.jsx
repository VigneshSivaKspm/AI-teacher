import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Avatar2D({ companionId = 'luna', state = 'idle', mood = 'neutral', name = 'Luna' }) {
  const [blink, setBlink] = useState(false);
  const [mouthPhase, setMouthPhase] = useState(0);

  // Natural eye blinking
  useEffect(() => {
    const id = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  // Synchronized speaking mouth animation
  useEffect(() => {
    if (state !== 'speaking') {
      setMouthPhase(0);
      return;
    }
    const id = setInterval(() => {
      setMouthPhase((p) => (p + 1) % 3);
    }, 170);
    return () => clearInterval(id);
  }, [state]);

  const isAlex = companionId === 'alex';
  const skinColor = isAlex ? '#f5cbb0' : '#f8d4bc';
  const hairColor = isAlex ? '#1e293b' : '#312e81';
  const shirtColor = isAlex ? '#2563eb' : '#6366f1';
  const accentRing = isAlex ? 'from-blue-500/35 to-indigo-500/35' : 'from-purple-500/35 to-indigo-500/35';

  const headTilt =
    state === 'listening' ? -4 : state === 'thinking' ? 5 : state === 'speaking' ? [0, -2, 2, 0] : [0, 1.2, 0];

  const getMouthPath = () => {
    if (state === 'speaking') {
      if (mouthPhase === 1) return 'M 54 74 Q 64 84 74 74 Q 64 78 54 74 Z';
      if (mouthPhase === 2) return 'M 56 75 Q 64 81 72 75';
      return 'M 55 74 Q 64 86 73 74 Q 64 70 55 74 Z';
    }
    if (mood === 'sad' || mood === 'stressed') return 'M 57 77 Q 64 74 71 77';
    if (mood === 'happy' || mood === 'excited') return 'M 54 72 Q 64 82 74 72';
    return 'M 56 74 Q 64 80 72 74';
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Listening / Speaking Ambient Pulse */}
      {(state === 'listening' || state === 'speaking') && (
        <motion.div
          animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: state === 'speaking' ? 1.1 : 1.6, repeat: Infinity }}
          className={`absolute w-44 h-44 rounded-full bg-gradient-to-tr ${accentRing} blur-md`}
        />
      )}

      {/* Thinking bubble indicator */}
      {state === 'thinking' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: [0, -4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="absolute -top-2 right-2 z-10 px-2.5 py-1.5 rounded-2xl bg-white/95 dark:bg-slate-800 shadow-lg border border-indigo-500/20 flex items-center gap-1"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.15s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:0.3s]" />
        </motion.div>
      )}

      <motion.div
        animate={{ scaleY: [1, 1.02, 1], y: [0, -2, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-40 h-40 rounded-full overflow-hidden shadow-2xl border-4 border-white/75 dark:border-slate-700/80 bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 dark:from-slate-800 dark:via-indigo-950 dark:to-purple-950"
      >
        <svg
          role="img"
          aria-label={`${name} AI Companion animated avatar (${state})`}
          viewBox="0 0 128 128"
          className="w-full h-full"
        >
          {/* Back hair for Luna */}
          {!isAlex && (
            <path
              d="M30 62 C30 28 46 18 64 18 C82 18 98 28 98 62 L101 102 C101 108 86 112 64 112 C42 112 27 108 27 102 Z"
              fill={hairColor}
            />
          )}

          {/* Shoulders & Shirt */}
          <path d="M22 128 C26 98 44 88 64 88 C84 88 102 98 106 128 Z" fill={shirtColor} />
          <path d="M53 88 L64 100 L75 88" fill="#ffffff" fillOpacity="0.25" />

          {/* Friendly waving hand during happy/speaking */}
          {(state === 'speaking' || mood === 'happy' || mood === 'excited') && (
            <motion.g
              animate={{ rotate: [0, 12, -8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ originX: '100px', originY: '108px' }}
            >
              <circle cx="103" cy="96" r="8" fill={skinColor} />
            </motion.g>
          )}

          {/* Animated Head */}
          <motion.g
            animate={{ rotate: headTilt }}
            transition={{
              duration: state === 'speaking' ? 1.4 : 2.6,
              repeat: state === 'speaking' || state === 'idle' ? Infinity : 0,
              ease: 'easeInOut'
            }}
            style={{ originX: '64px', originY: '62px' }}
          >
            {/* Neck */}
            <rect x="56" y="78" width="16" height="16" rx="6" fill={skinColor} />
            {/* Ears */}
            <circle cx="37" cy="60" r="6" fill={skinColor} />
            <circle cx="91" cy="60" r="6" fill={skinColor} />
            {/* Face */}
            <circle cx="64" cy="57" r="26" fill={skinColor} />
            {/* Soft blush */}
            <ellipse cx="47" cy="66" rx="4.5" ry="2.5" fill="#fb7185" fillOpacity="0.28" />
            <ellipse cx="81" cy="66" rx="4.5" ry="2.5" fill="#fb7185" fillOpacity="0.28" />

            {/* Front Hair */}
            {isAlex ? (
              <path
                d="M38 52 C38 30 52 22 66 22 C82 22 92 34 90 50 C82 40 72 37 61 38 C50 39 43 44 38 52 Z"
                fill={hairColor}
              />
            ) : (
              <path
                d="M38 52 C40 31 54 24 66 25 C80 26 89 35 90 52 C80 41 70 39 60 40 C51 41 44 45 38 52 Z"
                fill={hairColor}
              />
            )}

            {/* Eyebrows */}
            <path d="M48 48 Q53 45 58 48" stroke={hairColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M70 48 Q75 45 80 48" stroke={hairColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />

            {/* Eyes with natural blinking & thinking gaze */}
            <g transform={state === 'thinking' ? 'translate(1.5, -1.5)' : ''}>
              {blink ? (
                <>
                  <path d="M49 58 Q54 60 59 58" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <path d="M69 58 Q74 60 79 58" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </>
              ) : (
                <>
                  <circle cx="54" cy="57" r="3.8" fill="#0f172a" />
                  <circle cx="74" cy="57" r="3.8" fill="#0f172a" />
                  <circle cx="55.2" cy="55.6" r="1.3" fill="#ffffff" />
                  <circle cx="75.2" cy="55.6" r="1.3" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Mouth */}
            <path
              d={getMouthPath()}
              fill={state === 'speaking' ? '#be123c' : 'none'}
              stroke="#9f1239"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
