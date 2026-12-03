import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileOutput,
  Link2,
  Loader2,
  ScanSearch,
  Search,
  Trash2,
} from 'lucide-react';
import type { PlaylistMetadata, VideoItem } from '../types';
import {
  formatFullMetadataCsv,
  formatFullMetadataJson,
  formatNotebookLMUrls,
  formatQwenPayload,
  NOTEBOOKLM_BATCH_SIZE,
  QWEN_PROMPT_PRESETS,
  slugifyFilename,
  triggerFileDownload,
} from '../utils/exportFormatters';
import { VideoThumbnail } from './VideoThumbnail';

interface ExtractorViewProps {
  playlist: PlaylistMetadata | null;
  selectedIds: Set<string>;
  loading: boolean;
  progress: {
    loadedCount: number;
    expectedCount?: number;
    page: number;
    message: string;
  } | null;
  error: string | null;
  lastInput: string;
  maxVideosLimit: number;
  onChangeMaxVideosLimit: (limit: number) => void;
  onExtract: (input: string, maxVideos?: number) => Promise<void>;
  onCancelExtraction: () => void;
  onToggleVideo: (videoId: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onSelectBatchRange: (startIdx: number, count: number) => void;
  onSelectFiltered: (videoIds: string[]) => void;
  onRemoveVideo: (videoId: string) => void;
  onOpenExportStudio: (target: 'notebooklm' | 'qwen') => void;
  onOpenAnalyzer: () => void;
}

type SortKey = 'index' | 'title' | 'duration';

export function ExtractorView({
  playlist,
  selectedIds,
  loading,
  progress,
  error,
  lastInput,
  maxVideosLimit,
  onChangeMaxVideosLimit,
  onExtract,
  onCancelExtraction,
  onToggleVideo,
  onSelectAll,
  onDeselectAll,
  onSelectBatchRange,
  onSelectFiltered,
  onRemoveVideo,
  onOpenExportStudio,
  onOpenAnalyzer,
}: ExtractorViewProps) {
  const [inputText, setInputText] = useState(lastInput);
  const [batchMode, setBatchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [sortBy, setSortBy] = useState<SortKey>('index');
  const [pageSize, setPageSize] = useState(50);
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);
  const [quickCopyState, setQuickCopyState] = useState<'notebooklm' | 'qwen' | null>(null);

  useEffect(() => {
    setCurrentPage((prev) => (prev === 1 ? prev : 1));
  }, [playlist?.playlistId]);

  const channels = useMemo(() => {
    if (!playlist) return [];
    const unique = new Set<string>();
    playlist.videos.forEach((v) => {
      if (v.channel) unique.add(v.channel);
    });
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [playlist]);

  const filteredVideos = useMemo(() => {
    if (!playlist) return [];
    const q = searchQuery.trim().toLowerCase();
    const list = playlist.videos.filter((v) => {
      const matchesChannel = channelFilter === 'all' || v.channel === channelFilter;
      if (!matchesChannel) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q) ||
        v.videoId.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'duration') {
      return [...list].sort((a, b) => b.durationSeconds - a.durationSeconds);
    }
    return [...list].sort((a, b) => a.index - b.index);
  }, [playlist, searchQuery, channelFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVideos = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredVideos.slice(start, start + pageSize);
  }, [filteredVideos, safePage, pageSize]);

  const selectedVideos = useMemo(() => {
    if (!playlist) return [];
    return playlist.videos.filter((v) => selectedIds.has(v.videoId));
  }, [playlist, selectedIds]);

  const notebookBatchSlices = useMemo(() => {
    if (!playlist || playlist.videos.length <= NOTEBOOKLM_BATCH_SIZE) return [];
    const total = playlist.videos.length;
    const count = Math.ceil(total / NOTEBOOKLM_BATCH_SIZE);
    return Array.from({ length: count }, (_, idx) => {
      const start = idx * NOTEBOOKLM_BATCH_SIZE;
      const end = Math.min(start + NOTEBOOKLM_BATCH_SIZE, total);
      return { idx, start, end };
    });
  }, [playlist]);

  const isFiltered = Boolean(searchQuery.trim()) || channelFilter !== 'all';

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inputText.trim() || loading) return;
    await onExtract(inputText, maxVideosLimit);
  }

