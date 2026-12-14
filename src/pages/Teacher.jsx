import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  BookmarkPlus,
  BookOpen,
  Check,
  ClipboardList,
  Copy,
  Cpu,
  GraduationCap,
  Mic,
  MicOff,
  Play,
  Send,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../utils/brand';
import { getSpeechLangCode, t } from '../utils/i18n';
import { aiService } from '../services/aiService';
import { getLessonsBySubject, searchLessons } from '../services/lessonService';
import { voiceService } from '../services/voiceService';
import { dbClear, dbGetAll, dbPut, STORES } from '../services/storageService';
import { uid } from '../utils/formatters';
import { LocalAIModal } from '../components/teacher/LocalAIModal';

export default function Teacher() {
  const { profile, settings, localModelId, saveStudyItem, showToast } = useApp();
  const navigate = useNavigate();
  const lang = profile.language || 'en';

  const [subjectFilter, setSubjectFilter] = useState('All');
  const [responseMode, setResponseMode] = useState('detailed'); // 'quick' | 'detailed' | 'interactive'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [localAIModalOpen, setLocalAIModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'curriculum'
  const [curriculumSearch, setCurriculumSearch] = useState('');

  const chatEndRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    dbGetAll(STORES.teacherConversations).then((rows) => {
      const sorted = rows.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      setMessages(sorted);
    });
    return () => {
      voiceService.stop();
      voiceService.stopRecognition();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const curriculumLessons = useMemo(() => {
    const base = curriculumSearch.trim()
      ? searchLessons(curriculumSearch)
      : getLessonsBySubject(subjectFilter);
    return subjectFilter === 'All' || !curriculumSearch.trim()
      ? base
      : base.filter((l) => l.subject === subjectFilter);
  }, [subjectFilter, curriculumSearch]);

  const sendQuestion = async (rawText) => {
    const clean = String(rawText ?? input).trim();
    if (!clean || loading) return;

    setInput('');
    const userMsg = {
      id: uid('tmsg'),
      role: 'user',
      text: clean,
      mode: responseMode,
      createdAt: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    await dbPut(STORES.teacherConversations, userMsg);
    setLoading(true);

    try {
      const res = await aiService.askTeacher({
        question: clean,
        mode: responseMode,
        subjectFilter,
        language: lang,
        history: messages
      });

      const assistantMsg = {
        id: uid('tmsg'),
        role: 'assistant',
        text: res.text,
        source: res.source,
        modelId: res.modelId || null,
        mode: res.mode,
        matchedLessonId: res.matchedLessonId || null,
        matchedLessonTitle: res.matchedLessonTitle || null,
        suggestedFollowUps: res.suggestedFollowUps || [],
        createdAt: new Date().toISOString()
      };

      setMessages((prev) => [...prev, assistantMsg]);
      await dbPut(STORES.teacherConversations, assistantMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (e.nativeEvent?.isComposing || e.keyCode === 229) return;
      formRef.current?.requestSubmit();
    }
  };

  const toggleMic = () => {
    if (listening) {
      voiceService.stopRecognition();
      setListening(false);
      return;
    }
    if (!voiceService.isRecognitionSupported()) {
      showToast('Voice input unsupported in this browser — type your question below.');
      return;
    }
    setListening(true);
    voiceService.startRecognition({
      lang: getSpeechLangCode(lang),
      onResult: ({ finalText, interimText }) => {
        if (interimText) setInput(interimText);
        if (finalText) setInput(finalText);
      },
      onError: (msg) => {
        showToast(msg);
        setListening(false);
      },
      onEnd: () => setListening(false)
    });
  };

  const toggleListenMessage = (msg) => {
    if (speakingMsgId === msg.id) {
      voiceService.stop();
      setSpeakingMsgId(null);
      return;
    }
    setSpeakingMsgId(msg.id);
    const plainText = msg.text.replace(/[#*`>-]/g, ' ');
    voiceService.speak(plainText, {
      voiceURI: settings.teacherVoiceURI,
      lang: getSpeechLangCode(lang),
      rate: settings.voiceSpeed,
      onEnd: () => setSpeakingMsgId(null),
      onError: () => setSpeakingMsgId(null)
    });
  };

  const handleCopy = async (msg) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast('Copy unavailable in this browser context');
    }
  };

  const handleClearChat = async () => {
    voiceService.stop();
    await dbClear(STORES.teacherConversations);
    setMessages([]);
    showToast('Teacher conversation cleared');
  };

  return (
    <div className="space-y-3.5">
      {/* Header & Engine Switch */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
            <span className="truncate">{t(lang, 'aiTeacherTitle')}</span>
          </h1>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {localModelId ? `On-Device Local AI: ${localModelId}` : 'Built-in Educational Knowledge Base (Offline Ready)'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLocalAIModalOpen(true)}
          className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-semibold border transition-colors ${
            localModelId
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{localModelId ? 'Local AI On' : 'Local AI'}</span>
        </button>
      </div>

      {/* View Switch: Ask AI Teacher vs Browse 49 Lessons */}
      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80">
        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          className={`py-2 rounded-xl text-xs font-bold transition-colors ${
            activeTab === 'chat'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Ask AI Teacher
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('curriculum')}
          className={`py-2 rounded-xl text-xs font-bold transition-colors ${
            activeTab === 'curriculum'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          49 Lessons Library
        </button>
      </div>

      {/* Subject Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {['All', ...BRAND.subjects].map((subj) => (
          <button
            key={subj}
            type="button"
            onClick={() => setSubjectFilter(subj)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              subjectFilter === subj
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {subj}
          </button>
        ))}
      </div>

      {activeTab === 'curriculum' ? (
        <div className="space-y-3">
          <input
            type="search"
            value={curriculumSearch}
            onChange={(e) => setCurriculumSearch(e.target.value)}
            placeholder="Filter lessons by topic or keyword..."
            className="w-full px-3.5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
          />

          <div className="space-y-2.5">
            {curriculumLessons.map((lesson) => (
              <article
                key={lesson.id}
                className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                      {lesson.subject} • {lesson.difficulty} • {lesson.durationMinutes} min
                    </span>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{lesson.title}</h2>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{lesson.summary}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate(`/classroom/${lesson.id}`)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    Interactive Lesson
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/test/${lesson.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
                  >
                    <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                    {t(lang, 'takeTest')}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* AI Response Mode Selector */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'quick', label: 'Quick Answer' },
                { id: 'detailed', label: 'Detailed Explanation' },
                { id: 'interactive', label: 'Interactive Teaching' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setResponseMode(m.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors ${
                    responseMode === m.id
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClearChat}
                aria-label="Clear teacher chat"
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Conversation Feed */}
          <div className="space-y-3 min-h-[38dvh]">
            {messages.length === 0 && (
              <div className="rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Ask a concept or pick a topic to start
                  </h2>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Choose Quick Answer, Detailed Explanation, or Interactive Teaching with live animated pointer &amp; voice!
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Explain Photosynthesis',
                    "Explain Newton's Laws of Motion",
                    'Explain Pythagorean Theorem',
                    'Explain Binary Numbers & Logic Gates',
                    'Explain Machine Learning'
                  ].map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => sendQuestion(sample)}
                      className="text-left px-3 py-2 rounded-2xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-colors"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[94%] rounded-3xl p-4 shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-slate-100 dark:border-slate-800">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          msg.source === 'local-ai'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300'
                        }`}
                      >
                        {msg.source === 'local-ai'
                          ? 'Local On-Device AI'
                          : 'Built-in Educational Content'}
                      </span>
                      <span className="text-[10px] text-slate-400 capitalize">{msg.mode}</span>
                    </div>
                  )}

                  <div className="prose prose-sm dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-2">
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>

                  {msg.role === 'assistant' && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleListenMessage(msg)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold"
                        >
                          {speakingMsgId === msg.id ? (
                            <VolumeX className="w-3.5 h-3.5 text-rose-500" aria-hidden="true" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
                          )}
                          {speakingMsgId === msg.id ? 'Stop Audio' : 'Listen'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy(msg)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {copiedId === msg.id ? 'Copied' : 'Copy'}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            saveStudyItem({
                              kind: 'answer',
                              lessonId: msg.matchedLessonId,
                              subject: subjectFilter !== 'All' ? subjectFilter : 'AI Teacher',
                              title: msg.matchedLessonTitle || 'AI Teacher Explanation',
                              content: msg.text
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
                          Save
                        </button>
                      </div>

                      {msg.matchedLessonId && (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => navigate(`/classroom/${msg.matchedLessonId}`)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold shadow-sm"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            Start Interactive Lesson
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/test/${msg.matchedLessonId}`)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 text-xs font-bold"
                          >
                            <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                            Take Test
                          </button>
                        </div>
                      )}

                      {msg.suggestedFollowUps?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestedFollowUps.map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() =>
                                f.startsWith('Launch interactive lesson:') && msg.matchedLessonId
                                  ? navigate(`/classroom/${msg.matchedLessonId}`)
                                  : sendQuestion(f)
                              }
                              className="text-[11px] px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-500/15 text-slate-700 dark:text-slate-300 font-medium"
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-3/4 space-y-2">
                <div className="h-3 w-1/3 rounded skeleton-shimmer" />
                <div className="h-3 w-full rounded skeleton-shimmer" />
                <div className="h-3 w-4/5 rounded skeleton-shimmer" />
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* IME-Safe Composer */}
          <form
            ref={formRef}
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion();
            }}
            className="sticky bottom-[4.75rem] z-20 rounded-3xl p-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-lg flex items-end gap-2"
          >
            <button
              type="button"
              onClick={toggleMic}
              aria-label={listening ? 'Stop voice input' : 'Ask with voice'}
              className={`shrink-0 p-2.5 rounded-2xl transition-colors ${
                listening
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {listening ? <MicOff className="w-5 h-5" aria-hidden="true" /> : <Mic className="w-5 h-5" aria-hidden="true" />}
            </button>

            <label htmlFor="teacher-input" className="visually-hidden">
              Ask AI Teacher
            </label>
            <textarea
              id="teacher-input"
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t(lang, 'askPlaceholder')}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white py-2 px-1 resize-none outline-none max-h-28"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send question"
              className="shrink-0 p-2.5 rounded-2xl bg-indigo-600 disabled:opacity-40 text-white shadow-sm hover:bg-indigo-700"
            >
              <Send className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </>
      )}

      <LocalAIModal open={localAIModalOpen} onClose={() => setLocalAIModalOpen(false)} />
    </div>
  );
}
