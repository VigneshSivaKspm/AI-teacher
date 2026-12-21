import { BRAND } from '../utils/brand';
import { getLocalDateKey, uid } from '../utils/formatters';

const LS_KEYS = {
  profile: `${BRAND.storagePrefix}profile`,
  settings: `${BRAND.storagePrefix}settings`,
  schema: `${BRAND.storagePrefix}schema_version`,
  installDismissed: `${BRAND.storagePrefix}install_dismissed_at`
};

const DB_NAME = 'learnmate_ai_db';
const DB_VERSION = 2;

export const STORES = {
  teacherConversations: 'teacherConversations',
  savedItems: 'savedItems',
  lessonProgress: 'lessonProgress',
  testResults: 'testResults',
  testDrafts: 'testDrafts',
  companionHistory: 'companionHistory',
  moodHistory: 'moodHistory',
  activityLog: 'activityLog',
  customVrms: 'customVrms'
};

export const DEFAULT_PROFILE = {
  name: '',
  avatar: '🎓',
  avatarImage: '',
  educationLevel: 'High School',
  language: 'en',
  preferredSubjects: ['Science', 'Mathematics', 'Computer Science'],
  preferredCompanion: 'ananya',
  onboarded: false,
  createdAt: null,
  updatedAt: null
};

export const DEFAULT_SETTINGS = {
  fontSize: 'medium', // 'small' | 'medium' | 'large'
  dailyGoalMinutes: 20,
  dailyGoalLessons: 2,
  teacherVoiceURI: '',
  voiceSpeed: 1.0,
  pointerStyle: 'arrow', // 'arrow' | 'glow' | 'laser' | 'hand'
  companionSettings: {
    selected: 'ananya', // 'ananya' | 'arjun'
    ananyaName: 'Ananya',
    arjunName: 'Arjun',
    voiceURI: '',
    language: 'en',
    background: 'aurora', // 'aurora' | 'midnight' | 'sunset' | 'forest'
    style: 'supportive', // 'supportive' | 'motivational' | 'calm' | 'buddy'
    saveHistory: true,
    avatarMode: 'vrm' // 'vrm' | 'portrait' | '2d' (auto-falls back if WebGL or VRM fails)
  }
};

// Safe LocalStorage helpers
function safeReadLS(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed === null || typeof parsed !== 'object') return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

function safeWriteLS(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err?.name === 'QuotaExceededError' ? 'Storage quota exceeded' : 'LocalStorage unavailable'
    };
  }
}

// Earlier versions shipped the companions Luna and Alex; they are now Ananya and Arjun.
const LEGACY_COMPANION = { luna: 'ananya', alex: 'arjun' };

function migrateCompanionSettings(stored = {}) {
  const next = { ...stored };
  if (LEGACY_COMPANION[next.selected]) next.selected = LEGACY_COMPANION[next.selected];
  if (next.lunaName !== undefined) {
    if (next.ananyaName === undefined && next.lunaName && next.lunaName !== 'Luna') next.ananyaName = next.lunaName;
    delete next.lunaName;
  }
  if (next.alexName !== undefined) {
    if (next.arjunName === undefined && next.alexName && next.alexName !== 'Alex') next.arjunName = next.alexName;
    delete next.alexName;
  }
  if (next.avatarMode === '3d') next.avatarMode = 'vrm';
  return next;
}

export function getUserProfile() {
  const stored = safeReadLS(LS_KEYS.profile, null);
  if (!stored) return { ...DEFAULT_PROFILE };
  return {
    ...DEFAULT_PROFILE,
    ...stored,
    preferredCompanion: LEGACY_COMPANION[stored.preferredCompanion] || stored.preferredCompanion || DEFAULT_PROFILE.preferredCompanion,
    preferredSubjects: Array.isArray(stored.preferredSubjects)
      ? stored.preferredSubjects
      : DEFAULT_PROFILE.preferredSubjects
  };
}

export function saveUserProfile(partialProfile) {
  const current = getUserProfile();
  const next = {
    ...current,
    ...partialProfile,
    createdAt: current.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  safeWriteLS(LS_KEYS.profile, next);
  return next;
}

export function getAppSettings() {
  const stored = safeReadLS(LS_KEYS.settings, null);
  if (!stored) return structuredClone(DEFAULT_SETTINGS);
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    companionSettings: {
      ...DEFAULT_SETTINGS.companionSettings,
      ...migrateCompanionSettings(stored.companionSettings)
    }
  };
}