  async function copyToClipboard(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  async function handleCopyRowUrl(video: VideoItem) {
    const ok = await copyToClipboard(video.url);
    if (ok) {
      setCopiedRowId(video.videoId);
      setTimeout(() => setCopiedRowId((cur) => (cur === video.videoId ? null : cur)), 1600);
    }
  }

  async function handleQuickCopyNotebookLM() {
    if (selectedVideos.length === 0) return;
    const urls = formatNotebookLMUrls(selectedVideos.slice(0, NOTEBOOKLM_BATCH_SIZE));
    const ok = await copyToClipboard(urls);
    if (ok) {
      setQuickCopyState('notebooklm');
      setTimeout(() => setQuickCopyState(null), 1800);
    }
  }

  async function handleQuickCopyQwen() {
    if (!playlist || selectedVideos.length === 0) return;
    const payload = formatQwenPayload(
      playlist,
      selectedVideos,
      'markdown',
      QWEN_PROMPT_PRESETS[0].prompt
    );
    const ok = await copyToClipboard(payload);
    if (ok) {
      setQuickCopyState('qwen');
      setTimeout(() => setQuickCopyState(null), 1800);
    }
  }

  const progressPercent =
    progress?.expectedCount && progress.expectedCount > 0
      ? Math.min(100, Math.round((progress.loadedCount / progress.expectedCount) * 100))
      : null;

  return (
    <div className="space-y-6">
      {/* Primary Extraction Input Card */}
      <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-slate-900">
              Extract YouTube Playlist Metadata
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Paste a public or unlisted playlist URL, playlist ID, or multiple video links. Handles large playlists up to 5,000 videos.
            </p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setBatchMode(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !batchMode
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Single URL
            </button>
            <button
              type="button"
              onClick={() => setBatchMode(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                batchMode
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Multi-URL Batch
            </button>
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            {batchMode ? (
              <textarea
                rows={4}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={'Paste one YouTube video URL per line (up to 1,000 links):\nhttps://www.youtube.com/watch?v=...\nhttps://youtu.be/...'}
                aria-label="YouTube URLs batch input"
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            ) : (
              <div className="relative flex-1">
                <Link2
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="https://www.youtube.com/playlist?list=PL... or playlist ID"
                  aria-label="YouTube playlist or video URL"
                  className="w-full h-11 rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0 sm:self-start">
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Extracting...</span>
                  </>
                ) : (
                  <span>Fetch Metadata</span>
                )}
              </button>
              {loading && (
                <button
                  type="button"
                  onClick={onCancelExtraction}
                  className="h-11 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>
              Supports <span className="font-mono text-slate-700">youtube.com/playlist?list=...</span>,{' '}
              <span className="font-mono text-slate-700">watch?v=...</span>, and{' '}
              <span className="font-mono text-slate-700">youtu.be/...</span>
            </span>

            <div className="flex items-center gap-3">
              <label htmlFor="max-videos-limit" className="text-slate-600 flex items-center gap-1.5">
                <span>Max cap:</span>
                <select
                  id="max-videos-limit"
                  value={maxVideosLimit}
                  disabled={loading}
                  onChange={(e) => onChangeMaxVideosLimit(Number(e.target.value))}
                  className="h-7 rounded border border-slate-300 bg-white px-2 text-xs font-mono text-slate-800 focus:border-blue-600 focus:outline-none"
                >
                  <option value={500}>500 videos</option>
                  <option value={1500}>1,500 videos</option>
                  <option value={2500}>2,500 videos</option>
                  <option value={5000}>5,000 videos</option>
                </select>
              </label>

              {inputText && !loading && (
                <button
                  type="button"
                  onClick={() => setInputText('')}
                  className="text-slate-500 hover:text-slate-900 underline underline-offset-2"
                >
                  Clear input
                </button>
              )}
            </div>
          </div>
        </form>
      </section>

      {/* Live Streaming Progress Banner */}
      {loading && progress && (
        <section
          aria-live="polite"
          className="rounded-xl bg-white border border-slate-200 px-5 sm:px-6 py-4 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="font-medium text-slate-800">{progress.message}</span>
            <span className="font-mono tabular-nums text-slate-600 shrink-0">
              {progress.loadedCount.toLocaleString()}
              {progress.expectedCount ? ` / ~${progress.expectedCount.toLocaleString()}` : ''} videos
              {progress.page > 0 ? ` · Page ${progress.page}` : ''}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-blue-700 transition-all duration-200"
              style={{
                width: progressPercent !== null ? `${Math.max(4, progressPercent)}%` : '35%',
              }}
            />
          </div>
        </section>
      )}

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 flex items-start gap-3"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-semibold text-red-900">Extraction Failed</h2>
            <p className="mt-1 text-sm text-red-800">{error}</p>
          </div>
          {inputText.trim() && (
            <button
              type="button"
              onClick={() => onExtract(inputText, maxVideosLimit)}
              className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-red-800 hover:bg-red-100 transition-colors whitespace-nowrap shrink-0"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {/* Loading Skeleton State */}
      {loading && (
        <section
          aria-label="Loading playlist metadata"
          className="rounded-xl bg-white border border-slate-200 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="space-y-2 w-1/2">
              <div className="h-5 w-64 bg-slate-200 rounded animate-pulse" />
              <div className="h-3.5 w-48 bg-slate-100 rounded animate-pulse" />
            </div>
            <div className="h-8 w-36 bg-slate-100 rounded animate-pulse" />
          </div>
          <div className="divide-y divide-slate-100">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="px-6 py-3 flex items-center gap-4">
                <div className="h-4 w-4 bg-slate-200 rounded animate-pulse" />
                <div className="h-4 w-6 bg-slate-100 rounded animate-pulse" />
                <div className="w-16 h-9 bg-slate-200 rounded animate-pulse shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse" />
                  <div className="h-3 w-1/3 bg-slate-100 rounded animate-pulse" />
                </div>
                <div className="h-4 w-14 bg-slate-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {!loading && !playlist && !error && (
        <section className="rounded-xl bg-white border border-slate-200 px-6 py-14 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Ready to Package Videos for NotebookLM and Qwen
          </h2>
          <p className="mt-2 max-w-xl mx-auto text-sm text-slate-600 leading-relaxed">
            Paste any YouTube playlist URL above—even 650+ or multi-thousand video archives. All titles, channels, durations, and canonical links appear in a paginated table ready for Vault saving and batched AI export.
          </p>
          <div className="mt-8 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="rounded-lg border border-slate-200 p-4">
              <h3 className="text-sm font-semibold text-slate-900">NotebookLM Ready</h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Automatically splits 650+ video playlists into clean 50-URL batches so you can import them into NotebookLM without hitting source limits.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <h3 className="text-sm font-semibold text-slate-900">Qwen Analysis Bundles</h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Exports structured Markdown, JSON, or CSV with optional chunking and research prompt templates for deep Qwen synthesis.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Populated Playlist Metadata & Video Table */}
      {!loading && playlist && (
        <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          {/* Playlist Summary Header */}
          <div className="px-5 sm:px-6 py-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-lg font-semibold text-slate-900 truncate">
                  {playlist.title}
                </h2>
                {playlist.playlistUrl && (
                  <a
                    href={playlist.playlistUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open playlist on YouTube"
                    className="text-slate-400 hover:text-slate-700 transition-colors shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                <span className="font-medium text-slate-800">{playlist.channel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {playlist.videos.length.toLocaleString()} videos
                </span>
                {playlist.totalDurationSeconds > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Total {playlist.totalDurationFormatted}
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-500">{playlist.playlistId}</span>
              </div>
              {playlist.warnings && playlist.warnings.length > 0 && (
                <p className="mt-2 text-xs text-amber-700">
                  Note: {playlist.warnings.join(' ')}
                </p>
              )}
            </div>

            {/* Primary Export Actions */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={selectedVideos.length === 0}
                onClick={handleQuickCopyNotebookLM}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                {quickCopyState === 'notebooklm' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">Copied URLs</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>
                      Copy NotebookLM Batch (
                      <span className="font-mono tabular-nums">
                        {Math.min(selectedVideos.length, NOTEBOOKLM_BATCH_SIZE)}
                      </span>
                      )
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={selectedVideos.length === 0}
                onClick={handleQuickCopyQwen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                {quickCopyState === 'qwen' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">Copied Markdown</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Copy for Qwen</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={selectedVideos.length === 0}
                onClick={() =>
                  triggerFileDownload(
                    `${slugifyFilename(playlist.title)}-metadata.json`,
                    formatFullMetadataJson(playlist, selectedVideos),
                    'application/json;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Metadata .json</span>
              </button>

              <button
                type="button"
                disabled={selectedVideos.length === 0}
                onClick={() =>
                  triggerFileDownload(
                    `${slugifyFilename(playlist.title)}-metadata.csv`,
                    formatFullMetadataCsv(playlist, selectedVideos),
                    'text/csv;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Metadata .csv</span>
              </button>

              <button
                type="button"
                disabled={selectedVideos.length === 0}
                onClick={onOpenAnalyzer}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Analyze Selected</span>
              </button>

              <button
                type="button"
                disabled={selectedVideos.length === 0}
                onClick={() => onOpenExportStudio('notebooklm')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <FileOutput className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export Studio</span>
              </button>
            </div>
          </div>

          {/* Filter, Search & Selection Toolbar */}
          <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Filter by title, channel, or ID..."
                  aria-label="Filter extracted videos"
                  className="w-full h-9 rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {channels.length > 1 && (
                <select
                  value={channelFilter}
                  onChange={(e) => {
                    setChannelFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Filter by channel"
                  className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-800 max-w-[200px] focus:border-blue-600 focus:outline-none"
                >
                  <option value="all">All Channels ({channels.length})</option>
                  {channels.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              )}

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortKey);
                  setCurrentPage(1);
                }}
                aria-label="Sort videos"
                className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                <option value="index">Playlist Order</option>
                <option value="title">Title (A–Z)</option>
                <option value="duration">Longest Duration</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="text-slate-600 font-mono tabular-nums">
                {selectedVideos.length.toLocaleString()} / {playlist.videos.length.toLocaleString()} selected
              </span>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={onSelectAll}
                className="font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap"
              >
                Select All
              </button>
              {isFiltered && filteredVideos.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSelectFiltered(filteredVideos.map((v) => v.videoId))}
                  className="font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap"
                >
                  Select Filtered ({filteredVideos.length})
                </button>
              )}
              {notebookBatchSlices.length > 0 && (
                <select
                  aria-label="Select a 50-video NotebookLM slice"
                  value=""
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    if (!Number.isNaN(idx)) {
                      onSelectBatchRange(idx * NOTEBOOKLM_BATCH_SIZE, NOTEBOOKLM_BATCH_SIZE);
                    }
                  }}
                  className="h-8 rounded border border-slate-300 bg-white px-2 text-xs text-slate-700 focus:border-blue-600 focus:outline-none"
                >
                  <option value="" disabled>
                    Select 50-URL Slice...
                  </option>
                  {notebookBatchSlices.map((slice) => (
                    <option key={slice.idx} value={slice.idx}>
                      Batch {slice.idx + 1} ({slice.start + 1}–{slice.end})
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={onDeselectAll}
                className="font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Video Metadata Table */}
          {filteredVideos.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-500">
              No videos match your current filter.{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setChannelFilter('all');
                  setCurrentPage(1);
                }}
                className="text-blue-700 hover:underline font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-white text-xs font-medium text-slate-500">
                      <th className="py-3 pl-5 pr-2 w-10">
                        <input
                          type="checkbox"
                          aria-label="Toggle all visible videos"
                          checked={
                            playlist.videos.length > 0 &&
                            selectedIds.size === playlist.videos.length
                          }
                          onChange={(e) => (e.target.checked ? onSelectAll() : onDeselectAll())}
                          className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                        />
                      </th>
                      <th className="py-3 px-2 w-12 font-mono">#</th>
                      <th className="py-3 px-3">Video</th>
                      <th className="py-3 px-3 hidden md:table-cell">Channel</th>
                      <th className="py-3 px-3 text-right whitespace-nowrap">Duration</th>
                      <th className="py-3 px-3 hidden xl:table-cell">Canonical URL</th>
                      <th className="py-3 pl-2 pr-5 text-right whitespace-nowrap">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {paginatedVideos.map((video) => {
                      const checked = selectedIds.has(video.videoId);
                      const isCopied = copiedRowId === video.videoId;
                      return (
                        <tr
                          key={video.videoId}
                          className={`transition-colors ${
                            checked ? 'bg-blue-50/30 hover:bg-blue-50/60' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="py-2.5 pl-5 pr-2 align-middle">
                            <input
                              type="checkbox"
                              aria-label={`Select ${video.title}`}
                              checked={checked}
                              onChange={() => onToggleVideo(video.videoId)}
                              className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                            />
                          </td>
                          <td className="py-2.5 px-2 align-middle font-mono text-xs tabular-nums text-slate-500">
                            {String(video.index).padStart(2, '0')}
                          </td>
                          <td className="py-2.5 px-3 align-middle">
                            <div className="flex items-center gap-3 min-w-[220px]">
                              <VideoThumbnail src={video.thumbnail} alt={video.title} />
                              <div className="min-w-0">
                                <a
                                  href={video.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="font-medium text-slate-900 hover:text-blue-700 line-clamp-1 transition-colors"
                                  title={video.title}
                                >
                                  {video.title}
                                </a>
                                <div className="mt-0.5 text-xs text-slate-500 md:hidden truncate">
                                  {video.channel}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-3 align-middle hidden md:table-cell text-xs text-slate-600 max-w-[180px] truncate">
                            {video.channel}
                          </td>
                          <td className="py-2.5 px-3 align-middle text-right font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
                            {video.duration}
                          </td>
                          <td className="py-2.5 px-3 align-middle hidden xl:table-cell font-mono text-xs text-slate-500 max-w-[260px] truncate">
                            {video.url}
                          </td>
                          <td className="py-2.5 pl-2 pr-5 align-middle text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleCopyRowUrl(video)}
                                aria-label={`Copy URL for ${video.title}`}
                                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                    <span className="text-emerald-700">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => onRemoveVideo(video.videoId)}
                                aria-label={`Remove ${video.title} from list`}
                                className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination Footer */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-600">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums">
                    Showing {((safePage - 1) * pageSize + 1).toLocaleString()}–
                    {Math.min(safePage * pageSize, filteredVideos.length).toLocaleString()} of{' '}
                    {filteredVideos.length.toLocaleString()}
                  </span>
                  <label htmlFor="page-size-select" className="flex items-center gap-1.5">
                    <span>Rows:</span>
                    <select
                      id="page-size-select"
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="h-7 rounded border border-slate-300 bg-white px-2 text-xs font-mono text-slate-800 focus:border-blue-600 focus:outline-none"
                    >
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                      <option value={250}>250</option>
                    </select>
                  </label>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <span className="font-mono tabular-nums px-2">
                      Page {safePage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
