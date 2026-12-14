import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Flame,
  GraduationCap,
  HeartHandshake,
  PlayCircle,
  Sparkles,
  Target,
  Trophy
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getLessonById } from '../services/lessonService';
import { getTimeGreeting, t } from '../utils/i18n';
import { BRAND } from '../utils/brand';
import { InstallBanner } from '../components/pwa/InstallBanner';
import { OfflineIndicator } from '../components/pwa/OfflineIndicator';
import { SkeletonCard } from '../components/common/SkeletonCard';

export default function Home() {
  const { profile, settings, metrics, recommendations, lessonProgress, dataLoaded } = useApp();
  const navigate = useNavigate();
  const lang = profile.language || 'en';
  const greeting = getTimeGreeting(lang);
  const displayName = profile.name || 'Learner';
  const companionName =
    settings.companionSettings?.selected === 'alex'
      ? settings.companionSettings?.alexName || 'Alex'
      : settings.companionSettings?.lunaName || 'Luna';

  const latestInProgress = lessonProgress.find((p) => !p.completed) || lessonProgress[0] || null;
  const continueLesson = latestInProgress ? getLessonById(latestInProgress.lessonId) : null;

  const recentLessons = lessonProgress
    .slice(0, 4)
    .map((p) => ({ progress: p, lesson: getLessonById(p.lessonId) }))
    .filter((entry) => Boolean(entry.lesson));

  const goalMinutes = Math.max(5, Number(settings.dailyGoalMinutes || 20));
  const goalPct = Math.min(100, Math.round((metrics.todayMinutes / goalMinutes) * 100));

  return (
    <div className="space-y-4">
      <OfflineIndicator />
      <InstallBanner />

      {/* Personalized Greeting Header */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-indigo-600">{BRAND.appName}</p>
            <h1 className="text-xl font-bold leading-snug mt-0.5 text-slate-900">
              {greeting}, {displayName}!
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Ready to learn something exciting or check in with {companionName}?
            </p>
          </div>
          <Link
            to="/saved"
            aria-label={t(lang, 'savedLessons')}
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Two prominent action buttons */}
        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => navigate('/teacher')}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-2xl bg-indigo-600 text-white font-semibold text-[13px] leading-tight hover:bg-indigo-700 transition-colors"
          >
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(lang, 'startLearning')}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/companion')}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-2xl bg-indigo-50 text-indigo-700 font-semibold text-[13px] leading-tight hover:bg-indigo-100 transition-colors"
          >
            <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(lang, 'talkToCompanion')}</span>
          </button>
        </div>
      </motion.section>

      {/* Live Metrics Strip */}
      <section aria-label="Learning statistics" className="grid grid-cols-3 gap-2.5">
        <div className="rounded-3xl p-3 text-center bg-white border border-slate-200 shadow-sm">
          <div className="flex flex-col items-center gap-1 text-amber-600 text-xs font-medium">
            <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Streak</span>
          </div>
          <p className="text-lg font-extrabold text-slate-900 mt-1">
            {metrics.streak} <span className="text-xs font-medium text-slate-500">{t(lang, 'days')}</span>
          </p>
        </div>

        <div className="rounded-3xl p-3 text-center bg-white border border-slate-200 shadow-sm">
          <div className="flex flex-col items-center gap-1 text-indigo-600 text-xs font-medium">
            <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Avg Score</span>
          </div>
          <p className="text-lg font-extrabold text-slate-900 mt-1">
            {metrics.totalTestsCompleted > 0 ? `${metrics.avgScore}%` : '—'}
          </p>
        </div>

        <div className="rounded-3xl p-3 text-center bg-white border border-slate-200 shadow-sm">
          <div className="flex flex-col items-center gap-1 text-emerald-600 text-xs font-medium">
            <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Today</span>
          </div>
          <p className="text-lg font-extrabold text-slate-900 mt-1">
            {metrics.todayMinutes}
            <span className="text-xs font-medium text-slate-500">/{goalMinutes}m</span>
          </p>
        </div>
      </section>

      {/* Today's Learning Goal Bar */}
      <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-2">
        <div className="flex items-center justify-between text-xs">
          <h2 className="font-bold text-slate-900">{t(lang, 'todayGoal')}</h2>
          <span className="font-semibold text-indigo-600">
            {goalPct}% ({metrics.todayMinutes}/{goalMinutes} {t(lang, 'minutes')})
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      </section>

      {/* Dual Module Showcase Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          to="/teacher"
          className="group rounded-3xl p-4 bg-white border border-slate-200 shadow-sm hover:border-indigo-400 transition-all flex items-center gap-3"
        >
          <img
            src="/illustrations/hero-teacher.svg"
            alt="AI Teacher illustration"
            className="w-20 h-14 rounded-2xl object-cover shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600">
              {t(lang, 'aiTeacherTitle')}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
              {t(lang, 'aiTeacherSubtitle')}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        </Link>

        <Link
          to="/companion"
          className="group rounded-3xl p-4 bg-white border border-slate-200 shadow-sm hover:border-purple-400 transition-all flex items-center gap-3"
        >
          <img
            src="/illustrations/hero-companion.svg"
            alt="AI Companion illustration"
            className="w-20 h-14 rounded-2xl object-cover shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-purple-600">
              {companionName} • AI Companion
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
              {t(lang, 'aiCompanionSubtitle')}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        </Link>
      </section>

      {/* Continue Learning / Empty State */}
      {!dataLoaded ? (
        <SkeletonCard lines={2} />
      ) : (
        <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <PlayCircle className="w-4 h-4 text-indigo-600" aria-hidden="true" />
              {t(lang, 'continueLearning')}
            </h2>
            <Link to="/saved" className="text-xs font-semibold text-indigo-600 hover:underline">
              Saved Notes
            </Link>
          </div>

          {continueLesson ? (
            <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wide text-indigo-600">
                  {continueLesson.subject} • {latestInProgress.completedSteps?.length || 0}/{continueLesson.steps.length} steps
                </span>
                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {continueLesson.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/classroom/${continueLesson.id}`)}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
              >
                Resume
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50">
              <img src="/illustrations/empty-state.svg" alt="" className="w-16 h-12 rounded-xl shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900">
                  No lessons started yet
                </p>
                <p className="text-xs text-slate-500">
                  Try our flagship Photosynthesis interactive lesson with voice &amp; moving pointer!
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/classroom/photosynthesis')}
                className="shrink-0 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
              >
                Start
              </button>
            </div>
          )}
        </section>
      )}

      {/* Recent Lessons */}
      <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-blue-600" aria-hidden="true" />
          {t(lang, 'recentLessons')}
        </h2>
        {recentLessons.length === 0 ? (
          <p className="text-xs text-slate-500">
            Your recently studied lessons will appear here automatically once you open a classroom session.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {recentLessons.map(({ progress, lesson }) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => navigate(`/classroom/${lesson.id}`)}
                className="text-left p-3 rounded-2xl bg-slate-50 hover:bg-indigo-500/10 border border-slate-200/70 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase text-indigo-600">
                    {lesson.subject}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      progress.completed
                        ? 'bg-emerald-500/15 text-emerald-700'
                        : 'bg-amber-500/15 text-amber-700'
                    }`}
                  >
                    {progress.completed ? 'Completed' : 'In Progress'}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900 mt-1 truncate">
                  {lesson.title}
                </p>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Recommended Topics */}
      <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
          {t(lang, 'recommendedTopics')}
        </h2>
        <div className="space-y-2.5">
          {recommendations.slice(0, 3).map((rec) => (
            <div
              key={rec.id}
              className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-700 mb-1">
                  {rec.badge} • {rec.subject}
                </span>
                <h3 className="text-xs font-bold text-slate-900 truncate">{rec.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">{rec.reason}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate(rec.actionType === 'test' ? `/test/${rec.lessonId}` : `/classroom/${rec.lessonId}`)
                }
                className="shrink-0 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
              >
                Start
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
