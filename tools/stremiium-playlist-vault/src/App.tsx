import { useCallback, useEffect, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { Check } from 'lucide-react';
import { AnalyzerView, type QueueStateEntry } from './components/AnalyzerView';
import { ExportStudioView } from './components/ExportStudioView';
import { ExtractorView } from './components/ExtractorView';
import { SaveCollectionModal } from './components/SaveCollectionModal';
import { SavedVaultView } from './components/SavedVaultView';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { auth, googleProvider } from './firebase';
import {
  type CollectionHeaderSummary,
  deleteAnalysisFromFirestore,
  deleteCollectionFromFirestore,
  deletePlaybookFromFirestore,
  formatFirestoreErrorMessage,
  loadFirestoreCollection,
  sanitizeSlug,
  saveAnalysisToFirestore,
  saveCollectionToFirestore,
  savePlaybookToFirestore,
  subscribeAnalyses,
  subscribeCollectionHeaders,
  subscribePlaybooks,
  syncUserPrivateProfile,
} from './services/firestoreVault';
import type {
  ExportTarget,
  ExtractProgressEvent,
  PlaylistMetadata,
  ResearchPlaybookRecord,
  SavedCollection,
  VideoAnalysisMode,
  VideoAnalysisRecord,
  VideoItem,
  VideoThinkingLevel,
  WorkspaceTab,
} from './types';

function headerToCollectionPlaceholder(h: CollectionHeaderSummary): SavedCollection {
  return {
    id: h.id,
    name: h.name,
    category: h.category,
    notes: h.notes,
    playlist: {
      playlistId: h.playlistId,
      sourceType: h.sourceType,
      title: h.playlistTitle || h.name,
      channel: h.playlistChannel,
      channelUrl: h.playlistChannelUrl || undefined,
      description: h.playlistDescription || undefined,
      playlistUrl: h.playlistUrl,
      videoCount: h.videoCount,
      totalDurationSeconds: h.totalDurationSeconds,
      totalDurationFormatted: h.totalDurationFormatted,
      extractedAt: h.extractedAt,
      extractionMethod: h.extractionMethod,
      videos: [],
    },
    selectedVideoIds: [],
    createdAt: h.createdAt,
    updatedAt: h.updatedAt,
  };
}

function extractSingleVideoIdFromUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    if (u.hostname.includes('youtu.be')) {
      const candidate = u.pathname.replace(/^\//, '').split('/')[0];
      if (/^[A-Za-z0-9_-]{11}$/.test(candidate)) return candidate;
    } else if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const m = u.pathname.match(/\/(shorts|live|embed|v)\/([A-Za-z0-9_-]{11})/);
      if (m) return m[2];
    }
  } catch {
    // ignore invalid URL
  }
  return null;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('extractor');
  const [exportTarget, setExportTarget] = useState<ExportTarget>('notebooklm');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [lastInput, setLastInput] = useState('');
  const [maxVideosLimit, setMaxVideosLimit] = useState(2500);
  const [playlist, setPlaylist] = useState<PlaylistMetadata | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [extracting, setExtracting] = useState(false);
  const [extractProgress, setExtractProgress] = useState<{
    loadedCount: number;
    expectedCount?: number;
    page: number;
    message: string;
  } | null>(null);
  const [extractError, setExtractError] = useState<string | null>(null);
  const extractAbortRef = useRef<AbortController | null>(null);

  const [collections, setCollections] = useState<SavedCollection[]>([]);
  const [loadingCollections, setLoadingCollections] = useState(true);
  const [openingCollectionId, setOpeningCollectionId] = useState<string | null>(null);
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const headersByIdRef = useRef<Map<string, CollectionHeaderSummary>>(new Map());
  const hydratedCollectionsRef = useRef<Map<string, SavedCollection>>(new Map());

  const [analyses, setAnalyses] = useState<VideoAnalysisRecord[]>([]);
  const [playbooks, setPlaybooks] = useState<ResearchPlaybookRecord[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [streamingTitle, setStreamingTitle] = useState<string | null>(null);
  const [streamingStatus, setStreamingStatus] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState('');
  const [queueEntries, setQueueEntries] = useState<QueueStateEntry[]>([]);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const analysisAbortRef = useRef<AbortController | null>(null);

  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2600);
  }, []);

  const fetchLocalCollections = useCallback(async () => {
    setLoadingCollections(true);
    try {
      const res = await fetch('/api/collections');
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) {
        setCollections(json.data);
      }
    } catch {
      // silent fallback
    } finally {
      setLoadingCollections(false);
    }
  }, []);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (authLoading) return;

    if (!user || !user.emailVerified) {
      headersByIdRef.current.clear();
      hydratedCollectionsRef.current.clear();
      setAnalyses([]);
      setPlaybooks([]);
      void fetchLocalCollections();
      return;
    }

    setLoadingCollections(true);
    void syncUserPrivateProfile(user).catch((err) => {
      console.error('Failed to sync profile:', err);
    });

    const unsubCols = subscribeCollectionHeaders(
      user.uid,
      (headers) => {
        const nextMap = new Map<string, CollectionHeaderSummary>();
        headers.forEach((h) => nextMap.set(h.id, h));
        headersByIdRef.current = nextMap;

        setCollections(
          headers.map((h) => {
            const cached = hydratedCollectionsRef.current.get(h.id);
            if (cached && cached.updatedAt === h.updatedAt) {
              return cached;
            }
            return headerToCollectionPlaceholder(h);
          })
        );
        setLoadingCollections(false);
      },
      (err) => {
        console.error('Collection subscription error:', err);
        setLoadingCollections(false);
      }
    );

    const unsubAnalyses = subscribeAnalyses(
      user.uid,
      (items) => {
        setAnalyses(items);
      },
      (err) => {
        console.error('Analyses subscription error:', err);
      }
    );

    const unsubPlaybooks = subscribePlaybooks(
      user.uid,
      (items) => {
        setPlaybooks(items);
      },
      (err) => {
        console.error('Playbooks subscription error:', err);
      }
    );

    return () => {
      unsubCols();
      unsubAnalyses();
      unsubPlaybooks();
    };
  }, [authLoading, user, fetchLocalCollections]);

  async function handleSignIn() {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        showToast(`Signed in as ${result.user.displayName || result.user.email || 'Researcher'}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in cancelled.';
      if (!msg.includes('popup-closed-by-user')) {
        setAnalysisError(msg);
      }
    }
  }

  async function handleSignOut() {
    try {
      await signOut(auth);
      setAnalyses([]);
      setPlaybooks([]);
      setActiveCollectionId(null);
      showToast('Signed out.');
    } catch (err) {
      console.error('Sign out error:', err);
    }
  }

  function handleCancelExtraction() {
    extractAbortRef.current?.abort();
  }

  async function handleExtract(input: string, maxVideos = maxVideosLimit) {
    extractAbortRef.current?.abort();
    const controller = new AbortController();
    extractAbortRef.current = controller;

    setLastInput(input);
    setMaxVideosLimit(maxVideos);
    setExtracting(true);
    setExtractProgress({
      loadedCount: 0,
      page: 0,
      message: 'Connecting to YouTube...',
    });
    setExtractError(null);
    setActiveCollectionId(null);

    try {
      const res = await fetch('/api/extract/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input, maxVideos }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const fallback = await res.json().catch(() => null);
        throw new Error(fallback?.error || 'Failed to extract YouTube metadata.');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let finalData: PlaylistMetadata | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          const evt = JSON.parse(trimmed) as ExtractProgressEvent;
          if (evt.type === 'progress') {
            setExtractProgress({
              loadedCount: evt.loadedCount ?? 0,
              expectedCount: evt.expectedCount,
              page: evt.page ?? 0,
              message: evt.message || 'Extracting playlist...',
            });
          } else if (evt.type === 'complete' && evt.data) {
            finalData = evt.data;
          } else if (evt.type === 'error') {
            throw new Error(evt.error || 'Failed to extract YouTube metadata.');
          }
        }
      }

      if (buffer.trim()) {
        const evt = JSON.parse(buffer.trim()) as ExtractProgressEvent;
        if (evt.type === 'complete' && evt.data) {
          finalData = evt.data;
        } else if (evt.type === 'error') {
          throw new Error(evt.error || 'Failed to extract YouTube metadata.');
        }
      }

      if (!finalData) {
        throw new Error('Extraction stream ended before receiving playlist data.');
      }

      setPlaylist(finalData);
      setSelectedIds(new Set(finalData.videos.map((v) => v.videoId)));
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setExtractError('Extraction cancelled.');
      } else {
        setExtractError(
          err instanceof Error ? err.message : 'Unable to extract metadata from that URL.'
        );
      }
    } finally {
      setExtracting(false);
      setExtractProgress(null);
      if (extractAbortRef.current === controller) {
        extractAbortRef.current = null;
      }
    }
  }

  function handleToggleVideo(videoId: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(videoId)) {
        next.delete(videoId);
      } else {
        next.add(videoId);
      }
      return next;
    });
  }

  function handleSelectAll() {
    if (!playlist) return;
    setSelectedIds(new Set(playlist.videos.map((v) => v.videoId)));
  }

  function handleDeselectAll() {
    setSelectedIds(new Set());
  }

  function handleSelectBatchRange(startIdx: number, count: number) {
    if (!playlist) return;
    setSelectedIds(
      new Set(playlist.videos.slice(startIdx, startIdx + count).map((v) => v.videoId))
    );
  }

  function handleSelectFiltered(videoIds: string[]) {
    setSelectedIds(new Set(videoIds));
  }

  function handleRemoveVideo(videoId: string) {
    if (!playlist) return;
    const remaining = playlist.videos.filter((v) => v.videoId !== videoId);
    const totalDurationSeconds = remaining.reduce((acc, v) => acc + v.durationSeconds, 0);
    const hrs = Math.floor(totalDurationSeconds / 3600);
    const mins = Math.floor((totalDurationSeconds % 3600) / 60);
    const secs = Math.floor(totalDurationSeconds % 60);
    const totalDurationFormatted =
      totalDurationSeconds <= 0
        ? '0:00'
        : hrs > 0
          ? `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`
          : `${mins}m ${String(secs).padStart(2, '0')}s`;
    setPlaylist({
      ...playlist,
      videoCount: remaining.length,
      totalDurationSeconds,
      totalDurationFormatted,
      videos: remaining,
    });
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(videoId);
      return next;
    });
  }

  async function handleLoadCollection(
    col: SavedCollection,
    nextTab: WorkspaceTab = 'extractor'
  ) {
    let hydrated = col;
    if (col.playlist.videos.length === 0) {
      const cached = hydratedCollectionsRef.current.get(col.id);
      if (cached && cached.playlist.videos.length > 0) {
        hydrated = cached;
      } else {
        const header = headersByIdRef.current.get(col.id);
        if (header) {
          setOpeningCollectionId(col.id);
          try {
            hydrated = await loadFirestoreCollection(header, user?.uid);
            hydratedCollectionsRef.current.set(col.id, hydrated);
            setCollections((prev) =>
              prev.map((item) => (item.id === col.id ? hydrated : item))
            );
          } catch (err) {
            setExtractError(
              formatFirestoreErrorMessage(err, 'Failed to load saved collection chunks.')
            );
            setOpeningCollectionId(null);
            return;
          } finally {
            setOpeningCollectionId(null);
          }
        }
      }
    }

    setPlaylist(hydrated.playlist);
    setLastInput(hydrated.playlist.playlistUrl || '');
    setActiveCollectionId(hydrated.id);
    setExtractError(null);
    const validIds = new Set(hydrated.playlist.videos.map((v) => v.videoId));
    const restored = hydrated.selectedVideoIds.filter((id) => validIds.has(id));
    setSelectedIds(
      new Set(restored.length > 0 ? restored : hydrated.playlist.videos.map((v) => v.videoId))
    );
    setActiveTab(nextTab);
  }

  async function handleSaveCollection(payload: {
    name: string;
    category: string;
    notes: string;
  }) {
    if (!playlist) return;
    const existing = activeCollectionId
      ? collections.find((c) => c.id === activeCollectionId)
      : undefined;

    if (user && user.emailVerified) {
      const savedId = await saveCollectionToFirestore(user.uid, {
        id: existing?.id,
        name: payload.name,
        category: payload.category,
        notes: payload.notes,
        playlist,
        selectedVideoIds: Array.from(selectedIds),
      });
      const now = new Date().toISOString();
      hydratedCollectionsRef.current.set(savedId, {
        id: savedId,
        name: payload.name,
        category: payload.category,
        notes: payload.notes,
        playlist,
        selectedVideoIds: Array.from(selectedIds),
        createdAt: existing?.createdAt || now,
        updatedAt: now,
      });
      setActiveCollectionId(savedId);
      setSaveModalOpen(false);
      showToast(existing ? 'Collection updated in Firestore.' : 'Saved collection to Firestore.');
      return;
    }

    const res = await fetch('/api/collections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: existing?.id,
        createdAt: existing?.createdAt,
        name: payload.name,
        category: payload.category,
        notes: payload.notes,
        playlist,
        selectedVideoIds: Array.from(selectedIds),
      }),
    });

    const json = await res.json();
    if (!res.ok || !json.ok) {
      throw new Error(json.error || 'Failed to save collection.');
    }

    if (Array.isArray(json.collections)) {
      setCollections(json.collections);
    }
    if (json.data?.id) {
      setActiveCollectionId(json.data.id);
    }
    setSaveModalOpen(false);
    showToast(existing ? 'Collection updated in Vault.' : 'Saved collection to Vault.');
  }

  async function handleDeleteCollection(id: string) {
    if (user && user.emailVerified) {
      try {
        await deleteCollectionFromFirestore(id, user.uid);
        hydratedCollectionsRef.current.delete(id);
        if (activeCollectionId === id) {
          setActiveCollectionId(null);
        }
        showToast('Collection deleted from Firestore.');
      } catch (err) {
        setExtractError(formatFirestoreErrorMessage(err, 'Failed to delete collection.'));
      }
      return;
    }

    const res = await fetch(`/api/collections/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok) return;
    setCollections((prev) => prev.filter((c) => c.id !== id));
    if (activeCollectionId === id) {
      setActiveCollectionId(null);
    }
    showToast('Collection deleted from Vault.');
  }

  async function streamNdjsonResponse(
    url: string,
    body: Record<string, unknown>,
    signal: AbortSignal,
    onChunk: (piece: string) => void,
    onStatus?: (message: string) => void
  ): Promise<string> {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });

    if (!res.ok || !res.body) {
      const errJson = await res.json().catch(() => null);
      throw new Error(errJson?.error || 'Request failed.');
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let completedDoc = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const evt = JSON.parse(trimmed) as {
          type: 'status' | 'chunk' | 'complete' | 'error';
          message?: string;
          text?: string;
          markdownDoc?: string;
          error?: string;
        };
        if (evt.type === 'status' && evt.message) {
          onStatus?.(evt.message);
        } else if (evt.type === 'chunk' && evt.text) {
          onChunk(evt.text);
        } else if (evt.type === 'complete' && typeof evt.markdownDoc === 'string') {
          completedDoc = evt.markdownDoc;
        } else if (evt.type === 'error') {
          throw new Error(evt.error || 'Analysis failed.');
        }
      }
    }

    if (buffer.trim()) {
      const evt = JSON.parse(buffer.trim()) as {
        type: 'status' | 'chunk' | 'complete' | 'error';
        message?: string;
        text?: string;
        markdownDoc?: string;
        error?: string;
      };
      if (evt.type === 'complete' && typeof evt.markdownDoc === 'string') {
        completedDoc = evt.markdownDoc;
      } else if (evt.type === 'error') {
        throw new Error(evt.error || 'Analysis failed.');
      }
    }

    if (!completedDoc.trim()) {
      throw new Error('Stream ended before receiving the complete Markdown document.');
    }
    return completedDoc;
  }

  async function persistAnalysisRecord(params: {
    video: VideoItem;
    mode: VideoAnalysisMode;
    thinkingLevel: VideoThinkingLevel;
    customPrompt?: string;
    markdownDoc: string;
  }) {
    const now = new Date().toISOString();
    const promptSummary = params.customPrompt?.trim() || params.mode;

    if (user && user.emailVerified) {
      await saveAnalysisToFirestore(user.uid, {
        collectionId: activeCollectionId || '',
        videoId: params.video.videoId,
        videoUrl: params.video.url,
        videoTitle: params.video.title,
        videoChannel: params.video.channel,
        videoDuration: params.video.duration,
        analysisMode: params.mode,
        thinkingLevel: params.thinkingLevel,
        prompt: promptSummary,
        markdownDoc: params.markdownDoc,
      });
      return;
    }

    const record: VideoAnalysisRecord = {
      id: `anl-${params.video.videoId}-${Date.now().toString(36)}`,
      collectionId: activeCollectionId || '',
      videoId: params.video.videoId,
      videoUrl: params.video.url,
      videoTitle: params.video.title,
      videoChannel: params.video.channel,
      videoDuration: params.video.duration,
      analysisMode: params.mode,
      thinkingLevel: params.thinkingLevel,
      prompt: promptSummary,
      markdownDoc: params.markdownDoc,
      slug: sanitizeSlug(params.video.title),
      createdAt: now,
      updatedAt: now,
    };
    setAnalyses((prev) => [record, ...prev]);
  }

  async function handleAnalyzeSingleUrl(params: {
    url: string;
    mode: VideoAnalysisMode;
    thinkingLevel: VideoThinkingLevel;
    customPrompt?: string;
  }) {
    analysisAbortRef.current?.abort();
    const controller = new AbortController();
    analysisAbortRef.current = controller;

    setQueueEntries([]);
    setAnalysisError(null);
    setIsAnalyzing(true);
    setStreamingTitle('Resolving YouTube video metadata...');
    setStreamingStatus('Fetching video details...');
    setStreamingText('');

    try {
      const requestedVideoId = extractSingleVideoIdFromUrl(params.url);
      let video: VideoItem | undefined = playlist?.videos.find(
        (v) => v.url === params.url || (requestedVideoId !== null && v.videoId === requestedVideoId)
      );

      if (!video) {
        const metaRes = await fetch('/api/extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input: params.url, maxVideos: 1, preferVideo: true }),
          signal: controller.signal,
        });
        const metaJson = await metaRes.json();
        if (!metaRes.ok || !metaJson.ok || !metaJson.data?.videos?.length) {
          throw new Error(metaJson?.error || 'Could not resolve YouTube video metadata.');
        }
        video = metaJson.data.videos[0] as VideoItem;
      }

      setStreamingTitle(`Analyzing: ${video.title}`);
      setStreamingStatus('Sending YouTube video to multimodal analyzer...');
      const markdownDoc = await streamNdjsonResponse(
        '/api/analyze/stream',
        {
          videoUrl: video.url,
          videoTitle: video.title,
          videoChannel: video.channel,
          videoDuration: video.duration,
          mode: params.mode,
          thinkingLevel: params.thinkingLevel,
          customPrompt: params.customPrompt,
        },
        controller.signal,
        (piece) => {
          setStreamingStatus(null);
          setStreamingText((prev) => prev + piece);
        },
        (statusMsg) => {
          setStreamingStatus(statusMsg);
        }
      );

      await persistAnalysisRecord({
        video,
        mode: params.mode,
        thinkingLevel: params.thinkingLevel,
        customPrompt: params.customPrompt,
        markdownDoc,
      });
      showToast('Video analysis saved to docs/papers/.');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setAnalysisError('Video analysis cancelled.');
      } else {
        setAnalysisError(formatFirestoreErrorMessage(err, 'Failed to analyze video.'));
      }
    } finally {
      setIsAnalyzing(false);
      setStreamingStatus(null);
      if (analysisAbortRef.current === controller) {
        analysisAbortRef.current = null;
      }
    }
  }

  async function handleStartQueueAnalysis(params: {
    videos: VideoItem[];
    mode: VideoAnalysisMode;
    thinkingLevel: VideoThinkingLevel;
    customPrompt?: string;
  }) {
    if (params.videos.length === 0) return;
    analysisAbortRef.current?.abort();
    const controller = new AbortController();
    analysisAbortRef.current = controller;

    setAnalysisError(null);
    setIsAnalyzing(true);
    setQueueEntries(params.videos.map((video) => ({ video, status: 'pending' })));

    let completedCount = 0;
    let failedCount = 0;
    let lastItemError = '';

    try {
      for (let i = 0; i < params.videos.length; i++) {
        if (controller.signal.aborted) break;
        const video = params.videos[i];

        setQueueEntries((prev) =>
          prev.map((entry, idx) => (idx === i ? { ...entry, status: 'analyzing', error: undefined } : entry))
        );
        setStreamingTitle(`[${i + 1}/${params.videos.length}] Analyzing: ${video.title}`);
        setStreamingStatus('Sending YouTube video to multimodal analyzer...');
        setStreamingText('');

        try {
          const markdownDoc = await streamNdjsonResponse(
            '/api/analyze/stream',
            {
              videoUrl: video.url,
              videoTitle: video.title,
              videoChannel: video.channel,
              videoDuration: video.duration,
              mode: params.mode,
              thinkingLevel: params.thinkingLevel,
              customPrompt: params.customPrompt,
            },
            controller.signal,
            (piece) => {
              setStreamingStatus(null);
              setStreamingText((prev) => prev + piece);
            },
            (statusMsg) => {
              setStreamingStatus(statusMsg);
            }
          );

          await persistAnalysisRecord({
            video,
            mode: params.mode,
            thinkingLevel: params.thinkingLevel,
            customPrompt: params.customPrompt,
            markdownDoc,
          });

          completedCount += 1;
          setQueueEntries((prev) =>
            prev.map((entry, idx) => (idx === i ? { ...entry, status: 'done' } : entry))
          );
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            setQueueEntries((prev) =>
              prev.map((entry, idx) =>
                idx === i ? { ...entry, status: 'error', error: 'Cancelled' } : entry
              )
            );
            throw err;
          }
          failedCount += 1;
          const message = formatFirestoreErrorMessage(err, 'Analysis failed.');
          lastItemError = message;
          setQueueEntries((prev) =>
            prev.map((entry, idx) =>
              idx === i ? { ...entry, status: 'error', error: message } : entry
            )
          );
        }
      }

      if (failedCount > 0) {
        setAnalysisError(
          completedCount === 0
            ? lastItemError || `All ${failedCount} queued video(s) failed.`
            : `${failedCount} video(s) failed (${lastItemError}). Use Retry Failed to re-run them.`
        );
      }

      if (completedCount > 0) {
        showToast(`Completed ${completedCount} paper sub-document${completedCount > 1 ? 's' : ''}.`);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setAnalysisError('Queue analysis stopped.');
      } else {
        setAnalysisError(err instanceof Error ? err.message : 'Queue analysis failed.');
      }
    } finally {
      setIsAnalyzing(false);
      setStreamingStatus(null);
      if (analysisAbortRef.current === controller) {
        analysisAbortRef.current = null;
      }
    }
  }

  function handleStopAnalysis() {
    analysisAbortRef.current?.abort();
  }

  async function handleSynthesizePlaybook(params: {
    title: string;
    docs: VideoAnalysisRecord[];
    thinkingLevel: VideoThinkingLevel;
  }) {
    if (params.docs.length === 0) return;
    analysisAbortRef.current?.abort();
    const controller = new AbortController();
    analysisAbortRef.current = controller;

    setAnalysisError(null);
    setIsSynthesizing(true);
    setStreamingTitle('Synthesizing docs/IMPLEMENTATION_PLAYBOOK.md...');
    setStreamingStatus('Synthesizing cross-paper playbook...');
    setStreamingText('');

    try {
      const markdownDoc = await streamNdjsonResponse(
        '/api/analyze/playbook/stream',
        {
          title: params.title,
          thinkingLevel: params.thinkingLevel,
          docs: params.docs.map((d) => ({
            videoTitle: d.videoTitle,
            videoUrl: d.videoUrl,
            slug: d.slug,
            markdownDoc: d.markdownDoc,
          })),
        },
        controller.signal,
        (piece) => {
          setStreamingStatus(null);
          setStreamingText((prev) => prev + piece);
        },
        (statusMsg) => {
          setStreamingStatus(statusMsg);
        }
      );

      const now = new Date().toISOString();
      const analysisIds = params.docs.map((d) => d.id);
      if (user && user.emailVerified) {
        await savePlaybookToFirestore(user.uid, {
          title: params.title,
          collectionId: activeCollectionId || '',
          analysisIds,
          markdownDoc,
        });
      } else {
        const record: ResearchPlaybookRecord = {
          id: `pbk-${Date.now().toString(36)}`,
          title: params.title,
          collectionId: activeCollectionId || '',
          analysisIds,
          markdownDoc,
          createdAt: now,
          updatedAt: now,
        };
        setPlaybooks((prev) => [record, ...prev]);
      }

      showToast('Implementation playbook synthesized.');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setAnalysisError('Playbook synthesis cancelled.');
      } else {
        setAnalysisError(
          formatFirestoreErrorMessage(err, 'Failed to synthesize playbook.')
        );
      }
    } finally {
      setIsSynthesizing(false);
      setStreamingStatus(null);
      if (analysisAbortRef.current === controller) {
        analysisAbortRef.current = null;
      }
    }
  }

  async function handleDeleteAnalysis(id: string) {
    try {
      if (user && user.emailVerified) {
        await deleteAnalysisFromFirestore(id);
      } else {
        setAnalyses((prev) => prev.filter((a) => a.id !== id));
      }
      showToast('Sub-document deleted.');
    } catch (err) {
      setAnalysisError(formatFirestoreErrorMessage(err, 'Failed to delete sub-document.'));
    }
  }

  async function handleDeletePlaybook(id: string) {
    try {
      if (user && user.emailVerified) {
        await deletePlaybookFromFirestore(id);
      } else {
        setPlaybooks((prev) => prev.filter((p) => p.id !== id));
      }
      showToast('Playbook deleted.');
    } catch (err) {
      setAnalysisError(formatFirestoreErrorMessage(err, 'Failed to delete playbook.'));
    }
  }

  const activeSavedCollection = activeCollectionId
    ? collections.find((c) => c.id === activeCollectionId)
    : undefined;

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collections={collections}
        analysesCount={analyses.length}
        activeCollectionId={activeCollectionId}
        onLoadCollection={(col) => void handleLoadCollection(col, 'extractor')}
        hasActivePlaylist={Boolean(playlist)}
        user={user}
        authLoading={authLoading}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeTab={activeTab}
          activeTitle={activeSavedCollection?.name || playlist?.title}
          hasPlaylist={Boolean(playlist)}
          isSavedCollection={Boolean(activeSavedCollection)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSaveModal={() => setSaveModalOpen(true)}
          onGoToExtractor={() => setActiveTab('extractor')}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1280px] w-full mx-auto">
          {activeTab === 'extractor' && (
            <ExtractorView
              playlist={playlist}
              selectedIds={selectedIds}
              loading={extracting}
              progress={extractProgress}
              error={extractError}
              lastInput={lastInput}
              maxVideosLimit={maxVideosLimit}
              onChangeMaxVideosLimit={setMaxVideosLimit}
              onExtract={handleExtract}
              onCancelExtraction={handleCancelExtraction}
              onToggleVideo={handleToggleVideo}
              onSelectAll={handleSelectAll}
              onDeselectAll={handleDeselectAll}
              onSelectBatchRange={handleSelectBatchRange}
              onSelectFiltered={handleSelectFiltered}
              onRemoveVideo={handleRemoveVideo}
              onOpenExportStudio={(target) => {
                setExportTarget(target);
                setActiveTab('export');
              }}
              onOpenAnalyzer={() => setActiveTab('analyzer')}
            />
          )}

          {activeTab === 'analyzer' && (
            <AnalyzerView
              playlist={playlist}
              selectedIds={selectedIds}
              analyses={analyses}
              playbooks={playbooks}
              isSignedIn={Boolean(user && user.emailVerified)}
              onSignIn={handleSignIn}
              isAnalyzing={isAnalyzing}
              isSynthesizing={isSynthesizing}
              streamingTitle={streamingTitle}
              streamingStatus={streamingStatus}
              streamingText={streamingText}
              queueEntries={queueEntries}
              analysisError={analysisError}
              onAnalyzeSingleUrl={handleAnalyzeSingleUrl}
              onStartQueueAnalysis={handleStartQueueAnalysis}
              onStopAnalysis={handleStopAnalysis}
              onSynthesizePlaybook={handleSynthesizePlaybook}
              onDeleteAnalysis={handleDeleteAnalysis}
              onDeletePlaybook={handleDeletePlaybook}
            />
          )}

          {activeTab === 'export' && (
            <ExportStudioView
              playlist={playlist}
              selectedIds={selectedIds}
              target={exportTarget}
              onChangeTarget={setExportTarget}
              onBackToExtractor={() => setActiveTab('extractor')}
            />
          )}

          {activeTab === 'vault' && (
            <SavedVaultView
              collections={collections}
              loading={loadingCollections}
              openingCollectionId={openingCollectionId}
              onLoadCollection={(col) => void handleLoadCollection(col, 'extractor')}
              onExportCollection={(col, target) => {
                setExportTarget(target);
                void handleLoadCollection(col, 'export');
              }}
              onDeleteCollection={handleDeleteCollection}
              onGoToExtractor={() => setActiveTab('extractor')}
            />
          )}
        </main>
      </div>

      {saveModalOpen && playlist && (
        <SaveCollectionModal
          initialName={activeSavedCollection?.name || playlist.title}
          initialCategory={activeSavedCollection?.category || 'Research'}
          initialNotes={activeSavedCollection?.notes || ''}
          selectedCount={selectedIds.size}
          totalCount={playlist.videos.length}
          isUpdating={Boolean(activeSavedCollection)}
          onCancel={() => setSaveModalOpen(false)}
          onSave={handleSaveCollection}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
