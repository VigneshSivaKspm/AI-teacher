import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAllLessons, getLessonById } from '../services/lessonService';
import { getVideoForLesson } from '../data/videos';
import { voiceService } from '../services/voiceService';
import { recordLessonProgress } from '../services/storageService';
import { getSpeechLangCode } from '../utils/i18n';
import { TeachingPointer } from '../components/teacher/TeachingPointer';
import { HighlightedSentence } from '../components/teacher/HighlightedSentence';
import { DiagramRenderer } from '../components/teacher/DiagramRenderer';
import { YouTubeCard } from '../components/teacher/YouTubeCard';

export default function Classroom() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { profile, settings, savedItems, updateSettings, toggleLessonBookmark, saveStudyItem, refreshData } = useApp();

  const lesson = useMemo(() => getLessonById(lessonId) || getAllLessons()[0], [lessonId]);
  const videoInfo = useMemo(() => getVideoForLesson(lesson), [lesson]);
  const isBookmarked = savedItems.some((i) => i.kind === 'bookmark' && i.lessonId === lesson.id);

  const [stepIndex, setStepIndex] = useState(0);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [speechState, setSpeechState] = useState('idle'); // 'idle' | 'playing' | 'paused'
  const [voices, setVoices] = useState(() => voiceService.getVoices());
  const [silentPointerMode, setSilentPointerMode] = useState(() => !voiceService.isSynthesisSupported());

  const cardContainerRef = useRef(null);
  const sentenceRefs = useRef([]);
  const stepIndexRef = useRef(stepIndex);
  stepIndexRef.current = stepIndex;
  const sessionStartRef = useRef(Date.now());

  const currentStep = lesson.steps[stepIndex] || lesson.steps[0];
  const sentences = currentStep?.sentences?.length
    ? currentStep.sentences
    : [{ text: currentStep?.displayText || '' }];

  useEffect(() => {
    const unsub = voiceService.onVoicesChanged(setVoices);
    return unsub;
  }, []);

  // Reset when lesson changes & clean up speech on exit
  useEffect(() => {
    voiceService.stop();
    setSpeechState('idle');
    setStepIndex(0);
    setSentenceIndex(0);
    sessionStartRef.current = Date.now();
    recordLessonProgress(lesson.id, {
      subject: lesson.subject,
      completedStepIndex: 0,
      totalSteps: lesson.steps.length
    }).then(refreshData);

    return () => {
      voiceService.stop();
      const elapsedSeconds = Math.min(3600, Math.max(5, Math.round((Date.now() - sessionStartRef.current) / 1000)));
      recordLessonProgress(lesson.id, {
        subject: lesson.subject,
        completedStepIndex: stepIndexRef.current,
        totalSteps: lesson.steps.length,
        completed: stepIndexRef.current >= lesson.steps.length - 1,
        timeSpentDelta: elapsedSeconds
      }).then(refreshData);
    };
  }, [lesson.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-scroll smoothly to currently explained sentence
  useEffect(() => {
    const el = sentenceRefs.current[sentenceIndex];
    if (el && (speechState === 'playing' || sentenceIndex > 0)) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [sentenceIndex, stepIndex, speechState]);

  const startTeachingFrom = useCallback(
    (targetStepIdx, targetSentenceIdx = 0) => {
      const stepObj = lesson.steps[targetStepIdx];
      if (!stepObj) {
        setSpeechState('idle');
        return;
      }
      const stepSentences = stepObj.sentences?.length
        ? stepObj.sentences
        : [{ text: stepObj.displayText }];

      setStepIndex(targetStepIdx);
      setSentenceIndex(targetSentenceIdx);
      setSpeechState('playing');

      recordLessonProgress(lesson.id, {
        subject: lesson.subject,
        completedStepIndex: targetStepIdx,
        totalSteps: lesson.steps.length,
        completed: targetStepIdx >= lesson.steps.length - 1
      });

      voiceService.speakSentences(stepSentences, targetSentenceIdx, {
        voiceURI: settings.teacherVoiceURI,
        lang: getSpeechLangCode(profile.language || 'en'),
        rate: settings.voiceSpeed || 1,
        silentMode: silentPointerMode,
        onSentenceStart: (idx) => {
          setSentenceIndex(idx);
        },
        onComplete: () => {
          if (targetStepIdx + 1 < lesson.steps.length) {
            startTeachingFrom(targetStepIdx + 1, 0);
          } else {
            setSpeechState('idle');
            recordLessonProgress(lesson.id, {
              subject: lesson.subject,
              completedStepIndex: lesson.steps.length - 1,
              totalSteps: lesson.steps.length,
              completed: true
            }).then(refreshData);
          }
        },
        onError: () => {
          setSpeechState('idle');
        }
      });
    },
    [lesson, settings.teacherVoiceURI, settings.voiceSpeed, profile.language, silentPointerMode, refreshData]
  );

  const handlePlayOrResume = () => {
    if (speechState === 'paused' && !silentPointerMode && voiceService.isSynthesisSupported()) {
      voiceService.resume();
      setSpeechState('playing');
      return;
    }
    startTeachingFrom(stepIndex, sentenceIndex);
  };

  const handlePause = () => {
    voiceService.pause();
    setSpeechState('paused');
  };

  const handleStop = () => {
    voiceService.stop();
    setSpeechState('idle');
    setSentenceIndex(0);
  };

  const handleReplay = () => {
    startTeachingFrom(stepIndex, 0);
  };

  const handleStepSelect = (idx) => {
    const wasPlaying = speechState === 'playing';
    voiceService.stop();
    setStepIndex(idx);
    setSentenceIndex(0);
    recordLessonProgress(lesson.id, {
      subject: lesson.subject,
      completedStepIndex: idx,
      totalSteps: lesson.steps.length,
      completed: idx >= lesson.steps.length - 1
    }).then(refreshData);
    if (wasPlaying) {
      startTeachingFrom(idx, 0);
    } else {
      setSpeechState('idle');
    }
  };

  const activeTargetRef = useMemo(
    () => ({
      get current() {
        return sentenceRefs.current[sentenceIndex] || null;
      }
    }),
    [sentenceIndex, stepIndex]
  );

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/teacher')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleLessonBookmark(lesson)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
            className={`inline-flex items-center gap-1 px-3 py-2 rounded-2xl text-xs font-semibold border ${
              isBookmarked
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              voiceService.stop();
              navigate(`/test/${lesson.id}`);
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold shadow-sm"
          >
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            Take Test
          </button>
        </div>
      </div>

      {/* Lesson Header */}
      <header className="rounded-3xl p-4 bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 text-white shadow-lg">
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-100">
          {lesson.subject} • {lesson.difficulty} • Step {stepIndex + 1} of {lesson.steps.length}
        </span>
        <h1 className="text-lg font-bold leading-snug mt-0.5">{lesson.title}</h1>
        {/* Step progress bar */}
        <div className="mt-3 flex gap-1">
          {lesson.steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleStepSelect(idx)}
              aria-label={`Jump to step ${idx + 1}: ${s.heading}`}
              className={`h-2 flex-1 rounded-full transition-all ${
                idx <= stepIndex ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Step Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {lesson.steps.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => handleStepSelect(idx)}
            className={`shrink-0 px-3 py-2 rounded-2xl text-xs font-semibold border transition-colors ${
              idx === stepIndex
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {idx + 1}. {s.heading}
          </button>
        ))}
      </div>

      {/* Voice & Pointer Control Deck */}
      <section className="rounded-3xl p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {speechState === 'playing' ? (
              <button
                type="button"
                onClick={handlePause}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold"
              >
                <Pause className="w-4 h-4" aria-hidden="true" />
                Pause
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlayOrResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                {speechState === 'paused' ? 'Resume' : 'Explain Step'}
              </button>
            )}

            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop narration"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              <Square className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay current step"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => handleStepSelect(stepIndex - 1)}
              aria-label="Previous step"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={stepIndex >= lesson.steps.length - 1}
              onClick={() => handleStepSelect(stepIndex + 1)}
              aria-label="Next step"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Speed, Voice, Pointer Style & Silent Guide fallback */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
          <label className="flex flex-col gap-1 font-semibold text-slate-500">
            <span>Speed</span>
            <select
              value={settings.voiceSpeed}
              onChange={(e) => updateSettings({ voiceSpeed: Number(e.target.value) })}
              className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value={0.75}>0.75x</option>
              <option value={1}>1.0x</option>
              <option value={1.25}>1.25x</option>
              <option value={1.5}>1.5x</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 font-semibold text-slate-500">
            <span>Pointer</span>
            <select
              value={settings.pointerStyle}
              onChange={(e) => updateSettings({ pointerStyle: e.target.value })}
              className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="arrow">Arrow</option>
              <option value="glow">Glowing</option>
              <option value="laser">Laser</option>
              <option value="hand">Hand</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 font-semibold text-slate-500 col-span-2">
            <span>Voice / Mode</span>
            <select
              value={silentPointerMode ? '__silent__' : settings.teacherVoiceURI}
              onChange={(e) => {
                if (e.target.value === '__silent__') {
                  setSilentPointerMode(true);
                } else {
                  setSilentPointerMode(false);
                  updateSettings({ teacherVoiceURI: e.target.value });
                }
              }}
              className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white truncate"
            >
              <option value="">Default System Voice</option>
              <option value="__silent__">Visual Pointer Only (Muted)</option>
              {voices.slice(0, 25).map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Main Interactive Teaching Board with Animated Ref Pointer */}
      <section
        ref={cardContainerRef}
        className="relative rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
      >
        <TeachingPointer
          containerRef={cardContainerRef}
          targetRef={activeTargetRef}
          active={true}
          styleType={settings.pointerStyle}
          stepKey={`${lesson.id}-${stepIndex}-${sentenceIndex}`}
        />

        <div className="flex items-center justify-between gap-2 pl-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {stepIndex + 1}. {currentStep.heading}
          </h2>
          {speechState === 'playing' && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-500/12 px-2.5 py-1 rounded-full">
              <Volume2 className="w-3.5 h-3.5 animate-pulse" aria-hidden="true" />
              Explaining
            </span>
          )}
        </div>

        <div className="space-y-2">
          {sentences.map((sentenceObj, idx) => (
            <HighlightedSentence
              key={`${currentStep.id}-s-${idx}`}
              ref={(el) => {
                sentenceRefs.current[idx] = el;
              }}
              sentence={sentenceObj}
              isActive={idx === sentenceIndex}
              onSelect={() => {
                setSentenceIndex(idx);
                if (speechState === 'playing') {
                  startTeachingFrom(stepIndex, idx);
                }
              }}
              onSavePoint={(txt) =>
                saveStudyItem({
                  kind: 'point',
                  lessonId: lesson.id,
                  subject: lesson.subject,
                  title: `${lesson.title} — ${currentStep.heading}`,
                  content: txt
                })
              }
            />
          ))}
        </div>
      </section>

      {/* Progressive Educational Diagram */}
      {currentStep.diagram && (
        <DiagramRenderer diagram={currentStep.diagram} activeSentenceIndex={sentenceIndex} />
      )}

      {/* Formulas, Examples & Exam Tips */}
      {(lesson.formulas?.length > 0 || lesson.example || lesson.examTips?.length > 0) && (
        <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          {lesson.formulas?.length > 0 && (
            <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
              <h3 className="text-xs font-bold uppercase text-blue-700 dark:text-blue-300 mb-1">
                Formula Box
              </h3>
              {lesson.formulas.map((f) => (
                <p key={f} className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {f}
                </p>
              ))}
            </div>
          )}

          {lesson.example && (
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <h3 className="text-xs font-bold uppercase text-amber-800 dark:text-amber-300 flex items-center gap-1 mb-1">
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                Worked Example
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-200">{lesson.example}</p>
            </div>
          )}

          {lesson.examTips?.length > 0 && (
            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
              <h3 className="text-xs font-bold uppercase text-rose-700 dark:text-rose-300">
                Exam-Focused Notes
              </h3>
              <ul className="list-disc pl-4 text-xs text-slate-700 dark:text-slate-200 space-y-1">
                {lesson.examTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* YouTube Video Integration (Auto-pauses speech on play) */}
      <YouTubeCard
        videoInfo={videoInfo}
        onPlayVideo={() => {
          voiceService.stop();
          setSpeechState('idle');
        }}
      />

      {/* Take Test CTA & Related Topics */}
      <section className="rounded-3xl p-4 bg-gradient-to-r from-indigo-600/12 via-blue-600/12 to-purple-600/12 border border-indigo-500/25 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              Ready to test your knowledge?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Instant mark calculation, detailed explanations, and progress tracking.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              voiceService.stop();
              navigate(`/test/${lesson.id}`);
            }}
            className="shrink-0 px-4 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-bold shadow-md hover:bg-indigo-700"
          >
            Take Test
          </button>
        </div>

        {lesson.relatedTopics?.length > 0 && (
          <div className="pt-2 border-t border-indigo-500/15 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">Related:</span>
            {lesson.relatedTopics.map((relId) => {
              const rel = getLessonById(relId);
              if (!rel) return null;
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => navigate(`/classroom/${rel.id}`)}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                >
                  {rel.title}
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
