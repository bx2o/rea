import { useMemo, useState } from 'react';
import { ArrowUpRight, FileOutput, Loader2, Search, Trash2 } from 'lucide-react';
import type { SavedCollection } from '../types';

interface SavedVaultViewProps {
  collections: SavedCollection[];
  loading: boolean;
  openingCollectionId: string | null;
  onLoadCollection: (collection: SavedCollection) => void;
  onExportCollection: (collection: SavedCollection, target: 'notebooklm' | 'qwen') => void;
  onDeleteCollection: (id: string) => Promise<void>;
  onGoToExtractor: () => void;
}

export function SavedVaultView({
  collections,
  loading,
  openingCollectionId,
  onLoadCollection,
  onExportCollection,
  onDeleteCollection,
  onGoToExtractor,
}: SavedVaultViewProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    collections.forEach((c) => set.add(c.category));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [collections]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return collections.filter((c) => {
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.notes.toLowerCase().includes(q) ||
        c.playlist.title.toLowerCase().includes(q) ||
        c.playlist.channel.toLowerCase().includes(q)
      );
    });
  }, [collections, search, categoryFilter]);

  async function handleConfirmDelete(id: string) {
    setDeletingId(id);
    try {
      await onDeleteCollection(id);
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-slate-900">
              Stremiium Saved Vault
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Saved YouTube playlists and curated URL batches ready to reopen or export to NotebookLM and Qwen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved collections..."
                aria-label="Search saved collections"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {categories.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                categoryFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All ({collections.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </section>

      {loading ? (
        <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-16 bg-slate-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : collections.length === 0 ? (
        <section className="rounded-xl bg-white border border-slate-200 px-6 py-16 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Your Team Vault is Empty
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
            Extract any YouTube playlist and click Save to Vault to store clean URL sets and metadata for the Stremiium team.
          </p>
          <button
            type="button"
            onClick={onGoToExtractor}
            className="mt-6 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
          >
            Extract First Playlist
          </button>
        </section>
      ) : filtered.length === 0 ? (
        <section className="rounded-xl bg-white border border-slate-200 px-6 py-12 text-center text-sm text-slate-600">
          No saved collections match your search.
        </section>
      ) : (
        <section className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-200 overflow-hidden">
          {filtered.map((col) => {
            const isConfirming = confirmDeleteId === col.id;
            const isOpening = openingCollectionId === col.id;
            const totalCount = col.playlist.videoCount || col.playlist.videos.length;
            const selectedCount = col.selectedVideoIds.length || totalCount;
            const updatedDate = new Date(col.updatedAt).toLocaleDateString('en-ZA', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });

            return (
              <article
                key={col.id}
                className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 hover:bg-slate-50/60 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-base font-semibold text-slate-900 truncate">
                    {col.name}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                    <span className="font-medium text-slate-800">{col.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {selectedCount.toLocaleString()} / {totalCount.toLocaleString()} videos
                    </span>
                    {col.playlist.totalDurationSeconds > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {col.playlist.totalDurationFormatted}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{col.playlist.channel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Updated {updatedDate}</span>
                  </div>
                  {col.notes && (
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2 max-w-3xl">
                      {col.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isOpening}
                    onClick={() => onLoadCollection(col)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
                  >
                    {isOpening ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{isOpening ? 'Loading...' : 'Open'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isOpening}
                    onClick={() => onExportCollection(col, 'notebooklm')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap"
                  >
                    <FileOutput className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Export</span>
                  </button>

                  {isConfirming ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={deletingId === col.id}
                        onClick={() => handleConfirmDelete(col.id)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50 transition-colors whitespace-nowrap"
                      >
                        {deletingId === col.id ? 'Deleting...' : 'Confirm Delete'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(col.id)}
                      aria-label={`Delete ${col.name}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
