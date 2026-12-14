import { useEffect, useId, useRef } from 'react';
import { AlertCircle } from 'lucide-react';

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const pointerDownOutside = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) {
          const val = dialogRef.current.returnValue;
          dialogRef.current.returnValue = '';
          if (val === 'confirm') {
            onConfirm?.();
          } else {
            onCancel?.();
          }
        }
      }}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pointerDownOutside.current = isOutside(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (dialogRef.current && pointerDownOutside.current && isOutside(e, dialogRef.current)) {
          dialogRef.current.close('cancel');
        }
      }}
      className="w-full"
    >
      <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-3 mb-3">
          <div
            className={`w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center ${
              destructive
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
            }`}
          >
            <AlertCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 id={titleId} className="text-base font-bold leading-snug">
              {title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{message}</p>
          </div>
        </div>

        <form method="dialog" className="flex items-center justify-end gap-2.5 mt-5">
          <button
            type="submit"
            value="cancel"
            autoFocus
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="submit"
            value="confirm"
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${
              destructive
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {confirmLabel}
          </button>
        </form>
      </div>
    </dialog>
  );
}
