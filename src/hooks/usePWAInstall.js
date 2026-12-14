import { useEffect, useState } from 'react';
import { dismissInstallBanner, isInstallBannerDismissed } from '../services/storageService';

let savedPrompt = null;
const listeners = new Set();

function setSavedPrompt(value) {
  savedPrompt = value;
  listeners.forEach((listener) => listener(value));
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    setSavedPrompt(e);
  });
  window.addEventListener('appinstalled', () => setSavedPrompt(null));
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(savedPrompt);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator?.standalone === true
    );
  });
  const [dismissed, setDismissed] = useState(() => isInstallBannerDismissed());

  useEffect(() => {
    listeners.add(setDeferredPrompt);
    setDeferredPrompt(savedPrompt);
    const onAppInstalled = () => setIsInstalled(true);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      listeners.delete(setDeferredPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return { outcome: 'unsupported' };
    try {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      setSavedPrompt(null);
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
