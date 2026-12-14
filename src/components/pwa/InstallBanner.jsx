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
      <div className="rounded-3xl p-3.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 flex items-center gap-3">
        <img
          src="/icons/icon-192x192.png"
          alt={`${BRAND.appName} logo`}
          className="w-11 h-11 rounded-2xl shrink-0 shadow-md bg-white/10"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-tight">Install {BRAND.appName}</p>
          <p className="text-[11px] text-indigo-100 leading-snug mt-0.5">
            Launch full-screen like a native Android app &amp; study offline.
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white text-indigo-700 text-xs font-bold shadow-sm hover:bg-indigo-50 transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Install Now
          </button>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Not Now"
            className="px-2.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-medium transition-colors"
          >
            Not Now
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={titleId}
        onClose={() => setShowHelpModal(false)}
        className="w-full"
      >
        <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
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
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
              <p className="font-semibold text-slate-900 dark:text-white mb-1">Google Chrome (Android)</p>
              <p>Tap the <strong>⋮</strong> browser menu at the top right, then choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
              <p className="font-semibold text-slate-900 dark:text-white mb-1">Safari (iPhone / iPad)</p>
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
