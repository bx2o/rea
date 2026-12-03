import type {
  PlaylistMetadata,
  QwenFormat,
  ResearchPlaybookRecord,
  VideoAnalysisRecord,
  VideoItem,
} from '../types';

export const NOTEBOOKLM_BATCH_SIZE = 50;

export const QWEN_PROMPT_PRESETS = [
  {
    id: 'unconsolidated-paper-docs',
    label: 'Unconsolidated Paper Docs & Implementation (Recommended)',
    prompt: `You are an exhaustive, first-principles research analyst and systems architect. Analyze every video and its underlying research paper(s) in the collection below without summarizing away critical technical depth.

### Output Structure: Unconsolidated \`docs/\` Folder Architecture
Organize your entire response as a complete, unconsolidated \`docs/\` directory tree with separate, self-contained Markdown sub-documents for EVERY respective video / research paper—never merge multiple papers into a single shallow summary:

\`\`\`
docs/
├── INDEX.md
├── IMPLEMENTATION_PLAYBOOK.md
└── papers/
    ├── 01-<paper-or-video-slug>.md
    ├── 02-<paper-or-video-slug>.md
    └── ... (one dedicated sub-doc per video / research paper)
\`\`\`

### Required Sections Inside EACH \`docs/papers/XX-<slug>.md\` Sub-Document
For each respective research paper / video, provide an exhaustive, unconsolidated breakdown covering ALL of the following:
1. **Paper & Video Metadata**: Title, authors/speakers, channel, duration, URL, publication/release context, and core problem statement.
2. **Complete Information & Narrative Breakdown**: Step-by-step walkthrough of every claim, mechanism, experimental setup, architectural decision, and conclusion—preserving nuance rather than condensing.
3. **Empirical Data, Benchmarks & Tables**: Every metric, dataset name, sample size, baseline comparison, ablation result, scaling law, latency/cost figure, and quantitative table mentioned or shown.
4. **Code, Algorithms & Technical Architecture**: Reconstruct or transcribe all code snippets, pseudocode, system pipelines, prompts, CLI commands, hyperparameters, and library/framework details.
5. **Mathematical Terms, Equations & Formalisms**: Define every mathematical symbol, equation, objective/loss function, probability distribution, complexity bound ($O(\\cdot)$), and theorem—alongside a clear intuitive explanation of what each equation does in practice.
6. **Graphs, Charts, Diagrams & Visual Figures**: Describe and reconstruct every graph, chart, plot, architecture diagram, flowchart, or visual slide shown or discussed (axes, variables, curve trends, inflection points, anomalies, and key takeaways).
7. **Research Notes & Thinking Out Loud**: Share your candid, unfiltered thinking-out-loud notes for this specific paper:
   - What surprised you or challenged conventional wisdom?
   - Hidden assumptions, failure modes, reproducibility risks, or methodological caveats.
   - How this paper connects to, confirms, or contradicts other papers in this playlist.
8. **Best Ways to Use & Implement Everything Learned (Paper-Specific)**: Concrete, ranked engineering and workflow recommendations showing exactly how to apply, prototype, benchmark, or integrate this paper's techniques right now.

### Required \`docs/IMPLEMENTATION_PLAYBOOK.md\`
After completing every individual \`docs/papers/XX-<slug>.md\` file, synthesize a master cross-paper implementation list referencing each sub-doc by filename:
- **Immediate Quick Wins** (can be prototyped in 1–3 days)
- **Core Architecture Upgrades** (system-level patterns, pipelines, math/code techniques to adopt)
- **Experimental Backlog & Benchmarks to Run** (validation tests, metrics to track, and pitfalls to avoid)`,
  },
  {
    id: 'deep-synthesis',
    label: 'Deep Technical & Mathematical Breakdown',
    prompt: `Analyze every YouTube video in this collection in exhaustive technical detail. Do not skip equations, code, or empirical benchmarks.

For each video:
- Extract the core thesis, methodology, and step-by-step technical mechanisms.
- Break down all data points, benchmarks, datasets, code blocks, mathematical formulas/terms, graphs, charts, and visual diagrams referenced.
- Include candid research notes and "thinking out loud" commentary on limitations, trade-offs, and open questions.
- List concrete ways to implement the concepts in real-world software, AI pipelines, or research workflows.`,
  },
  {
    id: 'web3-audit',
    label: 'Web3, Tokenomics & Protocol Analysis',
    prompt: `Review every YouTube video below from a Web3, Polygon, DeFi, smart contract security, and fintech engineering perspective for the Stremiium ecosystem.

For each video:
- Break down all protocol mechanics, smart contract code patterns, cryptographic/mathematical primitives, tokenomic formulas, charts, and on-chain metrics.
- Include detailed notes and out-loud architectural commentary covering security risks, regulatory/compliance implications (FSCA, FICA, POPIA, CARF), and scalability trade-offs.
- Provide a prioritized list of actionable ways Stremiium can adopt or adapt these patterns across wallets, fan tokens, NFTs, prediction markets, and security audits.`,
  },
  {
    id: 'executive-brief',
    label: 'Executive & Implementation Brief',
    prompt: `Create an exhaustive research and implementation briefing across all videos below. Group overlapping themes, compare methodologies and quantitative benchmarks, document conflicting viewpoints with exact video references, and provide a prioritized roadmap of how the team can apply and implement these findings.`,
  },
  {
    id: 'raw-list',
    label: 'Metadata & URLs Only (No Prompt)',
    prompt: '',
  },
] as const;

