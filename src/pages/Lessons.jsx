import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Play, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../utils/brand';
import { t } from '../utils/i18n';
import { getAllLessons, getLessonById, searchLessons } from '../services/lessonService';
import { PagedList } from '../components/common/PagedList';

export default function Lessons() {
  const { profile, lessonProgress } = useApp();
  const lang = profile.language || 'en';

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

  const lessons = useMemo(() => {
    const base = query.trim() ? searchLessons(query) : getAllLessons();
    if (filter === 'All') return base;
    if (filter === 'Recent') {
      const matches = new Set(base.map((l) => l.id));
      return lessonProgress
        .map((p) => getLessonById(p.lessonId))
        .filter((l) => l && matches.has(l.id));
    }
    return base.filter((l) => l.subject === filter);
  }, [filter, query, lessonProgress]);

  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      <div className="relative shrink-0">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => update({ q: e.target.value, page: 0 })}
          placeholder={`Search ${getAllLessons().length} lessons...`}
          aria-label="Search lessons"
          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm outline-none focus:border-indigo-500"
        />
      </div>

      <div className="chip-row">
        {['All', 'Recent', ...BRAND.subjects].map((name) => (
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

      {lessons.length === 0 ? (
        <p className="flex-1 flex items-center justify-center text-center text-sm text-slate-500 px-6">
          {filter === 'Recent' && !query ? 'Lessons you open will show up here.' : 'No lessons match this search.'}
        </p>
      ) : (
        <PagedList
          items={lessons}
          page={page}
          onPageChange={(p) => update({ page: p })}
          renderItem={(lesson) => (
            <article className="h-full flex items-center gap-2 pl-3 pr-2 rounded-xl bg-white border border-slate-200">
              <Link to={`/classroom/${lesson.id}`} className="min-w-0 flex-1 flex items-center gap-3">
                <span className="shrink-0 flex items-center justify-center size-10 rounded-xl bg-indigo-50 text-indigo-600">
                  {completed.has(lesson.id) ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-label="Completed" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900 truncate">{lesson.title}</span>
                  <span className="block text-[11px] text-slate-500 truncate">
                    {lesson.subject} • {lesson.difficulty} • {lesson.durationMinutes} min
                  </span>
                </span>
              </Link>
              <Link
                to={`/test/${lesson.id}`}
                aria-label={`${t(lang, 'takeTest')}: ${lesson.title}`}
                className="shrink-0 flex items-center justify-center size-10 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <ClipboardList className="w-5 h-5" aria-hidden="true" />
              </Link>
            </article>
          )}
        />
      )}
    </div>
  );
}