export function saveAppSettings(partialSettings) {
  const current = getAppSettings();
  const next = {
    ...current,
    ...partialSettings,
    companionSettings: {
      ...current.companionSettings,
      ...(partialSettings.companionSettings || {})
    }
  };
  safeWriteLS(LS_KEYS.settings, next);
  return next;
}

export function applyFontSizeToDOM(fontSize) {
  const scale = fontSize === 'small' ? '0.92' : fontSize === 'large' ? '1.12' : '1';
  document.documentElement.style.setProperty('--app-font-scale', scale);
}

export function isInstallBannerDismissed() {
  try {
    const raw = window.localStorage.getItem(LS_KEYS.installDismissed);
    if (!raw) return false;
    const ts = Number(raw);
    if (Number.isNaN(ts)) return false;
    // Re-show after 7 days if still not installed
    return Date.now() - ts < 7 * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export function dismissInstallBanner() {
  try {
    window.localStorage.setItem(LS_KEYS.installDismissed, String(Date.now()));
  } catch {
    // ignore
  }
}

// IndexedDB with in-memory fallback for restricted private browsing
const memoryFallback = Object.fromEntries(Object.values(STORES).map((s) => [s, new Map()]));
let dbPromise = null;

function openDatabase() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORES.teacherConversations)) {
          db.createObjectStore(STORES.teacherConversations, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.savedItems)) {
          db.createObjectStore(STORES.savedItems, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.lessonProgress)) {
          db.createObjectStore(STORES.lessonProgress, { keyPath: 'lessonId' });
        }
        if (!db.objectStoreNames.contains(STORES.testResults)) {
          db.createObjectStore(STORES.testResults, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.testDrafts)) {
          db.createObjectStore(STORES.testDrafts, { keyPath: 'draftKey' });
        }
        if (!db.objectStoreNames.contains(STORES.companionHistory)) {
          db.createObjectStore(STORES.companionHistory, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.moodHistory)) {
          db.createObjectStore(STORES.moodHistory, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.activityLog)) {
          db.createObjectStore(STORES.activityLog, { keyPath: 'date' });
        }
        if (!db.objectStoreNames.contains(STORES.customVrms)) {
          db.createObjectStore(STORES.customVrms, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

function getKeyField(storeName) {
  if (storeName === STORES.lessonProgress) return 'lessonId';
  if (storeName === STORES.testDrafts) return 'draftKey';
  if (storeName === STORES.activityLog) return 'date';
  return 'id';
}

export async function dbGetAll(storeName) {
  const db = await openDatabase();
  if (!db) {
    return Array.from(memoryFallback[storeName]?.values() || []);
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result.filter((item) => item && typeof item === 'object') : [];
        resolve(list);
      };
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

export async function dbGet(storeName, key) {
  const db = await openDatabase();
  if (!db) {
    return memoryFallback[storeName]?.get(key) || null;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function dbPut(storeName, record) {
  if (!record || typeof record !== 'object') return false;
  const keyField = getKeyField(storeName);
  const safeRecord = record[keyField] ? record : { ...record, [keyField]: uid('rec') };

  const db = await openDatabase();
  if (!db) {
    memoryFallback[storeName]?.set(safeRecord[keyField], safeRecord);
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(safeRecord);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function dbDelete(storeName, key) {
  const db = await openDatabase();
  if (!db) {
    memoryFallback[storeName]?.delete(key);
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function dbClear(storeName) {
  const db = await openDatabase();
  if (!db) {
    memoryFallback[storeName]?.clear();
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function logStudyActivity({ minutesDelta = 0, lessonCompleted = false, testCompleted = false }) {
  const date = getLocalDateKey();
  const existing = (await dbGet(STORES.activityLog, date)) || {
    date,
    minutesStudied: 0,
    lessonsCompleted: 0,
    testsCompleted: 0
  };
  const updated = {
    ...existing,
    minutesStudied: Math.max(0, Number(existing.minutesStudied || 0) + minutesDelta),
    lessonsCompleted: Number(existing.lessonsCompleted || 0) + (lessonCompleted ? 1 : 0),
    testsCompleted: Number(existing.testsCompleted || 0) + (testCompleted ? 1 : 0)
  };
  await dbPut(STORES.activityLog, updated);
  return updated;
}

export async function recordLessonProgress(lessonId, { subject, completedStepIndex, totalSteps, completed, timeSpentDelta = 0 }) {
  const existing = (await dbGet(STORES.lessonProgress, lessonId)) || {
    lessonId,
    subject,
    highestStepIndex: 0,
    completedSteps: [],
    completed: false,
    timeSpentSeconds: 0,
    lastVisitedAt: new Date().toISOString()
  };

  const stepSet = new Set(existing.completedSteps || []);
  if (typeof completedStepIndex === 'number') {
    stepSet.add(completedStepIndex);
  }
  const completedSteps = Array.from(stepSet).sort((a, b) => a - b);
  const isNowCompleted = Boolean(existing.completed || completed || (totalSteps && completedSteps.length >= totalSteps));

  const next = {
    ...existing,
    subject: subject || existing.subject,
    highestStepIndex: Math.max(existing.highestStepIndex || 0, completedStepIndex ?? 0),
    completedSteps,
    completed: isNowCompleted,
    timeSpentSeconds: Math.max(0, (existing.timeSpentSeconds || 0) + timeSpentDelta),
    lastVisitedAt: new Date().toISOString()
  };

  await dbPut(STORES.lessonProgress, next);
  if (timeSpentDelta > 0 || (!existing.completed && isNowCompleted)) {
    await logStudyActivity({
      minutesDelta: timeSpentDelta / 60,
      lessonCompleted: !existing.completed && isNowCompleted
    });
  }
  return next;
}

export async function clearLearningHistory() {
  await Promise.all([
    dbClear(STORES.teacherConversations),
    dbClear(STORES.lessonProgress),
    dbClear(STORES.testResults),
    dbClear(STORES.testDrafts),
    dbClear(STORES.activityLog)
  ]);
}

export async function clearCompanionHistory() {
  await Promise.all([
    dbClear(STORES.companionHistory),
    dbClear(STORES.moodHistory)
  ]);
}

export async function resetApplicationStorage() {
  await Promise.all(Object.values(STORES).map((store) => dbClear(store)));
  try {
    Object.values(LS_KEYS).forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignore
  }
  applyFontSizeToDOM('medium');
}

export async function saveCustomVrm(companionId, file) {
  if (!companionId || !file) return { ok: false, error: 'Missing VRM file' };
  const maxBytes = 60 * 1024 * 1024;
  if (file.size > maxBytes) {
    return { ok: false, error: 'VRM file must be 60 MB or smaller for smooth mobile loading.' };
  }
  try {
    const buffer = await file.arrayBuffer();
    const record = {
      id: companionId,
      name: file.name || `${companionId}.vrm`,
      size: buffer.byteLength,
      buffer,
      updatedAt: new Date().toISOString()
    };
    const ok = await dbPut(STORES.customVrms, record);
    return ok ? { ok: true, name: record.name, size: record.size } : { ok: false, error: 'Could not save VRM to device storage.' };
  } catch {
    return { ok: false, error: 'Failed to read VRM file.' };
  }
}

export async function getCustomVrm(companionId) {
  if (!companionId) return null;
  return dbGet(STORES.customVrms, companionId);
}

export async function deleteCustomVrm(companionId) {
  if (!companionId) return false;
  return dbDelete(STORES.customVrms, companionId);
}

export async function exportAllData() {
  const stores = {};
  for (const storeName of Object.values(STORES)) {
    if (storeName === STORES.customVrms) continue; // binary blobs stay local only
    stores[storeName] = await dbGetAll(storeName);
  }
  return {
    app: BRAND.appName,
    schemaVersion: BRAND.schemaVersion,
    exportedAt: new Date().toISOString(),
    profile: getUserProfile(),
    settings: getAppSettings(),
    stores
  };
}

export async function importBackupData(payload) {
  if (!payload || typeof payload !== 'object' || !payload.stores || typeof payload.stores !== 'object') {
    throw new Error('Invalid backup file format.');
  }
  if (payload.app && payload.app !== BRAND.appName) {
    throw new Error('Backup file belongs to a different application.');
  }

  if (payload.profile && typeof payload.profile === 'object') {
    saveUserProfile(payload.profile);
  }
  if (payload.settings && typeof payload.settings === 'object') {
    const saved = saveAppSettings(payload.settings);
    applyFontSizeToDOM(saved.fontSize);
  }

  for (const storeName of Object.values(STORES)) {
    if (storeName === STORES.customVrms) continue;
    const rows = payload.stores[storeName];
    if (Array.isArray(rows)) {
      await dbClear(storeName);
      for (const row of rows) {
        if (row && typeof row === 'object') {
          await dbPut(storeName, row);
        }
      }
    }
  }
  return true;
}

export function initSchemaCheck() {
  try {
    const version = Number(window.localStorage.getItem(LS_KEYS.schema) || '0');
    if (version !== BRAND.schemaVersion) {
      window.localStorage.setItem(LS_KEYS.schema, String(BRAND.schemaVersion));
    }
  } catch {
    // ignore
  }
}
