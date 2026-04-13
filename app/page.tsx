'use client';
import { useState, useMemo } from 'react';
import { useEntries } from '@/hooks/useEntries';
import { Category, Entry } from '@/app/types';
import EntryCard from '@/app/components/EntryCard';
import EntryForm from '@/app/components/EntryForm';
import Modal from '@/app/components/Modal';

const CATEGORIES: Category[] = ['Food & Restaurants', 'Products'];

const CATEGORY_META: Record<Category, { icon: string; color: string }> = {
  'Food & Restaurants': { icon: '🍽️', color: 'text-orange-600' },
  Products: { icon: '📦', color: 'text-blue-600' },
};

export default function Home() {
  const { entries, addEntry, updateEntry, deleteEntry, loaded } = useEntries();
  const [activeCategory, setActiveCategory] = useState<Category>('Food & Restaurants');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter(
      e =>
        e.category === activeCategory &&
        (q === '' || e.name.toLowerCase().includes(q))
    );
  }, [entries, activeCategory, search]);

  const handleAdd = (data: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>) => {
    addEntry(data);
    setShowForm(false);
  };

  const handleEdit = (data: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingEntry) return;
    updateEntry(editingEntry.id, data);
    setEditingEntry(null);
  };

  const openEdit = (entry: Entry) => {
    setEditingEntry(entry);
    setShowForm(false);
  };

  const totalInCategory = entries.filter(e => e.category === activeCategory).length;
  const meta = CATEGORY_META[activeCategory];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-indigo-600 shadow-md">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">My Memory Log</h1>
            <p className="text-xs text-indigo-200">Your personal experience journal</p>
          </div>
          <button
            onClick={() => { setShowForm(true); setEditingEntry(null); }}
            className="flex items-center gap-1.5 bg-white text-indigo-700 rounded-xl px-4 py-2.5 text-sm font-bold shadow hover:bg-indigo-50 active:bg-indigo-100 transition"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New Entry
          </button>
        </div>

        {/* Category Tabs */}
        <div className="max-w-2xl mx-auto px-4 flex gap-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSearch(''); }}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-t-xl transition border-b-2 ${
                activeCategory === cat
                  ? 'bg-white text-indigo-700 border-white'
                  : 'text-indigo-200 border-transparent hover:text-white hover:bg-indigo-500'
              }`}
            >
              <span>{CATEGORY_META[cat].icon}</span>
              <span>{cat === 'Food & Restaurants' ? 'Food' : 'Products'}</span>
              <span className={`ml-0.5 text-xs font-bold px-1.5 py-0.5 rounded-full ${
                activeCategory === cat
                  ? 'bg-indigo-100 text-indigo-600'
                  : 'bg-indigo-500 text-indigo-200'
              }`}>
                {entries.filter(e => e.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* ── Main ── */}
      <main className="max-w-2xl mx-auto px-4 py-5 flex flex-col gap-4">
        {/* Search bar */}
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 0z" />
            </svg>
          </div>
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={`Search ${activeCategory === 'Food & Restaurants' ? 'restaurants & food' : 'products'}…`}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Section heading */}
        <div className="flex items-center justify-between">
          <h2 className={`font-bold text-base ${meta.color}`}>
            {meta.icon} {activeCategory}
          </h2>
          <span className="text-xs text-slate-400">
            {search
              ? `${filteredEntries.length} of ${totalInCategory} entries`
              : `${totalInCategory} ${totalInCategory === 1 ? 'entry' : 'entries'}`}
          </span>
        </div>

        {/* Content */}
        {!loaded ? (
          <div className="flex justify-center py-16 text-slate-400 text-sm">Loading…</div>
        ) : filteredEntries.length === 0 ? (
          <EmptyState search={search} category={activeCategory} onAdd={() => setShowForm(true)} />
        ) : (
          <div className="flex flex-col gap-3 pb-8">
            {filteredEntries.map(entry => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onEdit={openEdit}
                onDelete={deleteEntry}
              />
            ))}
          </div>
        )}
      </main>

      {/* Add modal */}
      {showForm && (
        <Modal title="New Entry" onClose={() => setShowForm(false)}>
          <EntryForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
        </Modal>
      )}

      {/* Edit modal */}
      {editingEntry && (
        <Modal title="Edit Entry" onClose={() => setEditingEntry(null)}>
          <EntryForm
            initialValues={editingEntry}
            onSubmit={handleEdit}
            onCancel={() => setEditingEntry(null)}
          />
        </Modal>
      )}
    </div>
  );
}

function EmptyState({
  search,
  category,
  onAdd,
}: {
  search: string;
  category: Category;
  onAdd: () => void;
}) {
  if (search) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <div className="text-4xl">🔍</div>
        <p className="text-slate-500 text-sm">
          No results for{' '}
          <span className="font-semibold text-slate-700">&ldquo;{search}&rdquo;</span>
        </p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <div className="text-5xl">{category === 'Food & Restaurants' ? '🍽️' : '📦'}</div>
      <div>
        <p className="text-slate-600 font-semibold text-sm">Nothing here yet</p>
        <p className="text-slate-400 text-xs mt-1">Start logging your experiences!</p>
      </div>
      <button
        onClick={onAdd}
        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition shadow"
      >
        + Add First Entry
      </button>
    </div>
  );
}
