import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Eye, Sparkles } from 'lucide-react';

function MathCanvasGraph({ variant }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 320;
    const height = 200;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.classList.contains('dark');
    const gridColor = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(100,116,139,0.16)';
    const axisColor = isDark ? '#94a3b8' : '#475569';
    const textColor = isDark ? '#e2e8f0' : '#0f172a';

    // Draw subtle coordinate grid
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let x = 20; x < width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 20; y < height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    if (variant === 'pythagorean') {
      // Draw 3-4-5 right triangle with labels
      const x0 = 90;
      const y0 = 158;
      const aPx = 120; // base 4
      const bPx = 90; // height 3

      ctx.fillStyle = 'rgba(99,102,241,0.18)';
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + aPx, y0);
      ctx.lineTo(x0, y0 - bPx);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Right angle square
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 2;
      ctx.strokeRect(x0, y0 - 14, 14, 14);

      ctx.fillStyle = textColor;
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText('a = 3', x0 - 42, y0 - bPx / 2);
      ctx.fillText('b = 4', x0 + aPx / 2 - 14, y0 + 18);
      ctx.fillStyle = '#4f46e5';
      ctx.fillText('c = 5 (Hypotenuse)', x0 + aPx / 2 - 2, y0 - bPx / 2 - 10);
      return;
    }

    // Axes for linear / quadratic plots
    const cx = width / 2;
    const cy = height / 2 + 12;
    const scale = 20;

    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(16, cy);
    ctx.lineTo(width - 16, cy);
    ctx.moveTo(cx, 12);
    ctx.lineTo(cx, height - 12);
    ctx.stroke();

    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let px = 20; px <= width - 20; px += 2) {
      const x = (px - cx) / scale;
      const y = variant === 'quadratic' ? x * x - 3 : 1.5 * x + 1;
      const py = cy - y * scale;
      if (px === 20) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText(variant === 'quadratic' ? 'y = x² - 3 (Parabola)' : 'y = 1.5x + 1 (Slope = 1.5)', 22, 24);
  }, [variant]);

  return (
    <div className="flex justify-center">
      <canvas
        ref={canvasRef}
        aria-label={`Mathematical graph: ${variant}`}
        className="w-full max-w-[320px] h-[200px] rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
      />
    </div>
  );
}

