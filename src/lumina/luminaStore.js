import { useCallback, useEffect, useState } from 'react';
import { DEMO_LESSONS, VERIFIED_YOUTUBE_LIBRARY } from './data/demoLessons';
import { localizeLessonForLanguage } from './data/localizedDemoLessons';
import { TEACHER_LANGUAGES } from './data/teacherLanguages';

const LANG_KEY = 'learnmate_teacher_language';
const GENERATED_KEY = 'learnmate_generated_lessons';
const LANG_EVENT = 'learnmate:teacher-language';
const MAX_GENERATED = 10;

const PROFILE_TO_TEACHER = { en: 'english', ta: 'tamil', hi: 'hindi' };

export const GUIDED_IDS = new Set(DEMO_LESSONS.map((l) => l.id));

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/* ---------- teacher language ---------- */

export function getStoredTeacherLanguage() {
  try {
    const value = localStorage.getItem(LANG_KEY);
    return value && TEACHER_LANGUAGES[value] ? value : null;
  } catch {
    return null;
  }
}

export function useTeacherLanguage(profileLanguage = 'en') {
  const fallback = PROFILE_TO_TEACHER[profileLanguage] || 'english';
  const [stored, setStored] = useState(getStoredTeacherLanguage);

  useEffect(() => {
    const sync = () => setStored(getStoredTeacherLanguage());
    window.addEventListener(LANG_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(LANG_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setLanguage = useCallback((next) => {
    if (!TEACHER_LANGUAGES[next]) return;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* private mode: keep it for this session only */
    }
    setStored(next);
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  return [stored || fallback, setLanguage, Boolean(stored)];
}

/* ---------- lessons ---------- */

export function getCuratedLessons(language) {
  return DEMO_LESSONS.map((lesson) => localizeLessonForLanguage(lesson, language));
}

export function getGeneratedLessons() {
  const list = readJson(GENERATED_KEY, []);
  return Array.isArray(list) ? list : [];
}

function saveGenerated(lesson) {
  const rest = getGeneratedLessons().filter((l) => l.id !== lesson.id);
  const next = [lesson, ...rest].slice(0, MAX_GENERATED);
  // If storage is full, drop the oldest lessons until it fits
  while (next.length && !writeJson(GENERATED_KEY, next)) next.pop();
  return lesson;
}

export function removeGeneratedLesson(id) {
  writeJson(GENERATED_KEY, getGeneratedLessons().filter((l) => l.id !== id));
}

/** Lesson in the requested language, or null when it needs translating first. */
export function resolveBoardLesson(id, language) {
  const curated = DEMO_LESSONS.find((l) => l.id === id);
  if (curated) return { lesson: localizeLessonForLanguage(curated, language), generated: false, needsTranslation: false };

  const stored = getGeneratedLessons().find((l) => l.id === id);
  if (!stored) return null;
  if (stored.language === language) return { lesson: stored, generated: true, needsTranslation: false };
  const cached = stored.translations?.[language];
  if (cached) return { lesson: { ...cached, id: stored.id, language }, generated: true, needsTranslation: false };
  return { lesson: stored, generated: true, needsTranslation: true };
}

/* ---------- normalising model output ---------- */

function matchVideoForTopic(text) {
  const lower = text.toLowerCase();
  for (const item of VERIFIED_YOUTUBE_LIBRARY) {
    if (item.keywords.some((kw) => lower.includes(kw))) return item;
  }
  return VERIFIED_YOUTUBE_LIBRARY[1] || VERIFIED_YOUTUBE_LIBRARY[0];
}

function normalizeLineHighlights(text, rawHighlights) {
  const candidates = Array.isArray(rawHighlights) ? rawHighlights.map((h) => String(h).trim()).filter(Boolean) : [];
  const lowerText = text.toLowerCase();
  const verified = [];
  for (const phrase of candidates) {
    const idx = lowerText.indexOf(phrase.toLowerCase());
    if (idx !== -1) verified.push(text.slice(idx, idx + phrase.length));
  }
  if (verified.length > 0) return verified.slice(0, 3);

  const bracket = text.match(/[^\s,.;:()]+\s*\([^)]{2,40}\)/g);
  if (bracket && bracket.length > 0) return bracket.slice(0, 2);

  return text
    .replace(/^\d+\.\s*/, '')
    .split(/\s+/)
    .map((w) => w.replace(/^[,.;:()"'“”]+|[,.;:()"'“”]+$/g, ''))
    .filter((w) => w.length >= 5)
    .slice(0, 2);
}

const str = (value, fallback = '') => (typeof value === 'string' && value.trim() ? value.trim() : fallback);

function cleanOptions(options) {
  return Array.isArray(options) ? options.map((o) => str(String(o ?? ''))).filter(Boolean).slice(0, 4) : [];
}

function cleanIndex(value, length) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n < length ? n : 0;
}

/** Turns the model's JSON into a lesson the board can play, or throws if it is unusable. */
function normalizeLesson(raw, { id, language, question }) {
  if (!raw || typeof raw !== 'object') throw new Error('Empty lesson');

  const lines = (Array.isArray(raw.lines) ? raw.lines : [])
    .map((line, idx) => {
      const text = str(line?.text);
      if (!text) return null;
      return {
        id: `gen-line-${idx + 1}`,
        text,
        highlights: normalizeLineHighlights(text, line.highlights),
        voiceExplanation: str(line.voiceExplanation, text.replace(/^\d+\.\s*/, '')),
        teacherTip: str(line.teacherTip, ''),
      };
    })
    .filter(Boolean)
    .slice(0, 5);
  if (lines.length < 2) throw new Error('Lesson too short');

  const quiz = (Array.isArray(raw.quiz) ? raw.quiz : [])
    .map((q, idx) => {
      const options = cleanOptions(q?.options);
      const prompt = str(q?.question);
      if (!prompt || options.length < 2) return null;
      return {
        id: `gen-q-${idx + 1}`,
        subtopic: str(q.subtopic, 'Concept'),
        question: prompt,
        options,
        correctIndex: cleanIndex(q.correctIndex, options.length),
        explanation: str(q.explanation, ''),
      };
    })
    .filter(Boolean)
    .slice(0, 5);
  if (quiz.length < 2) throw new Error('Quiz too short');

  const checkOptions = cleanOptions(raw.socraticCheck?.options);
  const socraticCheck =
    checkOptions.length >= 2
      ? {
          prompt: str(raw.socraticCheck.prompt, ''),
          hint: str(raw.socraticCheck.hint, ''),
          options: checkOptions,
          correctIndex: cleanIndex(raw.socraticCheck.correctIndex, checkOptions.length),
          feedback: str(raw.socraticCheck.feedback, ''),
        }
      : null;

  const topicTitle = str(raw.topicTitle, question);
  const video = matchVideoForTopic(`${question} ${topicTitle} ${str(raw.subject)}`);

  return {
    id,
    language,
    topicTitle,
    subject: str(raw.subject, 'General'),
    questionAsked: question,
    teacherIntro: str(raw.teacherIntro, ''),
    visualDescription: str(raw.visualDescription, ''),
    lines,
    socraticCheck: socraticCheck || {
      prompt: quiz[0].question,
      hint: '',
      options: quiz[0].options,
      correctIndex: quiz[0].correctIndex,
      feedback: quiz[0].explanation,
    },
    youtubeVideoId: video.youtubeVideoId,
    youtubeTitle: video.youtubeTitle,
    youtubeChannel: video.youtubeChannel,
    youtubeDuration: video.youtubeDuration,
    conceptImageUrl: video.conceptImageUrl,
    quiz,
    createdAt: Date.now(),
  };
}

/* ---------- Groq (through /api/chat) ---------- */

async function callLessonApi(payload) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('You are offline. Connect to the internet to build a new lesson.');
  }
  let res;
  try {
    res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(58000),
    });
  } catch {
    throw new Error('The lesson builder did not respond. Please try again.');
  }
  if (res.status === 429) throw new Error('Too many requests. Wait a minute and try again.');
  if (!res.ok) throw new Error('The lesson builder is unavailable right now.');
  const data = await res.json().catch(() => null);
  if (!data?.text) throw new Error('The lesson builder returned nothing.');
  try {
    return JSON.parse(data.text);
  } catch {
    throw new Error('The lesson came back in an unreadable format. Please try again.');
  }
}

export async function generateLesson(question, language) {
  const clean = String(question || '').trim();
  if (clean.length < 3) throw new Error('Type a topic first.');
  const raw = await callLessonApi({ kind: 'lesson', message: clean, teacherLanguage: language });
  const id = `gen-${Date.now().toString(36)}`;
  return saveGenerated(normalizeLesson(raw, { id, language, question: clean }));
}

/** Translates a generated lesson and caches the result on it. */
export async function translateGeneratedLesson(lesson, language) {
  const source = {
    topicTitle: lesson.topicTitle,
    subject: lesson.subject,
    teacherIntro: lesson.teacherIntro,
    visualDescription: lesson.visualDescription,
    youtubeTitle: lesson.youtubeTitle,
    lines: lesson.lines.map((l) => ({
      text: l.text,
      highlights: l.highlights,
      voiceExplanation: l.voiceExplanation,
      teacherTip: l.teacherTip,
    })),
    socraticCheck: lesson.socraticCheck,
    quiz: lesson.quiz.map((q) => ({
      subtopic: q.subtopic,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    })),
  };
  const raw = await callLessonApi({ kind: 'translate', message: JSON.stringify(source), teacherLanguage: language });
  const translated = normalizeLesson(raw, { id: lesson.id, language, question: lesson.questionAsked });
  // Keep the original video, image and answer keys even if the model drifted
  const merged = {
    ...translated,
    questionAsked: lesson.questionAsked,
    youtubeVideoId: lesson.youtubeVideoId,
    youtubeChannel: lesson.youtubeChannel,
    youtubeDuration: lesson.youtubeDuration,
    conceptImageUrl: lesson.conceptImageUrl,
    quiz: translated.quiz.map((q, i) => ({ ...q, correctIndex: lesson.quiz[i] ? lesson.quiz[i].correctIndex : q.correctIndex })),
  };
  const stored = getGeneratedLessons().find((l) => l.id === lesson.id);
  if (stored) {
    saveGenerated({ ...stored, translations: { ...(stored.translations || {}), [language]: merged } });
  }
  return merged;
}

/* ---------- companions ---------- */

/** Older saves used luna/alex; the companions are now Ananya and Arjun. */
export function toCompanionId(selected) {
  return selected === 'arjun' || selected === 'alex' ? 'arjun' : 'ananya';
}
