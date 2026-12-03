import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type {
  PlaylistMetadata,
  ResearchPlaybookRecord,
  SavedCollection,
  VideoAnalysisMode,
  VideoAnalysisRecord,
  VideoItem,
  VideoThinkingLevel,
} from '../types';

const FIRESTORE_CHUNK_SIZE = 200;

function sanitizeId(raw: string, fallbackPrefix: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  if (cleaned.length >= 1) return cleaned;
  return `${fallbackPrefix}-${Date.now().toString(36)}`;
}

export function sanitizeSlug(raw: string): string {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 110);
  return slug.length >= 1 ? slug : 'research-paper';
}

function clampStr(val: string | undefined | null, maxLen: number, fallback = ''): string {
  const trimmed = (val ?? '').trim();
  return (trimmed || fallback).slice(0, maxLen);
}

function timestampToIso(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toISOString();
  }
  if (typeof ts === 'string' && ts) {
    return ts;
  }
  return new Date().toISOString();
}

export function formatFirestoreErrorMessage(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as { error?: string; path?: string; operationType?: string };
    if (parsed?.error) {
      return parsed.path
        ? `${parsed.error} (${parsed.operationType || 'firestore'}: ${parsed.path})`
        : parsed.error;
    }
  } catch {
    // not JSON-wrapped
  }
  return raw;
}

function compactVideoForFirestore(v: VideoItem): Record<string, string | number> {
  const out: Record<string, string | number> = {
    videoId: clampStr(v.videoId, 32, 'unknown'),
    title: clampStr(v.title, 300, 'Untitled Video'),
    channel: clampStr(v.channel, 200, 'Unknown Channel'),
    duration: clampStr(v.duration, 32, '—'),
    durationSeconds: Math.max(0, Math.floor(Number(v.durationSeconds) || 0)),
    url: clampStr(v.url, 300),
    thumbnail: clampStr(v.thumbnail, 400),
    index: Math.max(0, Math.floor(Number(v.index) || 0)),
  };
  if (v.channelUrl) out.channelUrl = clampStr(v.channelUrl, 300);
  if (v.publishedAt) out.publishedAt = clampStr(v.publishedAt, 32);
  return out;
}

