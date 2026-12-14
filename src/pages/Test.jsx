import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, Play, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAllLessons, getLessonById } from '../services/lessonService';
import {
  buildQuizQuestions,
  evaluateQuiz,
  getAvailableDifficulties,
  getAvailableQuestionCounts,
  getSubjectAvailableQuestionCounts
} from '../services/quizService';
import { dbDelete, dbGet, dbPut, logStudyActivity, STORES } from '../services/storageService';
import { BRAND } from '../utils/brand';
import { uid } from '../utils/formatters';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

export default function Test() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { refreshData, showToast } = useApp();

  const allLessons = useMemo(() => getAllLessons(), []);
  const initialLesson = getLessonById(lessonId) || allLessons[0];

  const [scope, setScope] = useState('lesson'); // 'lesson' | 'subject'
  const [selectedLessonId, setSelectedLessonId] = useState(initialLesson.id);
  const [selectedSubject, setSelectedSubject] = useState(initialLesson.subject);
  const [difficulty, setDifficulty] = useState('All');
  const [questionCount, setQuestionCount] = useState(5);
  const [timerMinutes, setTimerMinutes] = useState(0); // 0 = Off

  // Active exam state
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const availableDifficulties = useMemo(
    () => (scope === 'lesson' ? getAvailableDifficulties(selectedLessonId) : ['All', 'Easy', 'Medium', 'Hard']),
    [scope, selectedLessonId]
  );

  const availableCounts = useMemo(
    () =>
      scope === 'lesson'
        ? getAvailableQuestionCounts(selectedLessonId, difficulty)
        : getSubjectAvailableQuestionCounts(selectedSubject, difficulty),
    [scope, selectedLessonId, selectedSubject, difficulty]
  );

  // Keep selected count & difficulty valid
  useEffect(() => {
    if (availableDifficulties.length > 0 && !availableDifficulties.includes(difficulty)) {
      setDifficulty(availableDifficulties[0]);
    }
  }, [availableDifficulties, difficulty]);

  useEffect(() => {
    if (availableCounts.length > 0 && !availableCounts.includes(questionCount)) {
      setQuestionCount(availableCounts[0]);
    }
  }, [availableCounts, questionCount]);

  // Restore saved test draft if available
  const draftKey = `${scope}_${scope === 'lesson' ? selectedLessonId : selectedSubject}`;
  useEffect(() => {
    dbGet(STORES.testDrafts, draftKey).then((draft) => {
      if (draft && Array.isArray(draft.questions) && draft.questions.length > 0 && !started) {
        // Silently keep available; user can start fresh or resume
      }
    });
  }, [draftKey, started]);

  // Auto-save test progress during active exam
  useEffect(() => {
    if (!started || questions.length === 0) return;
    dbPut(STORES.testDrafts, {
      draftKey,
      questions,
      currentIndex,
      answers,
      secondsElapsed,
      updatedAt: new Date().toISOString()
    });
  }, [started, questions, currentIndex, answers, secondsElapsed, draftKey]);

  // Timer tick
  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [started]);

  // Auto-submit if optional countdown hits 0
  useEffect(() => {
    if (started && timerMinutes > 0 && secondsElapsed >= timerMinutes * 60) {
      finalizeSubmission();
    }
  }, [secondsElapsed, started, timerMinutes]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStartTest = () => {
    const built = buildQuizQuestions({
      lessonId: scope === 'lesson' ? selectedLessonId : null,
      subject: selectedSubject,
      difficulty,
      count: questionCount
    });
    if (built.length === 0) {
      showToast('No questions available for that selection.');
      return;
    }
    setQuestions(built);
    setCurrentIndex(0);
    setAnswers({});
    setSecondsElapsed(0);
    setStarted(true);
  };

  const finalizeSubmission = async () => {
    setConfirmSubmitOpen(false);
    const evaluation = evaluateQuiz({
      questions,
      answers,
      timeTakenSeconds: secondsElapsed,
      lessonId: scope === 'lesson' ? selectedLessonId : null,
      subject: scope === 'lesson' ? getLessonById(selectedLessonId)?.subject : selectedSubject,
      difficulty
    });

    const record = {
      id: uid('res'),
      ...evaluation
    };
    await dbPut(STORES.testResults, record);
    await dbDelete(STORES.testDrafts, draftKey);
    await logStudyActivity({
      minutesDelta: Math.max(1, secondsElapsed / 60),
      testCompleted: true
    });
    await refreshData();
    navigate(`/results/${record.id}`);
  };

  const handleSubmitAttempt = () => {
    const unanswered = questions.filter(
      (q) => answers[q.id] === undefined || String(answers[q.id]).trim() === ''
    ).length;
    if (unanswered > 0) {
      setConfirmSubmitOpen(true);
    } else {
      finalizeSubmission();
    }
  };

  if (!started) {
    return (
      <div className="space-y-4">
        <section className="rounded-3xl p-4 bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
            <button
              type="button"
              onClick={() => setScope('lesson')}
              className={`py-2 rounded-xl text-xs font-bold ${
                scope === 'lesson' ? 'bg-white text-indigo-600 shadow-sm' : ''
              }`}
            >
              Topic Test
            </button>
            <button
              type="button"
              onClick={() => setScope('subject')}
              className={`py-2 rounded-xl text-xs font-bold ${
                scope === 'subject' ? 'bg-white text-indigo-600 shadow-sm' : ''
              }`}
            >
              Subject Exam (up to 20)
            </button>
          </div>

          {scope === 'lesson' ? (
            <div>
              <label htmlFor="test-lesson" className="block text-xs font-semibold mb-1.5">
                Lesson Topic
              </label>
              <select
                id="test-lesson"
                value={selectedLessonId}
                onChange={(e) => setSelectedLessonId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-slate-100 text-sm font-medium"
              >
                {allLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title} ({l.subject})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label htmlFor="test-subject" className="block text-xs font-semibold mb-1.5">
                Subject
              </label>
              <select
                id="test-subject"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-slate-100 text-sm font-medium"
              >
                {BRAND.subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <span className="block text-xs font-semibold mb-1.5">Difficulty Level</span>
            <div className="grid grid-cols-4 gap-1.5">
              {availableDifficulties.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`px-1 py-2 rounded-xl text-xs font-semibold border ${
                    difficulty === lvl
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {lvl === 'All' ? 'Mixed' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold mb-1.5">Number of Questions (Available)</span>
            <div className="grid grid-cols-3 gap-2">
              {availableCounts.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt)}
                  className={`px-1 py-2 rounded-xl text-xs font-bold border ${
                    questionCount === cnt
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {cnt} Questions
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold mb-1.5">Optional Timer</span>
            <div className="grid grid-cols-4 gap-1.5">
              {[0, 5, 10, 15].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setTimerMinutes(mins)}
                  className={`px-1 py-2 rounded-xl text-xs font-semibold border ${
                    timerMinutes === mins
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {mins === 0 ? 'No Timer' : `${mins} min`}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartTest}
            className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-lg inline-flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            Begin Test ({questionCount} Questions)
          </button>
        </section>
      </div>
    );
  }

  const q = questions[currentIndex];
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);
  const remainingSec = timerMinutes > 0 ? Math.max(0, timerMinutes * 60 - secondsElapsed) : secondsElapsed;
  const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
  const ss = String(remainingSec % 60).padStart(2, '0');

  return (
    <div className="h-full min-h-0 flex flex-col gap-3">
      {/* Exam Header */}
      <div className="shrink-0 rounded-2xl p-3 bg-white border border-slate-200 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-indigo-600">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {timerMinutes > 0 ? `Left ${mm}:${ss}` : `${mm}:${ss}`}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question quick jumper */}
        <div className="chip-row">
          {questions.map((item, idx) => {
            const answered = answers[item.id] !== undefined && String(answers[item.id]).trim() !== '';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-xl text-xs font-bold shrink-0 border ${
                  idx === currentIndex
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : answered
                    ? 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <section className="flex-1 min-h-0 overflow-y-auto rounded-2xl p-4 short:p-3 bg-white border border-slate-200 space-y-3 short:space-y-2">
        <div className="flex items-center gap-2 short:hidden">
          <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-700">
            {q.difficulty}
          </span>
          <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-700">
            {q.type.replace('_', ' ')}
          </span>
        </div>

        <h2 className="text-base short:text-sm font-bold text-slate-900 leading-snug">
          {q.prompt}
        </h2>

        {(q.type === 'mcq' || q.type === 'true_false') && (
          <div className="space-y-2 short:space-y-1.5">
            {(q.options || []).map((opt) => {
              const selected = answers[q.id] === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  aria-pressed={selected}
                  className={`w-full text-left px-3.5 py-3 short:py-2 rounded-xl border text-sm font-medium transition-all ${
                    selected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'fill_blank' && (
          <div>
            <label htmlFor={`blank-${q.id}`} className="block text-xs font-semibold mb-1.5">
              Type your answer:
            </label>
            <input
              id={`blank-${q.id}`}
              type="text"
              value={answers[q.id] || ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Enter missing word or value..."
              className="w-full px-4 py-3 rounded-2xl bg-slate-100 text-sm outline-none border border-transparent focus:border-indigo-500"
            />
          </div>
        )}

        {q.type === 'short_answer' && (
          <div>
            <label htmlFor={`short-${q.id}`} className="block text-xs font-semibold mb-1.5">
              Write your explanation (evaluated with reference answer on submission):
            </label>
            <textarea
              id={`short-${q.id}`}
              rows={4}
              value={answers[q.id] || ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Write 1–3 clear sentences..."
              className="w-full px-4 py-3 rounded-2xl bg-slate-100 text-sm outline-none border border-transparent focus:border-indigo-500"
            />
          </div>
        )}
      </section>

      {/* Navigation Footer */}
      <div className="shrink-0 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          Previous
        </button>

        {currentIndex < questions.length - 1 && (
          <button
            type="button"
            onClick={handleSubmitAttempt}
            className="px-4 py-2.5 rounded-2xl text-indigo-600 text-xs font-bold hover:bg-indigo-50"
          >
            Finish now
          </button>
        )}

        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
            className="inline-flex items-center gap-1 px-5 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-bold shadow-sm"
          >
            Next
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmitAttempt}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-bold shadow-md"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            Submit Test
          </button>
        )}
      </div>

      <ConfirmDialog
        open={confirmSubmitOpen}
        title="Submit with unanswered questions?"
        message="You still have unanswered questions. Submit anyway or go back to review them?"
        confirmLabel="Submit Test"
        cancelLabel="Keep Reviewing"
        onCancel={() => setConfirmSubmitOpen(false)}
        onConfirm={finalizeSubmission}
      />
    </div>
  );
}
