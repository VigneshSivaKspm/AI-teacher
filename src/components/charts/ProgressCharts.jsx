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

export const CHARTS = [
  { id: 'activity', label: 'Activity' },
  { id: 'trend', label: 'Score trend' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'accuracy', label: 'Accuracy' }
];

function ChartCard({ title, note, empty, children }) {
  return (
    <section className="flex-1 min-h-0 overflow-y-auto flex flex-col rounded-2xl p-4 bg-white border border-slate-200">
      <h2 className="text-sm font-bold text-slate-900">{title}</h2>
      <p className="text-xs text-slate-500 mb-3">{note}</p>
      {empty ? (
        <p className="flex-1 flex items-center justify-center text-xs text-slate-500 text-center">{empty}</p>
      ) : (
        <div className="relative flex-1 min-h-40">
          <div className="absolute inset-0">{children}</div>
        </div>
      )}
    </section>
  );
}

/** Renders one chart at a time, filling the height the page gives it. */
export function ProgressCharts({ chart, testResults, metrics }) {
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

  if (chart === 'trend') {
    return (
      <ChartCard
        title="Score Improvement Trend"
        note="Percentage scored across completed tests"
        empty={scoreTrend.length === 0 && 'Complete your first test to plot score improvement over time.'}
      >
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
      </ChartCard>
    );
  }

  if (chart === 'subjects') {
    return (
      <ChartCard
        title="Subject Performance (%)"
        note="Average score grouped by subject"
        empty={
          metrics.subjectPerformance.length === 0 &&
          'Take tests across subjects to compare your strongest and weakest areas.'
        }
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={metrics.subjectPerformance} margin={{ top: 6, right: 8, left: -20, bottom: 16 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="subject" tick={{ fontSize: 10 }} interval={0} angle={-18} textAnchor="end" height={45} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Avg']} />
            <Bar dataKey="average" name="Average %" fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    );
  }

  if (chart === 'accuracy') {
    return (
      <ChartCard
        title="Answer Accuracy Breakdown"
        note="Correct vs incorrect vs unanswered questions"
        empty={accuracyData.length === 0 && 'No question responses recorded yet.'}
      >
        <div className="h-full flex flex-col gap-3">
          <div className="relative flex-1 min-h-0">
            <div className="absolute inset-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={accuracyData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="45%"
                    outerRadius="80%"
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
          </div>
          <div className="shrink-0 flex flex-wrap gap-3 justify-center">
            {accuracyData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                <span className="font-semibold text-slate-800">{entry.name}:</span>
                <span className="text-slate-600">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title="Weekly Learning Activity (Minutes)" note="Your lesson & quiz sessions over the last 7 days">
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
    </ChartCard>
  );
}
