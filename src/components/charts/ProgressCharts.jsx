import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { formatShortDate } from '../../utils/formatters';

export function ProgressCharts({ testResults, metrics }) {
  const scoreTrend = [...testResults]
    .reverse()
    .slice(-12)
    .map((r, idx) => ({
      name: formatShortDate(r.completedAt) || `T${idx + 1}`,
      score: r.percentage || 0,
      title: r.lessonTitle
    }));

  const accuracyData = [
    { name: 'Correct', value: metrics.accuracySummary.correct, color: '#10b981' },
    { name: 'Incorrect', value: metrics.accuracySummary.incorrect, color: '#f43f5e' },
    { name: 'Unanswered', value: metrics.accuracySummary.unanswered, color: '#94a3b8' }
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-4">
      {/* 1. Weekly Learning Activity */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          Weekly Learning Activity (Minutes)
        </h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
          Calculated from your actual lesson &amp; quiz sessions over the last 7 days
        </p>
        <div className="w-full h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics.weeklyActivity} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  fontSize: '12px',
                  border: '1px solid rgba(99,102,241,0.3)'
                }}
              />
              <Bar dataKey="minutes" name="Minutes" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 2. Score Improvement Line Chart */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          Score Improvement Trend
        </h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
          Percentage scored across completed tests
        </p>
        {scoreTrend.length === 0 ? (
          <p className="text-xs text-slate-500 py-8 text-center">
            Complete your first test to plot score improvement over time.
          </p>
        ) : (
          <div className="w-full h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreTrend} margin={{ top: 6, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                  formatter={(v) => [`${v}%`, 'Score']}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#4f46e5' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* 3. Subject Performance Bar Chart */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          Subject Performance (%)
        </h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
          Average score grouped by subject
        </p>
        {metrics.subjectPerformance.length === 0 ? (
          <p className="text-xs text-slate-500 py-8 text-center">
            Take tests across subjects to compare your strongest and weakest areas.
          </p>
        ) : (
          <div className="w-full h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.subjectPerformance} margin={{ top: 6, right: 8, left: -20, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="subject" tick={{ fontSize: 10 }} interval={0} angle={-18} textAnchor="end" height={45} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Avg']} />
                <Bar dataKey="average" name="Average %" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* 4. Correct vs Incorrect Pie Chart */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          Answer Accuracy Breakdown
        </h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
          Correct vs incorrect vs unanswered questions
        </p>
        {accuracyData.length === 0 ? (
          <p className="text-xs text-slate-500 py-8 text-center">
            No question responses recorded yet.
          </p>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-1/2 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={accuracyData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={68}
                    paddingAngle={4}
                  >
                    {accuracyData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap sm:flex-col gap-2.5 justify-center">
              {accuracyData.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{entry.name}:</span>
                  <span className="text-slate-600 dark:text-slate-400">{entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
