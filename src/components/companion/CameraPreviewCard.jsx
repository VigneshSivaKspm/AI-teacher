import { Eye, ShieldCheck, Smile, VideoOff } from 'lucide-react';

export function CameraPreviewCard({ videoRef, enabled, metrics, statusNote, onDisable }) {
  if (!enabled) return null;

  return (
    <div className="rounded-3xl p-2.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-3">
      <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-slate-950 shrink-0">
        <video
          ref={videoRef}
          muted
          playsInline
          autoPlay
          className="w-full h-full object-cover -scale-x-100"
        />
        <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-900 dark:text-white">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
            On-Device Preview
          </span>
          <button
            type="button"
            onClick={onDisable}
            aria-label="Stop camera preview"
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-300"
          >
            <VideoOff className="w-3 h-3" aria-hidden="true" />
            Stop
          </button>
        </div>

        <div className="flex flex-wrap gap-1">
          <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 font-medium">
            <Eye className="w-3 h-3" aria-hidden="true" />
            {metrics?.faceDetected ? `Face: ${metrics.facePosition}` : 'Scanning face...'}
          </span>
          {metrics?.smiling && (
            <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium">
              <Smile className="w-3 h-3" aria-hidden="true" />
              Smile detected
            </span>
          )}
          {metrics?.headMovement && metrics.headMovement !== 'steady' && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 font-medium">
              Head: {metrics.headMovement}
            </span>
          )}
        </div>

        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight truncate">
          {statusNote || 'Processed locally — never recorded or uploaded.'}
        </p>
      </div>
    </div>
  );
}
