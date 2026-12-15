import { useEffect, useRef, useState } from 'react';
import { Globe, Loader2, Sparkles, X } from 'lucide-react';
import { TEACHER_LANGUAGES, TEACHER_UI_TEXT } from './data/teacherLanguages';
import { generateLesson } from './luminaStore';

const EXAMPLES = ['How does photosynthesis work?', 'Why is a² + b² = c²?', 'What is Ohm’s law?'];

/** Bottom sheet: ask for any topic and get a guided board lesson built by the AI. */
export function LessonBuilderSheet({ open, language, onClose, onBuilt, onChangeLanguage }) {
  const ui = TEACHER_UI_TEXT[language];
  const langMeta = TEACHER_LANGUAGES[language];
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setError('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e) => e.key === 'Escape' && !busy && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, busy, onClose]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const lesson = await generateLesson(question, language);
      setQuestion('');
      onBuilt(lesson);
    } catch (err) {
      setError(err.message || 'Could not build the lesson.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center">
      <button type="button" aria-label="Close" disabled={busy} onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-label="Build a guided lesson"
        className="relative w-full max-w-md rounded-t-3xl bg-white shadow-2xl p-4 space-y-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-start gap-3">
          <span className="shrink-0 flex items-center justify-center size-9 rounded-xl bg-indigo-50 text-indigo-600">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-slate-900">Build a guided lesson</h2>
            <p className="text-xs text-slate-500 leading-snug">
              Ask about any topic. The AI teacher builds a board with highlights, voice, a video and a 5-question check.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
            className="shrink-0 flex items-center justify-center size-9 rounded-xl text-slate-500 hover:bg-slate-100 disabled:opacity-40"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <textarea
          ref={inputRef}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={300}
          rows={3}
          disabled={busy}
          placeholder={ui.askPlaceholder}
          aria-label="Topic or question"
          className="w-full resize-none rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 disabled:bg-slate-50"
        />

        <div className="flex flex-wrap gap-1.5">
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              disabled={busy}
              onClick={() => setQuestion(example)}
              className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-medium text-slate-600 disabled:opacity-50"
            >
              {example}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="text-xs text-rose-700 bg-rose-50 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onChangeLanguage}
            disabled={busy}
            className="shrink-0 h-11 px-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 disabled:opacity-50"
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            {langMeta.nativeName}
          </button>
          <button
            type="submit"
            disabled={busy || question.trim().length < 3}
            className="flex-1 min-w-0 h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold disabled:opacity-50"
          >
            {busy ? <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" /> : <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span className="truncate">{busy ? ui.askingButton : ui.askButton}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
