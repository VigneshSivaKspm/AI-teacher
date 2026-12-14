import { useState } from 'react';
import { Check, HardDrive, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { BRAND } from '../../utils/brand';
import { t } from '../../utils/i18n';

export function OnboardingModal({ onComplete }) {
  const { profile, updateProfile, updateSettings, showToast } = useApp();
  const [name, setName] = useState(profile.name || '');
  const [educationLevel, setEducationLevel] = useState(profile.educationLevel || 'High School');
  const [language, setLanguage] = useState(profile.language || 'en');
  const [preferredSubjects, setPreferredSubjects] = useState(
    profile.preferredSubjects?.length ? profile.preferredSubjects : ['Science', 'Mathematics', 'Computer Science']
  );
  const [preferredCompanion, setPreferredCompanion] = useState(profile.preferredCompanion || 'luna');

  const toggleSubject = (subj) => {
    setPreferredSubjects((prev) =>
      prev.includes(subj) ? (prev.length > 1 ? prev.filter((s) => s !== subj) : prev) : [...prev, subj]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim() || 'Learner';
    updateProfile({
      name: cleanName,
      educationLevel,
      language,
      preferredSubjects,
      preferredCompanion,
      onboarded: true
    });
    updateSettings({
      companionSettings: {
        selected: preferredCompanion,
        language
      }
    });
    showToast(`Welcome to ${BRAND.appName}, ${cleanName}!`, 'success');
    onComplete?.();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[92dvh] overflow-y-auto p-5 pb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg shrink-0">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
              Welcome to {BRAND.appName}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Personalize your AI Teacher &amp; Companion in 20 seconds
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="onboard-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Your Name
            </label>
            <input
              id="onboard-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your first name (e.g. Aarav)"
              autoComplete="given-name"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
            <div>
              <label htmlFor="onboard-level" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Education Level
              </label>
              <select
                id="onboard-level"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm border border-transparent focus:border-indigo-500 outline-none"
              >
                {BRAND.educationLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="onboard-lang" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Preferred Language
              </label>
              <select
                id="onboard-lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm border border-transparent focus:border-indigo-500 outline-none"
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
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Preferred Subjects
            </span>
            <div className="flex flex-wrap gap-1.5">
              {BRAND.subjects.map((subj) => {
                const selected = preferredSubjects.includes(subj);
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => toggleSubject(subj)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3" aria-hidden="true" />}
                    {subj}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Choose Your Supportive AI Companion
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'luna', name: 'Luna', role: 'Warm & encouraging AI', avatar: '/avatars/luna.svg' },
                { id: 'alex', name: 'Alex', role: 'Friendly & calm AI', avatar: '/avatars/alex.svg' }
              ].map((comp) => {
                const active = preferredCompanion === comp.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => setPreferredCompanion(comp.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2.5 p-2.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'border-indigo-500 bg-indigo-500/10 dark:bg-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'
                    }`}
                  >
                    <img src={comp.avatar} alt={comp.name} className="w-10 h-10 rounded-xl shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{comp.name}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">{comp.role}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/15 text-xs text-indigo-900 dark:text-indigo-200">
            <HardDrive className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>{t(language, 'localDeviceNotice')}</span>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity"
          >
            Start Learning with {BRAND.appName}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
