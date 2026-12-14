import { useState } from 'react';
import { ExternalLink, Play, Video, VideoOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export function YouTubeCard({ videoInfo, onPlayVideo }) {
  const isOnline = useOnlineStatus();
  const [playing, setPlaying] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  if (!videoInfo) return null;
  const { verified, searchUrl, searchLabel } = videoInfo;

  const handleStartPlay = () => {
    onPlayVideo?.();
    setPlaying(true);
  };

  if (!verified) {
    return (
      <div className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Video className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Related Educational Videos</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Explore curated lessons on YouTube (requires internet)
            </p>
          </div>
        </div>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          {searchLabel}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="p-3.5 pb-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wide">
            Educational Video • {verified.channel}
          </p>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{verified.title}</h3>
        </div>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
          {verified.duration}
        </span>
      </div>

      {!isOnline ? (
        <div className="p-5 bg-slate-100 dark:bg-slate-800/70 text-center space-y-2">
          <VideoOff className="w-7 h-7 mx-auto text-slate-400" aria-hidden="true" />
          <p className="text-xs text-slate-600 dark:text-slate-300">
            YouTube streaming requires an active internet connection. All interactive lesson steps and tests continue working offline!
          </p>
        </div>
      ) : embedError ? (
        <div className="p-5 bg-slate-100 dark:bg-slate-800/70 text-center space-y-2.5">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            This video could not be embedded right now (restricted or unavailable).
          </p>
          <a
            href={`https://www.youtube.com/watch?v=${verified.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            Watch on YouTube
          </a>
        </div>
      ) : playing ? (
        <div className="relative w-full aspect-video bg-black">
          <iframe
            className="w-full h-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${verified.videoId}?autoplay=1&rel=0`}
            title={verified.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onError={() => setEmbedError(true)}
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={handleStartPlay}
          aria-label={`Play video: ${verified.title}`}
          className="relative block w-full aspect-video bg-slate-900 group overflow-hidden"
        >
          <img
            src={`https://i.ytimg.com/vi/${verified.videoId}/hqdefault.jpg`}
            alt={verified.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </div>
          <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white/90 bg-black/50 px-2.5 py-1 rounded-full">
            Tap to play • Pauses teacher audio
          </span>
        </button>
      )}

      <div className="px-3.5 py-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
        <span>Official YouTube Embed</span>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          More videos
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
