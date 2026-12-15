import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { TEACHER_LANGUAGES, TEACHER_UI_TEXT } from './data/teacherLanguages';
import { Segmented } from '../components/common/Segmented';

const PANEL_LABELS = {
  english: { board: 'Board', check: 'Think', notes: 'Cheat sheet' },
  tamil: { board: 'பலகை', check: 'சிந்தனை', notes: 'குறிப்பு' },
  hindi: { board: 'बोर्ड', check: 'सोचें', notes: 'नोट्स' },
  malayalam: { board: 'ബോർഡ്', check: 'ചിന്ത', notes: 'കുറിപ്പ്' },
  telugu: { board: 'బోర్డ్', check: 'ఆలోచన', notes: 'నోట్స్' },
};

const SPEEDS = [0.85, 1, 1.25];

function getHighlightMask(text, highlights) {
  const mask = new Array(text.length).fill(false);
  const lowerText = text.toLowerCase();
  for (const phrase of highlights || []) {
    const clean = phrase.trim();
    if (!clean) continue;
    const idx = lowerText.indexOf(clean.toLowerCase());
    if (idx !== -1) {
      for (let i = idx; i < idx + clean.length && i < text.length; i++) mask[i] = true;
    }
  }
  return mask;
}

function splitWordIntoGraphemes(word, locale) {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: 'grapheme' });
    const clusters = [];
    for (const part of segmenter.segment(word)) {
      clusters.push({ text: part.segment, offset: part.index, length: part.segment.length });
    }
    return clusters;
  }
  const clusters = [];
  const regex = /\P{M}\p{M}*/gu;
  let match;
  while ((match = regex.exec(word)) !== null) {
    clusters.push({ text: match[0], offset: match.index, length: match[0].length });
  }
  return clusters;
}

function splitIntoWordGroups(text) {
  const groups = [];
  let cursor = 0;
  for (const token of text.split(/( )/)) {
    if (token.length > 0) {
      groups.push({ word: token, startIndex: cursor });
      cursor += token.length;
    }
  }
  return groups;
}

/**
 * The guided board: the teacher reads each line aloud while a pointer follows the words
 * and the key terms light up. Speech uses the device's own voices (no server needed).
 */
