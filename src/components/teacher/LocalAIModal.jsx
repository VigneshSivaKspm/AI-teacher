import { useEffect, useId, useRef, useState } from 'react';
import { Cpu, Download, Loader2, Trash2, X } from 'lucide-react';
import { aiService, RECOMMENDED_LOCAL_MODELS } from '../../services/aiService';
import { useApp } from '../../context/AppContext';

export function LocalAIModal({ open, onClose }) {
  const { localModelId, setLocalModelId, showToast } = useApp();
  const dialogRef = useRef(null);
  const titleId = useId();
  const [caps, setCaps] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [progress, setProgress] = useState({ progress: 0, text: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setError('');
      aiService.checkDeviceCapabilities().then(setCaps);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleLoadModel = async (model) => {
    setError('');
    setDownloadingId(model.id);
    setProgress({ progress: 2, text: 'Initializing WebGPU runtime...' });
    try {
      const result = await aiService.loadLocalModel(model, (rep) => {
        setProgress(rep);
      });
      setLocalModelId(result.modelId);
      showToast('On-device Local AI model is ready!', 'success');
    } catch (err) {
      setError(err?.message || 'Could not initialize local AI model.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleCancel = () => {
    aiService.cancelModelLoad();
    setDownloadingId(null);
    setProgress({ progress: 0, text: 'Download cancelled.' });
  };

  const handleUnload = async () => {
    await aiService.unloadModel();
    setLocalModelId(null);
    showToast('Local AI model unloaded from memory');
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={onClose}
      className="w-full"
    >
      <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 id={titleId} className="text-base font-bold leading-tight">
                On-Device Local AI (WebLLM)
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Optional WebGPU models cached in browser storage
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Local AI modal"
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Capability summary */}
        <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-xs space-y-1">
          {!caps ? (
            <div className="flex items-center gap-2 text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Checking WebGPU &amp; storage capabilities...
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="font-semibold">WebGPU Acceleration</span>
                <span className={`font-bold ${caps.compatible ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                  {caps.compatible ? 'Supported' : 'Unavailable'}
                </span>
              </div>
              {caps.adapterInfo && <p className="text-[11px] text-slate-500">Adapter: {caps.adapterInfo}</p>}
              {caps.storageQuotaMB !== null && (
                <p className="text-[11px] text-slate-500">Available browser storage: ~{caps.storageQuotaMB} MB</p>
              )}
              {!caps.compatible && (
                <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-1">
                  {caps.gpuReason} Built-in Knowledge Base mode remains 100% active without downloading any model!
                </p>
              )}
            </>
          )}
        </div>

        {localModelId && (
          <div className="p-3 rounded-2xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-between gap-2 text-xs">
            <div>
              <p className="font-bold text-emerald-700 dark:text-emerald-300">Active On-Device Model</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">{localModelId}</p>
            </div>
            <button
              type="button"
              onClick={handleUnload}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/15 text-rose-700 dark:text-rose-300 font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Unload
            </button>
          </div>
        )}

        {downloadingId && (
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="truncate">{progress.text || 'Downloading weights...'}</span>
              <span>{progress.progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all"
                style={{ width: `${progress.progress}%` }}
              />
            </div>
            <button
              type="button"
              onClick={handleCancel}
              className="w-full py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Cancel Download
            </button>
          </div>
        )}

        {error && (
          <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-500/10 p-2.5 rounded-xl">{error}</p>
        )}

        <div className="space-y-2.5">
          {RECOMMENDED_LOCAL_MODELS.map((m) => (
            <div
              key={m.id}
              className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white">{m.label}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{m.description}</p>
                <p className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">{m.sizeHint}</p>
              </div>
              <button
                type="button"
                disabled={!caps?.compatible || Boolean(downloadingId)}
                onClick={() => handleLoadModel(m)}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-600 disabled:opacity-40 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Load
              </button>
            </div>
          ))}
        </div>

        <form method="dialog" className="flex justify-end">
          <button
            type="submit"
            autoFocus
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
          >
            Done
          </button>
        </form>
      </div>
    </dialog>
  );
}
