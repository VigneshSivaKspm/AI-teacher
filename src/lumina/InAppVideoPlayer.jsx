import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { TEACHER_LANGUAGES, TEACHER_UI_TEXT } from './data/teacherLanguages';
import { Segmented } from '../components/common/Segmented';

const REEL_MS = 4500;

/** Lesson video: a trusted YouTube explainer, or a narrated picture reel that works with spotty data. */
export function InAppVideoPlayer({ lesson, language, active = true, onStartQuiz }) {
  const ui = TEACHER_UI_TEXT[language];
  const langMeta = TEACHER_LANGUAGES[language];
  const [mode, setMode] = useState('youtube');
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [voiceOn, setVoiceOn] = useState(true);

  useEffect(() => {
    setPlaying(false);
    setIndex(0);
  }, [lesson.id, language]);

  useEffect(() => {
    if (!active) setPlaying(false);
  }, [active]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => {
        if (prev + 1 >= lesson.lines.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, REEL_MS);
    return () => window.clearInterval(timer);
  }, [playing, lesson.lines.length]);

  const caption = lesson.lines[index]?.voiceExplanation ?? '';

  // Read each scene aloud with the device voice
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
    window.speechSynthesis.cancel();
    if (mode !== 'reel' || !playing || !voiceOn || !caption) return undefined;
    const utterance = new SpeechSynthesisUtterance(caption);
    utterance.lang = langMeta.bcp47;
    utterance.rate = 0.98;
    const match = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(langMeta.langPrefix.toLowerCase()));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [mode, playing, voiceOn, index, caption, langMeta.bcp47, langMeta.langPrefix]);

  const modes = [
    { id: 'youtube', label: ui.youtubePlayerBtn },
    { id: 'reel', label: ui.visualReelBtn },
  ];

  const changeMode = (next) => {
    setMode(next);
    setIndex(0);
    setPlaying(next === 'reel');
  };

  const reelBtn = 'h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold bg-white/15 text-white';

  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      <Segmented options={modes} value={mode} onChange={changeMode} label={ui.videoModuleLabel} />

      <div className="shrink-0 relative w-full aspect-video max-h-[42dvh] mx-auto rounded-2xl overflow-hidden bg-slate-900">
        {mode === 'youtube' ? (
          active && (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${lesson.youtubeVideoId}?rel=0&modestbranding=1`}
              title={lesson.youtubeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )
        ) : (
          <>
            <img
              src={lesson.conceptImageUrl}
              alt={lesson.topicTitle}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
              style={{ transform: playing ? 'scale(1.05)' : 'scale(1)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent flex flex-col justify-end p-2.5">
              <p className="text-[10px] font-mono tabular-nums text-indigo-200 mb-0.5">{ui.sceneOf(index + 1, lesson.lines.length)}</p>
              <p className="text-white text-xs font-medium leading-snug line-clamp-3 mb-2">{caption}</p>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => setPlaying((p) => !p)} className={`${reelBtn} !bg-indigo-500`}>
                  {playing ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />}
                  <span>{playing ? ui.pauseReel : ui.playReel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIndex(0);
                    setPlaying(true);
                  }}
                  aria-label={ui.restart}
                  className={`${reelBtn} !px-2.5`}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceOn((v) => !v)}
                  aria-label={voiceOn ? ui.voiceOn : ui.muted}
                  className={`${reelBtn} !px-2.5`}
                >
                  {voiceOn ? <Volume2 className="w-3.5 h-3.5" aria-hidden="true" /> : <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
                <div className="flex-1 flex items-center gap-1 min-w-0">
                  {lesson.lines.map((l, idx) => (
                    <button
                      key={l.id}
                      type="button"
                      aria-label={ui.sceneOf(idx + 1, lesson.lines.length)}
                      onClick={() => setIndex(idx)}
                      className={`h-1.5 min-h-0 flex-1 rounded-full ${idx <= index ? 'bg-indigo-300' : 'bg-white/30'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain rounded-2xl bg-white border border-slate-200 p-3 space-y-2">
        <div>
          <p className="text-[11px] text-slate-500">
            <span className="font-semibold text-indigo-600">{ui.videoModuleLabel}</span>
            {lesson.youtubeChannel ? ` · ${lesson.youtubeChannel}` : ''}
            {lesson.youtubeDuration ? ` · ${lesson.youtubeDuration}` : ''}
          </p>
          <h3 className="text-sm font-bold text-slate-900 leading-snug">{lesson.youtubeTitle}</h3>
        </div>
        {lesson.visualDescription && (
          <p className="text-xs leading-relaxed text-slate-600">
            <span className="font-semibold text-indigo-700">{ui.visualDescriptionLabel}: </span>
            {lesson.visualDescription}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onStartQuiz}
        className="shrink-0 h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
      >
        <span className="truncate">{ui.takeConceptTest}</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}
