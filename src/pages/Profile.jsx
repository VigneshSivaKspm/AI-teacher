import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  HardDrive,
  Monitor,
  Moon,
  RotateCcw,
  Smartphone,
  Sun,
  Trash2,
  Upload
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../utils/brand';
import { t } from '../utils/i18n';
import { voiceService } from '../services/voiceService';
import {
  clearCompanionHistory,
  clearLearningHistory,
  exportAllData,
  importBackupData,
  resetApplicationStorage
} from '../services/storageService';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

const AVATAR_EMOJIS = ['🎓', '🚀', '🧠', '🌟', '🦉', '🔬', '💻', '📚'];

export default function Profile() {
  const { profile, settings, updateProfile, updateSettings, refreshData, showToast } = useApp();
  const { canAutoInstall, isInstalled, promptInstall } = usePWAInstall();
  const [voices, setVoices] = useState(() => voiceService.getVoices());
  const [confirmAction, setConfirmAction] = useState(null); // 'learning' | 'companion' | 'reset'
  const fileInputRef = useRef(null);

  useEffect(() => {
    const unsub = voiceService.onVoicesChanged(setVoices);
    return unsub;
  }, []);

  const toggleSubject = (subj) => {
    const cur = profile.preferredSubjects || [];
    const next = cur.includes(subj)
      ? cur.length > 1
        ? cur.filter((s) => s !== subj)
        : cur
      : [...cur, subj];
    updateProfile({ preferredSubjects: next });
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 128, 128);
        updateProfile({ avatarImage: canvas.toDataURL('image/jpeg', 0.82) });
        showToast('Profile picture updated', 'success');
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleExport = async () => {
    const payload = await exportAllData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `learnmate-ai-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported safely', 'success');
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await importBackupData(parsed);
      window.location.reload();
    } catch (err) {
      showToast(err?.message || 'Could not import backup JSON');
    } finally {
      e.target.value = '';
    }
  };

  const runConfirmedAction = async () => {
    if (confirmAction === 'learning') {
      await clearLearningHistory();
      await refreshData();
      showToast('Learning history cleared');
    } else if (confirmAction === 'companion') {
      await clearCompanionHistory();
      await refreshData();
      showToast('Companion history cleared');
    } else if (confirmAction === 'reset') {
      await resetApplicationStorage();
      window.location.reload();
    }
    setConfirmAction(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Profile &amp; Settings</h1>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-xl">
          <HardDrive className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t(profile.language || 'en', 'localDeviceNotice')}</span>
        </div>
      </div>

      {/* User Identity Card */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-3xl overflow-hidden shrink-0 shadow-md">
            {profile.avatarImage ? (
              <img src={profile.avatarImage} alt={profile.name || 'Profile'} className="w-full h-full object-cover" />
            ) : (
              <span>{profile.avatar || '🎓'}</span>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <label htmlFor="profile-name" className="block text-[11px] font-semibold text-slate-500">
              Your Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              placeholder="Enter your name"
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white outline-none"
            />
          </div>
        </div>

        {/* Avatar Picker */}
        <div className="flex flex-wrap items-center gap-1.5">
          {AVATAR_EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => updateProfile({ avatar: em, avatarImage: '' })}
              className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center ${
                !profile.avatarImage && profile.avatar === em
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              {em}
            </button>
          ))}
          <label className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold cursor-pointer">
            Upload Photo
            <input type="file" accept="image/*" onChange={handleAvatarUpload} className="sr-only" />
          </label>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
          <div>
            <label htmlFor="prof-edu" className="block text-xs font-semibold mb-1">
              Education Level
            </label>
            <select
              id="prof-edu"
              value={profile.educationLevel}
              onChange={(e) => updateProfile({ educationLevel: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              {BRAND.educationLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-lang" className="block text-xs font-semibold mb-1">
              Language
            </label>
            <select
              id="prof-lang"
              value={profile.language}
              onChange={(e) => {
                updateProfile({ language: e.target.value });
                updateSettings({ companionSettings: { language: e.target.value } });
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              {BRAND.languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label} ({l.nativeLabel})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold mb-1.5">Preferred Subjects</span>
          <div className="flex flex-wrap gap-1.5">
            {BRAND.subjects.map((subj) => {
              const active = (profile.preferredSubjects || []).includes(subj);
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => toggleSubject(subj)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-medium ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {active && <Check className="w-3 h-3" aria-hidden="true" />}
                  {subj}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Appearance & Learning Preferences */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Appearance, Voice &amp; Teaching
        </h2>

        {/* Theme Tri-State */}
        <div>
          <span className="block text-xs font-semibold mb-1.5">Theme Mode</span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'system', label: 'System', icon: Monitor },
              { id: 'light', label: 'Light', icon: Sun },
              { id: 'dark', label: 'Dark', icon: Moon }
            ].map((item) => {
              const Icon = item.icon;
              const active = settings.theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateSettings({ theme: item.id })}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-semibold border ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Size & Pointer Style */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
          <div>
            <label htmlFor="prof-font" className="block text-xs font-semibold mb-1">
              Text Size
            </label>
            <select
              id="prof-font"
              value={settings.fontSize}
              onChange={(e) => updateSettings({ fontSize: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              <option value="small">Compact</option>
              <option value="medium">Standard</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div>
            <label htmlFor="prof-pointer" className="block text-xs font-semibold mb-1">
              Teacher Pointer Style
            </label>
            <select
              id="prof-pointer"
              value={settings.pointerStyle}
              onChange={(e) => updateSettings({ pointerStyle: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              <option value="arrow">Arrow Pointer</option>
              <option value="glow">Glowing Pointer</option>
              <option value="laser">Laser Pointer</option>
              <option value="hand">Hand Pointer</option>
            </select>
          </div>
        </div>

        {/* Voice Selection & Speed */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
          <div>
            <label htmlFor="prof-voice" className="block text-xs font-semibold mb-1">
              Teacher Voice
            </label>
            <select
              id="prof-voice"
              value={settings.teacherVoiceURI}
              onChange={(e) => updateSettings({ teacherVoiceURI: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              <option value="">System Default Voice</option>
              {voices.slice(0, 30).map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-speed" className="block text-xs font-semibold mb-1">
              Voice Speed ({settings.voiceSpeed}x)
            </label>
            <input
              id="prof-speed"
              type="range"
              min="0.75"
              max="1.5"
              step="0.25"
              value={settings.voiceSpeed}
              onChange={(e) => updateSettings({ voiceSpeed: Number(e.target.value) })}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>

        {/* Daily Goal & Companion Selection */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
          <div>
            <label htmlFor="prof-goal" className="block text-xs font-semibold mb-1">
              Daily Learning Goal (Minutes)
            </label>
            <input
              id="prof-goal"
              type="number"
              min="5"
              max="180"
              step="5"
              value={settings.dailyGoalMinutes}
              onChange={(e) => updateSettings({ dailyGoalMinutes: Number(e.target.value) || 20 })}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            />
          </div>

          <div>
            <label htmlFor="prof-comp" className="block text-xs font-semibold mb-1">
              Active AI Companion
            </label>
            <select
              id="prof-comp"
              value={settings.companionSettings?.selected || 'luna'}
              onChange={(e) => {
                updateProfile({ preferredCompanion: e.target.value });
                updateSettings({ companionSettings: { selected: e.target.value } });
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              <option value="luna">{settings.companionSettings?.lunaName || 'Luna'} (Female AI)</option>
              <option value="alex">{settings.companionSettings?.alexName || 'Alex'} (Male AI)</option>
            </select>
          </div>
        </div>
      </section>

      {/* PWA Install & Local Backup */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">App &amp; Local Data</h2>

        <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={isInstalled}
            onClick={() => (canAutoInstall ? promptInstall() : showToast('Use Chrome menu ⋮ -> Install app'))}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-indigo-600 disabled:opacity-50 text-white text-xs font-semibold"
          >
            <Smartphone className="w-4 h-4" aria-hidden="true" />
            {isInstalled ? 'Installed as App' : 'Install Application'}
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Export Data
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            Import Backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="sr-only"
          />
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <button
            type="button"
            onClick={() => setConfirmAction('learning')}
            className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold"
          >
            <span>Clear Learning History (Lessons &amp; Tests)</span>
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setConfirmAction('companion')}
            className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold"
          >
            <span>Clear Companion Chat &amp; Mood History</span>
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setConfirmAction('reset')}
            className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-rose-500/12 text-rose-700 dark:text-rose-300 text-xs font-semibold"
          >
            <span>Reset Entire Application</span>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={
          confirmAction === 'reset'
            ? 'Reset Application?'
            : confirmAction === 'companion'
            ? 'Clear Companion History?'
            : 'Clear Learning History?'
        }
        message="This permanently removes the selected locally stored data from this browser. Export a backup first if you want to keep a copy."
        confirmLabel="Yes, Delete"
        destructive
        onCancel={() => setConfirmAction(null)}
        onConfirm={runConfirmedAction}
      />
    </div>
  );
}
