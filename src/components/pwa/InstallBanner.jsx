import { useEffect, useId, useRef, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { BRAND } from '../../utils/brand';

export function InstallBanner() {
  const { canAutoInstall, isInstalled, dismissed, promptInstall, dismiss } = usePWAInstall();
  const [showHelpModal, setShowHelpModal] = useState(false);
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (showHelpModal && !dialog.open) dialog.showModal();
    else if (!showHelpModal && dialog.open) dialog.close();
  }, [showHelpModal]);

  if (isInstalled || dismissed) return null;

  const handleInstallClick = async () => {
    if (canAutoInstall) {
      await promptInstall();
    } else {
      setShowHelpModal(true);
    }
  };

  return (
    <>
      <div className="rounded-3xl p-3 bg-white border border-indigo-100 shadow-sm flex items-center gap-2.5">
        <img
          src="/icons/icon-192x192.png"
          alt=""
          className="w-10 h-10 rounded-2xl shrink-0"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-slate-900 leading-tight">Install the app</p>
          <p className="text-xs text-slate-500 leading-snug mt-0.5">Full screen, works offline</p>
        </div>
        <button
          type="button"
          onClick={handleInstallClick}
          className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Install
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Not now"
          className="shrink-0 p-2 -mr-1 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={titleId}
        onClose={() => setShowHelpModal(false)}
        className="w-full"
      >
        <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-200">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 flex items-center justify-center">
                <Smartphone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 id={titleId} className="text-base font-bold">
                Install {BRAND.appName}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setShowHelpModal(false)}
              aria-label="Close install instructions"
              className="p-2 rounded-xl hover:bg-slate-100"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-3 text-xs text-slate-600">
            <div className="p-3 rounded-2xl bg-slate-100">
              <p className="font-semibold text-slate-900 mb-1">Google Chrome (Android)</p>
              <p>Tap the <strong>⋮</strong> browser menu at the top right, then choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-100">
              <p className="font-semibold text-slate-900 mb-1">Safari (iPhone / iPad)</p>
              <p>Tap the <strong>Share</strong> icon, scroll down, and tap <strong>Add to Home Screen</strong>.</p>
            </div>
          </div>
          <form method="dialog" className="mt-4 flex justify-end">
            <button
              type="submit"
              autoFocus
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              Got It
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
