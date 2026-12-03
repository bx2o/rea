import { useState } from 'react';
import { X } from 'lucide-react';

interface SaveCollectionModalProps {
  initialName: string;
  initialCategory: string;
  initialNotes: string;
  selectedCount: number;
  totalCount: number;
  isUpdating: boolean;
  onCancel: () => void;
  onSave: (payload: { name: string; category: string; notes: string }) => Promise<void>;
}

const CATEGORIES = [
  'Research',
  'Web3 & Polygon',
  'Competitor Intel',
  'Product & Engineering',
  'Legal & Compliance',
  'Team Training',
];

export function SaveCollectionModal({
  initialName,
  initialCategory,
  initialNotes,
  selectedCount,
  totalCount,
  isUpdating,
  onCancel,
  onSave,
}: SaveCollectionModalProps) {
  const [name, setName] = useState(initialName);
  const [category, setCategory] = useState(initialCategory || 'Research');
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a collection name.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave({ name: name.trim(), category, notes: notes.trim() });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save collection.');
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-modal-title"
    >
      <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="save-modal-title" className="font-display text-lg font-semibold text-slate-900">
            {isUpdating ? 'Update Saved Collection' : 'Save Collection to Vault'}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="text-xs text-slate-600">
            Saving{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {selectedCount}
            </span>{' '}
            selected of{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {totalCount}
            </span>{' '}
            extracted videos.
          </div>

          <div>
            <label htmlFor="collection-name" className="block text-sm font-medium text-slate-700 mb-1.5">
              Collection Name
            </label>
            <input
              id="collection-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Polygon ZK-EVM Deep Dive Lectures"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="collection-category" className="block text-sm font-medium text-slate-700 mb-1.5">
              Team Category
            </label>
            <select
              id="collection-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="collection-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
              Research Notes for NotebookLM / Qwen (Optional)
            </label>
            <textarea
              id="collection-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Context for the team on what to extract or synthesize from these videos..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none resize-none"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60 transition-colors"
            >
              {saving ? 'Saving...' : isUpdating ? 'Save Changes' : 'Save to Vault'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
