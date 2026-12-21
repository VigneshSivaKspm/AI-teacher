import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  BookmarkPlus,
  BookOpen,
  Check,
  ClipboardList,
  Copy,
  Cpu,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  Globe
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../utils/brand';
import { getSpeechLangCode, t } from '../utils/i18n';
import { aiService } from '../services/aiService';
import { voiceService } from '../services/voiceService';
import { dbClear, dbGetAll, dbPut, STORES } from '../services/storageService';
import { uid } from '../utils/formatters';
import { useCloudAI } from '../hooks/useCloudAI';
import { LocalAIModal } from '../components/teacher/LocalAIModal';
import { HeaderActions, headerButtonClass } from '../components/layout/HeaderSlot';
import { Segmented } from '../components/common/Segmented';
import { LanguageSheet } from '../lumina/LanguageSheet';
import { useTeacherLanguage } from '../lumina/luminaStore';
import { LANGUAGE_CODE, LANGUAGE_SHORT } from '../lumina/classroomText';

export default function Teacher() {
  const { profile, settings, localModelId, saveStudyItem, showToast } = useApp();
  const navigate = useNavigate();
  const cloudAI = useCloudAI();
  const [teacherLanguage, setTeacherLanguage] = useTeacherLanguage(profile.language || 'en');
  const [languageOpen, setLanguageOpen] = useState(false);
  const lang = LANGUAGE_CODE[teacherLanguage];

  const [subjectFilter, setSubjectFilter] = useState('All');
  const [responseMode, setResponseMode] = useState('detailed'); // 'quick' | 'detailed' | 'interactive'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [localAIModalOpen, setLocalAIModalOpen] = useState(false);

  const chatRef = useRef(null);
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
    const feed = chatRef.current;
    if (feed && messages.length > 0) feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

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
    <div className="h-full min-h-0 flex flex-col gap-2">
      <HeaderActions>
        <button
          type="button"
          onClick={() => setLanguageOpen(true)}
          aria-label="Answer language"
          className="inline-flex items-center gap-1 h-9 px-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold shrink-0"
        >
          <Globe className="w-4 h-4" aria-hidden="true" />
          {LANGUAGE_SHORT[teacherLanguage]}
        </button>
        {messages.length > 0 && (
          <button type="button" onClick={handleClearChat} aria-label="Clear teacher chat" className={headerButtonClass}>
            <Trash2 className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setLocalAIModalOpen(true)}
          aria-label={localModelId ? 'On-device AI is on' : 'Set up on-device AI'}
          className={`${headerButtonClass} ${localModelId ? 'text-emerald-600' : ''}`}
        >
          <Cpu className="w-5 h-5" aria-hidden="true" />
        </button>
      </HeaderActions>

      <LanguageSheet open={languageOpen} value={teacherLanguage} onSelect={setTeacherLanguage} onClose={() => setLanguageOpen(false)} />

      {/* Answer style and subject */}
      <div className="shrink-0 flex items-stretch gap-2">
        <div className="flex-1 min-w-0">
          <Segmented
            label="Answer style"
            options={[
              { id: 'quick', label: 'Quick' },
              { id: 'detailed', label: 'Detailed' },
              { id: 'interactive', label: 'Interactive' }
            ]}
            value={responseMode}
            onChange={setResponseMode}
          />
        </div>
        <select
          aria-label="Subject"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="w-24 px-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700"
        >
          <option value="All">Subject</option>
          {BRAND.subjects.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>

      {/* Conversation feed: the only part of this screen that scrolls */}
      <div ref={chatRef} className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col gap-3">
            {messages.length === 0 && (
              <div className="my-auto text-center space-y-3 py-2">
                <span className="mx-auto flex items-center justify-center size-14 rounded-2xl bg-indigo-50 text-indigo-600 short:hidden">
                  <Sparkles className="w-7 h-7" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900">What would you like to learn?</h2>
                <p className="text-xs text-slate-500 px-6">Ask your own question or start with one of these.</p>
                <div className="flex flex-col gap-2">
                  {[
                    'Explain Photosynthesis',
                    "Explain Newton's Laws of Motion",
                    'Explain Pythagorean Theorem',
                    'Explain Machine Learning'
                  ].map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => sendQuestion(sample)}
                      className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-slate-700 text-xs font-semibold"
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
                className={`shrink-0 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[94%] rounded-3xl p-4 shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-900'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-slate-100">
                      <span
                        className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          msg.source === 'local-ai'
                            ? 'bg-emerald-500/15 text-emerald-700'
                            : 'bg-indigo-500/12 text-indigo-700'
                        }`}
                      >
                        {msg.source === 'local-ai'
                          ? 'Local On-Device AI'
                          : msg.source === 'cloud-ai'
                          ? 'Online AI'
                          : 'Built-in Educational Content'}
                      </span>
                      <span className="text-[11px] text-slate-400 capitalize">{msg.mode}</span>
                    </div>
                  )}

                  <div className="prose prose-sm max-w-none text-xs sm:text-sm leading-relaxed space-y-2">
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>

                  {msg.role === 'assistant' && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleListenMessage(msg)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-semibold"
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
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-semibold"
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
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-semibold"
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
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-sm"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            Start Interactive Lesson
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/test/${msg.matchedLessonId}`)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/12 text-indigo-700 text-xs font-bold"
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
                              className="text-xs px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-indigo-500/15 text-slate-700 font-medium"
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
              <div className="shrink-0 rounded-2xl p-4 bg-white border border-slate-200 w-3/4 space-y-2">
                <div className="h-3 w-1/3 rounded skeleton-shimmer" />
                <div className="h-3 w-full rounded skeleton-shimmer" />
                <div className="h-3 w-4/5 rounded skeleton-shimmer" />
              </div>
            )}
      </div>

      {cloudAI && !localModelId && (
        <p className="shrink-0 text-[11px] text-center text-slate-400">
          Answered online by Groq. AI can make mistakes.
        </p>
      )}

      {/* IME-safe composer */}
      <form
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion();
        }}
        className="shrink-0 rounded-2xl p-1.5 bg-white border border-slate-200 shadow-sm flex items-end gap-2"
      >
            <button
              type="button"
              onClick={toggleMic}
              aria-label={listening ? 'Stop voice input' : 'Ask with voice'}
              className={`shrink-0 p-2.5 rounded-2xl transition-colors ${
                listening
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-slate-100 text-slate-600'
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
              className="flex-1 bg-transparent text-sm text-slate-900 py-2 px-1 resize-none outline-none max-h-28"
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

      <LocalAIModal open={localAIModalOpen} onClose={() => setLocalAIModalOpen(false)} />
    </div>
  );
}