export async function syncUserPrivateProfile(user: User): Promise<void> {
  const path = `users/${user.uid}/private/profile`;
  const profileRef = doc(db, 'users', user.uid, 'private', 'profile');
  try {
    const snap = await getDoc(profileRef);
    const basePayload = {
      email: clampStr(user.email, 320),
      displayName: clampStr(user.displayName, 120, 'Stremiium Researcher'),
      photoUrl: clampStr(user.photoURL, 500),
      updatedAt: serverTimestamp(),
    };
    if (!snap.exists()) {
      await setDoc(profileRef, {
        uid: user.uid,
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(profileRef, basePayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface CollectionHeaderSummary {
  id: string;
  name: string;
  category: string;
  notes: string;
  playlistId: string;
  sourceType: 'playlist' | 'batch' | 'video';
  playlistTitle: string;
  playlistChannel: string;
  playlistChannelUrl: string;
  playlistDescription: string;
  playlistUrl: string;
  videoCount: number;
  selectedCount: number;
  chunkCount: number;
  totalDurationSeconds: number;
  totalDurationFormatted: string;
  extractionMethod: 'ytInitialData' | 'rss' | 'oembed';
  extractedAt: string;
  createdAt: string;
  updatedAt: string;
}

export function subscribeCollectionHeaders(
  uid: string,
  onData: (headers: CollectionHeaderSummary[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'collections';
  const q = query(collection(db, path), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: CollectionHeaderSummary[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ''),
          category: String(data.category || 'Research'),
          notes: String(data.notes || ''),
          playlistId: String(data.playlistId || ''),
          sourceType: (data.sourceType as 'playlist' | 'batch' | 'video') || 'playlist',
          playlistTitle: String(data.playlistTitle || ''),
          playlistChannel: String(data.playlistChannel || ''),
          playlistChannelUrl: String(data.playlistChannelUrl || ''),
          playlistDescription: String(data.playlistDescription || ''),
          playlistUrl: String(data.playlistUrl || ''),
          videoCount: Number(data.videoCount || 0),
          selectedCount: Number(data.selectedCount || 0),
          chunkCount: Number(data.chunkCount || 1),
          totalDurationSeconds: Number(data.totalDurationSeconds || 0),
          totalDurationFormatted: String(data.totalDurationFormatted || '0:00'),
          extractionMethod:
            (data.extractionMethod as 'ytInitialData' | 'rss' | 'oembed') || 'ytInitialData',
          extractedAt: String(data.extractedAt || ''),
          createdAt: timestampToIso(data.createdAt),
          updatedAt: timestampToIso(data.updatedAt),
        };
      });
      items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function loadFirestoreCollection(
  header: CollectionHeaderSummary,
  uid?: string
): Promise<SavedCollection> {
  const chunksPath = `collections/${header.id}/chunks`;
  const ownerUid = uid || auth.currentUser?.uid;
  if (!ownerUid) {
    throw new Error('Authentication required to load saved collection chunks.');
  }
  try {
    const chunkQuery = query(
      collection(db, 'collections', header.id, 'chunks'),
      where('ownerId', '==', ownerUid)
    );
    const chunkDocs = await getDocs(chunkQuery);
    const sorted = chunkDocs.docs
      .map((d) => d.data())
      .sort((a, b) => Number(a.chunkIndex || 0) - Number(b.chunkIndex || 0));

    const videos: VideoItem[] = [];
    const selectedVideoIds: string[] = [];

    for (const chunk of sorted) {
      if (Array.isArray(chunk.videos)) {
        for (const v of chunk.videos) {
          videos.push(v as VideoItem);
        }
      }
      if (Array.isArray(chunk.selectedIds)) {
        for (const id of chunk.selectedIds) {
          if (typeof id === 'string') selectedVideoIds.push(id);
        }
      }
    }

    const playlist: PlaylistMetadata = {
      playlistId: header.playlistId,
      sourceType: header.sourceType,
      title: header.playlistTitle || header.name,
      channel: header.playlistChannel,
      channelUrl: header.playlistChannelUrl || undefined,
      description: header.playlistDescription || undefined,
      playlistUrl: header.playlistUrl,
      videoCount: videos.length || header.videoCount,
      totalDurationSeconds: header.totalDurationSeconds,
      totalDurationFormatted: header.totalDurationFormatted,
      extractedAt: header.extractedAt || header.updatedAt,
      extractionMethod: header.extractionMethod,
      videos,
    };

    return {
      id: header.id,
      name: header.name,
      category: header.category,
      notes: header.notes,
      playlist,
      selectedVideoIds,
      createdAt: header.createdAt,
      updatedAt: header.updatedAt,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, chunksPath);
  }
}

export async function saveCollectionToFirestore(
  uid: string,
  params: {
    id?: string;
    name: string;
    category: string;
    notes: string;
    playlist: PlaylistMetadata;
    selectedVideoIds: string[];
  }
): Promise<string> {
  const isUpdate = Boolean(params.id);
  const colId = sanitizeId(
    params.id || `col-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    'col'
  );
  const colPath = `collections/${colId}`;
  const colRef = doc(db, 'collections', colId);
  const selectedSet = new Set(params.selectedVideoIds);

  const videos = params.playlist.videos.slice(0, 5000);
  const chunkCount = Math.max(1, Math.ceil(videos.length / FIRESTORE_CHUNK_SIZE));
  const safeName = clampStr(params.name, 200, 'Untitled Collection');

  const headerFields = {
    ownerId: uid,
    name: safeName,
    category: clampStr(params.category, 80, 'Research'),
    notes: clampStr(params.notes, 4000),
    playlistId: clampStr(params.playlist.playlistId, 128, colId),
    sourceType: params.playlist.sourceType,
    playlistTitle: clampStr(params.playlist.title, 300, safeName),
    playlistChannel: clampStr(params.playlist.channel, 200, 'YouTube Channel'),
    playlistChannelUrl: clampStr(params.playlist.channelUrl, 500),
    playlistDescription: clampStr(params.playlist.description, 5000),
    playlistUrl: clampStr(params.playlist.playlistUrl, 500),
    videoCount: videos.length,
    selectedCount: Math.min(5000, params.selectedVideoIds.length),
    chunkCount,
    totalDurationSeconds: Math.max(0, Math.floor(params.playlist.totalDurationSeconds || 0)),
    totalDurationFormatted: clampStr(params.playlist.totalDurationFormatted, 64, '0:00'),
    extractionMethod: params.playlist.extractionMethod,
    extractedAt: clampStr(params.playlist.extractedAt, 64, new Date().toISOString()),
    updatedAt: serverTimestamp(),
  };

  try {
    if (!isUpdate) {
      await setDoc(colRef, {
        ...headerFields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(colRef, {
        name: headerFields.name,
        category: headerFields.category,
        notes: headerFields.notes,
        selectedCount: headerFields.selectedCount,
        videoCount: headerFields.videoCount,
        chunkCount: headerFields.chunkCount,
        totalDurationSeconds: headerFields.totalDurationSeconds,
        totalDurationFormatted: headerFields.totalDurationFormatted,
        extractedAt: headerFields.extractedAt,
        updatedAt: serverTimestamp(),
      });
    }

    // Write chunks (200 videos max per document, staying well below 1MB Firestore limit)
    for (let i = 0; i < chunkCount; i++) {
      const slice = videos.slice(i * FIRESTORE_CHUNK_SIZE, (i + 1) * FIRESTORE_CHUNK_SIZE);
      if (slice.length === 0) continue;
      const chunkId = `chunk_${i}`;
      const chunkRef = doc(db, 'collections', colId, 'chunks', chunkId);
      const chunkSelected = slice
        .filter((v) => selectedSet.has(v.videoId))
        .map((v) => clampStr(v.videoId, 32, 'unknown'));

      await setDoc(chunkRef, {
        ownerId: uid,
        collectionId: colId,
        chunkIndex: i,
        videos: slice.map(compactVideoForFirestore),
        selectedIds: chunkSelected,
        updatedAt: serverTimestamp(),
      });
    }

    // Delete any stale trailing chunks if an existing playlist shrank
    if (isUpdate) {
      const existingChunks = await getDocs(
        query(collection(db, 'collections', colId, 'chunks'), where('ownerId', '==', uid))
      );
      const staleRefs = existingChunks.docs.filter((d) => {
        const idx = Number(d.data()?.chunkIndex ?? -1);
        return idx >= chunkCount;
      });
      if (staleRefs.length > 0) {
        const batch = writeBatch(db);
        staleRefs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }
    }

    return colId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, colPath);
  }
}

export async function deleteCollectionFromFirestore(colId: string, uid?: string): Promise<void> {
  const path = `collections/${colId}`;
  const ownerUid = uid || auth.currentUser?.uid;
  if (!ownerUid) {
    throw new Error('Authentication required to delete collection.');
  }
  try {
    const chunkSnap = await getDocs(
      query(collection(db, 'collections', colId, 'chunks'), where('ownerId', '==', ownerUid))
    );
    if (!chunkSnap.empty) {
      const batch = writeBatch(db);
      chunkSnap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
    await deleteDoc(doc(db, 'collections', colId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeAnalyses(
  uid: string,
  onData: (items: VideoAnalysisRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'analyses';
  const q = query(collection(db, path), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: VideoAnalysisRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          collectionId: String(data.collectionId || ''),
          videoId: String(data.videoId || ''),
          videoUrl: String(data.videoUrl || ''),
          videoTitle: String(data.videoTitle || ''),
          videoChannel: String(data.videoChannel || ''),
          videoDuration: String(data.videoDuration || '—'),
          analysisMode: (data.analysisMode as VideoAnalysisMode) || 'paper_docs',
          thinkingLevel: (data.thinkingLevel as VideoThinkingLevel) || 'HIGH',
          prompt: String(data.prompt || ''),
          markdownDoc: String(data.markdownDoc || ''),
          slug: String(data.slug || 'research-paper'),
          createdAt: timestampToIso(data.createdAt),
          updatedAt: timestampToIso(data.updatedAt),
        };
      });
      items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveAnalysisToFirestore(
  uid: string,
  params: {
    id?: string;
    collectionId?: string;
    videoId: string;
    videoUrl: string;
    videoTitle: string;
    videoChannel: string;
    videoDuration: string;
    analysisMode: VideoAnalysisMode;
    thinkingLevel: VideoThinkingLevel;
    prompt: string;
    markdownDoc: string;
  }
): Promise<string> {
  const isUpdate = Boolean(params.id);
  const safeVideoId =
    clampStr(params.videoId, 32, 'video').replace(/[^a-zA-Z0-9_-]/g, '') || 'video';
  const docId = sanitizeId(
    params.id || `anl-${safeVideoId}-${Date.now().toString(36)}`,
    'anl'
  );
  const path = `analyses/${docId}`;
  const ref = doc(db, 'analyses', docId);
  const slug = sanitizeSlug(params.videoTitle);

  try {
    const rawUrl = clampStr(params.videoUrl, 300, 'https://www.youtube.com');
    const safeVideoUrl = rawUrl.length >= 10 ? rawUrl : 'https://www.youtube.com';
    const safeMarkdownDoc = clampStr(
      params.markdownDoc,
      400000,
      '# Video Analysis\n\nNo content generated.'
    );
    if (!isUpdate) {
      await setDoc(ref, {
        ownerId: uid,
        collectionId: clampStr(params.collectionId, 128),
        videoId: safeVideoId,
        videoUrl: safeVideoUrl,
        videoTitle: clampStr(params.videoTitle, 300, 'YouTube Video'),
        videoChannel: clampStr(params.videoChannel, 200),
        videoDuration: clampStr(params.videoDuration, 32, '—'),
        analysisMode: params.analysisMode,
        thinkingLevel: params.thinkingLevel,
        prompt: clampStr(params.prompt, 12000),
        markdownDoc: safeMarkdownDoc,
        slug,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        collectionId: clampStr(params.collectionId, 128),
        analysisMode: params.analysisMode,
        thinkingLevel: params.thinkingLevel,
        prompt: clampStr(params.prompt, 12000),
        markdownDoc: safeMarkdownDoc,
        slug,
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteAnalysisFromFirestore(analysisId: string): Promise<void> {
  const path = `analyses/${analysisId}`;
  try {
    await deleteDoc(doc(db, 'analyses', analysisId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribePlaybooks(
  uid: string,
  onData: (items: ResearchPlaybookRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'playbooks';
  const q = query(collection(db, path), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ResearchPlaybookRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || 'Implementation Playbook'),
          collectionId: String(data.collectionId || ''),
          analysisIds: Array.isArray(data.analysisIds) ? data.analysisIds : [],
          markdownDoc: String(data.markdownDoc || ''),
          createdAt: timestampToIso(data.createdAt),
          updatedAt: timestampToIso(data.updatedAt),
        };
      });
      items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function savePlaybookToFirestore(
  uid: string,
  params: {
    id?: string;
    title: string;
    collectionId?: string;
    analysisIds: string[];
    markdownDoc: string;
  }
): Promise<string> {
  const isUpdate = Boolean(params.id);
  const docId = sanitizeId(
    params.id || `pbk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    'pbk'
  );
  const path = `playbooks/${docId}`;
  const ref = doc(db, 'playbooks', docId);
  const cappedIds = params.analysisIds.slice(0, 200).filter(Boolean);
  if (cappedIds.length === 0) {
    throw new Error('At least one analyzed sub-document ID is required to save a playbook.');
  }

  try {
    const safePlaybookDoc = clampStr(
      params.markdownDoc,
      400000,
      '# Implementation Playbook\n\nNo content generated.'
    );
    if (!isUpdate) {
      await setDoc(ref, {
        ownerId: uid,
        title: clampStr(params.title, 250, 'Implementation Playbook'),
        collectionId: clampStr(params.collectionId, 128),
        analysisIds: cappedIds,
        markdownDoc: safePlaybookDoc,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        title: clampStr(params.title, 250, 'Implementation Playbook'),
        analysisIds: cappedIds,
        markdownDoc: safePlaybookDoc,
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePlaybookFromFirestore(playbookId: string): Promise<void> {
  const path = `playbooks/${playbookId}`;
  try {
    await deleteDoc(doc(db, 'playbooks', playbookId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