function ScientificSVG({ variant }) {
  if (variant === 'photosynthesis') {
    return (
      <svg role="img" aria-label="Photosynthesis leaf diagram showing sunlight, water, CO2 in and glucose, oxygen out" viewBox="0 0 320 180" className="w-full max-w-[320px] mx-auto">
        <rect width="320" height="180" rx="18" className="fill-emerald-500/10" />
        {/* Sun */}
        <circle cx="48" cy="40" r="20" fill="#fbbf24" />
        <path d="M68 54 L110 78" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 3" />
        <text x="16" y="74" className="fill-amber-600 dark:fill-amber-300 text-[10px] font-bold">Sunlight</text>
        {/* Leaf */}
        <path d="M105 95 C120 45, 205 45, 235 90 C205 135, 120 135, 105 95 Z" fill="#10b981" fillOpacity="0.88" />
        <path d="M105 95 L220 90" stroke="#ecfdf5" strokeWidth="2" />
        <text x="138" y="84" fill="#ffffff" fontSize="11" fontWeight="bold">Chloroplast</text>
        {/* Inputs */}
        <text x="16" y="122" className="fill-sky-600 dark:fill-sky-300 text-[10px] font-bold">H₂O (Roots)</text>
        <path d="M84 118 L112 106" stroke="#0ea5e9" strokeWidth="2.5" />
        <text x="16" y="152" className="fill-indigo-600 dark:fill-indigo-300 text-[10px] font-bold">CO₂ (Stomata)</text>
        <path d="M90 146 L122 120" stroke="#6366f1" strokeWidth="2.5" />
        {/* Outputs */}
        <text x="235" y="54" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">O₂ Released</text>
        <path d="M206 72 L244 58" stroke="#10b981" strokeWidth="2.5" />
        <text x="228" y="142" className="fill-purple-700 dark:fill-purple-300 text-[10px] font-bold">Glucose Food</text>
        <path d="M208 112 L242 128" stroke="#8b5cf6" strokeWidth="2.5" />
      </svg>
    );
  }

  if (variant === 'cell') {
    return (
      <svg role="img" aria-label="Eukaryotic cell diagram showing nucleus, mitochondria, and ribosomes" viewBox="0 0 320 180" className="w-full max-w-[320px] mx-auto">
        <rect width="320" height="180" rx="18" className="fill-indigo-500/10" />
        <ellipse cx="160" cy="92" rx="115" ry="68" fill="#c7d2fe" fillOpacity="0.45" stroke="#4f46e5" strokeWidth="3" />
        <circle cx="132" cy="88" r="28" fill="#6366f1" fillOpacity="0.85" />
        <circle cx="132" cy="88" r="10" fill="#312e81" />
        <text x="114" y="130" className="fill-indigo-900 dark:fill-indigo-200 text-[10px] font-bold">Nucleus (DNA)</text>
        <ellipse cx="215" cy="70" rx="20" ry="11" fill="#f97316" />
        <text x="184" y="52" className="fill-orange-700 dark:fill-orange-300 text-[10px] font-bold">Mitochondria</text>
        <circle cx="205" cy="116" r="4" fill="#10b981" />
        <circle cx="220" cy="122" r="4" fill="#10b981" />
        <text x="186" y="140" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">Ribosomes</text>
      </svg>
    );
  }

  if (variant === 'circuit') {
    return (
      <svg role="img" aria-label="DC electrical circuit with battery, ammeter, and resistor" viewBox="0 0 320 160" className="w-full max-w-[320px] mx-auto">
        <rect width="320" height="160" rx="18" className="fill-blue-500/10" />
        <rect x="65" y="34" width="190" height="92" rx="12" fill="none" stroke="#3b82f6" strokeWidth="3" />
        {/* Battery */}
        <rect x="46" y="64" width="38" height="32" rx="6" fill="#1e293b" />
        <text x="51" y="84" fill="#fde047" fontSize="10" fontWeight="bold">12V</text>
        {/* Resistor */}
        <rect x="130" y="22" width="60" height="24" rx="6" fill="#6366f1" />
        <text x="142" y="38" fill="#ffffff" fontSize="10" fontWeight="bold">R = 4Ω</text>
        {/* Current label */}
        <text x="132" y="142" className="fill-blue-700 dark:fill-blue-300 text-[11px] font-bold">Current I = V / R = 3A →</text>
      </svg>
    );
  }

  if (variant === 'atom') {
    return (
      <svg role="img" aria-label="Carbon-12 Bohr model showing nucleus and electron shells" viewBox="0 0 320 180" className="w-full max-w-[320px] mx-auto">
        <rect width="320" height="180" rx="18" className="fill-purple-500/10" />
        <circle cx="160" cy="90" r="62" fill="none" stroke="#8b5cf6" strokeWidth="1.8" strokeDasharray="5 4" />
        <circle cx="160" cy="90" r="36" fill="none" stroke="#6366f1" strokeWidth="1.8" />
        <circle cx="160" cy="90" r="16" fill="#4f46e5" />
        <text x="147" y="94" fill="#fff" fontSize="9" fontWeight="bold">6p+ 6n</text>
        {/* Inner 2 electrons */}
        <circle cx="160" cy="54" r="5" fill="#06b6d4" />
        <circle cx="160" cy="126" r="5" fill="#06b6d4" />
        {/* Outer 4 valence electrons */}
        <circle cx="160" cy="28" r="5" fill="#f59e0b" />
        <circle cx="160" cy="152" r="5" fill="#f59e0b" />
        <circle cx="98" cy="90" r="5" fill="#f59e0b" />
        <circle cx="222" cy="90" r="5" fill="#f59e0b" />
        <text x="16" y="26" className="fill-amber-600 dark:fill-amber-300 text-[10px] font-bold">4 Valence Electrons</text>
      </svg>
    );
  }

  // Solar system
  return (
    <svg role="img" aria-label="Solar system Sun and planetary orbits" viewBox="0 0 320 170" className="w-full max-w-[320px] mx-auto">
      <rect width="320" height="170" rx="18" fill="#0f172a" />
      <circle cx="38" cy="85" r="24" fill="#fbbf24" />
      <circle cx="38" cy="85" r="30" fill="#fbbf24" fillOpacity="0.2" />
      <ellipse cx="38" cy="85" rx="56" ry="38" fill="none" stroke="#334155" />
      <ellipse cx="38" cy="85" rx="95" ry="56" fill="none" stroke="#334155" />
      <ellipse cx="38" cy="85" rx="145" ry="70" fill="none" stroke="#334155" />
      <ellipse cx="38" cy="85" rx="205" ry="82" fill="none" stroke="#334155" />
      <circle cx="92" cy="78" r="4" fill="#94a3b8" />
      <circle cx="132" cy="95" r="6" fill="#3b82f6" />
      <circle cx="182" cy="76" r="5" fill="#ef4444" />
      <circle cx="242" cy="92" r="12" fill="#f59e0b" />
      <text x="115" y="114" fill="#93c5fd" fontSize="9">Earth</text>
      <text x="172" y="64" fill="#fca5a5" fontSize="9">Mars</text>
      <text x="228" y="115" fill="#fcd34d" fontSize="9">Jupiter</text>
    </svg>
  );
}

