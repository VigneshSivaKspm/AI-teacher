import { NavLink, useLocation } from 'react-router-dom';
import { BarChart3, GraduationCap, HeartHandshake, Home, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { t } from '../../utils/i18n';

export function BottomNav() {
  const { profile } = useApp();
  const location = useLocation();
  const lang = profile.language || 'en';

  const items = [
    { to: '/', label: t(lang, 'navHome'), icon: Home, match: ['/'] },
    { to: '/teacher', label: t(lang, 'navTeacher'), icon: GraduationCap, match: ['/teacher', '/classroom', '/saved', '/test', '/results'] },
    { to: '/progress', label: t(lang, 'navProgress'), icon: BarChart3, match: ['/progress'] },
    { to: '/companion', label: t(lang, 'navCompanion'), icon: HeartHandshake, match: ['/companion'] },
    { to: '/profile', label: t(lang, 'navProfile'), icon: User, match: ['/profile'] }
  ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="fixed bottom-0 inset-x-0 z-40 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto w-full max-w-lg bg-white/92 backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] pb-safe px-1 pt-1.5">
        <ul className="grid grid-cols-5 gap-0.5 items-center m-0 p-0 list-none">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : item.match.some((prefix) => location.pathname.startsWith(prefix));

            return (
              <li key={item.to} className="min-w-0">
                <NavLink
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 py-1.5 px-0 rounded-2xl text-[11px] tracking-tight font-medium transition-colors min-h-[48px] ${
                    isActive
                      ? 'text-indigo-600'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="bottom-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0.5 inset-y-0 rounded-2xl bg-indigo-50 -z-10"
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-full leading-tight">{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
