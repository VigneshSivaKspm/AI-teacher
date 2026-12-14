import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import {
  Bot,
  Camera,
  CameraOff,
  History,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar2D } from '../components/companion/Avatar2D';
import { CameraPreviewCard } from '../components/companion/CameraPreviewCard';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { aiService } from '../services/aiService';
import { voiceService } from '../services/voiceService';
import { cameraService } from '../services/cameraService';
import { dbDelete, dbGetAll, dbPut, STORES } from '../services/storageService';
import { CAMERA_CHECKIN_PROMPTS, COMPANION_TOPICS, MOOD_OPTIONS } from '../data/companionResponses';
import { getSpeechLangCode } from '../utils/i18n';
import { BRAND } from '../utils/brand';
import { formatShortDate, uid } from '../utils/formatters';

const Avatar3D = lazy(() => import('../components/companion/Avatar3D'));

const BACKGROUNDS = {
  aurora: 'from-indigo-600/20 via-blue-500/15 to-purple-600/25',
  midnight: 'from-slate-900 via-indigo-950 to-purple-950 text-white',
  sunset: 'from-amber-500/20 via-rose-500/15 to-purple-600/20',
  forest: 'from-emerald-500/20 via-teal-500/15 to-cyan-600/20'
};

export default function Companion() {
  const { profile, settings, moodHistory, updateSettings, refreshData, showToast } = useApp();
  const compCfg = settings.companionSettings || {};
  const companionId = compCfg.selected || 'luna';
  const companionName =
    companionId === 'alex' ? compCfg.alexName || 'Alex' : compCfg.lunaName || 'Luna';
  const lang = compCfg.language || profile.language || 'en';

  const [avatarState, setAvatarState] = useState('idle'); // 'idle' | 'listening' | 'thinking' | 'speaking'
  const [selectedMood, setSelectedMood] = useState('neutral');
  const [speakerEnabled, setSpeakerEnabled] = useState(true);
  const [showTextChat, setShowTextChat] = useState(true);
  const [messages, setMessages] = useState([]);
  const [liveCaption, setLiveCaption] = useState(
    `Hi ${profile.name || 'there'}! I am ${companionName}, your AI Companion. How is your day going?`
  );
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);

  // Camera & MediaPipe state
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [cameraMetrics, setCameraMetrics] = useState(null);
  const [cameraStatus, setCameraStatus] = useState('');
  const videoRef = useRef(null);
  const checkInShownRef = useRef(false);

  // 3D avatar fallback state
  const [use3D, setUse3D] = useState(compCfg.avatarMode === '3d');
  const [webglFailed, setWebglFailed] = useState(false);

  // Modals
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [moodHistoryOpen, setMoodHistoryOpen] = useState(false);
  const [voices, setVoices] = useState(() => voiceService.getVoices());
  const customDialogRef = useRef(null);
  const moodDialogRef = useRef(null);
  const customTitleId = useId();
  const moodTitleId = useId();
  const formRef = useRef(null);

  useEffect(() => {
    const unsub = voiceService.onVoicesChanged(setVoices);
    if (compCfg.saveHistory !== false) {
      dbGetAll(STORES.companionHistory).then((rows) => {
        const sorted = rows
          .filter((r) => r.companionId === companionId)
          .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
          .slice(-24);
        setMessages(sorted);
      });
    }
    return () => {
      unsub();
      voiceService.stop();
      voiceService.stopRecognition();
      cameraService.stopCamera(videoRef.current);
      cameraService.disposeLandmarker();
    };
  }, [companionId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setUse3D(compCfg.avatarMode === '3d');
  }, [compCfg.avatarMode]);

  useEffect(() => {
    const d = customDialogRef.current;
    if (!d) return;
    if (customModalOpen && !d.open) d.showModal();
    else if (!customModalOpen && d.open) d.close();
  }, [customModalOpen]);

  useEffect(() => {
    const d = moodDialogRef.current;
    if (!d) return;
    if (moodHistoryOpen && !d.open) d.showModal();
    else if (!moodHistoryOpen && d.open) d.close();
  }, [moodHistoryOpen]);

  const speakCompanionReply = (text) => {
    setLiveCaption(text);
    if (!speakerEnabled) {
      setAvatarState('idle');
      return;
    }
    setAvatarState('speaking');
    voiceService.speak(text, {
      voiceURI: compCfg.voiceURI || settings.teacherVoiceURI,
      lang: getSpeechLangCode(lang),
      rate: settings.voiceSpeed || 1.0,
      pitch: companionId === 'alex' ? 0.92 : 1.08,
      onStart: () => setAvatarState('speaking'),
      onEnd: () => setAvatarState('idle'),
      onError: () => setAvatarState('idle')
    });
  };

  const sendCompanionMessage = async (rawText, moodOverride = selectedMood) => {
    const clean = String(rawText ?? input).trim();
    if (!clean) return;
    setInput('');
    setAvatarState('thinking');

    const userRecord = {
      id: uid('cmsg'),
      companionId,
      role: 'user',
      text: clean,
      mood: moodOverride,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userRecord]);
    if (compCfg.saveHistory !== false) {
      await dbPut(STORES.companionHistory, userRecord);
    }

    const res = await aiService.askCompanion({
      message: clean,
      mood: moodOverride,
      companionName,
      style: compCfg.style || 'supportive',
      language: lang,
      history: messages
    });

    const botRecord = {
      id: uid('cmsg'),
      companionId,
      role: 'assistant',
      text: res.text,
      source: res.source,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, botRecord]);
    if (compCfg.saveHistory !== false) {
      await dbPut(STORES.companionHistory, botRecord);
    }
    speakCompanionReply(res.text);
  };

  const handleMoodSelect = async (moodId) => {
    setSelectedMood(moodId);
    const moodObj = MOOD_OPTIONS.find((m) => m.id === moodId);
    await dbPut(STORES.moodHistory, {
      id: uid('mood'),
      mood: moodId,
      label: moodObj?.label || moodId,
      timestamp: new Date().toISOString()
    });
    await refreshData();
    await sendCompanionMessage(`I am feeling ${moodObj?.label || moodId} right now.`, moodId);
  };

  const toggleMic = () => {
    if (listening) {
      voiceService.stopRecognition();
      setListening(false);
      setAvatarState('idle');
      return;
    }
    if (!voiceService.isRecognitionSupported()) {
      showToast('Voice input unsupported in this browser — use text chat below.');
      setShowTextChat(true);
      return;
    }
    voiceService.stop();
    setListening(true);
    setAvatarState('listening');
    voiceService.startRecognition({
      lang: getSpeechLangCode(lang),
      onResult: ({ finalText, interimText }) => {
        if (interimText) setLiveCaption(`Listening: "${interimText}"`);
        if (finalText) {
          setListening(false);
          sendCompanionMessage(finalText);
        }
      },
      onError: (msg) => {
        showToast(msg);
        setListening(false);
        setAvatarState('idle');
      },
      onEnd: () => {
        setListening(false);
        setAvatarState((prev) => (prev === 'listening' ? 'idle' : prev));
      }
    });
  };

  const toggleCamera = async () => {
    if (cameraEnabled) {
      cameraService.stopCamera(videoRef.current);
      setCameraEnabled(false);
      setCameraMetrics(null);
      setCameraStatus('');
      return;
    }

    setCameraEnabled(true);
    setCameraStatus('Requesting front camera...');
    const res = await cameraService.startCamera(videoRef.current);
    if (!res.ok) {
      setCameraEnabled(false);
      showToast(res.error || 'Camera unavailable');
      return;
    }

    setCameraStatus('Initializing local MediaPipe Face Landmarker...');
    const mp = await cameraService.initFaceLandmarker();
    if (mp.ok) {
      setCameraStatus('MediaPipe active locally — never recorded.');
    } else {
      setCameraStatus(mp.reason || 'Preview active locally.');
    }

    cameraService.startTracking(videoRef.current, (metrics) => {
      setCameraMetrics(metrics);
      if (metrics.faceDetected && !checkInShownRef.current) {
        checkInShownRef.current = true;
        const prompt =
          CAMERA_CHECKIN_PROMPTS[Math.floor(Math.random() * CAMERA_CHECKIN_PROMPTS.length)];
        setLiveCaption(`Nice to see you! ${prompt}`);
      }
    });
  };

  const handleEndConversation = () => {
    voiceService.stop();
    voiceService.stopRecognition();
    cameraService.stopCamera(videoRef.current);
    setCameraEnabled(false);
    setListening(false);
    setAvatarState('idle');
    setLiveCaption(`Session paused cleanly. Take good care, ${profile.name || 'friend'}!`);
    showToast('Conversation ended — camera & voice stopped');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (e.nativeEvent?.isComposing || e.keyCode === 229) return;
      formRef.current?.requestSubmit();
    }
  };

  const bgClass = BACKGROUNDS[compCfg.background || 'aurora'] || BACKGROUNDS.aurora;

  return (
    <div className="space-y-3.5">
      {/* Top Identity & Customization Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white truncate">{companionName}</h1>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 shrink-0">
              <Bot className="w-3 h-3" aria-hidden="true" />
              AI Companion
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 capitalize">
            Status: {avatarState} • Style: {compCfg.style || 'supportive'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setMoodHistoryOpen(true)}
            aria-label="Mood check-in history"
            className="p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            <History className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setCustomModalOpen(true)}
            aria-label="Customize AI Companion"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>Customize</span>
          </button>
        </div>
      </div>

      {/* Immersive Avatar Stage */}
      <section
        className={`rounded-3xl p-5 bg-gradient-to-br ${bgClass} border border-slate-200/70 dark:border-slate-800 shadow-lg flex flex-col items-center text-center space-y-3.5`}
      >
        <div className="w-full flex items-center justify-between text-[11px]">
          <span className="px-2.5 py-1 rounded-full bg-white/70 dark:bg-slate-900/70 font-semibold backdrop-blur-sm">
            {aiService.isLocalModelReady() ? 'On-Device Local AI' : 'Built-in Companion Mode'}
          </span>
          <button
            type="button"
            onClick={() => {
              const next = use3D ? '2d' : '3d';
              setWebglFailed(false);
              updateSettings({ companionSettings: { avatarMode: next } });
            }}
            className="px-2.5 py-1 rounded-full bg-white/70 dark:bg-slate-900/70 font-semibold backdrop-blur-sm"
          >
            {use3D && !webglFailed ? 'Switch to 2D' : 'Try 3D Avatar'}
          </button>
        </div>

        {use3D && !webglFailed ? (
          <ErrorBoundary
            fallback={<Avatar2D companionId={companionId} state={avatarState} mood={selectedMood} name={companionName} />}
            onReset={() => setWebglFailed(true)}
          >
            <Suspense
              fallback={<Avatar2D companionId={companionId} state={avatarState} mood={selectedMood} name={companionName} />}
            >
              <Avatar3D
                companionId={companionId}
                state={avatarState}
                onError={() => setWebglFailed(true)}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <Avatar2D
            companionId={companionId}
            state={avatarState}
            mood={selectedMood}
            name={companionName}
          />
        )}

        {/* Live Conversation Captions */}
        <div
          aria-live="polite"
          className="w-full p-3.5 rounded-2xl bg-white/88 dark:bg-slate-900/85 backdrop-blur-md text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-medium shadow-sm leading-relaxed"
        >
          {liveCaption}
        </div>

        {/* Floating Rounded Camera Preview */}
        <div className="w-full">
          <CameraPreviewCard
            videoRef={videoRef}
            enabled={cameraEnabled}
            metrics={cameraMetrics}
            statusNote={cameraStatus}
            onDisable={toggleCamera}
          />
        </div>

        {/* Primary Media Controls Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={toggleMic}
            aria-label={listening ? 'Stop microphone' : 'Speak with microphone'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold shadow-sm transition-colors ${
              listening
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {listening ? <MicOff className="w-4 h-4" aria-hidden="true" /> : <Mic className="w-4 h-4" aria-hidden="true" />}
            <span>{listening ? 'Listening...' : 'Mic'}</span>
          </button>

          <button
            type="button"
            onClick={toggleCamera}
            aria-label={cameraEnabled ? 'Disable camera' : 'Enable optional camera'}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl text-xs font-semibold border ${
              cameraEnabled
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700'
            }`}
          >
            {cameraEnabled ? <CameraOff className="w-4 h-4" aria-hidden="true" /> : <Camera className="w-4 h-4" aria-hidden="true" />}
            <span>Camera</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (speakerEnabled) voiceService.stop();
              setSpeakerEnabled((v) => !v);
            }}
            aria-label={speakerEnabled ? 'Mute speaker' : 'Unmute speaker'}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
          >
            {speakerEnabled ? <Volume2 className="w-4 h-4 text-indigo-500" aria-hidden="true" /> : <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />}
            <span>{speakerEnabled ? 'Speaker On' : 'Muted'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTextChat((v) => !v)}
            aria-label="Toggle text chat"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Chat</span>
          </button>

          <button
            type="button"
            onClick={handleEndConversation}
            aria-label="End conversation"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold"
          >
            <PhoneOff className="w-4 h-4" aria-hidden="true" />
            <span>End</span>
          </button>
        </div>
      </section>

      {/* Voluntary Mood Check-In */}
      <section className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            Mood Check-In (Optional)
          </h2>
          <span className="text-[11px] text-slate-400">Stored locally only</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {MOOD_OPTIONS.map((m) => {
            const active = selectedMood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleMoodSelect(m.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-2xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : `${m.color} hover:opacity-90`
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Supportive Topic Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {COMPANION_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => sendCompanionMessage(topic.prompt)}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-indigo-600 dark:text-indigo-300"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {topic.label}
          </button>
        ))}
      </div>

      {/* Text Conversation Drawer */}
      {showTextChat && (
        <section className="space-y-2.5">
          {messages.length > 0 && (
            <div className="rounded-3xl p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 max-h-60 overflow-y-auto">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          )}

          <form
            ref={formRef}
            onSubmit={(e) => {
              e.preventDefault();
              sendCompanionMessage();
            }}
            className="rounded-3xl p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-end gap-2"
          >
            <label htmlFor="companion-input" className="visually-hidden">
              Message {companionName}
            </label>
            <textarea
              id="companion-input"
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Talk to ${companionName} about your day, goals, or study stress...`}
              className="flex-1 bg-transparent text-sm px-2 py-2 outline-none resize-none max-h-24"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-2xl bg-indigo-600 disabled:opacity-40 text-white"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Healthy Boundaries Note */}
      <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 px-3">
        {companionName} is a supportive AI study companion—not a therapist or substitute for real friends, family, or professional care.
      </p>

      {/* Customization Modal */}
      <dialog
        ref={customDialogRef}
        closedby="any"
        aria-labelledby={customTitleId}
        onClose={() => setCustomModalOpen(false)}
        className="w-full"
      >
        <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h1 id={customTitleId} className="text-base font-bold">
              Customize AI Companion
            </h1>
            <button type="button" onClick={() => setCustomModalOpen(false)} aria-label="Close">
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'luna', defaultName: 'Luna', sub: 'Female AI Avatar', img: '/avatars/luna.svg' },
              { id: 'alex', defaultName: 'Alex', sub: 'Male AI Avatar', img: '/avatars/alex.svg' }
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => updateSettings({ companionSettings: { selected: c.id } })}
                className={`p-2.5 rounded-2xl border flex items-center gap-2 text-left ${
                  companionId === c.id
                    ? 'border-indigo-600 bg-indigo-500/10'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <img src={c.img} alt={c.defaultName} className="w-9 h-9 rounded-xl" />
                <div>
                  <p className="text-xs font-bold">{c.defaultName}</p>
                  <p className="text-[10px] text-slate-500">{c.sub}</p>
                </div>
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="comp-name-edit" className="block text-xs font-semibold mb-1">
              Companion Name
            </label>
            <input
              id="comp-name-edit"
              type="text"
              value={companionName}
              onChange={(e) =>
                updateSettings({
                  companionSettings:
                    companionId === 'alex' ? { alexName: e.target.value } : { lunaName: e.target.value }
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="comp-style" className="block text-xs font-semibold mb-1">
                Style
              </label>
              <select
                id="comp-style"
                value={compCfg.style || 'supportive'}
                onChange={(e) => updateSettings({ companionSettings: { style: e.target.value } })}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
              >
                <option value="supportive">Supportive</option>
                <option value="motivational">Motivational</option>
                <option value="calm">Calm Coach</option>
                <option value="buddy">Study Buddy</option>
              </select>
            </div>

            <div>
              <label htmlFor="comp-bg" className="block text-xs font-semibold mb-1">
                Background
              </label>
              <select
                id="comp-bg"
                value={compCfg.background || 'aurora'}
                onChange={(e) => updateSettings({ companionSettings: { background: e.target.value } })}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
              >
                <option value="aurora">Aurora Indigo</option>
                <option value="midnight">Midnight Focus</option>
                <option value="sunset">Warm Sunset</option>
                <option value="forest">Calm Forest</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="comp-lang" className="block text-xs font-semibold mb-1">
                Language
              </label>
              <select
                id="comp-lang"
                value={lang}
                onChange={(e) => updateSettings({ companionSettings: { language: e.target.value } })}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
              >
                {BRAND.languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="comp-voice" className="block text-xs font-semibold mb-1">
                Voice
              </label>
              <select
                id="comp-voice"
                value={compCfg.voiceURI || ''}
                onChange={(e) => updateSettings({ companionSettings: { voiceURI: e.target.value } })}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
              >
                <option value="">Auto Friendly Voice</option>
                {voices.slice(0, 20).map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center justify-between text-xs font-medium">
            <span>Save chat history on this device</span>
            <input
              type="checkbox"
              checked={compCfg.saveHistory !== false}
              onChange={(e) => updateSettings({ companionSettings: { saveHistory: e.target.checked } })}
              className="w-4 h-4 accent-indigo-600"
            />
          </label>

          <form method="dialog" className="flex justify-end">
            <button type="submit" autoFocus className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              Done
            </button>
          </form>
        </div>
      </dialog>

      {/* Deletable Mood History Modal */}
      <dialog
        ref={moodDialogRef}
        closedby="any"
        aria-labelledby={moodTitleId}
        onClose={() => setMoodHistoryOpen(false)}
        className="w-full"
      >
        <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h1 id={moodTitleId} className="text-base font-bold">
              Mood Check-In History
            </h1>
            <button type="button" onClick={() => setMoodHistoryOpen(false)} aria-label="Close">
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          {moodHistory.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">No mood check-ins saved yet.</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {moodHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold capitalize">{item.label}</span>
                    <span className="text-[10px] text-slate-500 ml-2">{formatShortDate(item.timestamp)}</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete mood entry"
                    onClick={async () => {
                      await dbDelete(STORES.moodHistory, item.id);
                      await refreshData();
                    }}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <form method="dialog" className="flex justify-end">
            <button type="submit" autoFocus className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              Close
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