export function DiagramRenderer({ diagram, activeSentenceIndex = 0 }) {
  const [revealAll, setRevealAll] = useState(false);

  if (!diagram) return null;

  const visibleCount = revealAll ? 99 : Math.max(1, activeSentenceIndex + 2);

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </span>
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
            {diagram.title}
          </h3>
        </div>
        {(diagram.nodes || diagram.branches || diagram.events || diagram.trace) && !revealAll && (
          <button
            type="button"
            onClick={() => setRevealAll(true)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 shrink-0 px-2 py-1 rounded-lg hover:bg-indigo-500/10"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Show All
          </button>
        )}
      </div>

      {diagram.type === 'scientific' && <ScientificSVG variant={diagram.variant} />}

      {diagram.type === 'math-graph' && <MathCanvasGraph variant={diagram.variant} />}

      {diagram.type === 'flowchart' && (
        <div className="flex flex-col items-center gap-2">
          {(diagram.nodes || []).slice(0, visibleCount).map((node, idx, arr) => (
            <div key={node.title} className="w-full flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full p-3 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/25 text-center"
              >
                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{node.title}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{node.subtitle}</div>
              </motion.div>
              {idx < arr.length - 1 && (
                <ArrowDown className="w-4 h-4 text-indigo-400 my-0.5" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      )}

      {diagram.type === 'mindmap' && (
        <div className="space-y-2.5">
          <div className="mx-auto w-fit px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold shadow-md">
            {diagram.center}
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
            {(diagram.branches || []).slice(0, visibleCount + 1).map((branch) => (
              <motion.div
                key={branch.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700"
              >
                <div className="text-xs font-bold text-indigo-600 dark:text-indigo-300">{branch.label}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{branch.detail}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {diagram.type === 'timeline' && (
        <ol className="relative border-l-2 border-indigo-500/40 ml-3 pl-4 space-y-3 list-none">
          {(diagram.events || []).slice(0, visibleCount + 1).map((ev) => (
            <li key={ev.title} className="relative">
              <span className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-indigo-600 ring-4 ring-white dark:ring-slate-900" />
              <div className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">{ev.step}</div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">{ev.title}</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">{ev.detail}</div>
            </li>
          ))}
        </ol>
      )}

      {diagram.type === 'comparison-table' && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800" tabIndex={0} role="region" aria-label={diagram.title}>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-indigo-500/10 text-indigo-900 dark:text-indigo-200">
                {(diagram.headers || []).map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {(diagram.rows || []).map((row, idx) => (
                <tr key={idx} className="bg-white dark:bg-slate-900">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className={`px-3 py-2 ${cIdx === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {diagram.type === 'code-example' && (
        <div className="space-y-2.5">
          <div className="rounded-2xl bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto border border-slate-800">
            <div className="flex items-center gap-1.5 text-[10px] text-indigo-300 mb-1.5 font-sans font-semibold">
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              Safe Read-Only Code Trace
            </div>
            <pre className="m-0 leading-relaxed whitespace-pre-wrap">{diagram.code}</pre>
          </div>
          {Array.isArray(diagram.trace) && (
            <div className="flex flex-wrap gap-1.5">
              {diagram.trace.slice(0, visibleCount + 1).map((step, i) => (
                <span key={i} className="text-[11px] font-mono px-2.5 py-1 rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  {step}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.section>
  );
}
