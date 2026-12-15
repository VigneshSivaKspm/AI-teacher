import { Link } from 'react-router-dom';
import {
  Bookmark,
  ClipboardList,
  Flame,
  GraduationCap,
  HeartHandshake,
  PlayCircle,
  Sparkles,
  Target,
  Trophy
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLessonById } from '../services/lessonService';
import { getTimeGreeting, t } from '../utils/i18n';
import { SkeletonCard } from '../components/common/SkeletonCard';

export default function Home() {
  const { profile, settings, metrics, recommendations, lessonProgress, dataLoaded } = useApp();
  const lang = profile.language || 'en';
  const companionName =
    settings.companionSettings?.selected === 'arjun'
      ? settings.companionSettings?.arjunName || 'Arjun'
      : settings.companionSettings?.ananyaName || 'Ananya';

  const latest = lessonProgress.find((p) => !p.completed) || lessonProgress[0] || null;
  const latestLesson = latest ? getLessonById(latest.lessonId) : null;
  const resume = latestLesson || getLessonById('photosynthesis');

  const goalMinutes = Math.max(5, Number(settings.dailyGoalMinutes || 20));
  const goalPct = Math.min(100, Math.round((metrics.todayMinutes / goalMinutes) * 100));

  const stats = [
    { label: 'Streak', value: `${metrics.streak} ${t(lang, 'days')}`, icon: Flame, tone: 'text-amber-600' },
    {
      label: 'Avg score',
      value: metrics.totalTestsCompleted > 0 ? `${metrics.avgScore}%` : '—',
      icon: Trophy,
      tone: 'text-indigo-600'
    },
    { label: 'Today', value: `${metrics.todayMinutes}/${goalMinutes}m`, icon: Target, tone: 'text-emerald-600' }
  ];

  const tiles = [
    { to: '/teacher', title: t(lang, 'aiTeacherTitle'), note: 'Ask a question', icon: GraduationCap, tone: 'bg-indigo-50 text-indigo-600' },
    { to: '/companion', title: companionName, note: 'Check in and chat', icon: HeartHandshake, tone: 'bg-purple-50 text-purple-600' },
    { to: '/test', title: 'Practice test', note: 'Quiz yourself', icon: ClipboardList, tone: 'bg-emerald-50 text-emerald-600' },
    { to: '/saved', title: t(lang, 'savedLessons'), note: 'Review your notes', icon: Bookmark, tone: 'bg-amber-50 text-amber-600' }
  ];

  const recommendation = recommendations[0];

  return (
    <div className="h-full min-h-0 flex flex-col gap-3">
      <section className="shrink-0 rounded-2xl p-4 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
        <h2 className="text-lg font-semibold leading-snug truncate">
          {getTimeGreeting(lang)}, {profile.name || 'Learner'}!
        </h2>
        <div className="flex items-center justify-between text-xs mt-2 mb-1.5 text-indigo-100">
          <span>{t(lang, 'todayGoal')}</span>
          <span className="font-semibold text-white">{goalPct}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/25 overflow-hidden">
          <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${goalPct}%` }} />
        </div>
      </section>

      <section aria-label="Learning statistics" className="shrink-0 grid grid-cols-3 gap-2">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="rounded-2xl p-2.5 bg-white border border-slate-200 text-center">
            <div className={`flex items-center justify-center gap-1 text-[11px] font-medium ${tone}`}>
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </div>
            <p className="text-base font-bold text-slate-900 mt-0.5 truncate">{value}</p>
          </div>
        ))}
      </section>

      {!dataLoaded ? (
        <div className="shrink-0">
          <SkeletonCard lines={1} />
        </div>
      ) : (
        <Link
          to={`/classroom/${resume.id}`}
          className="shrink-0 flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400"
        >
          <PlayCircle className="w-9 h-9 text-indigo-600 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
              {latestLesson ? t(lang, 'continueLearning') : 'Start here'}
            </span>
            <span className="block text-sm font-semibold text-slate-900 truncate">{resume.title}</span>
            <span className="block text-[11px] text-slate-500 truncate">
              {resume.subject} •{' '}
              {latestLesson
                ? `${latest.completedSteps?.length || 0}/${resume.steps.length} steps`
                : `${resume.durationMinutes} min`}
            </span>
          </span>
        </Link>
      )}

      <section aria-label="Quick actions" className="flex-1 min-h-32 grid grid-cols-2 auto-rows-fr gap-2 max-h-72">
        {tiles.map(({ to, title, note, icon: Icon, tone }) => (
          <Link
            key={to}
            to={to}
            className="min-h-0 overflow-hidden flex flex-col justify-center gap-1.5 px-3 py-2 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400"
          >
            <span className={`shrink-0 flex items-center justify-center size-9 rounded-xl short:hidden ${tone}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-slate-900 leading-tight truncate">{title}</span>
            <span className="text-[11px] text-slate-500 truncate">{note}</span>
          </Link>
        ))}
      </section>

      {recommendation && (
        <Link
          to={`/${recommendation.actionType === 'test' ? 'test' : 'classroom'}/${recommendation.lessonId}`}
          className="shrink-0 mt-auto flex items-center gap-3 p-3 rounded-2xl bg-purple-50 border border-purple-100 short:hidden"
        >
          <Sparkles className="w-5 h-5 text-purple-600 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-semibold text-purple-700 truncate">
              {recommendation.badge} • {recommendation.subject}
            </span>
            <span className="block text-xs font-semibold text-slate-900 truncate">{recommendation.title}</span>
          </span>
          <span className="shrink-0 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold">Start</span>
        </Link>
      )}
    </div>
  );
}
