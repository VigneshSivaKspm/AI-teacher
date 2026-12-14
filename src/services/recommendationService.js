import { LESSONS } from '../data/lessons';
import { getLocalDateKey } from '../utils/formatters';

export function computeLearningStreak(activityLog = []) {
  if (!Array.isArray(activityLog) || activityLog.length === 0) return 0;
  const activeDates = new Set(
    activityLog
      .filter((d) => (d.minutesStudied || 0) > 0 || (d.lessonsCompleted || 0) > 0 || (d.testsCompleted || 0) > 0)
      .map((d) => d.date)
  );
  if (activeDates.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();
  const todayKey = getLocalDateKey(cursor);

  // If no activity yet today, check if yesterday started an ongoing streak
  if (!activeDates.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!activeDates.has(getLocalDateKey(cursor))) return 0;
  }

  while (activeDates.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function computePerformanceMetrics({ lessonProgress = [], testResults = [], activityLog = [] }) {
  const completedLessons = lessonProgress.filter((l) => l.completed);
  const totalLessonsCompleted = completedLessons.length;
  const totalTestsCompleted = testResults.length;

  const avgScore =
    totalTestsCompleted > 0
      ? Math.round(testResults.reduce((sum, r) => sum + (r.percentage || 0), 0) / totalTestsCompleted)
      : 0;

  const highestScore =
    totalTestsCompleted > 0
      ? Math.max(...testResults.map((r) => r.percentage || 0))
      : 0;

  const lessonSeconds = lessonProgress.reduce((sum, l) => sum + (l.timeSpentSeconds || 0), 0);
  const testSeconds = testResults.reduce((sum, r) => sum + (r.timeTakenSeconds || 0), 0);
  const totalStudySeconds = lessonSeconds + testSeconds;

  const streak = computeLearningStreak(activityLog);

  // Subject aggregation
  const subjectStatsMap = {};
  for (const res of testResults) {
    const subj = res.subject || 'General';
    if (!subjectStatsMap[subj]) {
      subjectStatsMap[subj] = { subject: subj, totalPct: 0, count: 0, correct: 0, incorrect: 0 };
    }
    subjectStatsMap[subj].totalPct += res.percentage || 0;
    subjectStatsMap[subj].count += 1;
    subjectStatsMap[subj].correct += res.correctCount || 0;
    subjectStatsMap[subj].incorrect += res.incorrectCount || 0;
  }

  const subjectPerformance = Object.values(subjectStatsMap).map((s) => ({
    subject: s.subject,
    average: Math.round(s.totalPct / s.count),
    tests: s.count
  }));

  const strongSubjects = subjectPerformance.filter((s) => s.average >= 75).map((s) => s.subject);
  const weakSubjects = subjectPerformance.filter((s) => s.average < 60).map((s) => s.subject);

  const totalCorrect = testResults.reduce((acc, r) => acc + (r.correctCount || 0), 0);
  const totalIncorrect = testResults.reduce((acc, r) => acc + (r.incorrectCount || 0), 0);
  const totalUnanswered = testResults.reduce((acc, r) => acc + (r.unansweredCount || 0), 0);

  // Weekly 7-day activity
  const logMap = Object.fromEntries(activityLog.map((a) => [a.date, a]));
  const weeklyActivity = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getLocalDateKey(d);
    const entry = logMap[key];
    weeklyActivity.push({
      day: d.toLocaleDateString(undefined, { weekday: 'short' }),
      date: key,
      minutes: Math.round((entry?.minutesStudied || 0) * 10) / 10,
      lessons: entry?.lessonsCompleted || 0,
      tests: entry?.testsCompleted || 0
    });
  }

  const todayEntry = logMap[getLocalDateKey()];

  return {
    totalLessonsCompleted,
    totalTestsCompleted,
    avgScore,
    highestScore,
    totalStudySeconds,
    streak,
    strongSubjects,
    weakSubjects,
    subjectPerformance,
    accuracySummary: {
      correct: totalCorrect,
      incorrect: totalIncorrect,
      unanswered: totalUnanswered
    },
    weeklyActivity,
    todayMinutes: Math.round(todayEntry?.minutesStudied || 0),
    todayLessons: todayEntry?.lessonsCompleted || 0
  };
}

export function generateRecommendations({ profile, lessonProgress = [], testResults = [] }) {
  const recs = [];
  const completedIds = new Set(lessonProgress.filter((l) => l.completed).map((l) => l.lessonId));
  const seenLessonIds = new Set();

  // Sort most recent test results first
  const sortedTests = [...testResults].sort(
    (a, b) => new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
  );

  // Latest test score per lesson
  const latestByLesson = new Map();
  for (const t of sortedTests) {
    if (t.lessonId && !latestByLesson.has(t.lessonId)) {
      latestByLesson.set(t.lessonId, t);
    }
  }

  for (const [lessonId, result] of latestByLesson.entries()) {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    if (!lesson) continue;
    const pct = result.percentage ?? 0;

    if (pct < 40) {
      seenLessonIds.add(lesson.id);
      recs.push({
        id: `rec-basics-${lesson.id}`,
        lessonId: lesson.id,
        title: lesson.title,
        subject: lesson.subject,
        priority: 1,
        actionType: 'lesson',
        badge: 'Rebuild Basics',
        reason: `You scored ${pct}% on ${lesson.title}. Let's walk through the fundamentals again step-by-step.`
      });
    } else if (pct < 60) {
      seenLessonIds.add(lesson.id);
      recs.push({
        id: `rec-revise-${lesson.id}`,
        lessonId: lesson.id,
        title: lesson.title,
        subject: lesson.subject,
        priority: 2,
        actionType: 'lesson',
        badge: 'Revise Topic',
        reason: `You scored ${pct}% (${result.incorrectCount} missed). Reviewing the highlighted key points will boost mastery.`
      });
    } else if (pct < 80) {
      seenLessonIds.add(lesson.id);
      recs.push({
        id: `rec-practice-${lesson.id}`,
        lessonId: lesson.id,
        title: lesson.title,
        subject: lesson.subject,
        priority: 3,
        actionType: 'test',
        badge: 'Additional Practice',
        reason: `Good progress (${pct}%) on ${lesson.title}! Take another practice set to reach 80%+.`
      });
    } else if (pct < 90) {
      const nextIntermediate = LESSONS.find(
        (l) =>
          l.subject === lesson.subject &&
          l.id !== lesson.id &&
          !seenLessonIds.has(l.id) &&
          (l.difficulty === 'Intermediate' || !completedIds.has(l.id))
      );
      if (nextIntermediate) {
        seenLessonIds.add(nextIntermediate.id);
        recs.push({
          id: `rec-inter-${nextIntermediate.id}`,
          lessonId: nextIntermediate.id,
          title: nextIntermediate.title,
          subject: nextIntermediate.subject,
          priority: 4,
          actionType: 'lesson',
          badge: 'Next Intermediate Topic',
          reason: `Strong ${pct}% on ${lesson.title}! You're ready for intermediate ${nextIntermediate.subject}: ${nextIntermediate.title}.`
        });
      }
    } else {
      // 90-100%: Recommend advanced topic if prerequisite knowledge is sufficient
      const advanced = LESSONS.find(
        (l) =>
          l.subject === lesson.subject &&
          l.id !== lesson.id &&
          !seenLessonIds.has(l.id) &&
          (l.difficulty === 'Advanced' || (l.prerequisites || []).includes(lesson.id))
      );
      if (advanced) {
        const prereqsMet = (advanced.prerequisites || []).every(
          (pid) => completedIds.has(pid) || (latestByLesson.get(pid)?.percentage || 0) >= 80
        );
        if (prereqsMet) {
          seenLessonIds.add(advanced.id);
          recs.push({
            id: `rec-adv-${advanced.id}`,
            lessonId: advanced.id,
            title: advanced.title,
            subject: advanced.subject,
            priority: 4,
            actionType: 'lesson',
            badge: 'Advanced Challenge',
            reason: `Excellent ${pct}% mastery on ${lesson.title}! Prerequisites met — challenge yourself with ${advanced.title}.`
          });
        }
      }
    }
  }

  // Fill with preferred subject starter lessons for new or active learners
  const preferred = profile?.preferredSubjects || ['Biology', 'Physics', 'Mathematics'];
  const preferredLessons = LESSONS.filter(
    (l) => preferred.includes(l.subject) && !completedIds.has(l.id) && !seenLessonIds.has(l.id)
  );
  const starterPool = [...preferredLessons, ...LESSONS.filter((l) => !completedIds.has(l.id) && !seenLessonIds.has(l.id))];

  for (const candidate of starterPool) {
    if (recs.length >= 4) break;
    seenLessonIds.add(candidate.id);
    recs.push({
      id: `rec-start-${candidate.id}`,
      lessonId: candidate.id,
      title: candidate.title,
      subject: candidate.subject,
      priority: 5,
      actionType: 'lesson',
      badge: candidate.difficulty,
      reason: preferred.includes(candidate.subject)
        ? `Matches your preferred subject (${candidate.subject}) and takes ~${candidate.durationMinutes} min.`
        : `Popular foundational topic in ${candidate.subject}.`
    });
  }

  return recs.sort((a, b) => a.priority - b.priority).slice(0, 5);
}
