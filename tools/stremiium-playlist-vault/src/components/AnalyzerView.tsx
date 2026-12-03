import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  Layers,
  Link2,
  Loader2,
  Play,
  RotateCcw,
  Square,
  Trash2,
} from 'lucide-react';
import type {
  PlaylistMetadata,
  ResearchPlaybookRecord,
  VideoAnalysisMode,
  VideoAnalysisRecord,
  VideoItem,
  VideoThinkingLevel,
} from '../types';
import {
  formatAnalysesMetadataJson,
  formatCompleteDocsBundleMarkdown,
  formatDocsIndexMarkdown,
  slugifyFilename,
  triggerFileDownload,
} from '../utils/exportFormatters';
import { VideoThumbnail } from './VideoThumbnail';

export type QueueItemStatus = 'pending' | 'analyzing' | 'done' | 'error';

export interface QueueStateEntry {
  video: VideoItem;
  status: QueueItemStatus;
  error?: string;
}

interface AnalyzerViewProps {
  playlist: PlaylistMetadata | null;
  selectedIds: Set<string>;
  analyses: VideoAnalysisRecord[];
  playbooks: ResearchPlaybookRecord[];
  isSignedIn: boolean;
  onSignIn: () => Promise<void>;
  isAnalyzing: boolean;
  isSynthesizing: boolean;
  streamingTitle: string | null;
  streamingStatus: string | null;
  streamingText: string;
  queueEntries: QueueStateEntry[];
  analysisError: string | null;
  onAnalyzeSingleUrl: (params: {
    url: string;
    mode: VideoAnalysisMode;
    thinkingLevel: VideoThinkingLevel;
    customPrompt?: string;
  }) => Promise<void>;
  onStartQueueAnalysis: (params: {
    videos: VideoItem[];
    mode: VideoAnalysisMode;
    thinkingLevel: VideoThinkingLevel;
    customPrompt?: string;
  }) => Promise<void>;
  onStopAnalysis: () => void;
  onSynthesizePlaybook: (params: {
    title: string;
    docs: VideoAnalysisRecord[];
    thinkingLevel: VideoThinkingLevel;
  }) => Promise<void>;
  onDeleteAnalysis: (id: string) => Promise<void>;
  onDeletePlaybook: (id: string) => Promise<void>;
}

const MODE_OPTIONS: Array<{
  id: VideoAnalysisMode;
  label: string;
  summary: string;
}> = [
  {
    id: 'paper_docs',
    label: 'Unconsolidated Paper Sub-Doc (docs/papers/)',
    summary:
      'Extracts all metadata, empirical tables, code, math equations, visual graphs/charts, out-loud notes, and ranked implementation actions.',
  },
  {
    id: 'technical_breakdown',
    label: 'Deep Technical & Math Breakdown',
    summary:
      'Focuses on algorithms, system pipelines, LaTeX equations, ablation benchmarks, and engineering action items.',
  },
  {
    id: 'web3_audit',
    label: 'Web3, Protocol & Compliance Audit',
    summary:
      'Analyzes smart contracts, cryptography, tokenomics, FSCA/FICA/POPIA/CARF considerations, and Stremiium integrations.',
  },
  {
    id: 'custom',
    label: 'Custom Research Prompt',
    summary: 'Supply your own exact analysis instructions for the video.',
  },
];

const THINKING_LEVELS: Array<{ value: VideoThinkingLevel; label: string }> = [
  { value: 'LOW', label: 'Fast (Low)' },
  { value: 'MEDIUM', label: 'Balanced (Medium)' },
  { value: 'HIGH', label: 'Deep Research (High)' },
  { value: 'XHIGH', label: 'Exhaustive (Max)' },
];

type SelectedDocRef =
  | { kind: 'index' }
  | { kind: 'playbook'; id: string }
  | { kind: 'paper'; id: string };

