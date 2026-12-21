// Server-side proxy for Groq. The API key stays here (GROQ_API_KEY env var)
// and is never included in the browser bundle. System prompts are built here so
// the endpoint cannot be used as a general-purpose LLM proxy.

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];

const LANGUAGES = { en: 'English', ta: 'Tamil', hi: 'Hindi', ml: 'Malayalam', te: 'Telugu' };

// Languages the guided teacher board can be written in.
const TEACHER_LANGUAGES = {
  tamil: 'Tamil (தமிழ்). Use natural classroom Tamil and keep key English scientific terms in brackets, e.g. பச்சையம் (Chlorophyll).',
  english: 'clear, warm, student-friendly English.',
  hindi: 'natural, clear Hindi in Devanagari script. Symbols like CO2 or H2O can stay in brackets.',
  malayalam: 'natural, clear Malayalam script (മലയാളം). Symbols like CO2 or H2O can stay in brackets.',
  telugu: 'natural, clear Telugu script (తెలుగు). Symbols like CO2 or H2O can stay in brackets.'
};

const LESSON_JSON_SHAPE =
  '{"topicTitle":string,"subject":string,"teacherIntro":string,"visualDescription":string,"youtubeTitle":string,' +
  '"lines":[{"text":string,"highlights":[string],"voiceExplanation":string,"teacherTip":string}],' +
  '"socraticCheck":{"prompt":string,"hint":string,"options":[string],"correctIndex":number,"feedback":string},' +
  '"quiz":[{"subtopic":string,"question":string,"options":[string],"correctIndex":number,"explanation":string}]}';

// How each companion talks. Kept here so the client cannot change the persona.
const PERSONAS = {
  ananya:
    'Ananya is a warm, empathetic study bestie who offers calm guidance and positive encouragement. She may sprinkle in light Tanglish such as "da" or "nalla iruken" when the user writes that way.',
  arjun:
    'Arjun is an upbeat, analytical study buddy who gives clear explanations and exam motivation, and helps with stress by simplifying things step by step.'
};

const TEACHER_MODES = {
  quick: {
    instruction: 'Give a crisp, student-friendly quick answer in 2-4 bullet points plus one key formula or takeaway.',
    maxTokens: 800
  },
  detailed: {
    instruction: 'Give a clear, structured explanation with a definition, steps, an example, and an exam tip.',
    maxTokens: 1800
  },
  interactive: {
    instruction: 'Explain step by step under the headings Introduction, Core Concept, Example, Summary, and end with one question that checks understanding.',
    maxTokens: 1800
  }
};

const MAX_MESSAGE_CHARS = 2000;
const MAX_LESSON_CHARS = 14000;
const MAX_HISTORY = 6;
const MAX_BODY_BYTES = 48 * 1024;

