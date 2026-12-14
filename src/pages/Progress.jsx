import { useNavigate } from 'react-router-dom';
import { Award, BookCheck, Clock, Flame, Sparkles, TrendingDown, TrendingUp, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProgressCharts } from '../components/charts/ProgressCharts';
import { formatDuration, formatShortDate } from '../utils/formatters';

export default function Progress() {
  const { metrics, testResults, recommendations } = useApp();
  const navigate = useNavigate();

  const kpis = [
    { label: 'Lessons Done', value: metrics.totalLessonsCompleted, icon: BookCheck, tone: 'text-indigo-500' },
    { label: 'Tests Done', value: metrics.totalTestsCompleted, icon: Award, tone: 'text-blue-500' },
    { label: 'Avg Score', value: metrics.totalTestsCompleted ? `${metrics.avgScore}%` : '—', icon: Trophy, tone: 'text-purple-500' },
    { label: 'Highest Score', value: metrics.totalTestsCompleted ? `${metrics.highestScore}%` : '—', icon: TrendingUp, tone: 'text-emerald-500' },
    { label: 'Study Time', value: formatDuration(metrics.totalStudySeconds), icon: Clock, tone: 'text-cyan-500' },
    { label: 'Streak', value: `${metrics.streak}d`, icon: Flame, tone: 'text-amber-500' }
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Learning Progress</h1>
        <p className="text-xs text-slate-500">
          Real analytics computed directly from your local study sessions and tests
        </p>
      </div>

      {/* KPI Grid */}
      <section className="grid grid-cols-2 xs:grid-cols-3 gap-2.5">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-3xl p-3.5 bg-white border border-slate-200 shadow-sm"
            >
              <div className={`flex items-center gap-1.5 text-xs font-semibold ${item.tone}`}>
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </div>
              <p className="text-lg font-extrabold text-slate-900 mt-1">{item.value}</p>
            </div>
          );
        })}
      </section>

      {/* Strong & Weak Subjects */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wide text-emerald-600 flex items-center gap-1.5 mb-2">
            <TrendingUp className="w-4 h-4" aria-hidden="true" />
            Strong Subjects (75%+)
          </h2>
          {metrics.strongSubjects.length === 0 ? (
            <p className="text-xs text-slate-500">Score 75%+ on tests to unlock strong subjects.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {metrics.strongSubjects.map((s) => (
                <span key={s} className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wide text-amber-600 flex items-center gap-1.5 mb-2">
            <TrendingDown className="w-4 h-4" aria-hidden="true" />
            Focus Needed (&lt;60%)
          </h2>
          {metrics.weakSubjects.length === 0 ? (
            <p className="text-xs text-slate-500">No weak subjects flagged right now.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {metrics.weakSubjects.map((s) => (
                <span key={s} className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-700">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Personalized Recommendations */}
      <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-2.5">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-purple-500" aria-hidden="true" />
          Personalized Study Recommendations
        </h2>
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase text-indigo-600">
                {rec.badge} • {rec.subject}
              </span>
              <h3 className="text-xs font-bold text-slate-900 truncate">{rec.title}</h3>
              <p className="text-xs text-slate-600 mt-0.5">{rec.reason}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate(rec.actionType === 'test' ? `/test/${rec.lessonId}` : `/classroom/${rec.lessonId}`)
              }
              className="shrink-0 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              Start
            </button>
          </div>
        ))}
      </section>

      {/* Recharts Visualizations */}
      <ProgressCharts testResults={testResults} metrics={metrics} />

      {/* Recent Test History */}
      {testResults.length > 0 && (
        <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900">Recent Tests</h2>
          <div className="space-y-2">
            {testResults.slice(0, 6).map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => navigate(`/results/${res.id}`)}
                className="w-full text-left p-3 rounded-2xl bg-slate-50 hover:bg-indigo-500/10 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{res.lessonTitle}</p>
                  <p className="text-xs text-slate-500">
                    {res.subject} • {res.obtainedMarks}/{res.totalMarks} • {formatShortDate(res.completedAt)}
                  </p>
                </div>
                <span className="text-sm font-extrabold text-indigo-600 shrink-0">
                  {res.percentage}%
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
