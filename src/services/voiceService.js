// Android reports languages as ta_IN, other browsers as ta-IN
const voiceLang = (voice) => String(voice.lang || '').toLowerCase().replace('_', '-');

class VoiceService {
  constructor() {
    this.sessionToken = 0;
    this.activeRecognition = null;
    this.fallbackTimer = null;
    this.isPausedState = false;
  }

  isSynthesisSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  isRecognitionSupported() {
    return (
      typeof window !== 'undefined' &&
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }

  getVoices() {
    if (!this.isSynthesisSupported()) return [];
    try {
      return window.speechSynthesis.getVoices() || [];
    } catch {
      return [];
    }
  }

  onVoicesChanged(callback) {
    if (!this.isSynthesisSupported()) return () => {};
    const handler = () => callback(this.getVoices());
    window.speechSynthesis.addEventListener?.('voiceschanged', handler);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handler);
    };
  }

  pickVoice(preferredURI, langCode = 'en-IN') {
    const voices = this.getVoices();
    if (!voices.length) return null;
    const baseLang = langCode.split('-')[0].toLowerCase();
    // A saved voice is only used when it speaks the requested language
    if (preferredURI) {
      const exact = voices.find((v) => v.voiceURI === preferredURI);
      if (exact && voiceLang(exact).startsWith(baseLang)) return exact;
    }
    const match =
      voices.find((v) => voiceLang(v) === langCode.toLowerCase()) ||
      voices.find((v) => voiceLang(v).startsWith(baseLang));
    if (match) return match;
    // Never read Tamil, Hindi etc. with an English voice; let the device choose by language
    if (baseLang !== 'en') return null;
    return voices.find((v) => v.default) || voices[0];
  }

  /** False only when the device lists its voices and none speaks this language. */
  hasVoiceFor(langCode = 'en-IN') {
    const voices = this.getVoices();
    const baseLang = langCode.split('-')[0].toLowerCase();
    return !voices.length || voices.some((v) => voiceLang(v).startsWith(baseLang));
  }

  stop() {
    this.sessionToken += 1;
    this.isPausedState = false;
    if (this.fallbackTimer) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.isSynthesisSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  pause() {
    if (this.fallbackTimer) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    this.isPausedState = true;
    if (this.isSynthesisSupported()) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // ignore
      }
    }
  }

  resume() {
    this.isPausedState = false;
    if (this.isSynthesisSupported()) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // ignore
      }
    }
  }

  /**
   * Speaks a single text string safely, cancelling any previous audio first.
   */
  speak(text, options = {}) {
    const {
      voiceURI = '',
      lang = 'en-IN',
      rate = 1.0,
      pitch = 1.0,
      onStart,
      onBoundary,
      onEnd,
      onError,
      silentFallbackMs = 0
    } = options;

    this.stop();
    const token = this.sessionToken;
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      onEnd?.();
      return token;
    }

    if (!this.isSynthesisSupported()) {
      onStart?.();
      if (silentFallbackMs > 0) {
        this.fallbackTimer = setTimeout(() => {
          if (this.sessionToken === token) onEnd?.();
        }, silentFallbackMs);
      } else {
        const estimatedMs = Math.min(9000, Math.max(2200, Math.round((cleanText.split(/\s+/).length / 2.6) * (1000 / Math.max(0.5, rate)))));
        this.fallbackTimer = setTimeout(() => {
          if (this.sessionToken === token) onEnd?.();
        }, estimatedMs);
      }
      return token;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      const voice = this.pickVoice(voiceURI, lang);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || lang;
      utterance.rate = Math.min(2, Math.max(0.6, Number(rate) || 1));
      utterance.pitch = Math.min(1.5, Math.max(0.7, Number(pitch) || 1));

      let settled = false;
      const finish = (cb) => {
        if (settled || this.sessionToken !== token) return;
        settled = true;
        cb?.();
      };

      utterance.onstart = () => {
        if (this.sessionToken === token) onStart?.();
      };
      utterance.onboundary = (e) => {
        if (this.sessionToken === token) onBoundary?.(e);
      };
      utterance.onend = () => finish(onEnd);
      utterance.onerror = (e) => {
        // 'interrupted' or 'canceled' are normal when stopping/switching steps
        if (e?.error === 'interrupted' || e?.error === 'canceled') return;
        finish(() => onError?.(e));
      };

      // Chrome Android workaround: ensure voices/queue aren't stuck paused
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
      return token;
    } catch (err) {
      onError?.(err);
      return token;
    }
  }

  /**
   * Speaks an array of sentences sequentially with sentence-level callbacks and optional word boundary callbacks.
   */
  speakSentences(sentences, startIndex = 0, options = {}) {
    const {
      voiceURI = '',
      lang = 'en-IN',
      rate = 1.0,
      pitch = 1.0,
      onSentenceStart,
      onWordBoundary,
      onComplete,
      onError,
      silentMode = false
    } = options;

    this.stop();
    const token = this.sessionToken;
    const list = Array.isArray(sentences) ? sentences : [];

    const runSentence = (idx) => {
      if (this.sessionToken !== token) return;
      if (idx >= list.length) {
        onComplete?.();
        return;
      }

      onSentenceStart?.(idx);
      const raw = typeof list[idx] === 'string' ? list[idx] : list[idx]?.text || '';
      const clean = raw.trim();
      if (!clean) {
        runSentence(idx + 1);
        return;
      }

      if (silentMode || !this.isSynthesisSupported()) {
        const words = clean.split(/\s+/).length;
        const duration = Math.min(8000, Math.max(2000, Math.round((words / 2.6) * (1000 / Math.max(0.5, rate)))));
        this.fallbackTimer = setTimeout(() => {
          if (this.sessionToken === token && !this.isPausedState) {
            runSentence(idx + 1);
          }
        }, duration);
        return;
      }

      try {
        const utterance = new SpeechSynthesisUtterance(clean);
        const voice = this.pickVoice(voiceURI, lang);
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang || lang;
        utterance.rate = Math.min(2, Math.max(0.6, Number(rate) || 1));
        utterance.pitch = Math.min(1.5, Math.max(0.7, Number(pitch) || 1));

        let done = false;
        utterance.onboundary = (event) => {
          if (this.sessionToken !== token) return;
          if (event.name === 'word' || typeof event.charIndex === 'number') {
            onWordBoundary?.(idx, event.charIndex, event.charLength);
          }
        };
        utterance.onend = () => {
          if (done || this.sessionToken !== token) return;
          done = true;
          runSentence(idx + 1);
        };
        utterance.onerror = (err) => {
          if (err?.error === 'interrupted' || err?.error === 'canceled') return;
          if (done || this.sessionToken !== token) return;
          done = true;
          onError?.(err);
        };

        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        onError?.(err);
      }
    };

    runSentence(Math.max(0, startIndex));
    return token;
  }

  startRecognition({ lang = 'en-IN', onResult, onError, onEnd }) {
    this.stopRecognition();
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      onError?.('Speech recognition is not supported in this browser. Please type your message.');
      return null;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = lang;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        let finalText = '';
        let interimText = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalText += transcript;
          } else {
            interimText += transcript;
          }
        }
        onResult?.({ finalText: finalText.trim(), interimText: interimText.trim() });
      };

      recognition.onerror = (event) => {
        const msgMap = {
          'not-allowed': 'Microphone permission was denied. You can still type your message.',
          'no-speech': 'No speech was detected. Try speaking clearly closer to your mic.',
          network: 'Voice input requires an active connection on this browser.',
          aborted: ''
        };
        const msg = msgMap[event.error] ?? `Voice input unavailable (${event.error}).`;
        if (msg) onError?.(msg);
      };

      recognition.onend = () => {
        this.activeRecognition = null;
        onEnd?.();
      };

      this.activeRecognition = recognition;
      recognition.start();
      return recognition;
    } catch {
      onError?.('Could not start microphone voice input.');
      return null;
    }
  }

  stopRecognition() {
    if (this.activeRecognition) {
      try {
        this.activeRecognition.stop();
      } catch {
        // ignore
      }
      this.activeRecognition = null;
    }
  }
}

export const voiceService = new VoiceService();
