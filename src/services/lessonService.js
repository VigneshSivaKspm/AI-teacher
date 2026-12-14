import { LESSONS } from '../data/lessons';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'what', 'who', 'whom', 'whose', 'which', 'where', 'when', 'why', 'how',
  'do', 'does', 'did', 'can', 'could', 'would', 'should', 'will', 'shall',
  'i', 'me', 'my', 'you', 'your', 'we', 'our', 'they', 'it', 'its', 'this', 'that',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'from', 'by', 'as', 'into',
  'and', 'or', 'but', 'not', 'no', 'if', 'about', 'explain', 'tell', 'describe',
  'define', 'give', 'show', 'teach', 'help', 'please', 'example', 'examples'
]);

function tokenizeMeaningful(query) {
  return String(query || '')
    .toLowerCase()
    .replace(/[^\w\s+-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

export function getAllLessons() {
  return LESSONS;
}

export function getLessonById(id) {
  return LESSONS.find((lesson) => lesson.id === id) || null;
}

export function getLessonsBySubject(subject) {
  if (!subject || subject === 'All') return LESSONS;
  return LESSONS.filter((lesson) => lesson.subject.toLowerCase() === subject.toLowerCase());
}

export function searchLessons(query) {
  const raw = String(query || '').trim().toLowerCase();
  if (!raw) return LESSONS;
  const terms = tokenizeMeaningful(raw);
  if (terms.length === 0) return [];

  const cleanedQuery = terms.join(' ');

  return LESSONS.map((lesson) => {
    const titleLower = lesson.title.toLowerCase();
    const subjectLower = lesson.subject.toLowerCase();
    const keywordsLower = (lesson.keywords || []).map((k) => k.toLowerCase());
    const aliasesLower = (lesson.aliases || []).map((a) => a.toLowerCase());
    const summaryLower = (lesson.summary || '').toLowerCase();

    let score = 0;
    if (titleLower === raw || titleLower === cleanedQuery) score += 120;
    if (cleanedQuery.length >= 4 && titleLower.includes(cleanedQuery)) score += 60;
    if (aliasesLower.some((a) => raw.includes(a) || (cleanedQuery.length >= 4 && a.includes(cleanedQuery)))) {
      score += 50;
    }

    for (const term of terms) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordRegex = new RegExp(`\\b${escaped}`, 'i');
      if (wordRegex.test(titleLower)) score += 22;
      else if (term.length >= 4 && titleLower.includes(term)) score += 16;

      if (keywordsLower.some((k) => wordRegex.test(k))) score += 18;
      if (aliasesLower.some((a) => wordRegex.test(a))) score += 16;
      if (wordRegex.test(subjectLower)) score += 12;
      if (term.length >= 4 && wordRegex.test(summaryLower)) score += 8;
    }

    return { lesson, score };
  })
    .filter((entry) => entry.score >= 12)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.lesson);
}

export function findBestMatchingLesson(query) {
  const results = searchLessons(query);
  return results.length > 0 ? results[0] : null;
}
