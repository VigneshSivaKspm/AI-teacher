export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-3">
      <div className="h-4 w-1/3 rounded-lg skeleton-shimmer" />
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className={`h-3 rounded-lg skeleton-shimmer ${idx === lines - 1 ? 'w-2/3' : 'w-full'}`}
        />
      ))}
    </div>
  );
}
