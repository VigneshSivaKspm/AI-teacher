import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Hand, MousePointer2 } from 'lucide-react';

export function TeachingPointer({ containerRef, targetRef, active, styleType = 'arrow', stepKey }) {
  const [coords, setCoords] = useState({ x: 8, y: 12, visible: false });

  useEffect(() => {
    const updatePosition = () => {
      const container = containerRef?.current;
      const target = targetRef?.current;
      if (!container || !target || !active) {
        setCoords((prev) => ({ ...prev, visible: false }));
        return;
      }

      const cRect = container.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();

      // Calculate position relative to container bounds (adapts automatically across screen widths)
      const relX = Math.max(2, Math.min(cRect.width - 28, tRect.left - cRect.left - 4));
      const relY = Math.max(4, tRect.top - cRect.top + 4);

      setCoords({ x: relX, y: relY, visible: true });
    };

    updatePosition();

    const container = containerRef?.current;
    let observer;
    if (typeof ResizeObserver !== 'undefined' && container) {
      observer = new ResizeObserver(updatePosition);
      observer.observe(container);
    }
    window.addEventListener('resize', updatePosition);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updatePosition);
    };
  }, [containerRef, targetRef, active, stepKey]);

  if (!coords.visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ x: coords.x, y: coords.y, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="pointer-events-none absolute top-0 left-0 z-20"
    >
      {styleType === 'glow' && (
        <div className="relative flex items-center justify-center w-6 h-6 -translate-x-2">
          <span className="absolute inset-0 rounded-full bg-indigo-500/45 animate-ping" />
          <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-500 shadow-[0_0_14px_rgba(99,102,241,0.9)] border border-white" />
        </div>
      )}

      {styleType === 'laser' && (
        <div className="relative flex items-center justify-center w-6 h-6 -translate-x-2">
          <span className="absolute inset-0 rounded-full bg-rose-500/40 animate-ping" />
          <span className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_16px_rgba(244,63,94,0.95)] ring-2 ring-rose-200" />
        </div>
      )}

      {styleType === 'hand' && (
        <div className="w-7 h-7 -translate-x-2 rounded-full bg-amber-400 text-slate-900 shadow-lg flex items-center justify-center border border-white">
          <Hand className="w-4 h-4 rotate-90" />
        </div>
      )}

      {(styleType === 'arrow' || !['glow', 'laser', 'hand'].includes(styleType)) && (
        <div className="w-7 h-7 -translate-x-2 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg flex items-center justify-center border-2 border-white dark:border-slate-900">
          <MousePointer2 className="w-3.5 h-3.5 rotate-90" />
        </div>
      )}
    </motion.div>
  );
}
