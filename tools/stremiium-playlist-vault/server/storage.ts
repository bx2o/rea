import fs from 'fs';
import path from 'path';
import type { SavedCollection } from '../src/types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'collections.json');

function ensureStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify([], null, 2), 'utf-8');
  }
}

export function listCollections(): SavedCollection[] {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedCollection[]) : [];
  } catch {
    return [];
  }
}

export function saveCollection(collection: SavedCollection): SavedCollection[] {
  const existing = listCollections();
  const idx = existing.findIndex((c) => c.id === collection.id);
  if (idx >= 0) {
    existing[idx] = collection;
  } else {
    existing.unshift(collection);
  }
  ensureStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(existing, null, 2), 'utf-8');
  return existing;
}

export function updateCollection(
  id: string,
  patch: Partial<Pick<SavedCollection, 'name' | 'category' | 'notes' | 'selectedVideoIds'>>
): SavedCollection | null {
  const existing = listCollections();
  const idx = existing.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const updated: SavedCollection = {
    ...existing[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  existing[idx] = updated;
  ensureStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(existing, null, 2), 'utf-8');
  return updated;
}

export function deleteCollection(id: string): boolean {
  const existing = listCollections();
  const filtered = existing.filter((c) => c.id !== id);
  if (filtered.length === existing.length) return false;
  ensureStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(filtered, null, 2), 'utf-8');
  return true;
}
