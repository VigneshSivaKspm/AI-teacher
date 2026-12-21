import { forwardRef } from 'react';
import { BookmarkPlus } from 'lucide-react';

const HIGHLIGHT_CLASSES = {
  yellow: 'bg-amber-200/80 text-slate-900 px-1 rounded font-semibold',
  keyword: 'font-bold text-indigo-700 bg-indigo-500/10 px-1 rounded',
  definition: 'font-semibold text-purple-700 border-b-2 border-purple-400/70 px-0.5',
  formula: 'font-mono text-xs sm:text-sm font-bold px-1.5 py-0.5 rounded-lg bg-blue-500/15 text-blue-800 border border-blue-500/25',
  note: 'font-semibold text-emerald-700 bg-emerald-500/10 px-1 rounded',
  exam: 'font-bold text-rose-700 bg-rose-500/12 px-1.5 py-0.5 rounded border border-rose-500/20'
};

const KIND_BADGE = {
  yellow: 'Key Point',
  keyword: 'Keyword',
  definition: 'Definition',
  formula: 'Formula',
  note: 'Important Note',
  exam: 'Exam Focus'
};

export const HighlightedSentence = forwardRef(function HighlightedSentence(
  { sentence, isActive, onSelect, onSavePoint, badges = KIND_BADGE, saveLabel = 'Save note' },
  ref
) {
  const { text, highlight } = sentence;

  const renderTextWithHighlight = () => {
    if (!highlight?.phrase) return text;
    const idx = text.toLowerCase().indexOf(highlight.phrase.toLowerCase());
    if (idx === -1) return text;

    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + highlight.phrase.length);
    const after = text.slice(idx + highlight.phrase.length);
    const cls = HIGHLIGHT_CLASSES[highlight.kind] || HIGHLIGHT_CLASSES.yellow;

    return (
      <>
        {before}
        <mark className={cls}>{match}</mark>
        {after}
      </>
    );
  };

  return (
    <div
      ref={ref}
      onClick={onSelect}
      className={`group relative pl-6 pr-2 py-2 rounded-2xl transition-all cursor-pointer ${
        isActive
          ? 'bg-indigo-500/10 ring-1 ring-indigo-500/40 shadow-sm'
          : 'hover:bg-slate-100/70'
      }`}
    >
      <p className="text-sm leading-relaxed text-slate-800 m-0">
        {renderTextWithHighlight()}
      </p>

      {(isActive || highlight?.kind) && (
        <div className="mt-1.5 flex items-center justify-between gap-2">
          {highlight?.kind ? (
            <span className="inline-flex items-center text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700">
              {badges[highlight.kind] || 'Highlight'}
            </span>
          ) : (
            <span />
          )}

          {onSavePoint && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSavePoint(text);
              }}
              aria-label="Save this point to study notes"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline py-0.5 px-1.5 rounded-lg"
            >
              <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
              {saveLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
});
