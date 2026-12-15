import { findBestMatchingLesson, searchLessons } from './lessonService';
import { getSupportiveFallbackReply } from '../data/companionResponses';

export const RECOMMENDED_LOCAL_MODELS = [
  {
    id: 'SmolLM2-360M-Instruct-q4f16_1-MLC',
    fallbackId: 'SmolLM2-360M-Instruct-q4f32_1-MLC',
    label: 'SmolLM2 360M (Ultra-Light Mobile)',
    sizeHint: '~260 MB download',
    description: 'Fastest on-device model for quick study Q&A and companion chat.'
  },
  {
    id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
    fallbackId: 'Llama-3.2-1B-Instruct-q4f32_1-MLC',
    label: 'Llama 3.2 1B Instruct',
    sizeHint: '~700 MB download',
    description: 'Higher reasoning quality for explanations on devices with stronger WebGPU.'
  }
];

class AIService {
  constructor() {
    this.engine = null;
    this.loadedModelId = null;
    this.isLoading = false;
    this.cancelRequested = false;
  }

  async checkDeviceCapabilities() {
    const hasWebGPU = typeof navigator !== 'undefined' && 'gpu' in navigator;
    let adapterInfo = null;
    let supportsF16 = false;
    let gpuReason = '';

    if (hasWebGPU) {
      try {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) {
          supportsF16 = adapter.features?.has('shader-f16') || false;
          adapterInfo = adapter.info ? `${adapter.info.vendor || 'WebGPU'} ${adapter.info.architecture || ''}`.trim() : 'WebGPU Ready';
        } else {
          gpuReason = 'No active WebGPU adapter detected on this browser.';
        }
      } catch {
        gpuReason = 'WebGPU adapter initialization blocked.';
      }
    } else {
      gpuReason = 'WebGPU is not supported on this browser. Built-in Learning Mode remains fully available.';
    }

    let storageQuotaMB = null;
    try {
      if (navigator.storage?.estimate) {
        const est = await navigator.storage.estimate();
        storageQuotaMB = Math.round(((est.quota || 0) - (est.usage || 0)) / (1024 * 1024));
      }
    } catch {
      // ignore
    }

    const deviceMemoryGB = typeof navigator !== 'undefined' && navigator.deviceMemory ? navigator.deviceMemory : null;
    const compatible = Boolean(adapterInfo);

