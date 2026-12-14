import { useEffect, useState } from 'react';
import { dismissInstallBanner, isInstallBannerDismissed } from '../services/storageService';

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator?.standalone === true
    );
  });
  const [dismissed, setDismissed] = useState(() => isInstallBannerDismissed());

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return { outcome: 'unsupported' };
    try {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (result?.outcome === 'accepted') {
        setIsInstalled(true);
      }
      return result;
    } catch {
      return { outcome: 'error' };
    }
  };

  const dismiss = () => {
    dismissInstallBanner();
    setDismissed(true);
  };

  return {
    canAutoInstall: Boolean(deferredPrompt),
    isInstalled,
    dismissed,
    promptInstall,
    dismiss
  };
}
