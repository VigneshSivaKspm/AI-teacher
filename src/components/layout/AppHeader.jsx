import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTimeGreeting, t } from '../../utils/i18n';
import { BRAND } from '../../utils/brand';
import { headerButtonClass } from './HeaderSlot';

const TAB_PATHS = ['/', '/teacher', '/progress', '/companion', '/lessons'];

function useHeaderText(pathname) {
  const { profile, settings } = useApp();
  const lang = profile.language || 'en';
  const companion = settings.companionSettings || {};
  const companionName =
    companion.selected === 'arjun' ? companion.arjunName || 'Arjun' : companion.ananyaName || 'Ananya';
  const section = `/${pathname.split('/')[1] || ''}`;

  switch (section) {
    case '/teacher':
      return [t(lang, 'aiTeacherTitle'), 'Ask anything, learn step by step'];
    case '/progress':
      return [t(lang, 'navProgress'), 'Your scores and study time'];
    case '/companion':
      return [companionName, `AI Companion • ${companion.style || 'supportive'}`];
    case '/lessons':
      return [t(lang, 'navLessons'), 'Interactive lesson library'];
    case '/classroom':
      return ['Classroom', 'Interactive lesson'];
    case '/board':
      return ['Guided Lesson', 'Board, video and quiz'];
    case '/test':
      return ['Practice Test', 'Check what you know'];
    case '/results':
      return ['Test Results', 'Score and explanations'];
    case '/saved':
      return [t(lang, 'savedLessons'), 'Stored offline on this device'];
    case '/profile':
      return [t(lang, 'navProfile'), 'Account and settings'];
    default:
      return [BRAND.appName, `${getTimeGreeting(lang)}, ${profile.name || 'Learner'}`];
  }
}

export function AppHeader({ onOpenMenu, actionsRef }) {
  const { profile } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [title, subtitle] = useHeaderText(pathname);
  const isTab = TAB_PATHS.includes(pathname);

  const goBack = () => {
    // history.state.idx is React Router's position in the in-app history
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <header className="shrink-0 z-30 bg-white border-b border-slate-200/80 pt-[env(safe-area-inset-top,0px)]">
      <div className="h-14 flex items-center gap-1 px-2">
        {isTab ? (
          <button type="button" onClick={onOpenMenu} aria-label="Open menu" className={headerButtonClass}>
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : (
          <button type="button" onClick={goBack} aria-label="Go back" className={headerButtonClass}>
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="min-w-0 flex-1 px-1">
          <h1 className="text-base font-semibold text-slate-900 leading-tight truncate">{title}</h1>
          <p className="text-[11px] text-slate-500 leading-tight truncate first-letter:uppercase">{subtitle}</p>
        </div>

        <div ref={actionsRef} className="flex items-center shrink-0" />

        {isTab && (
          <Link to="/profile" aria-label="Profile and settings" className="shrink-0 p-1 rounded-full">
            <span className="flex items-center justify-center size-9 rounded-full overflow-hidden bg-indigo-600 text-base text-white ring-2 ring-indigo-100">
              {profile.avatarImage ? (
                <img src={profile.avatarImage} alt="" className="w-full h-full object-cover" />
              ) : (
                profile.avatar || '🎓'
              )}
            </span>
          </Link>
        )}
      </div>
    </header>
  );
}
