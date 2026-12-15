import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Play, Search, Sparkles, Trash2, Wand2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../utils/brand';
import { t } from '../utils/i18n';
import { getAllLessons, getLessonById, searchLessons } from '../services/lessonService';
import { PagedList } from '../components/common/PagedList';
import { LessonBuilderSheet } from '../lumina/LessonBuilderSheet';
import { LanguageSheet } from '../lumina/LanguageSheet';
import {
  getCuratedLessons,
  getGeneratedLessons,
  removeGeneratedLesson,
  useTeacherLanguage,
} from '../lumina/luminaStore';

function matchesQuery(lesson, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return `${lesson.topicTitle} ${lesson.subject}`.toLowerCase().includes(q);
}

export default function Lessons() {
  const navigate = useNavigate();
  const { profile, lessonProgress } = useApp();
  const lang = profile.language || 'en';
  const [teacherLang, setTeacherLang] = useTeacherLanguage(lang);

  const [builderOpen, setBuilderOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [generatedVersion, setGeneratedVersion] = useState(0);

  // Filters live in the URL so coming back from a lesson keeps the same page
  const [params, setParams] = useSearchParams();
  const filter = params.get('filter') || 'All';
  const query = params.get('q') || '';
  const page = Number(params.get('page')) || 0;

  const update = (next) => {
    const merged = { filter, q: query, page, ...next };
    const clean = {};
    if (merged.filter !== 'All') clean.filter = merged.filter;
    if (merged.q) clean.q = merged.q;
    if (merged.page) clean.page = String(merged.page);
    setParams(clean, { replace: true });
  };

  const completed = useMemo(
    () => new Set(lessonProgress.filter((p) => p.completed).map((p) => p.lessonId)),
    [lessonProgress]
  );

  const guided = useMemo(() => {
    const generated = getGeneratedLessons().map((l) => ({ ...l, generated: true }));
    const curated = getCuratedLessons(teacherLang).map((l) => ({ ...l, generated: false }));
    return [...generated, ...curated];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherLang, generatedVersion]);

  const rows = useMemo(() => {
    const guidedRows = guided
      .filter((l) => matchesQuery(l, query))
      .filter((l) => {
        if (filter === 'All' || filter === 'Guided') return true;
        if (filter === 'Recent') return false;
        return l.subject.toLowerCase().includes(filter.toLowerCase());
      })
      .map((l) => ({ kind: 'guided', id: `g:${l.id}`, lessonId: l.id, lesson: l }));

    if (filter === 'Guided') return guidedRows;

    const base = query.trim() ? searchLessons(query) : getAllLessons();
    let classic;
    if (filter === 'All') classic = base;
    else if (filter === 'Recent') {
      const matches = new Set(base.map((l) => l.id));
      classic = lessonProgress.map((p) => getLessonById(p.lessonId)).filter((l) => l && matches.has(l.id));
    } else classic = base.filter((l) => l.subject === filter);

    return [...guidedRows, ...classic.map((l) => ({ kind: 'classic', id: `c:${l.id}`, lessonId: l.id, lesson: l }))];
  }, [guided, filter, query, lessonProgress]);

  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      <div className="flex gap-2 shrink-0">
        <div className="relative min-w-0 flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => update({ q: e.target.value, page: 0 })}
            placeholder={`Search ${getAllLessons().length + guided.length} lessons...`}
            aria-label="Search lessons"
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <button
          type="button"
          onClick={() => setBuilderOpen(true)}
          aria-label="Build a guided lesson with AI"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
        >
          <Wand2 className="w-4 h-4" aria-hidden="true" />
          <span>Build</span>
        </button>
      </div>

      <div className="chip-row">
        {['All', 'Guided', 'Recent', ...BRAND.subjects].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => update({ filter: name, page: 0 })}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold ${
              filter === name ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="flex-1 flex items-center justify-center text-center text-sm text-slate-500 px-6">
          {filter === 'Recent' && !query ? 'Lessons you open will show up here.' : 'No lessons match this search.'}
        </p>
      ) : (
        <PagedList
          items={rows}
          page={page}
          onPageChange={(p) => update({ page: p })}
          renderItem={(row) =>
            row.kind === 'guided' ? (
              <article className="h-full flex items-center gap-2 pl-3 pr-2 rounded-xl bg-white border border-indigo-100">
                <Link to={`/board/${row.lessonId}`} className="min-w-0 flex-1 flex items-center gap-3">
                  <span className="shrink-0 flex items-center justify-center size-10 rounded-xl bg-indigo-600 text-white">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-slate-900 truncate">{row.lesson.topicTitle}</span>
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-500 min-w-0">
                      <span className="shrink-0 px-1.5 rounded bg-indigo-50 text-indigo-700 font-bold text-[10px] leading-4">
                        {row.lesson.generated ? 'AI' : 'GUIDED'}
                      </span>
                      <span className="truncate">{row.lesson.subject} • board, video, quiz</span>
                    </span>
                  </span>
                </Link>
                {row.lesson.generated && (
                  <button
                    type="button"
                    aria-label={`Delete ${row.lesson.topicTitle}`}
                    onClick={() => {
                      removeGeneratedLesson(row.lessonId);
                      setGeneratedVersion((v) => v + 1);
                    }}
                    className="shrink-0 flex items-center justify-center size-10 rounded-xl text-slate-400 hover:bg-slate-100"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </article>
            ) : (
              <article className="h-full flex items-center gap-2 pl-3 pr-2 rounded-xl bg-white border border-slate-200">
                <Link to={`/classroom/${row.lessonId}`} className="min-w-0 flex-1 flex items-center gap-3">
                  <span className="shrink-0 flex items-center justify-center size-10 rounded-xl bg-indigo-50 text-indigo-600">
                    {completed.has(row.lessonId) ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-label="Completed" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-slate-900 truncate">{row.lesson.title}</span>
                    <span className="block text-[11px] text-slate-500 truncate">
                      {row.lesson.subject} • {row.lesson.difficulty} • {row.lesson.durationMinutes} min
                    </span>
                  </span>
                </Link>
                <Link
                  to={`/test/${row.lessonId}`}
                  aria-label={`${t(lang, 'takeTest')}: ${row.lesson.title}`}
                  className="shrink-0 flex items-center justify-center size-10 rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  <ClipboardList className="w-5 h-5" aria-hidden="true" />
                </Link>
              </article>
            )
          }
        />
      )}

      <LessonBuilderSheet
        open={builderOpen}
        language={teacherLang}
        onClose={() => setBuilderOpen(false)}
        onChangeLanguage={() => setLangOpen(true)}
        onBuilt={(lesson) => {
          setBuilderOpen(false);
          setGeneratedVersion((v) => v + 1);
          navigate(`/board/${lesson.id}`);
        }}
      />
      <LanguageSheet open={langOpen} value={teacherLang} onSelect={setTeacherLang} onClose={() => setLangOpen(false)} />
    </div>
  );
}
