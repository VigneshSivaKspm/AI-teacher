import { QUESTIONS } from '../data/questions';
import { getLessonById } from './lessonService';

const STANDARD_COUNTS = [5, 10, 15, 20];

export function getQuestionsForLesson(lessonId, difficulty = 'All') {
  const pool = QUESTIONS.filter((q) => q.lessonId === lessonId);
  if (!difficulty || difficulty === 'All') return pool;
  return pool.filter((q) => q.difficulty.toLowerCase() === difficulty.toLowerCase());
}

export function getQuestionsForSubject(subject, difficulty = 'All') {
  const pool = QUESTIONS.filter((q) => q.subject.toLowerCase() === subject.toLowerCase());
  if (!difficulty || difficulty === 'All') return pool;
  return pool.filter((q) => q.difficulty.toLowerCase() === difficulty.toLowerCase());
}

export function getAvailableDifficulties(lessonId) {
  const pool = QUESTIONS.filter((q) => q.lessonId === lessonId);
  const levels = ['Easy', 'Medium', 'Hard'].filter((lvl) =>
    pool.some((q) => q.difficulty === lvl)
  );
  return pool.length > 0 ? ['All', ...levels] : [];
}

export function getAvailableQuestionCounts(lessonId, difficulty = 'All') {
  const pool = getQuestionsForLesson(lessonId, difficulty);
  const valid = STANDARD_COUNTS.filter((count) => pool.length >= count);
  if (valid.length === 0 && pool.length > 0) {
    return [pool.length];
  }
  return valid;
}

export function getSubjectAvailableQuestionCounts(subject, difficulty = 'All') {
  const pool = getQuestionsForSubject(subject, difficulty);
  const valid = STANDARD_COUNTS.filter((count) => pool.length >= count);
  if (valid.length === 0 && pool.length > 0) {
    return [pool.length];
  }
  return valid;
}

export function buildQuizQuestions({ lessonId, subject, difficulty = 'All', count = 5 }) {
  const pool = lessonId
    ? getQuestionsForLesson(lessonId, difficulty)
    : getQuestionsForSubject(subject, difficulty);
  // Deterministic friendly mix: group by type diversity first, then preserve clean order
  return pool.slice(0, Math.min(count, pool.length));
}

function normalizeAnswer(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[^\w\s./^-]/g, '')
    .replace(/\s+/g, ' ');
}

export function evaluateQuiz({ questions, answers, selfReviews = {}, timeTakenSeconds = 0, lessonId, subject, difficulty }) {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let selfReviewCount = 0;

  const answersDetail = questions.map((q) => {
    const userAnswer = answers[q.id];
    const hasAnswer =
      userAnswer !== undefined && userAnswer !== null && String(userAnswer).trim() !== '';

    if (!hasAnswer) {
      unansweredCount += 1;
      return {
        questionId: q.id,
        prompt: q.prompt,
        type: q.type,
        difficulty: q.difficulty,
        userAnswer: '',
        correctAnswer: q.answer,
        acceptableAnswers: q.acceptableAnswers || [q.answer],
        explanation: q.explanation,
        status: 'unanswered',
        isCorrect: false
      };
    }

    if (q.type === 'short_answer') {
      const reviewChoice = selfReviews[q.id]; // 'correct' | 'incorrect' | undefined
      if (reviewChoice === 'correct') {
        correctCount += 1;
      } else if (reviewChoice === 'incorrect') {
        incorrectCount += 1;
      } else {
        selfReviewCount += 1;
      }
      return {
        questionId: q.id,
        prompt: q.prompt,
        type: q.type,
        difficulty: q.difficulty,
        userAnswer: String(userAnswer),
        correctAnswer: q.answer,
        keyPoints: q.keyPoints || [],
        explanation: q.explanation,
        status: reviewChoice || 'needs_self_review',
        isCorrect: reviewChoice === 'correct'
      };
    }

    let isCorrect = false;
    if (q.type === 'mcq' || q.type === 'true_false') {
      isCorrect = normalizeAnswer(userAnswer) === normalizeAnswer(q.answer);
    } else if (q.type === 'fill_blank') {
      const validSet = [q.answer, ...(q.acceptableAnswers || [])].map(normalizeAnswer);
      isCorrect = validSet.includes(normalizeAnswer(userAnswer));
    }

    if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    return {
      questionId: q.id,
      prompt: q.prompt,
      type: q.type,
      difficulty: q.difficulty,
      userAnswer: String(userAnswer),
      correctAnswer: q.answer,
      explanation: q.explanation,
      status: isCorrect ? 'correct' : 'incorrect',
      isCorrect
    };
  });

  const totalMarks = questions.length;
  const obtainedMarks = correctCount;
  const gradableCount = Math.max(1, totalMarks - selfReviewCount);
  const percentage = totalMarks > 0 ? Math.round((obtainedMarks / totalMarks) * 100) : 0;
  const lesson = lessonId ? getLessonById(lessonId) : null;

  return {
    lessonId: lessonId || null,
    lessonTitle: lesson?.title || `${subject} Practice Test`,
    subject: lesson?.subject || subject || 'General',
    difficulty,
    totalMarks,
    obtainedMarks,
    percentage,
    gradableCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    selfReviewCount,
    timeTakenSeconds,
    answersDetail,
    completedAt: new Date().toISOString()
  };
}
