import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const arrowClass =
  'inline-flex items-center justify-center size-9 rounded-xl bg-white border border-slate-200 text-slate-700 disabled:opacity-35';

/**
 * Shows as many fixed-height rows as fit in the remaining space and pages the rest,
 * so the screen itself never scrolls. `rowRem` is the row height in rem.
 */
export function PagedList({ items, page, onPageChange, renderItem, rowRem = 4.25, gapPx = 8 }) {
  const [perPage, setPerPage] = useState(1);

  const measure = useCallback(
    (node) => {
      if (!node) return undefined;
      const update = () => {
        const rowPx = rowRem * parseFloat(getComputedStyle(document.documentElement).fontSize);
        setPerPage(Math.max(1, Math.floor((node.clientHeight + gapPx) / (rowPx + gapPx))));
      };
      update();
      const observer = new ResizeObserver(update);
      observer.observe(node);
      return () => observer.disconnect();
    },
    [rowRem, gapPx]
  );

  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(page, pageCount - 1);
  const visible = items.slice(current * perPage, (current + 1) * perPage);

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2">
      <div ref={measure} className="flex-1 min-h-0 overflow-y-auto flex flex-col" style={{ gap: gapPx }}>
        {visible.map((item) => (
          <div key={item.id} className="shrink-0" style={{ height: `${rowRem}rem` }}>
            {renderItem(item)}
          </div>
        ))}
      </div>

      {pageCount > 1 && (
        <div className="shrink-0 flex items-center justify-between">
          <button
            type="button"
            className={arrowClass}
            disabled={current === 0}
            onClick={() => onPageChange(current - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="text-xs font-medium text-slate-500" aria-live="polite">
            Page {current + 1} of {pageCount}
          </span>
          <button
            type="button"
            className={arrowClass}
            disabled={current >= pageCount - 1}
            onClick={() => onPageChange(current + 1)}
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
