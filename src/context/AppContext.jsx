import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  applyFontSizeToDOM,
  applyThemeToDOM,
  dbDelete,
  dbGetAll,
  dbPut,
  getAppSettings,
  getUserProfile,
  initSchemaCheck,
  saveAppSettings,
  saveUserProfile,
  STORES
} from '../services/storageService';
import { computePerformanceMetrics, generateRecommendations } from '../services/recommendationService';
import { aiService } from '../services/aiService';
import { uid } from '../utils/formatters';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [profile, setProfile] = useState(() => getUserProfile());
  const [settings, setSettings] = useState(() => getAppSettings());
  const [savedItems, setSavedItems] = useState([]);
  const [lessonProgress, setLessonProgress] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [activityLog, setActivityLog] = useState([]);
  const [moodHistory, setMoodHistory] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [localModelId, setLocalModelId] = useState(() => aiService.loadedModelId);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = uid('toast');
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const refreshData = useCallback(async () => {
    const [saved, progress, results, activity, moods] = await Promise.all([
      dbGetAll(STORES.savedItems),
      dbGetAll(STORES.lessonProgress),
      dbGetAll(STORES.testResults),
      dbGetAll(STORES.activityLog),
      dbGetAll(STORES.moodHistory)
    ]);

    setSavedItems(saved.sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0)));
    setLessonProgress(progress.sort((a, b) => new Date(b.lastVisitedAt || 0) - new Date(a.lastVisitedAt || 0)));
    setTestResults(results.sort((a, b) => new Date(b.completedAt || 0) - new Date(a.completedAt || 0)));
    setActivityLog(activity);
    setMoodHistory(moods.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0)));
    setDataLoaded(true);
  }, []);

  useEffect(() => {
    initSchemaCheck();
    applyThemeToDOM(settings.theme);
    applyFontSizeToDOM(settings.fontSize);
    document.documentElement.lang = profile.language || 'en';
    refreshData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // React to OS theme changes & cross-tab storage updates
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const handleOSChange = () => {
      if (settings.theme === 'system') {
        applyThemeToDOM('system');
      }
    };
    const handleStorage = (e) => {
      if (e.key === 'color-scheme') {
        const nextSettings = getAppSettings();
        setSettings(nextSettings);
        applyThemeToDOM(nextSettings.theme);
      }
    };
    mq?.addEventListener?.('change', handleOSChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      mq?.removeEventListener?.('change', handleOSChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, [settings.theme]);

  const updateProfile = useCallback((partial) => {
    const next = saveUserProfile(partial);
    setProfile(next);
    if (partial.language) {
      document.documentElement.lang = partial.language;
    }
    return next;
  }, []);

  const updateSettings = useCallback((partial) => {
    const next = saveAppSettings(partial);
    setSettings(next);
    applyThemeToDOM(next.theme);
    applyFontSizeToDOM(next.fontSize);
    return next;
  }, []);

  const saveStudyItem = useCallback(
    async (item) => {
      const record = {
        id: item.id || uid('save'),
        kind: item.kind || 'note', // 'bookmark' | 'point' | 'note' | 'answer'
        lessonId: item.lessonId || null,
        subject: item.subject || 'General',
        title: item.title || 'Study Note',
        content: item.content || '',
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      await dbPut(STORES.savedItems, record);
      await refreshData();
      showToast('Saved to your study notes', 'success');
      return record;
    },
    [refreshData, showToast]
  );

  const removeStudyItem = useCallback(
    async (id) => {
      await dbDelete(STORES.savedItems, id);
      await refreshData();
      showToast('Removed from saved notes');
    },
    [refreshData, showToast]
  );

  const toggleLessonBookmark = useCallback(
    async (lesson) => {
      const existing = savedItems.find((i) => i.kind === 'bookmark' && i.lessonId === lesson.id);
      if (existing) {
        await dbDelete(STORES.savedItems, existing.id);
        await refreshData();
        showToast('Bookmark removed');
        return false;
      }
      await dbPut(STORES.savedItems, {
        id: `bm_${lesson.id}`,
        kind: 'bookmark',
        lessonId: lesson.id,
        subject: lesson.subject,
        title: lesson.title,
        content: lesson.summary,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      await refreshData();
      showToast('Lesson bookmarked for offline study', 'success');
      return true;
    },
    [savedItems, refreshData, showToast]
  );

  const metrics = useMemo(
    () => computePerformanceMetrics({ lessonProgress, testResults, activityLog }),
    [lessonProgress, testResults, activityLog]
  );

  const recommendations = useMemo(
    () => generateRecommendations({ profile, lessonProgress, testResults }),
    [profile, lessonProgress, testResults]
  );

  const value = {
    profile,
    settings,
    savedItems,
    lessonProgress,
    testResults,
    activityLog,
    moodHistory,
    dataLoaded,
    metrics,
    recommendations,
    localModelId,
    setLocalModelId,
    toasts,
    showToast,
    refreshData,
    updateProfile,
    updateSettings,
    saveStudyItem,
    removeStudyItem,
    toggleLessonBookmark
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
