import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronRight, ClipboardList, Cpu, Settings, Smartphone, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { BRAND } from '../../utils/brand';
import { t } from '../../utils/i18n';
import { LocalAIModal } from '../teacher/LocalAIModal';

const itemClass =
  'w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 text-left';

export function AppDrawer({ open, onClose }) {
  const { profile, savedItems, localModelId, showToast } = useApp();
  const { canAutoInstall, isInstalled, promptInstall } = usePWAInstall();
  const [localAIOpen, setLocalAIOpen] = useState(false);
  const dialogRef = useRef(null);
  const lang = profile.language || 'en';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const links = [
    { to: '/saved', label: t(lang, 'savedLessons'), icon: Bookmark, badge: savedItems.length },
    { to: '/test', label: 'Practice Test', icon: ClipboardList },
    { to: '/profile', label: 'Profile & Settings', icon: Settings }
  ];

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-label="Main menu"
        onClose={onClose}
        onClick={(e) => {
          // A click that lands on the dialog element itself is on the backdrop
          if (e.target === e.currentTarget) onClose();
        }}
        className="app-drawer"
      >
        <div className="h-full flex flex-col bg-white text-slate-900">
          <div className="bg-indigo-600 text-white px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top,0px))]">
            <div className="flex items-start justify-between">
              <span className="flex items-center justify-center size-12 rounded-full overflow-hidden bg-white/20 text-2xl">
                {profile.avatarImage ? (
                  <img src={profile.avatarImage} alt="" className="w-full h-full object-cover" />
                ) : (
                  profile.avatar || '🎓'
                )}
              </span>
              <button type="button" onClick={onClose} aria-label="Close menu" className="p-2 -mr-2 rounded-xl hover:bg-white/15">
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 font-semibold truncate">{profile.name || 'Learner'}</p>
            <p className="text-xs text-indigo-100">{profile.educationLevel}</p>
          </div>

          <nav aria-label="Menu" className="flex-1 min-h-0 overflow-y-auto p-2 space-y-0.5">
            {links.map(({ to, label, icon: Icon, badge }) => (
              <Link key={to} to={to} onClick={onClose} className={itemClass}>
                <Icon className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
                <span className="flex-1 truncate">{label}</span>
                {badge ? (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    {badge}
                  </span>
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-300" aria-hidden="true" />
                )}
              </Link>
            ))}

            <button
              type="button"
              className={itemClass}
              onClick={() => {
                onClose();
                setLocalAIOpen(true);
              }}
            >
              <Cpu className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
              <span className="flex-1">On-device AI</span>
              <span className="text-[11px] text-slate-400">{localModelId ? 'On' : 'Off'}</span>
            </button>

            {!isInstalled && (
              <button
                type="button"
                className={itemClass}
                onClick={() => {
                  onClose();
                  if (canAutoInstall) promptInstall();
                  else showToast('Open the browser menu ⋮ and choose Install app or Add to Home screen');
                }}
              >
                <Smartphone className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
                <span className="flex-1">Install app</span>
              </button>
            )}
          </nav>

          <p className="px-4 py-3 border-t border-slate-200 text-[11px] text-slate-400">{BRAND.appName}</p>
        </div>
      </dialog>

      <LocalAIModal open={localAIOpen} onClose={() => setLocalAIOpen(false)} />
    </>
  );
}