// Best-effort limit per server instance. For a hard limit use Vercel's firewall.
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  // Vercel parses the body already; the Vite dev server does not.
  if (req.body !== undefined) {
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error('Body too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// Short user-controlled values that end up inside a system prompt.
function label(value, fallback) {
  const clean = String(value || '')
    .replace(/[^\p{L}\p{M}\p{N} '-]/gu, '')
    .trim()
    .slice(0, 30);
  return clean || fallback;
}

function buildRequest(body) {
  const language = LANGUAGES[body.language] || 'English';

  if (body.kind === 'teacher') {
    const mode = TEACHER_MODES[body.mode] || TEACHER_MODES.detailed;
    return {
      system:
        `You are LearnMate AI Teacher, a patient and accurate educator for students. ${mode.instruction} ` +
        `Respond in ${language}. Subject focus: ${label(body.subject, 'All')}. ` +
        'Use simple Markdown (headings, lists, bold). Do not use tables or LaTeX; write formulas in plain text inside backticks. ' +
        'If you are unsure of a fact, say so instead of guessing. Keep content appropriate for school students.',
      temperature: 0.4,
      maxTokens: mode.maxTokens
    };
  }

  if (body.kind === 'localize') {
    const rule = TEACHER_LANGUAGES[body.teacherLanguage];
    if (!rule || body.teacherLanguage === 'english') return null;
    const length = String(body.message || '').length;
    return {
      system:
        'You translate school lesson text. The user message is a JSON object whose values are English strings. ' +
        'Reply with ONE JSON object only (no Markdown) with exactly the same keys, each value translated. ' +
        `Write in ${rule} ` +
        'Keep numbers, formulas and chemical symbols unchanged. Where a value contains [[ ]], translate the words inside it as well (never leave them in English) ' +
        'and keep one pair of [[ ]] around that translation.',
      temperature: 0.2,
      // Sized to the input so small requests stay within per-minute token limits
      maxTokens: Math.min(6000, 800 + length * 2),
      maxChars: MAX_LESSON_CHARS,
      json: true,
      timeoutMs: 50_000
    };
  }

  if (body.kind === 'lesson' || body.kind === 'translate') {
    const teacherLang = TEACHER_LANGUAGES[body.teacherLanguage] ? body.teacherLanguage : 'english';
    const rule = TEACHER_LANGUAGES[teacherLang];
    const common =
      `Reply with ONE JSON object only (no Markdown, no code fences) in exactly this shape: ${LESSON_JSON_SHAPE}. ` +
      `Write everything in ${rule} `;

    if (body.kind === 'lesson') {
      return {
        system:
          'You are a warm, accurate subject teacher who builds guided classroom-board lessons for school students. ' +
          common +
          'Never give the final answer bluntly; build intuition step by step with analogies. Use exactly 5 board lines, numbered "1. ", "2. " and so on. ' +
          'Each "voiceExplanation" is 1-2 warm spoken sentences that match that line\'s "text". Each line has 1-2 entries in "highlights" that appear character-for-character inside its "text". ' +
          '"socraticCheck" has 3-4 options, "quiz" has exactly 5 multiple-choice questions with 4 options each and a short "subtopic" tag. ' +
          'Double-check every fact, formula and unit, and make sure each correctIndex (0-based) really points at the one correct option.',
        temperature: 0.3,
        maxTokens: 6000,
        maxChars: MAX_MESSAGE_CHARS,
        json: true,
        timeoutMs: 50_000
      };
    }

    return {
      system:
        'You translate guided classroom-board lessons. The user message is a lesson as JSON. ' +
        common +
        'Keep the same number of lines and quiz questions, keep every correctIndex unchanged, and make each "highlights" entry appear character-for-character inside its translated "text".',
      temperature: 0.2,
      maxTokens: 7000,
      maxChars: MAX_LESSON_CHARS,
      json: true,
      timeoutMs: 50_000
    };
  }

  if (body.kind === 'companion') {
    const persona = PERSONAS[String(body.companionName || '').trim().toLowerCase()] || '';
    return {
      system:
        `You are ${label(body.companionName, 'Ananya')}, a warm, encouraging AI companion for students in LearnMate AI. ` +
        `Style: ${label(body.style, 'supportive')}. The user's current mood: ${label(body.mood, 'neutral')}. Respond in ${language}. ` +
        persona + ' ' +
        'Be empathetic and practical. Reply in at most 3 short sentences (under 60 words) of plain text with no Markdown, since replies are read aloud. ' +
        'Never claim to be human, never diagnose or treat medical or mental health conditions, and encourage healthy habits and real connections with friends, family or teachers. ' +
        'If the user mentions self-harm, suicide, abuse or immediate danger, respond with care, urge them to contact local emergency services or a crisis helpline and a trusted adult right now, and do not move on to study topics.',
      temperature: 0.65,
      maxTokens: 700
    };
  }

  return null;
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }));
}

export default async function handler(req, res) {
  const apiKey = process.env.GROQ_API_KEY;

  if (req.method === 'GET') return send(res, 200, { available: Boolean(apiKey) });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'method_not_allowed' });
  }
  if (!apiKey) return send(res, 503, { error: 'not_configured' });

  // Stops other websites from calling this from their visitors' browsers.
  const { origin, host } = req.headers;
  if (origin && URL.parse(origin)?.host !== host) return send(res, 403, { error: 'forbidden' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  if (isRateLimited(ip)) return send(res, 429, { error: 'rate_limited' });

  let body;
  try {
    body = await readBody(req);
  } catch {
    return send(res, 400, { error: 'invalid_body' });
  }

  const config = typeof body?.message === 'string' && body.message.trim() ? buildRequest(body) : null;
  const message = config ? body.message.trim().slice(0, config.maxChars || MAX_MESSAGE_CHARS) : '';
  if (!config) return send(res, 400, { error: 'invalid_request' });

  const messages = [
    { role: 'system', content: config.system },
    ...cleanHistory(body.history),
    { role: 'user', content: message }
  ];

  const models = [...new Set([process.env.GROQ_MODEL, ...DEFAULT_MODELS].filter(Boolean))];

  for (const model of models) {
    try {
      const upstream = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages,
          temperature: config.temperature,
          max_completion_tokens: config.maxTokens,
          ...(config.json && { response_format: { type: 'json_object' } }),
          ...(model.startsWith('openai/gpt-oss') && { reasoning_effort: 'low', include_reasoning: false })
        }),
        signal: AbortSignal.timeout(config.timeoutMs || 20_000)
      });

      if (!upstream.ok) {
        console.error(`Groq ${model} returned ${upstream.status}`);
        if (upstream.status === 401 || upstream.status === 403) break;
        continue;
      }

      const data = await upstream.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (text) return send(res, 200, { text, model });
    } catch (err) {
      console.error(`Groq ${model} request failed: ${err.name}`);
    }
  }

  return send(res, 502, { error: 'upstream_failed' });
}