export function AnalyzerView({
  playlist,
  selectedIds,
  analyses,
  playbooks,
  isSignedIn,
  onSignIn,
  isAnalyzing,
  isSynthesizing,
  streamingTitle,
  streamingStatus,
  streamingText,
  queueEntries,
  analysisError,
  onAnalyzeSingleUrl,
  onStartQueueAnalysis,
  onStopAnalysis,
  onSynthesizePlaybook,
  onDeleteAnalysis,
  onDeletePlaybook,
}: AnalyzerViewProps) {
  const [singleUrl, setSingleUrl] = useState('');
  const [mode, setMode] = useState<VideoAnalysisMode>('paper_docs');
  const [thinkingLevel, setThinkingLevel] = useState<VideoThinkingLevel>('HIGH');
  const [customPrompt, setCustomPrompt] = useState('');
  const [skipAnalyzed, setSkipAnalyzed] = useState(true);
  const [batchLimit, setBatchLimit] = useState(25);
  const [selectedDocRef, setSelectedDocRef] = useState<SelectedDocRef | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [excludedPlaybookDocIds, setExcludedPlaybookDocIds] = useState<Set<string>>(
    () => new Set()
  );

  const analyzedVideoIds = useMemo(
    () => new Set(analyses.map((a) => a.videoId)),
    [analyses]
  );

  const selectedPlaylistVideos = useMemo(() => {
    if (!playlist) return [];
    return playlist.videos.filter((v) => selectedIds.has(v.videoId));
  }, [playlist, selectedIds]);

  const runnableQueueVideos = useMemo(() => {
    const base = skipAnalyzed
      ? selectedPlaylistVideos.filter((v) => !analyzedVideoIds.has(v.videoId))
      : selectedPlaylistVideos;
    return base.slice(0, batchLimit);
  }, [selectedPlaylistVideos, analyzedVideoIds, skipAnalyzed, batchLimit]);

  const workspaceTitle = playlist?.title || 'Stremiium Research Archive';

  const effectiveSelectedDocRef = useMemo<SelectedDocRef | null>(() => {
    if (selectedDocRef) {
      if (selectedDocRef.kind === 'index' && (analyses.length > 0 || playbooks.length > 0)) {
        return selectedDocRef;
      }
      if (selectedDocRef.kind === 'paper' && analyses.some((a) => a.id === selectedDocRef.id)) {
        return selectedDocRef;
      }
      if (selectedDocRef.kind === 'playbook' && playbooks.some((p) => p.id === selectedDocRef.id)) {
        return selectedDocRef;
      }
    }
    if (analyses.length > 0) {
      return { kind: 'paper', id: analyses[0].id };
    }
    if (playbooks.length > 0) {
      return { kind: 'playbook', id: playbooks[0].id };
    }
    return null;
  }, [selectedDocRef, analyses, playbooks]);

  const activeModeMeta = MODE_OPTIONS.find((m) => m.id === mode) ?? MODE_OPTIONS[0];
  const busy = isAnalyzing || isSynthesizing;

  const docsIndexMarkdown = useMemo(
    () => formatDocsIndexMarkdown(workspaceTitle, analyses, playbooks),
    [workspaceTitle, analyses, playbooks]
  );

  const activePreview = useMemo(() => {
    if (!effectiveSelectedDocRef) return null;
    if (effectiveSelectedDocRef.kind === 'index') {
      return {
        id: 'index',
        path: 'docs/INDEX.md',
        title: 'Documentation Index',
        subtitle: `${analyses.length} sub-documents · ${playbooks.length} playbooks`,
        markdown: docsIndexMarkdown,
        filename: 'INDEX.md',
        deletable: false as const,
      };
    }
    if (effectiveSelectedDocRef.kind === 'playbook') {
      const pb = playbooks.find((p) => p.id === effectiveSelectedDocRef.id);
      if (!pb) return null;
      return {
        id: pb.id,
        path: 'docs/IMPLEMENTATION_PLAYBOOK.md',
        title: pb.title,
        subtitle: `Synthesized from ${pb.analysisIds.length} papers · ${new Date(pb.updatedAt).toLocaleDateString('en-ZA')}`,
        markdown: pb.markdownDoc,
        filename: 'IMPLEMENTATION_PLAYBOOK.md',
        deletable: true as const,
        kind: 'playbook' as const,
      };
    }
    const idx = analyses.findIndex((a) => a.id === effectiveSelectedDocRef.id);
    if (idx === -1) return null;
    const doc = analyses[idx];
    const prefix = String(idx + 1).padStart(2, '0');
    return {
      id: doc.id,
      path: `docs/papers/${prefix}-${doc.slug}.md`,
      title: doc.videoTitle,
      subtitle: `${doc.videoChannel} · ${doc.videoDuration} · ${doc.analysisMode}`,
      url: doc.videoUrl,
      markdown: doc.markdownDoc,
      filename: `${prefix}-${doc.slug}.md`,
      deletable: true as const,
      kind: 'paper' as const,
    };
  }, [effectiveSelectedDocRef, analyses, playbooks, docsIndexMarkdown]);

  async function handleCopyMarkdown(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // ignore clipboard error
    }
  }

  async function handleSingleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!singleUrl.trim() || busy) return;
    await onAnalyzeSingleUrl({
      url: singleUrl.trim(),
      mode,
      thinkingLevel,
      customPrompt: mode === 'custom' ? customPrompt : undefined,
    });
  }

  const failedQueueVideos = queueEntries
    .filter((entry) => entry.status === 'error')
    .map((entry) => entry.video);

  const docsSelectedForPlaybook = useMemo(
    () => analyses.filter((a) => !excludedPlaybookDocIds.has(a.id)),
    [analyses, excludedPlaybookDocIds]
  );

  return (
    <div className="space-y-6">
      {/* Cloud Sync Banner when unauthenticated */}
      {!isSignedIn && (
        <section className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">Local session mode:</span>{' '}
            Sign in with Google in the sidebar to persist extracted playlists, paper sub-docs, and implementation playbooks to the Stremiium cloud database.
          </div>
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            Sign in with Google
          </button>
        </section>
      )}

      {/* Video Analysis Runner Card */}
      <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-slate-900">
              Multimodal YouTube Video Analyzer
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl">
              Watch and inspect YouTube videos directly—reading slides, code, mathematical terms, benchmarks, graphs, and audio—to produce unconsolidated <span className="font-mono text-slate-800">docs/papers/</span> sub-documents and synthesized implementation playbooks.
            </p>
          </div>
        </div>

        {/* Mode & Thinking Depth Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="analysis-mode" className="block text-xs font-medium text-slate-700 mb-1.5">
              Output Format & Prompt Preset
            </label>
            <select
              id="analysis-mode"
              value={mode}
              disabled={busy}
              onChange={(e) => setMode(e.target.value as VideoAnalysisMode)}
              className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {MODE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-500">{activeModeMeta.summary}</p>
          </div>

          <div>
            <label htmlFor="thinking-depth" className="block text-xs font-medium text-slate-700 mb-1.5">
              Reasoning Depth
            </label>
            <select
              id="thinking-depth"
              value={thinkingLevel}
              disabled={busy}
              onChange={(e) => setThinkingLevel(e.target.value as VideoThinkingLevel)}
              className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {THINKING_LEVELS.map((lvl) => (
                <option key={lvl.value} value={lvl.value}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {mode === 'custom' && (
          <div>
            <label htmlFor="custom-analysis-prompt" className="block text-xs font-medium text-slate-700 mb-1.5">
              Custom Analysis Prompt
            </label>
            <textarea
              id="custom-analysis-prompt"
              rows={4}
              value={customPrompt}
              disabled={busy}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Specify the exact tables, equations, code blocks, or architectural questions to extract from the video..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        )}

        {/* Direct Single URL Form */}
        <form onSubmit={handleSingleSubmit} className="pt-2 border-t border-slate-100 space-y-2.5">
          <label htmlFor="single-video-url" className="block text-xs font-medium text-slate-700">
            Analyze a Single YouTube Video Link
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Link2
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="single-video-url"
                type="text"
                value={singleUrl}
                disabled={busy}
                onChange={(e) => setSingleUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                className="w-full h-10 rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                disabled={busy || !singleUrl.trim() || (mode === 'custom' && !customPrompt.trim())}
                className="h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                {isAnalyzing && !queueEntries.length ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Analyzing Video...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Analyze Video URL</span>
                  </>
                )}
              </button>

              {busy && (
                <button
                  type="button"
                  onClick={onStopAnalysis}
                  className="h-10 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stop</span>
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Playlist Queue Panel */}
        {playlist && selectedPlaylistVideos.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Playlist Batch Queue · {playlist.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  <span className="font-mono tabular-nums">{selectedPlaylistVideos.length}</span> selected videos ·{' '}
                  <span className="font-mono tabular-nums">{runnableQueueVideos.length}</span> queued for unconsolidated{' '}
                  <span className="font-mono">docs/papers/</span> generation.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={skipAnalyzed}
                    disabled={busy}
                    onChange={(e) => setSkipAnalyzed(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700"
                  />
                  <span>Skip already analyzed</span>
                </label>

                <select
                  aria-label="Queue run cap"
                  value={batchLimit}
                  disabled={busy}
                  onChange={(e) => setBatchLimit(Number(e.target.value))}
                  className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-mono text-slate-800 focus:border-blue-600 focus:outline-none"
                >
                  <option value={10}>Up to 10 / run</option>
                  <option value={25}>Up to 25 / run</option>
                  <option value={50}>Up to 50 / run</option>
                </select>

                {failedQueueVideos.length > 0 && !busy && (
                  <button
                    type="button"
                    onClick={() =>
                      onStartQueueAnalysis({
                        videos: failedQueueVideos,
                        mode,
                        thinkingLevel,
                        customPrompt: mode === 'custom' ? customPrompt : undefined,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry Failed ({failedQueueVideos.length})</span>
                  </button>
                )}

                {busy ? (
                  <button
                    type="button"
                    onClick={onStopAnalysis}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Stop Queue</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={
                      runnableQueueVideos.length === 0 ||
                      (mode === 'custom' && !customPrompt.trim())
                    }
                    onClick={() =>
                      onStartQueueAnalysis({
                        videos: runnableQueueVideos,
                        mode,
                        thinkingLevel,
                        customPrompt: mode === 'custom' ? customPrompt : undefined,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {runnableQueueVideos.length === 0
                        ? 'All Selected Analyzed'
                        : `Analyze Queued (${runnableQueueVideos.length})`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {queueEntries.length > 0 && (
              <div className="rounded-lg border border-slate-200 divide-y divide-slate-100 max-h-56 overflow-y-auto">
                {queueEntries.map((entry, idx) => (
                  <div
                    key={entry.video.videoId}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs bg-white"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono tabular-nums text-slate-400 w-6 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <VideoThumbnail src={entry.video.thumbnail} alt={entry.video.title} />
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900 truncate">{entry.video.title}</div>
                        <div className="text-slate-500 truncate">
                          {entry.video.channel} · {entry.video.duration}
                        </div>
                        {entry.error && (
                          <div className="text-red-700 mt-0.5 truncate">{entry.error}</div>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 font-mono text-xs">
                      {entry.status === 'analyzing' && (
                        <span className="inline-flex items-center gap-1.5 text-blue-700 font-medium">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          <span>Analyzing</span>
                        </span>
                      )}
                      {entry.status === 'done' && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Saved</span>
                        </span>
                      )}
                      {entry.status === 'error' && (
                        <span className="text-red-700 font-medium">Failed</span>
                      )}
                      {entry.status === 'pending' && (
                        <span className="text-slate-400">Queued</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Error Alert */}
      {analysisError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 flex items-start gap-3"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-red-900">Video Analysis Error</h2>
            <p className="mt-1 text-sm text-red-800">{analysisError}</p>
          </div>
        </div>
      )}

      {/* Live Streaming Output Panel */}
      {(busy || streamingText) && (
        <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              {busy && <Loader2 className="h-4 w-4 text-blue-700 animate-spin shrink-0" />}
              <span className="text-sm font-semibold text-slate-900 truncate">
                {streamingTitle || 'Streaming Output'}
              </span>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
              {streamingStatus && !streamingText
                ? streamingStatus
                : `${streamingText.length.toLocaleString()} chars`}
            </span>
          </div>
          <pre className="p-5 max-h-96 overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-800 bg-white">
            {streamingText ||
              streamingStatus ||
              'Waiting for first visual and audio analysis tokens...'}
          </pre>
        </section>
      )}

      {/* Unconsolidated docs/ Folder & Implementation Playbook Workspace */}
      <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3">
            <FolderTree className="h-5 w-5 text-slate-700 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Research <span className="font-mono">docs/</span> Folder & Implementation Playbook
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                <span className="font-mono tabular-nums">{analyses.length}</span> unconsolidated sub-documents ·{' '}
                <span className="font-mono tabular-nums">{playbooks.length}</span> synthesized playbooks
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy || docsSelectedForPlaybook.length === 0}
              onClick={() =>
                onSynthesizePlaybook({
                  title: workspaceTitle,
                  docs: docsSelectedForPlaybook,
                  thinkingLevel,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              {isSynthesizing ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Synthesizing Playbook...</span>
                </>
              ) : (
                <>
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Synthesize Playbook ({docsSelectedForPlaybook.length})
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={analyses.length === 0 && playbooks.length === 0}
              onClick={() =>
                triggerFileDownload(
                  `${slugifyFilename(workspaceTitle)}-docs-bundle.md`,
                  formatCompleteDocsBundleMarkdown(workspaceTitle, analyses, playbooks),
                  'text/markdown;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Download docs/ (.md)</span>
            </button>

            <button
              type="button"
              disabled={analyses.length === 0 && playbooks.length === 0}
              onClick={() =>
                triggerFileDownload(
                  `${slugifyFilename(workspaceTitle)}-analyses-metadata.json`,
                  formatAnalysesMetadataJson(workspaceTitle, analyses, playbooks),
                  'application/json;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Metadata .json</span>
            </button>
          </div>
        </div>

        {analyses.length === 0 && playbooks.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <h3 className="text-sm font-semibold text-slate-900">
              No Research Sub-Documents Generated Yet
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
              Paste a YouTube video link above or queue selected videos from an extracted playlist. Each video produces a standalone unconsolidated sub-document inside <span className="font-mono">docs/papers/</span>, ready to synthesize into <span className="font-mono">docs/IMPLEMENTATION_PLAYBOOK.md</span>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {/* Left File Tree */}
            <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/70 p-3 space-y-3 overflow-y-auto max-h-[680px]">
              <button
                type="button"
                onClick={() => setSelectedDocRef({ kind: 'index' })}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                  effectiveSelectedDocRef?.kind === 'index'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="font-mono truncate">docs/INDEX.md</span>
              </button>

              {playbooks.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Implementation Playbooks
                  </div>
                  {playbooks.map((pb) => {
                    const active =
                      effectiveSelectedDocRef?.kind === 'playbook' &&
                      effectiveSelectedDocRef.id === pb.id;
                    return (
                      <button
                        key={pb.id}
                        type="button"
                        onClick={() => setSelectedDocRef({ kind: 'playbook', id: pb.id })}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-800 hover:bg-slate-200/70'
                        }`}
                      >
                        <div className="font-mono truncate">docs/IMPLEMENTATION_PLAYBOOK.md</div>
                        <div
                          className={`mt-0.5 truncate ${
                            active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {pb.title} · {pb.analysisIds.length} papers
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="space-y-1">
                <div className="px-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    docs/papers/ ({analyses.length})
                  </span>
                  {analyses.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (docsSelectedForPlaybook.length === analyses.length) {
                          setExcludedPlaybookDocIds(new Set(analyses.map((a) => a.id)));
                        } else {
                          setExcludedPlaybookDocIds(new Set());
                        }
                      }}
                      className="text-[11px] font-medium text-blue-700 hover:underline"
                    >
                      {docsSelectedForPlaybook.length === analyses.length
                        ? 'Uncheck all'
                        : 'Check all'}
                    </button>
                  )}
                </div>

                {analyses.map((doc, idx) => {
                  const active =
                    effectiveSelectedDocRef?.kind === 'paper' &&
                    effectiveSelectedDocRef.id === doc.id;
                  const prefix = String(idx + 1).padStart(2, '0');
                  const included = !excludedPlaybookDocIds.has(doc.id);
                  return (
                    <div
                      key={doc.id}
                      className={`flex items-start gap-2 px-2.5 py-2 rounded-lg transition-colors ${
                        active ? 'bg-slate-900 text-white' : 'hover:bg-slate-200/70 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        aria-label={`Include ${doc.videoTitle} in Playbook synthesis`}
                        checked={included}
                        onChange={() => {
                          setExcludedPlaybookDocIds((prev) => {
                            const next = new Set(prev);
                            if (next.has(doc.id)) next.delete(doc.id);
                            else next.add(doc.id);
                            return next;
                          });
                        }}
                        className="mt-1 h-3.5 w-3.5 rounded border-slate-300 text-blue-700 shrink-0"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedDocRef({ kind: 'paper', id: doc.id })}
                        className="flex-1 min-w-0 text-left text-xs"
                      >
                        <div className="font-mono truncate">
                          {prefix}-{doc.slug}.md
                        </div>
                        <div
                          className={`mt-0.5 truncate font-medium ${
                            active ? 'text-slate-200' : 'text-slate-900'
                          }`}
                        >
                          {doc.videoTitle}
                        </div>
                        <div
                          className={`mt-0.5 truncate ${
                            active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {doc.videoChannel} · {doc.videoDuration}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Right Markdown Viewer */}
            <div className="lg:col-span-8 flex flex-col min-w-0">
              {activePreview ? (
                <>
                  <div className="px-5 py-3.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-mono text-xs text-blue-700 truncate">
                        {activePreview.path}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                          {activePreview.title}
                        </h3>
                        {'url' in activePreview && activePreview.url && (
                          <a
                            href={activePreview.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open video on YouTube"
                            className="text-slate-400 hover:text-slate-700 shrink-0"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 truncate">
                        {activePreview.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyMarkdown(activePreview.id, activePreview.markdown)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                      >
                        {copiedId === activePreview.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                            <span>Copy .md</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          triggerFileDownload(
                            activePreview.filename,
                            activePreview.markdown,
                            'text/markdown;charset=utf-8'
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                      >
                        <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>Download</span>
                      </button>

                      {activePreview.deletable && (
                        <button
                          type="button"
                          onClick={() => {
                            if (activePreview.kind === 'playbook') {
                              void onDeletePlaybook(activePreview.id);
                            } else {
                              void onDeleteAnalysis(activePreview.id);
                            }
                          }}
                          aria-label={`Delete ${activePreview.title}`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="p-5 overflow-y-auto max-h-[600px] bg-white">
                    <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-800">
                      {activePreview.markdown}
                    </pre>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center text-sm text-slate-500">
                  Select a document on the left to inspect its unconsolidated Markdown content.
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