export function chunkVideosBySize(videos: VideoItem[], chunkSize: number): VideoItem[][] {
  if (videos.length === 0) return [];
  if (chunkSize <= 0 || videos.length <= chunkSize) return [videos];
  const batches: VideoItem[][] = [];
  for (let i = 0; i < videos.length; i += chunkSize) {
    batches.push(videos.slice(i, i + chunkSize));
  }
  return batches;
}

export function chunkVideosForNotebookLM(videos: VideoItem[]): VideoItem[][] {
  return chunkVideosBySize(videos, NOTEBOOKLM_BATCH_SIZE);
}

export function formatNotebookLMUrls(videos: VideoItem[]): string {
  return videos.map((v) => v.url).join('\n');
}

export function formatNotebookLMMarkdown(
  playlist: PlaylistMetadata,
  videos: VideoItem[],
  batchLabel?: string
): string {
  const header = [
    `# ${playlist.title}${batchLabel ? ` (${batchLabel})` : ''}`,
    `Source: ${playlist.playlistUrl || 'Custom Video Batch'}`,
    `Channel: ${playlist.channel}`,
    `Videos Included: ${videos.length}`,
    '',
    '## YouTube URLs (Paste into NotebookLM -> Add Source -> YouTube)',
    '',
    ...videos.map((v) => v.url),
    '',
    '## Reference Index',
    '',
    ...videos.map(
      (v, i) => `${i + 1}. **${v.title}** — ${v.channel} (${v.duration}) — ${v.url}`
    ),
  ];
  return header.join('\n');
}

