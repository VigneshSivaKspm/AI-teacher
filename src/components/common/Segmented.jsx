export function Segmented({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="shrink-0 flex gap-1 p-1 rounded-xl bg-slate-200/70">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`flex-1 min-w-0 px-1 py-1.5 rounded-lg text-xs font-semibold truncate transition-colors ${
            value === option.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
