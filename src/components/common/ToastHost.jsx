import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ToastHost() {
  const { toasts } = useApp();

  return (
    <div
      aria-live="polite"
      className="fixed top-4 inset-x-0 z-50 flex flex-col items-center gap-2 pointer-events-none px-4 pt-safe"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            className="pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-900 text-xs font-medium shadow-xl max-w-xs"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 text-indigo-300 dark:text-indigo-600 shrink-0" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
