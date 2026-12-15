import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Send, Target, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dbPut, logStudyActivity, STORES } from '../services/storageService';
import { uid } from '../utils/formatters';
import { DEMO_LESSONS } from './data/demoLessons';
import { getLocalizedRemedialQuestion } from './data/localizedDemoLessons';
import { TEACHER_UI_TEXT } from './data/teacherLanguages';

const LETTERS = ['A', 'B', 'C', 'D'];

function scoreTone(percent) {
  if (percent >= 70) return { bar: 'bg-emerald-500', text: 'text-emerald-700' };
  if (percent >= 50) return { bar: 'bg-amber-500', text: 'text-amber-700' };
  return { bar: 'bg-rose-500', text: 'text-rose-700' };
}

/** Mastery check for a board lesson: one question at a time, then marks by sub-topic and targeted practice. */
export function QuizAndAnalytics({ lesson, language, onSaved }) {
  const ui = TEACHER_UI_TEXT[language];
  const navigate = useNavigate();
  const { refreshData, showToast } = useApp();

  const [step, setStep] = useState('answer'); // answer | result | practice
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState({});
  const [savedId, setSavedId] = useState(null);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    setStep('answer');
    setIndex(0);
    setAnswers({});
    setPracticeIdx(0);
    setPracticeAnswers({});
    setSavedId(null);
    startedAt.current = Date.now();
  }, [lesson.id, language]);

  const total = lesson.quiz.length;
  const answeredCount = lesson.quiz.filter((q) => answers[q.id] !== undefined).length;
  const baseLesson = useMemo(() => DEMO_LESSONS.find((d) => d.id === lesson.id), [lesson.id]);

  const results = useMemo(() => {
    const map = new Map();
    let correct = 0;
    lesson.quiz.forEach((q, idx) => {
      const entry = map.get(q.subtopic) || { subtopic: q.subtopic, correct: 0, total: 0, firstIdx: idx };
      entry.total += 1;
      if (answers[q.id] === q.correctIndex) {
        entry.correct += 1;
        correct += 1;
      }
      map.set(q.subtopic, entry);
    });
    const subtopics = [...map.values()].map((s) => ({
      ...s,
      scorePercent: Math.round((s.correct / Math.max(1, s.total)) * 100),
    }));
    return { correct, percent: Math.round((correct / Math.max(1, total)) * 100), subtopics };
  }, [lesson.quiz, answers, total]);

  const practiceItems = useMemo(() => {
    const weak = results.subtopics.filter((s) => s.scorePercent < 70);
    const pool = weak.length > 0 ? weak : results.subtopics.slice(0, 2);
    return pool.map((s) => {
      const own = lesson.quiz[s.firstIdx];
      const canonical = baseLesson?.quiz[s.firstIdx]?.subtopic ?? s.subtopic;
      const question = getLocalizedRemedialQuestion(canonical, language, {
        id: `rec-${s.subtopic}`,
        subtopic: s.subtopic,
        question: own.question,
        options: own.options,
        correctIndex: own.correctIndex,
        explanation: own.explanation,
      });
      return { key: `rec-${s.subtopic}`, subtopic: s.subtopic, score: s.scorePercent, weak: s.scorePercent < 70, question };
    });
  }, [results.subtopics, lesson.quiz, baseLesson, language]);

  const submit = async () => {
    setStep('result');
    const seconds = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000));
    const id = uid('res');
    const answersDetail = lesson.quiz.map((q) => {
      const chosen = answers[q.id];
      const isCorrect = chosen === q.correctIndex;
      return {
        questionId: q.id,
        prompt: q.question,
        type: 'mcq',
        userAnswer: chosen !== undefined ? q.options[chosen] : '',
        correctAnswer: q.options[q.correctIndex],
        explanation: q.explanation,
        status: chosen === undefined ? 'unanswered' : isCorrect ? 'correct' : 'incorrect',
        isCorrect,
      };
    });
    const record = {
      id,
      lessonId: null,
      boardLessonId: lesson.id,
      lessonTitle: lesson.topicTitle,
      subject: lesson.subject,
      difficulty: 'Guided',
      totalMarks: total,
      obtainedMarks: results.correct,
      percentage: results.percent,
      gradableCount: total,
      correctCount: results.correct,
      incorrectCount: total - results.correct - (total - answeredCount),
      unansweredCount: total - answeredCount,
      selfReviewCount: 0,
      timeTakenSeconds: seconds,
      answersDetail,
      subtopics: results.subtopics.map(({ subtopic, scorePercent, correct, total: t }) => ({ subtopic, scorePercent, correct, total: t })),
      language,
      completedAt: new Date().toISOString(),
    };
    try {
      await dbPut(STORES.testResults, record);
      await logStudyActivity({ minutesDelta: Math.max(1, seconds / 60), testCompleted: true });
      await refreshData();
      setSavedId(id);
      onSaved?.(record);
    } catch {
      showToast('Could not save this result on your device.', 'error');
    }
  };

  const retake = () => {
    setStep('answer');
    setIndex(0);
    setAnswers({});
    setPracticeIdx(0);
    setPracticeAnswers({});
    setSavedId(null);
    startedAt.current = Date.now();
  };

  /* ---------- answering ---------- */
  if (step === 'answer') {
    const q = lesson.quiz[index];
    const chosen = answers[q.id];
    const last = index === total - 1;
    return (
      <div className="h-full min-h-0 flex flex-col gap-2.5">
        <div className="shrink-0 rounded-2xl bg-white border border-slate-200 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="min-w-0 truncate font-semibold text-indigo-600">{ui.questionLabel(index + 1, q.subtopic)}</span>
            <span className="shrink-0 text-slate-500 tabular-nums">{ui.answeredOf(answeredCount, total)}</span>
          </div>
          <div className="mt-2 flex gap-1" aria-hidden="true">
            {lesson.quiz.map((item, i) => (
              <span
                key={item.id}
                className={`h-1.5 flex-1 rounded-full ${i === index ? 'bg-indigo-600' : answers[item.id] !== undefined ? 'bg-indigo-300' : 'bg-slate-200'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain rounded-2xl bg-white border border-slate-200 p-3.5">
          <p className="text-[15px] font-semibold text-slate-900 leading-snug mb-3">{q.question}</p>
          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const selected = chosen === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full flex items-start gap-2.5 text-left px-3 py-2.5 rounded-xl border text-[13px] leading-snug ${
                    selected ? 'border-indigo-500 bg-indigo-50 text-indigo-900' : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <span
                    className={`shrink-0 flex items-center justify-center size-6 rounded-full text-[11px] font-bold ${
                      selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {LETTERS[idx]}
                  </span>
                  <span className="min-w-0 pt-0.5">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="shrink-0 flex gap-2">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className="h-11 px-4 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          {last ? (
            <button
              type="button"
              onClick={submit}
              disabled={answeredCount === 0}
              className="flex-1 min-w-0 h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold disabled:opacity-40"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{ui.submitTestBtn.split(/[&·]/)[0].trim()}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
              className="flex-1 min-w-0 h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
            >
              <span>{chosen === undefined ? 'Skip' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ---------- targeted practice ---------- */
  if (step === 'practice' && practiceItems.length > 0) {
    const item = practiceItems[Math.min(practiceIdx, practiceItems.length - 1)];
    const picked = practiceAnswers[item.key];
    const q = item.question;
    return (
      <div className="h-full min-h-0 flex flex-col gap-2.5">
        <div className="shrink-0 rounded-2xl bg-white border border-slate-200 px-3 py-2.5 flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-indigo-600">{ui.targetedPracticeTitle}</p>
            <p className="text-xs text-slate-600 truncate">
              {item.subtopic} · {item.score}
              {ui.masterySuffix}
            </p>
          </div>
          <span className="shrink-0 text-[11px] text-slate-500 tabular-nums">
            {practiceIdx + 1}/{practiceItems.length}
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain rounded-2xl bg-white border border-slate-200 p-3.5">
          <p className="text-[15px] font-semibold text-slate-900 leading-snug mb-3">{q.question}</p>
          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const shown = picked !== undefined;
              let style = 'border-slate-200 bg-white text-slate-800';
              if (shown && idx === q.correctIndex) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
              else if (shown && picked === idx) style = 'border-rose-400 bg-rose-50 text-rose-900';
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={shown}
                  onClick={() => setPracticeAnswers((prev) => ({ ...prev, [item.key]: idx }))}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border text-[13px] leading-snug ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== undefined && (
            <p className="mt-3 text-xs leading-relaxed text-slate-700">
              {picked === q.correctIndex ? (
                <span className="font-semibold text-emerald-700">{ui.recoverySuccess} </span>
              ) : (
                <span className="font-semibold text-indigo-700">{ui.reviewNote} </span>
              )}
              {q.explanation}
            </p>
          )}
        </div>

        <div className="shrink-0 flex gap-2">
          <button
            type="button"
            onClick={() => setStep('result')}
            className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => (practiceIdx + 1 < practiceItems.length ? setPracticeIdx((i) => i + 1) : setStep('result'))}
            className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
          >
            <span>{practiceIdx + 1 < practiceItems.length ? 'Next' : 'Done'}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  /* ---------- result ---------- */
  const tone = scoreTone(results.percent);
  const weakCount = results.subtopics.filter((s) => s.scorePercent < 70).length;
  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      <div className="shrink-0 rounded-2xl bg-white border border-slate-200 p-3.5 flex items-center gap-3.5">
        <div className="shrink-0 relative size-16">
          <svg viewBox="0 0 36 36" className="size-16 -rotate-90" aria-hidden="true">
            <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3.5" className="stroke-slate-100" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={`${(results.percent / 100) * 97.4} 97.4`}
              className={results.percent >= 70 ? 'stroke-emerald-500' : results.percent >= 50 ? 'stroke-amber-500' : 'stroke-rose-500'}
            />
          </svg>
          <span className={`absolute inset-0 flex items-center justify-center text-sm font-extrabold tabular-nums ${tone.text}`}>
            {results.percent}%
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-500">{ui.finalScore}</p>
          <p className="text-2xl font-extrabold text-slate-900 tabular-nums leading-tight">
            {results.correct}/{total}
          </p>
          <p className="text-[11px] text-slate-500 truncate">{lesson.topicTitle}</p>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain rounded-2xl bg-white border border-slate-200 p-3.5">
        <p className="text-xs font-bold text-slate-900 mb-2.5">{ui.marksBySubtopicTitle}</p>
        <div className="space-y-2.5">
          {results.subtopics.map((s) => {
            const t = scoreTone(s.scorePercent);
            return (
              <div key={s.subtopic}>
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span className="min-w-0 truncate font-medium text-slate-800">{s.subtopic}</span>
                  <span className={`shrink-0 inline-flex items-center gap-1 font-semibold tabular-nums ${t.text}`}>
                    {s.scorePercent >= 70 ? <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> : <XCircle className="w-3.5 h-3.5" aria-hidden="true" />}
                    {s.scorePercent}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full rounded-full ${t.bar}`} style={{ width: `${Math.max(4, s.scorePercent)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-slate-500">{ui.benchmarkFooter}</p>
      </div>

      <div className="shrink-0 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            setPracticeIdx(0);
            setStep('practice');
          }}
          className="col-span-2 h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
        >
          <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {weakCount > 0 ? ui.targetedPracticeTitle : ui.priorityLabels.extension}
          </span>
        </button>
        <button
          type="button"
          onClick={retake}
          className="h-10 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
        >
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{ui.retakeTest}</span>
        </button>
        <button
          type="button"
          disabled={!savedId}
          onClick={() => navigate(`/results/${savedId}`)}
          className="h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 disabled:opacity-40"
        >
          <span className="truncate">Review answers</span>
        </button>
      </div>
    </div>
  );
}