    return {
      compatible,
      hasWebGPU,
      supportsF16,
      adapterInfo,
      gpuReason,
      storageQuotaMB,
      deviceMemoryGB,
      loadedModelId: this.loadedModelId
    };
  }

  async loadLocalModel(modelEntry, onProgress) {
    if (this.isLoading) {
      throw new Error('Model download already in progress.');
    }
    const caps = await this.checkDeviceCapabilities();
    if (!caps.compatible) {
      throw new Error(caps.gpuReason || 'This device does not support WebGPU local AI models.');
    }

    const targetModelId = caps.supportsF16 ? modelEntry.id : modelEntry.fallbackId || modelEntry.id;
    this.isLoading = true;
    this.cancelRequested = false;

    try {
      const webllm = await import('@mlc-ai/web-llm');
      if (this.cancelRequested) throw new Error('Download cancelled by user.');

      const engine = await webllm.CreateMLCEngine(targetModelId, {
        initProgressCallback: (report) => {
          if (this.cancelRequested) return;
          onProgress?.({
            progress: Math.round((report.progress || 0) * 100),
            text: report.text || 'Preparing local AI model...'
          });
        }
      });

      if (this.cancelRequested) {
        await engine.unload?.();
        throw new Error('Download cancelled by user.');
      }

      this.engine = engine;
      this.loadedModelId = targetModelId;
      return { ok: true, modelId: targetModelId };
    } finally {
      this.isLoading = false;
    }
  }

  cancelModelLoad() {
    this.cancelRequested = true;
    this.isLoading = false;
  }

  async unloadModel() {
    this.cancelRequested = true;
    if (this.engine) {
      try {
        await this.engine.unload?.();
      } catch {
        // ignore
      }
    }
    this.engine = null;
    this.loadedModelId = null;
  }

  isLocalModelReady() {
    return Boolean(this.engine && this.loadedModelId);
  }

  checkCloud() {
    this.cloudCheck ??= fetch('/api/chat')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => Boolean(data?.available))
      .catch(() => {
        this.cloudCheck = null;
        return false;
      });
    return this.cloudCheck;
  }

  /** Returns { text, model }, or null so callers can fall back to built-in content. */
  async askCloud({ history, ...payload }) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          history: history.slice(-6).map((m) => ({ role: m.role, content: String(m.text).slice(0, 2000) }))
        }),
        signal: AbortSignal.timeout(45000)
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.text ? data : null;
    } catch {
      return null;
    }
  }

  async askTeacher({ question, mode = 'detailed', subjectFilter = 'All', language = 'en', history = [] }) {
    const cleanQ = String(question || '').trim();
    const matchedLesson = findBestMatchingLesson(cleanQ);
    const lessonLinks = {
      matchedLessonId: matchedLesson?.id || null,
      matchedLessonTitle: matchedLesson?.title || null,
      suggestedFollowUps: matchedLesson
        ? [
            `Give me an example of ${matchedLesson.title}`,
            `What are the exam tips for ${matchedLesson.title}?`,
            `Start interactive lesson for ${matchedLesson.title}`
          ]
        : ['Give me a real-world example', 'Quiz me with a practice question', 'Summarize in 3 bullets']
    };

    // 1. If user has downloaded & enabled Local On-Device AI, use it!
    if (this.engine && this.loadedModelId) {
      try {
        const modeInstruction =
          mode === 'quick'
            ? 'Give a crisp, student-friendly quick answer in 2-4 bullet points plus one key formula or takeaway.'
            : mode === 'interactive'
            ? 'Explain step-by-step with clear numbered headings (Introduction, Core Concept, Example, Summary) suitable for interactive teaching.'
            : 'Provide a clear, structured educational explanation with definition, steps, an example, and exam tip.';

        const langName = language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : 'English';
        const systemPrompt = `You are LearnMate AI Teacher, a patient, accurate educator. ${modeInstruction} Respond in ${langName}. Focus on subject area: ${subjectFilter}.`;

        const messages = [
          { role: 'system', content: systemPrompt },
          ...history.slice(-4).map((m) => ({ role: m.role, content: m.text })),
          { role: 'user', content: cleanQ }
        ];

        const reply = await this.engine.chat.completions.create({
          messages,
          temperature: 0.4,
          max_tokens: mode === 'quick' ? 220 : 480
        });

        const content = reply?.choices?.[0]?.message?.content?.trim();
        if (content) {
          return {
            source: 'local-ai',
            modelId: this.loadedModelId,
            mode,
            text: content,
            ...lessonLinks
          };
        }
      } catch {
        // Fall through to online AI, then the built-in knowledge base
      }
    }

    const cloud = await this.askCloud({
      kind: 'teacher',
      message: cleanQ,
      mode,
      subject: subjectFilter,
      language,
      history
    });
    if (cloud) {
      return { source: 'cloud-ai', modelId: cloud.model, mode, text: cloud.text, ...lessonLinks };
    }

    // 2. Built-in Educational Knowledge Base fallback (honest, accurate, never hallucinated)
    if (matchedLesson) {
      const text = this.formatBuiltInLessonAnswer(matchedLesson, mode, cleanQ);
      return {
        source: 'built-in',
        mode,
        text,
        matchedLessonId: matchedLesson.id,
        matchedLessonTitle: matchedLesson.title,
        suggestedFollowUps: [
          `Launch interactive lesson: ${matchedLesson.title}`,
          `Show key formulas & exam tips for ${matchedLesson.title}`,
          `Give me an example from ${matchedLesson.title}`
        ]
      };
    }

    // 3. Honest unsupported fallback: search related lessons by subject or keyword without making up facts
    const nearby = subjectFilter !== 'All' ? searchLessons(subjectFilter).slice(0, 3) : [];
    const suggestionList =
      nearby.length > 0
        ? nearby.map((l) => `- **${l.title}** (${l.subject})`).join('\n')
        : `- **Photosynthesis** (Biology)\n- **Newton's Laws of Motion** (Physics)\n- **Pythagorean Theorem** (Mathematics)\n- **Introduction to Machine Learning** (Artificial Intelligence)`;

    return {
      source: 'built-in',
      mode,
      unsupported: true,
      text:
        `The online AI isn't reachable right now, and I don't have a built-in lesson matching **"${cleanQ}"**.\n\n` +
        `To stay accurate and avoid making up facts, here are verified built-in lessons you can explore right away:\n${suggestionList}\n\n` +
        `> **Tip:** Check your internet connection and ask again. On devices with WebGPU, **Local AI** above also works offline.`,
      matchedLessonId: null,
      suggestedFollowUps: [
        'Explain Photosynthesis',
        "Explain Newton's Laws of Motion",
        'Explain Pythagorean Theorem'
      ]
    };
  }

  formatBuiltInLessonAnswer(lesson, mode, query = '') {
    const qLower = query.toLowerCase();
    const wantsFormula = qLower.includes('formula') || qLower.includes('equation') || qLower.includes('exam');
    const wantsExample = qLower.includes('example');

    if (wantsFormula && (lesson.formulas?.length || lesson.examTips?.length)) {
      const formulasBlock = (lesson.formulas || []).map((f) => `- \`${f}\``).join('\n');
      const tipsBlock = (lesson.examTips || []).map((t) => `- ${t}`).join('\n');
      return (
        `### ${lesson.title} — Key Formulas & Exam Tips\n\n` +
        (formulasBlock ? `**Formulas & Equations:**\n${formulasBlock}\n\n` : '') +
        (tipsBlock ? `**Exam-Focused Points:**\n${tipsBlock}` : '')
      );
    }

    if (wantsExample && lesson.example) {
      return (
        `### Example: ${lesson.title}\n\n${lesson.example}\n\n` +
        `**Summary:** ${lesson.summary}`
      );
    }

    if (mode === 'quick') {
      const bullets = lesson.keyTakeaways.slice(0, 3).map((k) => `- ${k}`).join('\n');
      const formulaLine = lesson.formulas?.[0] ? `\n\n**Key Formula:** \`${lesson.formulas[0]}\`` : '';
      return `### Quick Answer: ${lesson.title}\n\n${lesson.summary}\n\n${bullets}${formulaLine}`;
    }

    if (mode === 'interactive') {
      const stepPreview = lesson.steps
        .map((s, idx) => `${idx + 1}. **${s.heading}** — ${s.sentences?.[0]?.text || s.displayText}`)
        .join('\n');
      return (
        `### Interactive Teaching Plan: ${lesson.title}\n\n` +
        `This topic is divided into **${lesson.steps.length} guided teaching steps** with synchronized voice narration, animated pointer guidance, highlighted notes, and diagrams:\n\n` +
        `${stepPreview}\n\n` +
        `Tap **Start Interactive Lesson** below to open the guided classroom!`
      );
    }

    // Detailed explanation mode
    const sections = lesson.steps
      .map((s) => `#### ${s.heading}\n${s.displayText}`)
      .join('\n\n');
    const formulas = lesson.formulas?.length
      ? `\n\n**Key Formulas:**\n${lesson.formulas.map((f) => `- \`${f}\``).join('\n')}`
      : '';
    const example = lesson.example ? `\n\n**Worked Example:** ${lesson.example}` : '';
    return `### ${lesson.title} (${lesson.subject})\n\n${sections}${formulas}${example}`;
  }

  async askCompanion({ message, mood = 'neutral', companionName = 'Ananya', style = 'supportive', language = 'en', history = [] }) {
    const cleanMsg = String(message || '').trim();

    if (this.engine && this.loadedModelId) {
      try {
        const langName = language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : 'English';
        const systemPrompt =
          `You are ${companionName}, a warm, encouraging AI companion in LearnMate AI. ` +
          `Style: ${style}. Current user mood: ${mood}. Language: ${langName}. ` +
          `Be empathetic, practical, and concise (2-4 sentences). Never claim to be human, never diagnose or treat medical/mental health conditions, and encourage healthy habits and real-world connections with friends, family, or teachers.`;

        const messages = [
          { role: 'system', content: systemPrompt },
          ...history.slice(-4).map((m) => ({ role: m.role, content: m.text })),
          { role: 'user', content: cleanMsg }
        ];

        const reply = await this.engine.chat.completions.create({
          messages,
          temperature: 0.65,
          max_tokens: 180
        });

        const text = reply?.choices?.[0]?.message?.content?.trim();
        if (text) {
          return {
            text,
            source: 'local-ai',
            modelId: this.loadedModelId
          };
        }
      } catch {
        // Fall through to online AI, then built-in companion responses
      }
    }

    const cloud = await this.askCloud({
      kind: 'companion',
      message: cleanMsg,
      mood,
      companionName,
      style,
      language,
      history
    });
    if (cloud) {
      return { text: cloud.text, source: 'cloud-ai', modelId: cloud.model };
    }

    return {
      text: getSupportiveFallbackReply({ message: cleanMsg, mood, companionName, style, language }),
      source: 'built-in'
    };
  }
}

export const aiService = new AIService();
