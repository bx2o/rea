import { useMemo, useState } from 'react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Copy, Download } from 'lucide-react';
import type { ExportTarget, PlaylistMetadata, QwenFormat } from '../types';
import {
  chunkVideosBySize,
  chunkVideosForNotebookLM,
  formatAllNotebookLMBatchesMarkdown,
  formatNotebookLMMarkdown,
  formatNotebookLMUrls,
  formatQwenPayload,
  NOTEBOOKLM_BATCH_SIZE,
  QWEN_PROMPT_PRESETS,
  slugifyFilename,
  triggerFileDownload,
} from '../utils/exportFormatters';

interface ExportStudioViewProps {
  playlist: PlaylistMetadata | null;
  selectedIds: Set<string>;
  target: ExportTarget;
  onChangeTarget: (target: ExportTarget) => void;
  onBackToExtractor: () => void;
}

const PREVIEW_LINE_LIMIT = 150;

export function ExportStudioView({
  playlist,
  selectedIds,
  target,
  onChangeTarget,
  onBackToExtractor,
}: ExportStudioViewProps) {
  const [activeBatchIdx, setActiveBatchIdx] = useState(0);
  const [qwenFormat, setQwenFormat] = useState<QwenFormat>('markdown');
  const [qwenChunkSize, setQwenChunkSize] = useState<number>(0); // 0 = all in one
  const [activeQwenChunkIdx, setActiveQwenChunkIdx] = useState(0);
  const [presetId, setPresetId] = useState<string>(QWEN_PROMPT_PRESETS[0].id);
  const [customPrompt, setCustomPrompt] = useState<string>(QWEN_PROMPT_PRESETS[0].prompt);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedVideos = useMemo(() => {
    if (!playlist) return [];
    const selected = playlist.videos.filter((v) => selectedIds.has(v.videoId));
    return selected.length > 0 ? selected : playlist.videos;
  }, [playlist, selectedIds]);

  const notebookBatches = useMemo(
    () => chunkVideosForNotebookLM(selectedVideos),
    [selectedVideos]
  );

  const safeBatchIdx =
    activeBatchIdx < notebookBatches.length ? activeBatchIdx : 0;
  const currentBatch = notebookBatches[safeBatchIdx] || [];

  const notebookPreview = useMemo(
    () => formatNotebookLMUrls(currentBatch),
    [currentBatch]
  );

  const qwenChunks = useMemo(
    () => chunkVideosBySize(selectedVideos, qwenChunkSize),
    [selectedVideos, qwenChunkSize]
  );
  const safeQwenChunkIdx =
    activeQwenChunkIdx < qwenChunks.length ? activeQwenChunkIdx : 0;
  const currentQwenVideos = qwenChunks[safeQwenChunkIdx] || [];

  const qwenFullPayload = useMemo(() => {
    if (!playlist) return '';
    return formatQwenPayload(playlist, currentQwenVideos, qwenFormat, customPrompt);
  }, [playlist, currentQwenVideos, qwenFormat, customPrompt]);

  const { previewText: qwenPreviewText, isTruncated: isQwenPreviewTruncated, totalLines } =
    useMemo(() => {
      const lines = qwenFullPayload.split('\n');
      if (lines.length <= PREVIEW_LINE_LIMIT) {
        return { previewText: qwenFullPayload, isTruncated: false, totalLines: lines.length };
      }
      return {
        previewText: lines.slice(0, PREVIEW_LINE_LIMIT).join('\n'),
        isTruncated: true,
        totalLines: lines.length,
      };
    }, [qwenFullPayload]);

  if (!playlist) {
    return (
      <section className="rounded-xl bg-white border border-slate-200 px-6 py-16 text-center">
        <h1 className="font-display text-lg font-semibold text-slate-900">
          No Playlist Loaded for Export
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
          Extract a YouTube playlist or open a saved collection from the Vault to package URLs and metadata for NotebookLM or Qwen.
        </p>
        <button
          type="button"
          onClick={onBackToExtractor}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Go to Playlist Extractor</span>
        </button>
      </section>
    );
  }

  async function handleCopy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1800);
    } catch {
      // clipboard denied
    }
  }

  function handlePresetChange(nextId: string) {
    setPresetId(nextId);
    const found = QWEN_PROMPT_PRESETS.find((p) => p.id === nextId);
    if (found) setCustomPrompt(found.prompt);
  }

  const baseFilename = slugifyFilename(playlist.title);

  return (
    <div className="space-y-6">
      {/* Header & Target Switcher */}
      <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToExtractor}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Table</span>
            </button>
          </div>
          <h1 className="mt-2 font-display text-xl font-semibold text-slate-900 truncate">
            {playlist.title}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Packaging{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {selectedVideos.length.toLocaleString()}
            </span>{' '}
            videos · {playlist.channel}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto shrink-0">
          <button
            type="button"
            onClick={() => onChangeTarget('notebooklm')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              target === 'notebooklm'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            NotebookLM Sources
          </button>
          <button
            type="button"
            onClick={() => onChangeTarget('qwen')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              target === 'qwen'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Qwen Analysis Bundle
          </button>
        </div>
      </section>

      {target === 'notebooklm' ? (
        <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                NotebookLM YouTube URL Packager
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                NotebookLM supports up to {NOTEBOOKLM_BATCH_SIZE} YouTube URLs per notebook.{' '}
                {notebookBatches.length > 1
                  ? `Split automatically into ${notebookBatches.length} batches.`
                  : 'Copy and paste directly into Add Source → YouTube.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(notebookPreview, `nlm-batch-${safeBatchIdx}`)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                {copiedKey === `nlm-batch-${safeBatchIdx}` ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied {currentBatch.length} URLs</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Copy Batch {safeBatchIdx + 1} URLs ({currentBatch.length})
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    `${baseFilename}-notebooklm-urls.txt`,
                    formatNotebookLMUrls(selectedVideos),
                    'text/plain;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download .txt (All)</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    `${baseFilename}-notebooklm-batches.md`,
                    notebookBatches.length > 1
                      ? formatAllNotebookLMBatchesMarkdown(playlist, notebookBatches)
                      : formatNotebookLMMarkdown(playlist, currentBatch),
                    'text/markdown;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {notebookBatches.length > 1 ? 'Download All Batches (.md)' : 'Download .md'}
                </span>
              </button>
            </div>
          </div>

          {notebookBatches.length > 1 && (
            <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              {notebookBatches.length <= 6 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-600 mr-1">
                    Batches (50 max):
                  </span>
                  {notebookBatches.map((batch, idx) => {
                    const start = idx * NOTEBOOKLM_BATCH_SIZE + 1;
                    const end = start + batch.length - 1;
                    const isActive = idx === safeBatchIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveBatchIdx(idx)}
                        className={`px-3 py-1.5 rounded-md text-xs font-mono tabular-nums transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-slate-900 text-white font-medium'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Batch {idx + 1} ({start}–{end})
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={safeBatchIdx <= 0}
                    onClick={() => setActiveBatchIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev Batch</span>
                  </button>

                  <select
                    aria-label="Select NotebookLM batch"
                    value={safeBatchIdx}
                    onChange={(e) => setActiveBatchIdx(Number(e.target.value))}
                    className="h-8 rounded-md border border-slate-300 bg-white px-3 text-xs font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {notebookBatches.map((batch, idx) => {
                      const start = idx * NOTEBOOKLM_BATCH_SIZE + 1;
                      const end = start + batch.length - 1;
                      return (
                        <option key={idx} value={idx}>
                          Batch {idx + 1} of {notebookBatches.length} (Videos {start}–{end})
                        </option>
                      );
                    })}
                  </select>

                  <button
                    type="button"
                    disabled={safeBatchIdx >= notebookBatches.length - 1}
                    onClick={() =>
                      setActiveBatchIdx((i) => Math.min(notebookBatches.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  >
                    <span>Next Batch</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              <span className="text-xs font-mono tabular-nums text-slate-500">
                Batch {safeBatchIdx + 1} / {notebookBatches.length}
              </span>
            </div>
          )}

          <div className="p-5 sm:p-6">
            <label htmlFor="notebooklm-preview" className="block text-xs font-medium text-slate-600 mb-2">
              Clean URL List Preview ({currentBatch.length} URLs in Batch {safeBatchIdx + 1})
            </label>
            <textarea
              id="notebooklm-preview"
              readOnly
              rows={Math.min(16, Math.max(6, currentBatch.length + 1))}
              value={notebookPreview}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-800 leading-relaxed focus:outline-none"
            />
          </div>
        </section>
      ) : (
        <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Qwen Deep-Analysis Bundle
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Package video titles, channels, durations, and URLs with an analysis prompt. Split into chunks if sending 650+ videos across multiple Qwen prompts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['markdown', 'json', 'csv'] as QwenFormat[]).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setQwenFormat(fmt)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors uppercase ${
                      qwenFormat === fmt
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleCopy(qwenFullPayload, 'qwen-copy')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                {copiedKey === 'qwen-copy' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied {currentQwenVideos.length} Videos</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {qwenChunks.length > 1
                        ? `Copy Chunk ${safeQwenChunkIdx + 1} (${currentQwenVideos.length})`
                        : 'Copy for Qwen'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const ext = qwenFormat === 'markdown' ? 'md' : qwenFormat;
                  const mime =
                    qwenFormat === 'json'
                      ? 'application/json;charset=utf-8'
                      : qwenFormat === 'csv'
                        ? 'text/csv;charset=utf-8'
                        : 'text/markdown;charset=utf-8';
                  const suffix =
                    qwenChunks.length > 1 ? `-chunk-${safeQwenChunkIdx + 1}` : '';
                  triggerFileDownload(
                    `${baseFilename}-qwen${suffix}.${ext}`,
                    qwenFullPayload,
                    mime
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Download .{qwenFormat === 'markdown' ? 'md' : qwenFormat}
                </span>
              </button>
            </div>
          </div>

          {selectedVideos.length > 100 && (
            <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <label htmlFor="qwen-chunk-size" className="font-medium text-slate-700">
                  Prompt Chunk Size:
                </label>
                <select
                  id="qwen-chunk-size"
                  value={qwenChunkSize}
                  onChange={(e) => {
                    setQwenChunkSize(Number(e.target.value));
                    setActiveQwenChunkIdx(0);
                  }}
                  className="h-8 rounded-md border border-slate-300 bg-white px-2.5 text-xs font-mono text-slate-800 focus:border-blue-600 focus:outline-none"
                >
                  <option value={0}>All ({selectedVideos.length.toLocaleString()} videos)</option>
                  <option value={100}>100 videos per prompt</option>
                  <option value={250}>250 videos per prompt</option>
                </select>
              </div>

              {qwenChunks.length > 1 && (
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    disabled={safeQwenChunkIdx <= 0}
                    onClick={() => setActiveQwenChunkIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <span className="font-mono tabular-nums text-slate-700">
                    Chunk {safeQwenChunkIdx + 1} / {qwenChunks.length}
                  </span>
                  <button
                    type="button"
                    disabled={safeQwenChunkIdx >= qwenChunks.length - 1}
                    onClick={() =>
                      setActiveQwenChunkIdx((i) => Math.min(qwenChunks.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-5">
            {qwenFormat !== 'csv' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="qwen-preset" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Prompt Template
                  </label>
                  <select
                    id="qwen-preset"
                    value={presetId}
                    onChange={(e) => handlePresetChange(e.target.value)}
                    className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {QWEN_PROMPT_PRESETS.map((preset) => (
                      <option key={preset.id} value={preset.id}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label htmlFor="qwen-prompt" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Analysis Instruction Included in Export
                  </label>
                  <textarea
                    id="qwen-prompt"
                    rows={8}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Optional instruction for Qwen..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-mono leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label htmlFor="qwen-preview" className="block text-xs font-medium text-slate-600">
                  Output Preview ({qwenFormat.toUpperCase()})
                </label>
                {isQwenPreviewTruncated && (
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    Showing first {PREVIEW_LINE_LIMIT} of {totalLines.toLocaleString()} lines (full bundle copies/downloads)
                  </span>
                )}
              </div>
              <textarea
                id="qwen-preview"
                readOnly
                rows={14}
                value={qwenPreviewText}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-800 leading-relaxed focus:outline-none"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
