import { useEffect } from 'react';
import { Check, Globe, X } from 'lucide-react';
import { TEACHER_LANGUAGE_LIST, TEACHER_UI_TEXT } from './data/teacherLanguages';

/** Bottom sheet for choosing the language the teacher speaks and writes in. */
export function LanguageSheet({ open, value, onSelect, onClose }) {
  const ui = TEACHER_UI_TEXT[value] || TEACHER_UI_TEXT.english;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ui.pickerTitle}
        className="relative w-full max-w-md max-h-[88dvh] flex flex-col rounded-t-3xl bg-white shadow-2xl"
      >
        <div className="shrink-0 flex items-start gap-3 px-4 pt-4 pb-2">
          <span className="shrink-0 flex items-center justify-center size-9 rounded-xl bg-indigo-50 text-indigo-600">
            <Globe className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-slate-900 leading-snug">{ui.pickerEyebrow}</h2>
            <p className="text-xs text-slate-500 leading-snug mt-0.5 line-clamp-2">{ui.pickerSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.cancelButton}
            className="shrink-0 flex items-center justify-center size-9 rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div role="radiogroup" aria-label={ui.pickerEyebrow} className="min-h-0 overflow-y-auto px-4 pb-4 pt-1 space-y-1.5">
          {TEACHER_LANGUAGE_LIST.map((option) => {
            const selected = option.id === value;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  onSelect(option.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left ${
                  selected ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white'
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold text-slate-900 leading-tight">{option.nativeName}</span>
                  <span className="block text-[11px] text-slate-500">{option.englishName}</span>
                </span>
                <span
                  className={`shrink-0 flex items-center justify-center size-6 rounded-full border ${
                    selected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