export function formatAllNotebookLMBatchesMarkdown(
  playlist: PlaylistMetadata,
  batches: VideoItem[][]
): string {
  const sections: string[] = [
    `# ${playlist.title} — NotebookLM Batched Sources`,
    `Source: ${playlist.playlistUrl || 'Custom Video Batch'}`,
    `Channel: ${playlist.channel}`,
    `Total Videos: ${batches.reduce((acc, b) => acc + b.length, 0)} across ${batches.length} batches (${NOTEBOOKLM_BATCH_SIZE} max per NotebookLM notebook)`,
    '',
  ];

  batches.forEach((batch, idx) => {
    const start = idx * NOTEBOOKLM_BATCH_SIZE + 1;
    const end = start + batch.length - 1;
    sections.push(`## Batch ${idx + 1} (Videos ${start}–${end})`);
    sections.push('');
    batch.forEach((v) => sections.push(v.url));
    sections.push('');
  });

  return sections.join('\n');
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function formatFullMetadataJson(
  playlist: PlaylistMetadata,
  videos: VideoItem[]
): string {
  const totalSelectedDurationSeconds = videos.reduce(
    (acc, v) => acc + v.durationSeconds,
    0
  );
  return JSON.stringify(
    {
      playlist: {
        playlistId: playlist.playlistId,
        sourceType: playlist.sourceType,
        title: playlist.title,
        channel: playlist.channel,
        channelUrl: playlist.channelUrl || null,
        description: playlist.description || null,
        playlistUrl: playlist.playlistUrl || null,
        extractionMethod: playlist.extractionMethod,
        extractedAt: playlist.extractedAt,
        totalPlaylistVideos: playlist.videoCount,
        expectedVideoCount: playlist.expectedVideoCount ?? null,
        exportedVideoCount: videos.length,
        totalPlaylistDuration: playlist.totalDurationFormatted,
        exportedDurationSeconds: totalSelectedDurationSeconds,
        warnings: playlist.warnings || [],
      },
      videos: videos.map((v, idx) => ({
        order: idx + 1,
        playlistIndex: v.index,
        videoId: v.videoId,
        title: v.title,
        channel: v.channel,
        channelUrl: v.channelUrl || null,
        duration: v.duration,
        durationSeconds: v.durationSeconds,
        publishedAt: v.publishedAt || null,
        thumbnail: v.thumbnail,
        url: v.url,
      })),
    },
    null,
    2
  );
}

export function formatFullMetadataCsv(
  playlist: PlaylistMetadata,
  videos: VideoItem[]
): string {
  const headers = [
    'Order',
    'PlaylistIndex',
    'VideoID',
    'Title',
    'Channel',
    'ChannelURL',
    'Duration',
    'DurationSeconds',
    'PublishedAt',
    'ThumbnailURL',
    'VideoURL',
    'PlaylistTitle',
    'PlaylistID',
  ];
  const rows = videos.map((v, idx) =>
    [
      String(idx + 1),
      String(v.index),
      v.videoId,
      v.title,
      v.channel,
      v.channelUrl || '',
      v.duration,
      String(v.durationSeconds),
      v.publishedAt || '',
      v.thumbnail,
      v.url,
      playlist.title,
      playlist.playlistId,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  return `\uFEFF${headers.join(',')}\n${rows.join('\n')}`;
}

export function formatQwenPayload(
  playlist: PlaylistMetadata,
  videos: VideoItem[],
  format: QwenFormat,
  customPrompt: string
): string {
  const trimmedPrompt = customPrompt.trim();

  if (format === 'json') {
    const base = JSON.parse(formatFullMetadataJson(playlist, videos)) as Record<string, unknown>;
    return JSON.stringify(
      {
        instruction: trimmedPrompt || undefined,
        ...base,
      },
      null,
      2
    );
  }

  if (format === 'csv') {
    return formatFullMetadataCsv(playlist, videos);
  }

  // Markdown format with complete playlist metadata header
  const lines: string[] = [];
  if (trimmedPrompt) {
    lines.push(trimmedPrompt);
    lines.push('');
    lines.push('---');
    lines.push('');
  }
  lines.push(`# ${playlist.title}`);
  lines.push('');
  lines.push('## Collection Metadata');
  lines.push(`- **Channel:** ${playlist.channel}${playlist.channelUrl ? ` (${playlist.channelUrl})` : ''}`);
  lines.push(`- **Playlist ID:** \`${playlist.playlistId}\``);
  if (playlist.playlistUrl) {
    lines.push(`- **Playlist URL:** ${playlist.playlistUrl}`);
  }
  lines.push(`- **Videos Included:** ${videos.length} (of ${playlist.videoCount} extracted)`);
  if (playlist.totalDurationFormatted) {
    lines.push(`- **Playlist Duration:** ${playlist.totalDurationFormatted}`);
  }
  lines.push(`- **Extraction Method:** ${playlist.extractionMethod}`);
  lines.push(`- **Extracted At:** ${playlist.extractedAt}`);
  if (playlist.description) {
    lines.push(`- **Description:** ${playlist.description.replace(/\s+/g, ' ').trim()}`);
  }
  lines.push('');
  lines.push('## Videos & Research Paper Sources');
  lines.push('');
  lines.push('| # | Index | Video ID | Title | Channel | Duration | URL |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  videos.forEach((v, idx) => {
    const safeTitle = v.title.replace(/\|/g, '\\|');
    const safeChannel = v.channel.replace(/\|/g, '\\|');
    lines.push(
      `| ${idx + 1} | ${v.index} | \`${v.videoId}\` | ${safeTitle} | ${safeChannel} | ${v.duration} | ${v.url} |`
    );
  });

  return lines.join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function slugifyFilename(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'stremiium-playlist'
  );
}

export function formatDocsIndexMarkdown(
  title: string,
  docs: VideoAnalysisRecord[],
  playbooks: ResearchPlaybookRecord[]
): string {
  const lines: string[] = [
    `# ${title} — Research Documentation Index`,
    '',
    `Generated: ${new Date().toISOString()}`,
    `Sub-Documents: ${docs.length}`,
    `Playbooks: ${playbooks.length}`,
    '',
    '## Directory Tree',
    '',
    '```',
    'docs/',
    '├── INDEX.md',
    ...(playbooks.length > 0 ? ['├── IMPLEMENTATION_PLAYBOOK.md'] : []),
    '└── papers/',
    ...docs.map((doc, idx) => {
      const prefix = String(idx + 1).padStart(2, '0');
      const branch = idx === docs.length - 1 ? '└──' : '├──';
      return `    ${branch} ${prefix}-${doc.slug}.md`;
    }),
    '```',
    '',
    '## Research Sub-Documents',
    '',
    '| # | File | Video Title | Channel | Duration | Mode | URL |',
    '| --- | --- | --- | --- | --- | --- | --- |',
  ];

  docs.forEach((doc, idx) => {
    const prefix = String(idx + 1).padStart(2, '0');
    const filename = `docs/papers/${prefix}-${doc.slug}.md`;
    const safeTitle = doc.videoTitle.replace(/\|/g, '\\|');
    const safeChannel = doc.videoChannel.replace(/\|/g, '\\|');
    lines.push(
      `| ${idx + 1} | \`${filename}\` | ${safeTitle} | ${safeChannel} | ${doc.videoDuration} | \`${doc.analysisMode}\` | ${doc.videoUrl} |`
    );
  });

  if (playbooks.length > 0) {
    lines.push('');
    lines.push('## Implementation Playbooks');
    lines.push('');
    playbooks.forEach((pb, idx) => {
      lines.push(`${idx + 1}. **${pb.title}** (${pb.analysisIds.length} papers synthesized)`);
    });
  }

  return lines.join('\n');
}

export function formatCompleteDocsBundleMarkdown(
  title: string,
  docs: VideoAnalysisRecord[],
  playbooks: ResearchPlaybookRecord[]
): string {
  const parts: string[] = [
    `<!-- FILE: docs/INDEX.md -->`,
    formatDocsIndexMarkdown(title, docs, playbooks),
    '',
  ];

  if (playbooks.length > 0) {
    const latestPlaybook = playbooks[0];
    parts.push('---');
    parts.push('');
    parts.push(`<!-- FILE: docs/IMPLEMENTATION_PLAYBOOK.md -->`);
    parts.push(latestPlaybook.markdownDoc);
    parts.push('');
  }

  docs.forEach((doc, idx) => {
    const prefix = String(idx + 1).padStart(2, '0');
    parts.push('---');
    parts.push('');
    parts.push(`<!-- FILE: docs/papers/${prefix}-${doc.slug}.md -->`);
    parts.push(doc.markdownDoc);
    parts.push('');
  });

  return parts.join('\n');
}

export function formatAnalysesMetadataJson(
  title: string,
  docs: VideoAnalysisRecord[],
  playbooks: ResearchPlaybookRecord[]
): string {
  return JSON.stringify(
    {
      workspaceTitle: title,
      exportedAt: new Date().toISOString(),
      subDocumentsCount: docs.length,
      playbooksCount: playbooks.length,
      subDocuments: docs.map((doc, idx) => ({
        filePath: `docs/papers/${String(idx + 1).padStart(2, '0')}-${doc.slug}.md`,
        id: doc.id,
        collectionId: doc.collectionId || null,
        videoId: doc.videoId,
        videoUrl: doc.videoUrl,
        videoTitle: doc.videoTitle,
        videoChannel: doc.videoChannel,
        videoDuration: doc.videoDuration,
        analysisMode: doc.analysisMode,
        thinkingLevel: doc.thinkingLevel,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
        markdownLength: doc.markdownDoc.length,
        markdownDoc: doc.markdownDoc,
      })),
      playbooks: playbooks.map((pb) => ({
        filePath: 'docs/IMPLEMENTATION_PLAYBOOK.md',
        id: pb.id,
        title: pb.title,
        collectionId: pb.collectionId || null,
        analysisIds: pb.analysisIds,
        createdAt: pb.createdAt,
        updatedAt: pb.updatedAt,
        markdownDoc: pb.markdownDoc,
      })),
    },
    null,
    2
  );
}

