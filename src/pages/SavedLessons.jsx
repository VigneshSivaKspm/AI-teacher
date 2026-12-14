import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookOpen, Edit3, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { formatShortDate } from '../utils/formatters';

export default function SavedLessons() {
  const { savedItems, saveStudyItem, removeStudyItem } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filterKind, setFilterKind] = useState('all'); // 'all' | 'bookmark' | 'point' | 'note' | 'answer'
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSubject, setNoteSubject] = useState('General');
  const [noteContent, setNoteContent] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return savedItems.filter((item) => {
      if (filterKind !== 'all' && item.kind !== filterKind) return false;
      if (!q) return true;
      return (
        (item.title || '').toLowerCase().includes(q) ||
        (item.content || '').toLowerCase().includes(q) ||
        (item.subject || '').toLowerCase().includes(q)
      );
    });
  }, [savedItems, filterKind, query]);

  const openNewNote = () => {
    setEditingItem(null);
    setNoteTitle('');
    setNoteSubject('General');
    setNoteContent('');
    setEditorOpen(true);
  };

  const openEditNote = (item) => {
    setEditingItem(item);
    setNoteTitle(item.title || '');
    setNoteSubject(item.subject || 'General');
    setNoteContent(item.content || '');
    setEditorOpen(true);
  };

  const handleSaveNote = async (e) => {
    e.preventDefault();
    if (!noteTitle.trim() && !noteContent.trim()) return;
    await saveStudyItem({
      id: editingItem?.id,
      kind: editingItem?.kind || 'note',
      lessonId: editingItem?.lessonId || null,
      title: noteTitle.trim() || 'Study Note',
      subject: noteSubject.trim() || 'General',
      content: noteContent.trim(),
      createdAt: editingItem?.createdAt
    });
    setEditorOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Saved Lessons &amp; Notes</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Stored offline in IndexedDB for anytime revision
          </p>
        </div>
        <button
          type="button"
          onClick={openNewNote}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          New Note
        </button>
      </div>

      {/* Search & Filters */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <label htmlFor="search-saved" className="visually-hidden">
            Search saved lessons and notes
          </label>
          <input
            id="search-saved"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved lessons, points, or notes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'bookmark', label: 'Lessons' },
            { id: 'point', label: 'Key Points' },
            { id: 'answer', label: 'AI Answers' },
            { id: 'note', label: 'My Notes' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterKind(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                filterKind === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {editorOpen && (
        <form
          onSubmit={handleSaveNote}
          className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-indigo-500/40 shadow-md space-y-3"
        >
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {editingItem ? 'Edit Study Note' : 'Create Study Note'}
          </h2>
          <input
            type="text"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            placeholder="Note title..."
            required
            className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm outline-none"
          />
          <input
            type="text"
            value={noteSubject}
            onChange={(e) => setNoteSubject(e.target.value)}
            placeholder="Subject (e.g. Biology, Math)"
            className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm outline-none"
          />
          <textarea
            rows={4}
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            placeholder="Write key formulas, definitions, or reminders..."
            required
            className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              Save Note
            </button>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
          <Bookmark className="w-8 h-8 mx-auto text-slate-400" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-900 dark:text-white">No saved items found</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bookmark lessons, save highlighted points from Classroom, or tap "New Note" above.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/12 text-indigo-600 dark:text-indigo-300">
                    {item.kind} • {item.subject}
                  </span>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                    {item.title}
                  </h2>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">
                  {formatShortDate(item.updatedAt || item.createdAt)}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line">
                {item.content}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                {item.lessonId && (
                  <button
                    type="button"
                    onClick={() => navigate(`/classroom/${item.lessonId}`)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Open Lesson
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openEditNote(item)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label={`Delete ${item.title}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400 text-xs font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Saved Item?"
        message={`Remove "${deleteTarget?.title || 'this note'}" permanently from your device?`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) removeStudyItem(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
