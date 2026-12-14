export function formatDuration(totalSeconds = 0) {
  const secs = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  if (mins === 0) return `${rem}s`;
  if (mins < 60) return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPerformanceInfo(percentage) {
  if (percentage >= 90) {
    return { label: 'Outstanding', badgeColor: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' };
  }
  if (percentage >= 80) {
    return { label: 'Very Good', badgeColor: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' };
  }
  if (percentage >= 60) {
    return { label: 'Good', badgeColor: 'bg-blue-500/15 text-blue-700 dark:text-blue-300' };
  }
  if (percentage >= 40) {
    return { label: 'Needs Revision', badgeColor: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' };
  }
  return { label: 'Keep Practicing', badgeColor: 'bg-rose-500/15 text-rose-700 dark:text-rose-300' };
}

export function formatShortDate(isoOrMs) {
  try {
    const d = new Date(isoOrMs);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

export function uid(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}
