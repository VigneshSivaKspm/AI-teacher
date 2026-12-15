import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dbGet, dbPut, STORES } from '../services/storageService';
import { formatDuration, getPerformanceInfo } from '../utils/formatters';

export default function Results() {
  const { resultId } = useParams();
  const navigate = useNavigate();
  const { recommendations, refreshData } = useApp();
  const [result, setResult] = useState(null);
  const [showReview, setShowReview] = useState(true);

  useEffect(() => {
    dbGet(STORES.testResults, resultId).then((res) => {
      setResult(res);
    });
  }, [resultId]);

  if (!result) {
    return (
      <div className="rounded-3xl p-6 bg-white border border-slate-200 text-center space-y-3">
        <p className="text-sm font-semibold">Loading test report...</p>
        <button
          type="button"
          onClick={() => navigate('/progress')}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
        >
          View Progress
        </button>
      </div>
    );
  }

  const perf = getPerformanceInfo(result.percentage);

  const handleSelfReview = async (questionId, verdict) => {
    const updatedDetails = result.answersDetail.map((item) => {
      if (item.questionId !== questionId) return item;
      return {
        ...item,
        status: verdict,
        isCorrect: verdict === 'correct'
      };
    });

    const correctCount = updatedDetails.filter((d) => d.status === 'correct').length;
    const incorrectCount = updatedDetails.filter((d) => d.status === 'incorrect').length;
    const unansweredCount = updatedDetails.filter((d) => d.status === 'unanswered').length;
    const selfReviewCount = updatedDetails.filter((d) => d.status === 'needs_self_review').length;
    const percentage = result.totalMarks > 0 ? Math.round((correctCount / result.totalMarks) * 100) : 0;

    const updatedResult = {
      ...result,
      obtainedMarks: correctCount,
      percentage,
      correctCount,
      incorrectCount,
      unansweredCount,
      selfReviewCount,
      answersDetail: updatedDetails
    };

    setResult(updatedResult);
    await dbPut(STORES.testResults, updatedResult);
    await refreshData();
  };

  const nextTopic = recommendations.find((r) => r.lessonId !== result.lessonId) || recommendations[0];

  return (
    <div className="space-y-4">
      {/* Score Summary Card */}
      <section className="rounded-3xl p-5 bg-white border border-slate-200 shadow-sm text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-50 flex items-center justify-center">
          <Trophy className="w-6 h-6 text-amber-500" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{result.lessonTitle}</p>
        <h1 className="text-3xl font-extrabold">
          Score: {result.obtainedMarks}/{result.totalMarks}
        </h1>
        <p className="text-lg font-bold text-indigo-600">Percentage: {result.percentage}%</p>
        <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold">
          Performance: {perf.label}
        </span>
      </section>

      {/* Breakdown Metrics */}
      <section className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl p-3 bg-white border border-slate-200 text-center">
          <p className="text-xs font-semibold text-emerald-600">Correct</p>
          <p className="text-lg font-extrabold">{result.correctCount}</p>
        </div>
        <div className="rounded-2xl p-3 bg-white border border-slate-200 text-center">
          <p className="text-xs font-semibold text-rose-600">Incorrect</p>
          <p className="text-lg font-extrabold">{result.incorrectCount}</p>
        </div>
        <div className="rounded-2xl p-3 bg-white border border-slate-200 text-center">
          <p className="text-xs font-semibold text-slate-500">Unanswered</p>
          <p className="text-lg font-extrabold">{result.unansweredCount}</p>
        </div>
        <div className="rounded-2xl p-3 bg-white border border-slate-200 text-center">
          <p className="text-xs font-semibold text-indigo-600">Time</p>
          <p className="text-lg font-extrabold">{formatDuration(result.timeTakenSeconds)}</p>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() =>
            navigate(result.boardLessonId ? `/board/${result.boardLessonId}` : `/test/${result.lessonId || 'photosynthesis'}`)
          }
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-indigo-600 text-white text-xs font-bold"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Retake Test
        </button>

        <button
          type="button"
          onClick={() => setShowReview((v) => !v)}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-white border border-slate-200 text-xs font-bold"
        >
          {showReview ? 'Hide Answers' : 'Review Answers'}
        </button>

        {(result.lessonId || result.boardLessonId) && (
          <button
            type="button"
            onClick={() => navigate(result.boardLessonId ? `/board/${result.boardLessonId}` : `/classroom/${result.lessonId}`)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-slate-100 text-xs font-bold"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Review Lesson
          </button>
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => navigate(`/classroom/${nextTopic.lessonId}`)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-indigo-50 text-indigo-700 text-xs font-bold"
          >
            Study Next Topic
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Detailed Answer Explanations */}
      {showReview && (
        <section className="space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900">Answer Explanations</h2>
          {result.answersDetail.map((item, idx) => (
            <article
              key={item.questionId}
              className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-bold text-slate-900">
                  {idx + 1}. {item.prompt}
                </p>
                {item.status === 'correct' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" aria-label="Correct" />
                ) : item.status === 'needs_self_review' ? (
                  <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" aria-label="Self review" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" aria-label="Incorrect or unanswered" />
                )}
              </div>

              <p className="text-xs">
                <span className="font-semibold text-slate-500">Your answer: </span>
                <span className="font-semibold text-slate-900">
                  {item.userAnswer || '(Unanswered)'}
                </span>
              </p>

              <p className="text-xs">
                <span className="font-semibold text-emerald-600">Reference Answer: </span>
                <span className="font-semibold text-slate-900">{item.correctAnswer}</span>
              </p>

              {item.type === 'short_answer' && item.userAnswer && (
                <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                  <p className="text-xs font-semibold text-amber-800">
                    Self-Review Checklist — compare your response against key points:
                  </p>
                  {item.keyPoints?.length > 0 && (
                    <ul className="list-disc pl-4 text-xs text-slate-700">
                      {item.keyPoints.map((kp) => (
                        <li key={kp}>{kp}</li>
                      ))}
                    </ul>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelfReview(item.questionId, 'correct')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        item.status === 'correct'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200'
                      }`}
                    >
                      Got It Right
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelfReview(item.questionId, 'incorrect')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        item.status === 'incorrect'
                          ? 'bg-rose-600 text-white'
                          : 'bg-white border border-slate-200'
                      }`}
                    >
                      Needs Review
                    </button>
                  </div>
                </div>
              )}

              <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl">
                {item.explanation}
              </p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
