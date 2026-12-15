import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Globe, Loader2, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HeaderActions } from '../components/layout/HeaderSlot';
import { Segmented } from '../components/common/Segmented';
import { TeacherBoard } from '../lumina/TeacherBoard';
import { InAppVideoPlayer } from '../lumina/InAppVideoPlayer';
import { QuizAndAnalytics } from '../lumina/QuizAndAnalytics';
import { LanguageSheet } from '../lumina/LanguageSheet';
import { COMPANION_PROFILES } from '../lumina/data/companions';
import { TEACHER_LANGUAGES, TEACHER_UI_TEXT } from '../lumina/data/teacherLanguages';
import { resolveBoardLesson, toCompanionId, translateGeneratedLesson, useTeacherLanguage } from '../lumina/luminaStore';

const STAGE_LABELS = {
  english: ['Board', 'Video', 'Quiz'],
  tamil: ['பலகை', 'வீடியோ', 'தேர்வு'],
  hindi: ['बोर्ड', 'वीडियो', 'क्विज़'],
  malayalam: ['ബോർഡ്', 'വീഡിയോ', 'ക്വിസ്'],
  telugu: ['బోర్డ్', 'వీడియో', 'క్విజ్'],
};

const headerChip =
  'inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold shrink-0';

export default function Board() {
  const { lessonId } = useParams();
  const { profile, settings, showToast } = useApp();
  const [language, setLanguage] = useTeacherLanguage(profile.language || 'en');
  const [stage, setStage] = useState('board');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [version, setVersion] = useState(0);
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState(false);

  const ui = TEACHER_UI_TEXT[language];
  const langMeta = TEACHER_LANGUAGES[language];
  const resolved = useMemo(
    () => resolveBoardLesson(lessonId, language),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lessonId, language, version]
  );
  const needsTranslation = Boolean(resolved?.needsTranslation);
  const companion = COMPANION_PROFILES[toCompanionId(settings.companionSettings?.selected)];

  useEffect(() => {
    setStage('board');
    setTranslateError(false);
  }, [lessonId]);

  const translate = useCallback(async () => {
    if (!resolved?.needsTranslation) return;
    setTranslating(true);
    setTranslateError(false);
    try {
      await translateGeneratedLesson(resolved.lesson, language);
      setVersion((v) => v + 1);
    } catch (err) {
      setTranslateError(true);
      showToast(err.message || 'Could not translate this lesson.', 'error');
    } finally {
      setTranslating(false);
    }
  }, [resolved, language, showToast]);

  useEffect(() => {
    if (needsTranslation && !translating && !translateError) translate();
  }, [needsTranslation, translating, translateError, translate]);

  const stages = (STAGE_LABELS[language] || STAGE_LABELS.english).map((label, i) => ({
    id: ['board', 'video', 'quiz'][i],
    label,
  }));

  if (!resolved) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-6">
        <p className="text-sm text-slate-600">This guided lesson is no longer on this device.</p>
        <Link to="/lessons" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">
          Back to lessons
        </Link>
      </div>
    );
  }

  const languageButton = (
    <button type="button" onClick={() => setSheetOpen(true)} className={headerChip} aria-label={ui.languageButtonLabel}>
      <Globe className="w-4 h-4" aria-hidden="true" />
      <span>{langMeta.nativeName}</span>
    </button>
  );

  if (needsTranslation) {
    return (
      <>
        <HeaderActions>{languageButton}</HeaderActions>
        <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-6">
          {translateError ? (
            <>
              <p className="text-sm text-slate-600">
                Could not prepare this lesson in {langMeta.englishName}.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={translate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" /> Retry
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage(resolved.lesson.language)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700"
                >
                  {TEACHER_LANGUAGES[resolved.lesson.language]?.nativeName || 'Original'}
                </button>
              </div>
            </>
          ) : (
            <>
              <Loader2 className="w-7 h-7 text-indigo-600 animate-spin" aria-hidden="true" />
              <p className="text-sm text-slate-600">{ui.translatingLabel}</p>
            </>
          )}
        </div>
        <LanguageSheet open={sheetOpen} value={language} onSelect={setLanguage} onClose={() => setSheetOpen(false)} />
      </>
    );
  }

  const lesson = resolved.lesson;
  const hide = (id) => (stage === id ? 'h-full min-h-0' : 'hidden');

  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      <HeaderActions>{languageButton}</HeaderActions>
      <Segmented options={stages} value={stage} onChange={setStage} label="Lesson steps" />

      <div className="flex-1 min-h-0">
        <div className={hide('board')}>
          <TeacherBoard
            lesson={lesson}
            language={language}
            active={stage === 'board'}
            companion={companion}
            onProceedToVideo={() => setStage('video')}
          />
        </div>
        <div className={hide('video')}>
          <InAppVideoPlayer lesson={lesson} language={language} active={stage === 'video'} onStartQuiz={() => setStage('quiz')} />
        </div>
        <div className={hide('quiz')}>
          <QuizAndAnalytics lesson={lesson} language={language} />
        </div>
      </div>

      <LanguageSheet open={sheetOpen} value={language} onSelect={setLanguage} onClose={() => setSheetOpen(false)} />
    </div>
  );
}
