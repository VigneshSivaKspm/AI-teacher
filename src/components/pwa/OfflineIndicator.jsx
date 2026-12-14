import { RefreshCw, WifiOff } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useApp } from '../../context/AppContext';
import { t } from '../../utils/i18n';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { profile } = useApp();
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker
  } = useRegisterSW();

  if (isOnline && !needRefresh) return null;

  return (
    <div className="shrink-0 space-y-2 px-3.5 pt-2">
      {!isOnline && (
        <div
          role="status"
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-800 text-xs font-medium"
        >
          <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(profile.language || 'en', 'offlineNotice')}</span>
        </div>
      )}

      {needRefresh && (
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-medium shadow-md">
          <span>A new version of LearnMate AI is ready offline.</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => updateServiceWorker(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white text-indigo-700 font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Update
            </button>
            <button
              type="button"
              onClick={() => setNeedRefresh(false)}
              className="px-2 py-1.5 rounded-xl bg-white/15"
            >
              Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
