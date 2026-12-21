/**
 * Translates the built-in (English) classroom lessons through /api/chat.
 * Every translated string is cached on the device, so each lesson is only translated once per language.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';

const BATCH_CHARS = 1500;
const RETRY_DELAYS = [4000, 20000];
const CACHE_PREFIX = 'learnmate_tr:';

/** Wraps the highlighted phrase in [[ ]] so it can still be found after translation. */
function markSentence(sentence) {
  const phrase = sentence.highlight?.phrase;
  if (!phrase) return sentence.text;
  const at = sentence.text.toLowerCase().indexOf(phrase.toLowerCase());
  if (at === -1) return sentence.text;
  return `${sentence.text.slice(0, at)}[[${sentence.text.slice(at, at + phrase.length)}]]${sentence.text.slice(at + phrase.length)}`;
}

function unmarkSentence(sentence, translated) {
  const match = translated.match(/\[\[(.+?)\]\]/);
  const text = translated.replace(/\[\[|\]\]/g, '');
  const highlight = sentence.highlight ? { ...sentence.highlight, phrase: match?.[1] || '' } : sentence.highlight;
  return { ...sentence, text, highlight };
}

/** Returns a copy of the lesson with every readable string passed through `tr`. */
function mapLesson(lesson, tr) {
  const list = (items) => items?.map((item) => tr(item));
  const diagram = (d) => {
    if (!d) return d;
    const out = { ...d };
    if (d.title) out.title = tr(d.title);
    if (d.center) out.center = tr(d.center);
    if (d.nodes) out.nodes = d.nodes.map((n) => ({ ...n, title: tr(n.title), subtitle: tr(n.subtitle) }));
    if (d.branches) out.branches = d.branches.map((b) => ({ ...b, label: tr(b.label), detail: tr(b.detail) }));
    if (d.events) out.events = d.events.map((e) => ({ ...e, step: tr(e.step), title: tr(e.title), detail: tr(e.detail) }));
    if (d.headers) out.headers = list(d.headers);
    if (d.rows) out.rows = d.rows.map((row) => list(row));
    return out;
  };

  return {
    ...lesson,
    title: tr(lesson.title),
    subjectLabel: tr(lesson.subject),
    steps: lesson.steps.map((step) => {
      const sentences = step.sentences?.length ? step.sentences : [{ text: step.displayText || '' }];
      return {
        ...step,
        heading: tr(step.heading),
        sentences: sentences.map((s) => {
          const marked = markSentence(s);
          const out = tr(marked);
          return out === marked ? s : unmarkSentence(s, out);
        }),
        diagram: diagram(step.diagram),
      };
    }),
    example: lesson.example ? tr(lesson.example) : lesson.example,
    examTips: list(lesson.examTips),
  };
}

function collectStrings(lesson) {
  const found = new Set();
  mapLesson(lesson, (value) => {
    if (typeof value === 'string' && /\p{L}{2,}/u.test(value)) found.add(value);
    return value;
  });
  return [...found];
}

function readCache(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

function writeCache(key, map) {
  try {
    localStorage.setItem(key, JSON.stringify(map));
  } catch {
    /* storage full: the translation still works for this visit */
  }
}

function makeBatches(strings) {
  const batches = [[]];
  let size = 0;
  for (const s of strings) {
    if (size + s.length > BATCH_CHARS && batches[batches.length - 1].length) {
      batches.push([]);
      size = 0;
    }
    batches[batches.length - 1].push(s);
    size += s.length;
  }
  return batches.filter((b) => b.length);
}

/** True when the model handed back English where a translation was expected. */
function leftInEnglish(source, value) {
  if (value === source) return /\p{Ll}{4,}/u.test(source);
  const marked = value.match(/\[\[(.+?)\]\]/)?.[1];
  return Boolean(marked && /\p{Ll}{3,}\s+\p{Ll}{3,}/u.test(marked) && source.includes(`[[${marked}]]`));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function translateBatch(batch, language) {
  const message = JSON.stringify(Object.fromEntries(batch.map((s, i) => [i, s])));
  for (let attempt = 0; ; attempt += 1) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'localize', message, teacherLanguage: language }),
        signal: AbortSignal.timeout(55000),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const parsed = JSON.parse((await res.json()).text);
      const pairs = batch
        .map((source, i) => [source, parsed?.[i]])
        .filter(([, value]) => typeof value === 'string' && value.trim());
      if (pairs.length === 0) throw new Error('empty translation');
      return pairs;
    } catch (err) {
      // Free Groq plans limit tokens per minute, so wait a little and try again
      if (attempt >= RETRY_DELAYS.length) throw err;
      await sleep(RETRY_DELAYS[attempt]);
    }
  }
}

/**
 * The lesson in the chosen language. Parts that are not translated yet stay in English.
 * status: 'ready' | 'translating' | 'error'
 */
export function useTranslatedLesson(lesson, language) {
  const key = `${CACHE_PREFIX}${language}:${lesson.id}`;
  const [state, setState] = useState({ key: '', map: {}, status: 'ready' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (language === 'english') return undefined;
    let cancelled = false;
    let map = readCache(key);
    const missing = collectStrings(lesson).filter((s) => !map[s]);
    setState({ key, map, status: missing.length ? 'translating' : 'ready' });
    if (!missing.length) return undefined;

    (async () => {
      try {
        // A second pass picks up lines that were skipped or came back in English
        let pending = missing;
        for (let pass = 0; pass < 2 && pending.length; pass += 1) {
          for (const batch of makeBatches(pending)) {
            const pairs = await translateBatch(batch, language);
            const good = pass === 0 ? pairs.filter(([source, value]) => !leftInEnglish(source, value)) : pairs;
            map = { ...map, ...Object.fromEntries(good) };
            writeCache(key, map);
            if (cancelled) return;
            setState({ key, map, status: 'translating' });
          }
          pending = pending.filter((s) => !map[s]);
        }
        setState({ key, map, status: 'ready' });
      } catch {
        if (!cancelled) setState({ key, map, status: 'error' });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [key, lesson, language, attempt]);

  const current = state.key === key;
  const translated = useMemo(() => {
    const map = language === 'english' || !current ? {} : state.map;
    return mapLesson(lesson, (value) => map[value] || value);
  }, [lesson, language, current, state.map]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const status = language === 'english' ? 'ready' : current ? state.status : 'translating';
  return { lesson: translated, status, retry };
}
