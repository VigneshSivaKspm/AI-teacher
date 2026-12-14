import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, BookCheck, Clock, Flame, TrendingDown, TrendingUp, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHARTS, ProgressCharts } from '../components/charts/ProgressCharts';
import { Segmented } from '../components/common/Segmented';
import { PagedList } from '../components/common/PagedList';
import { formatDuration, formatShortDate } from '../utils/formatters';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'charts', label: 'Charts' },
  { id: 'tips', label: 'For you' },
  { id: 'history', label: 'History' }
];

export default function Progress() {
  const { metrics, testResults, recommendations } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [chart, setChart] = useState(CHARTS[0].id);
  const [page, setPage] = useState(0);

  const tested = metrics.totalTestsCompleted > 0;
  const kpis = [
    { label: 'Lessons done', value: metrics.totalLessonsCompleted, icon: BookCheck, tone: 'text-indigo-500' },
    { label: 'Tests done', value: metrics.totalTestsCompleted, icon: Award, tone: 'text-blue-500' },
    { label: 'Avg score', value: tested ? `${metrics.avgScore}%` : '—', icon: Trophy, tone: 'text-purple-500' },
    { label: 'Best score', value: tested ? `${metrics.highestScore}%` : '—', icon: TrendingUp, tone: 'text-emerald-500' },
    { label: 'Study time', value: formatDuration(metrics.totalStudySeconds), icon: Clock, tone: 'text-cyan-500' },
    { label: 'Streak', value: `${metrics.streak}d`, icon: Flame, tone: 'text-amber-500' }
  ];

  const subjectCards = [
    {
      title: 'Strong (75%+)',
      icon: TrendingUp,
      heading: 'text-emerald-600',
      chip: 'bg-emerald-500/15 text-emerald-700',
      subjects: metrics.strongSubjects,
      empty: 'Score 75%+ on tests to unlock strong subjects.'
    },
    {
      title: 'Focus (<60%)',
      icon: TrendingDown,
      heading: 'text-amber-600',
      chip: 'bg-amber-500/15 text-amber-700',
      subjects: metrics.weakSubjects,
      empty: 'No weak subjects flagged right now.'
    }
  ];

  return (
    <div className="h-full min-h-0 flex flex-col gap-3">
      <Segmented label="Progress views" options={TABS} value={tab} onChange={setTab} />

      {tab === 'overview' && (
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3">
          <section className="shrink-0 grow-[3] grid grid-cols-2 auto-rows-fr gap-2 max-h-96">
            {kpis.map(({ label, value, icon: Icon, tone }) => (
              <div key={label} className="rounded-2xl px-3 py-2 bg-white border border-slate-200 flex flex-col items-center justify-center text-center">
                <div className={`flex items-center gap-1.5 text-xs font-semibold ${tone}`}>
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </div>
                <p className="text-xl font-bold text-slate-900 mt-0.5">{value}</p>
              </div>
            ))}
          </section>

          <section className="shrink-0 grow grid grid-cols-2 gap-2 max-h-44">
            {subjectCards.map(({ title, icon: Icon, heading, chip, subjects, empty }) => (
              <div key={title} className="rounded-2xl p-3 bg-white border border-slate-200 flex flex-col items-center justify-center text-center">
                <h2 className={`text-xs font-bold flex items-center gap-1.5 mb-1.5 ${heading}`}>
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {title}
                </h2>
                {subjects.length === 0 ? (
                  <p className="text-[11px] text-slate-500">{empty}</p>
                ) : (
                  <div className="flex flex-wrap justify-center gap-1">
                    {subjects.map((s) => (
                      <span key={s} className={`text-[11px] font-semibold px-2 py-0.5 rounded-lg ${chip}`}>
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        </div>
      )}

      {tab === 'charts' && (
        <>
          <div className="chip-row">
            {CHARTS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={chart === id}
                onClick={() => setChart(id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold ${
                  chart === id ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <ProgressCharts chart={chart} testResults={testResults} metrics={metrics} />
        </>
      )}

      {tab === 'tips' && (
        <div className="flex-1 min-h-0 overflow-y-auto space-y-2">
          {recommendations.map((rec) => (
            <div key={rec.id} className="p-3 rounded-2xl bg-white border border-slate-200 flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase text-indigo-600">
                  {rec.badge} • {rec.subject}
                </span>
                <h2 className="text-xs font-bold text-slate-900 truncate">{rec.title}</h2>
                <p className="text-[11px] text-slate-600 line-clamp-2">{rec.reason}</p>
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
        </div>
      )}

      {tab === 'history' &&
        (testResults.length === 0 ? (
          <p className="flex-1 flex items-center justify-center text-center text-sm text-slate-500 px-6">
            Your test history appears here after your first test.
          </p>
        ) : (
          <PagedList
            items={testResults}
            page={page}
            onPageChange={setPage}
            renderItem={(res) => (
              <button
                type="button"
                onClick={() => navigate(`/results/${res.id}`)}
                className="size-full text-left px-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900 truncate">{res.lessonTitle}</span>
                  <span className="block text-[11px] text-slate-500 truncate">
                    {res.subject} • {res.obtainedMarks}/{res.totalMarks} • {formatShortDate(res.completedAt)}
                  </span>
                </span>
                <span className="text-sm font-bold text-indigo-600 shrink-0">{res.percentage}%</span>
              </button>
            )}
          />
        ))}
    </div>
  );
}