export function TeacherBoard({ lesson, language, active = true, companion, onCompleteBoard, onProceedToVideo }) {
  const ui = TEACHER_UI_TEXT[language];
  const langMeta = TEACHER_LANGUAGES[language];
  const labels = PANEL_LABELS[language] || PANEL_LABELS.english;

  const [panel, setPanel] = useState('board');
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [activeCharIdx, setActiveCharIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [completedLines, setCompletedLines] = useState(new Set());
  const [boardFinished, setBoardFinished] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0, visible: false });
  const [selectedCheck, setSelectedCheck] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const speed = SPEEDS[speedIdx];
  const scrollRef = useRef(null);
  const contentRef = useRef(null);
  const lineRefs = useRef({});
  const charRefs = useRef({});
  const rafRef = useRef(null);
  const speechDoneRef = useRef(false);
  const pointerDoneRef = useRef(false);
  const isPlayingRef = useRef(false);
  const safetyTimerRef = useRef(null);
  const completeRef = useRef(onCompleteBoard);
  completeRef.current = onCompleteBoard;

  const activeLine = lesson.lines[activeLineIdx];
  const lineMasks = useMemo(() => lesson.lines.map((l) => getHighlightMask(l.text, l.highlights)), [lesson.lines]);
  const lineWordGroups = useMemo(() => lesson.lines.map((l) => splitIntoWordGroups(l.text)), [lesson.lines]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // Start over whenever the lesson or its language changes
  useEffect(() => {
    stopSpeech();
    setActiveLineIdx(0);
    setActiveCharIdx(0);
    setCompletedLines(new Set());
    setBoardFinished(false);
    setSelectedCheck(null);
    setShowHint(false);
    setPanel('board');
    setIsPlaying(true);
    isPlayingRef.current = true;
    return stopSpeech;
  }, [lesson.id, language, stopSpeech]);

  // Pause while another step (video, quiz) is showing
  useEffect(() => {
    if (!active) setIsPlaying(false);
  }, [active]);

  const updatePointer = useCallback((lineIdx, charIdx) => {
    const content = contentRef.current;
    const span = charRefs.current[`${lineIdx}-${charIdx}`];
    if (!content || !span || !span.isConnected) return;
    const cRect = content.getBoundingClientRect();
    const sRect = span.getBoundingClientRect();
    if (cRect.width === 0 || sRect.width === 0) {
      setPointer((p) => (p.visible ? { ...p, visible: false } : p));
      return;
    }
    setPointer({ x: sRect.left - cRect.left + sRect.width * 0.55, y: sRect.bottom - cRect.top + 2, visible: true });
  }, []);

  useEffect(() => {
    updatePointer(activeLineIdx, activeCharIdx);
  }, [activeLineIdx, activeCharIdx, panel, active, updatePointer]);

  useEffect(() => {
    const onResize = () => updatePointer(activeLineIdx, activeCharIdx);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeLineIdx, activeCharIdx, updatePointer]);

  // Keep the line being taught inside the board's own scroll area
  useEffect(() => {
    const box = scrollRef.current;
    const line = lineRefs.current[activeLineIdx];
    if (!box || !line || box.clientHeight === 0) return;
    const b = box.getBoundingClientRect();
    const l = line.getBoundingClientRect();
    if (l.top < b.top + 6 || l.bottom > b.bottom - 6) {
      box.scrollTo({ top: box.scrollTop + (l.top - b.top) - 10, behavior: 'smooth' });
    }
  }, [activeLineIdx, panel]);

  const advanceToNextLine = useCallback(() => {
    setCompletedLines((prev) => new Set(prev).add(activeLineIdx));
    if (activeLineIdx + 1 < lesson.lines.length) {
      setActiveLineIdx((i) => i + 1);
      setActiveCharIdx(0);
    } else {
      setIsPlaying(false);
      isPlayingRef.current = false;
      setBoardFinished(true);
      completeRef.current?.();
    }
  }, [activeLineIdx, lesson.lines.length]);

  // Speech + pointer engine
  useEffect(() => {
    isPlayingRef.current = isPlaying;
    stopSpeech();
    if (!isPlaying || !activeLine) return undefined;

    let cancelled = false;
    speechDoneRef.current = !voiceEnabled;
    pointerDoneRef.current = false;
    const lineLen = Math.max(1, activeLine.text.length);
    const wordCount = Math.max(4, activeLine.voiceExplanation.split(/\s+/).length);
    const estimatedMs = Math.max(2800, (wordCount / (2.35 * speed)) * 1000);
    const spokenLen = Math.max(1, activeLine.voiceExplanation.length);
    let boundaryRatio = null;

    const next = (delay) =>
      window.setTimeout(() => {
        if (isPlayingRef.current && !cancelled) advanceToNextLine();
      }, delay);

    if (voiceEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(activeLine.voiceExplanation);
      utterance.lang = langMeta.bcp47;
      utterance.rate = speed;
      utterance.pitch = 1.02;
      const voices = window.speechSynthesis.getVoices();
      const prefix = langMeta.langPrefix.toLowerCase();
      const voice =
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix) && /natural|google|microsoft/i.test(v.name)) ||
        voices.find((v) => v.lang.toLowerCase() === langMeta.bcp47.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (voice) utterance.voice = voice;
      utterance.onboundary = (e) => {
        if (typeof e.charIndex === 'number') boundaryRatio = Math.min(1, e.charIndex / spokenLen);
      };
      utterance.onend = () => {
        speechDoneRef.current = true;
        if (pointerDoneRef.current) next(260);
      };
      utterance.onerror = () => {
        speechDoneRef.current = true;
      };
      window.speechSynthesis.speak(utterance);
      // Some devices have no voice for the language, so never wait on speech forever
      safetyTimerRef.current = window.setTimeout(() => {
        speechDoneRef.current = true;
        if (pointerDoneRef.current && isPlayingRef.current && !cancelled) advanceToNextLine();
      }, estimatedMs + 1800);
    } else {
      speechDoneRef.current = true;
    }

    const startTime = performance.now();
    let smooth = activeCharIdx > 0 ? activeCharIdx / lineLen : 0;
    const tick = (now) => {
      if (!isPlayingRef.current || cancelled) return;
      const timeRatio = Math.min(1, (now - startTime) / estimatedMs);
      const target = boundaryRatio !== null ? Math.min(1, timeRatio * 0.4 + boundaryRatio * 0.6) : timeRatio;
      smooth = Math.max(smooth, target);
      setActiveCharIdx(Math.min(lineLen - 1, Math.floor(smooth * lineLen)));
      if (timeRatio >= 1 && (boundaryRatio === null || boundaryRatio >= 0.85)) {
        setActiveCharIdx(lineLen - 1);
        pointerDoneRef.current = true;
        if (speechDoneRef.current) {
          next(300);
          return;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLineIdx, isPlaying, voiceEnabled, speed, lesson.id, language]);

  const restart = () => {
    stopSpeech();
    setActiveLineIdx(0);
    setActiveCharIdx(0);
    setCompletedLines(new Set());
    setBoardFinished(false);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (boardFinished) restart();
    else setIsPlaying((p) => !p);
  };

  const jumpToLine = (idx) => {
    stopSpeech();
    setBoardFinished(false);
    setActiveLineIdx(idx);
    setActiveCharIdx(0);
    setCompletedLines(new Set(Array.from({ length: idx }, (_, i) => i)));
    setIsPlaying(true);
  };

  const stepNext = () => {
    stopSpeech();
    advanceToNextLine();
  };

  const panels = [{ id: 'board', label: labels.board }, { id: 'check', label: labels.check }];
  if (lesson.revisionTable) panels.push({ id: 'notes', label: labels.notes });

  const ctrl = 'shrink-0 flex items-center justify-center size-10 rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40';
  const check = lesson.socraticCheck;
  const progress = boardFinished ? 100 : Math.round(((activeLineIdx + activeCharIdx / Math.max(1, activeLine?.text.length || 1)) / lesson.lines.length) * 100);

  return (
    <div className="h-full min-h-0 flex flex-col gap-2">
      {/* Controls */}
      <div className="shrink-0 rounded-2xl bg-white border border-slate-200 p-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="min-w-0 truncate font-semibold text-slate-800 text-xs">{lesson.topicTitle}</span>
          <span className="shrink-0 tabular-nums">{ui.lineOf(Math.min(activeLineIdx + 1, lesson.lines.length), lesson.lines.length)}</span>
        </div>
        <div className="h-1 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-indigo-500 transition-[width] duration-200" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            className="flex-1 min-w-0 h-10 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
          >
            {isPlaying ? <Pause className="w-4 h-4 shrink-0" aria-hidden="true" /> : <Play className="w-4 h-4 shrink-0 fill-current" aria-hidden="true" />}
            <span className="truncate">{isPlaying ? ui.pause : boardFinished ? ui.replayBoard : ui.resume}</span>
          </button>
          <button type="button" onClick={stepNext} disabled={boardFinished} aria-label={ui.nextLine} title={ui.nextLine} className={ctrl}>
            <SkipForward className="w-4 h-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={restart} aria-label={ui.restart} title={ui.restart} className={ctrl}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setVoiceEnabled((v) => !v)}
            aria-pressed={voiceEnabled}
            aria-label={voiceEnabled ? ui.voiceOn : ui.muted}
            title={voiceEnabled ? ui.voiceOn : ui.muted}
            className={`${ctrl} ${voiceEnabled ? '!bg-indigo-50 !border-indigo-200 !text-indigo-700' : ''}`}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" aria-hidden="true" /> : <VolumeX className="w-4 h-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
            aria-label={`Speed ${speed}x`}
            className="shrink-0 h-10 w-11 rounded-xl border border-slate-200 bg-white text-[11px] font-bold tabular-nums text-slate-700"
          >
            {speed}x
          </button>
        </div>
      </div>

      <Segmented options={panels} value={panel} onChange={setPanel} label="Board sections" />

      {/* Panels stay mounted so the pointer keeps its place */}
      <div className="flex-1 min-h-0 relative rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div ref={scrollRef} className={`absolute inset-0 overflow-y-auto overscroll-contain ${panel === 'board' ? '' : 'hidden'}`}>
          <div ref={contentRef} className="relative p-3 space-y-2">
            {lesson.lines.map((line, lIdx) => {
              const isPast = completedLines.has(lIdx) || boardFinished;
              const isCurrent = lIdx === activeLineIdx && !boardFinished;
              const mask = lineMasks[lIdx];
              return (
                <div
                  key={line.id}
                  ref={(el) => {
                    lineRefs.current[lIdx] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => jumpToLine(lIdx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      jumpToLine(lIdx);
                    }
                  }}
                  className={`rounded-xl px-3 py-2 border transition-colors ${
                    isCurrent ? 'bg-indigo-50/60 border-indigo-200' : isPast ? 'border-transparent' : 'border-transparent opacity-50'
                  }`}
                >
                  <p className="text-[15px] leading-relaxed font-medium text-slate-900">
                    {lineWordGroups[lIdx].map((group, gIdx) => (
                      <span key={`${line.id}-g-${gIdx}`} className={group.word === ' ' ? 'inline' : 'inline-block whitespace-nowrap'}>
                        {splitWordIntoGraphemes(group.word, langMeta.bcp47).map((gr) => {
                          const gStart = group.startIndex + gr.offset;
                          const gEnd = gStart + gr.length - 1;
                          let key = false;
                          for (let k = gStart; k <= gEnd; k++) {
                            if (mask[k]) {
                              key = true;
                              break;
                            }
                          }
                          const revealed = key && (isPast || (isCurrent && gStart <= activeCharIdx));
                          const atPointer = isCurrent && activeCharIdx >= gStart && activeCharIdx <= gEnd;
                          return (
                            <span
                              key={`${lIdx}-${gStart}`}
                              ref={(el) => {
                                for (let k = gStart; k <= gEnd; k++) charRefs.current[`${lIdx}-${k}`] = el;
                              }}
                              className={
                                revealed
                                  ? 'bg-yellow-200 border-b-2 border-yellow-600 font-semibold'
                                  : atPointer
                                    ? 'text-indigo-600 font-semibold'
                                    : ''
                              }
                            >
                              {gr.text}
                            </span>
                          );
                        })}
                      </span>
                    ))}
                  </p>
                </div>
              );
            })}

            {pointer.visible && !boardFinished && panel === 'board' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-10 transition-transform duration-75 ease-out"
                style={{ transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0)` }}
              >
                <div className="relative -translate-x-1 -translate-y-0.5">
                  <span className="block size-2.5 rounded-full bg-indigo-600 ring-4 ring-indigo-200/80" />
                  <svg width="26" height="26" viewBox="0 0 36 36" fill="none" className="-mt-1 ml-1 drop-shadow-sm">
                    <path d="M3 3L30 28" stroke="#4338ca" strokeWidth="4" strokeLinecap="round" />
                    <path d="M3 3L11 10" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={`absolute inset-0 overflow-y-auto overscroll-contain p-3 space-y-3 ${panel === 'check' ? '' : 'hidden'}`}>
          {lesson.teacherIntro && (
            <p className="text-xs leading-relaxed text-slate-600">
              <span className="font-semibold text-indigo-700">{ui.teacherApproach} </span>
              {lesson.teacherIntro}
            </p>
          )}
          {activeLine?.teacherTip && (
            <div className="rounded-xl bg-indigo-50/70 px-3 py-2.5">
              <p className="text-[11px] font-semibold text-indigo-700 mb-0.5">{ui.activeLineInsight}</p>
              <p className="text-xs text-slate-700 leading-relaxed">{activeLine.teacherTip}</p>
              {activeLine.tamilExplanation && (
                <p className="mt-2 text-xs text-slate-600 leading-relaxed border-t border-indigo-100 pt-2">
                  <span className="font-semibold text-indigo-700">{ui.nativeNoteLabel} </span>
                  {activeLine.tamilExplanation}
                </p>
              )}
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-semibold text-indigo-700">{ui.thinkLikeStudent}</span>
              {check.hint && (
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="shrink-0 inline-flex items-center gap-1 px-2 rounded-lg text-[11px] font-medium text-slate-500"
                >
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {showHint ? ui.hideHint : ui.needHint}
                </button>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-900 leading-snug mb-2">{check.prompt}</p>
            {showHint && check.hint && (
              <p className="text-xs text-indigo-800 bg-indigo-50 rounded-lg px-3 py-2 mb-2 leading-relaxed">
                {ui.hintPrefix} {check.hint}
              </p>
            )}
            <div className="space-y-1.5">
              {check.options.map((opt, idx) => {
                const shown = selectedCheck !== null;
                const right = idx === check.correctIndex;
                let style = 'bg-white border-slate-200 text-slate-800';
                if (shown && right) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-medium';
                else if (shown && selectedCheck === idx) style = 'bg-rose-50 border-rose-400 text-rose-900';
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedCheck(idx)}
                    className={`w-full text-left text-[13px] leading-snug px-3 py-2.5 rounded-xl border ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedCheck !== null && check.feedback && (
              <p className="mt-2.5 flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{check.feedback}</span>
              </p>
            )}
          </div>
        </div>

        {lesson.revisionTable && (
          <div className={`absolute inset-0 overflow-y-auto overscroll-contain p-3 ${panel === 'notes' ? '' : 'hidden'}`}>
            <p className="text-[11px] font-semibold text-indigo-700">{ui.examCheatSheet}</p>
            <h3 className="text-sm font-bold text-slate-900 mb-2">{lesson.revisionTable.title}</h3>
            <div className="space-y-2">
              {lesson.revisionTable.rows.map((row, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 overflow-hidden">
                  <p className="px-3 py-1.5 bg-slate-50 text-xs font-bold text-slate-900">{row[0]}</p>
                  <div className="px-3 py-2 space-y-1 text-xs leading-snug">
                    <p className="text-emerald-800">
                      <span className="font-semibold">{lesson.revisionTable.columns[1]}: </span>
                      {row[1]}
                    </p>
                    <p className="text-rose-800">
                      <span className="font-semibold">{lesson.revisionTable.columns[2]}: </span>
                      {row[2]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Teacher caption */}
      <div className="shrink-0 rounded-2xl bg-indigo-600 text-white p-2.5 flex items-center gap-2.5">
        {companion?.photoUrl && (
          <img src={companion.photoUrl} alt="" className="shrink-0 size-11 rounded-full object-cover object-top bg-indigo-200 ring-2 ring-white/70" />
        )}
        <p className="min-w-0 flex-1 text-xs leading-snug line-clamp-3">
          {boardFinished ? ui.boardFinishedSpeech : activeLine?.voiceExplanation}
        </p>
        {boardFinished && (
          <button
            type="button"
            onClick={onProceedToVideo}
            aria-label={ui.watchVideoBtn}
            className="shrink-0 h-10 px-3 inline-flex items-center gap-1 rounded-xl bg-white text-indigo-700 text-xs font-bold"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
