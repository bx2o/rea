import type { PlaylistMetadata, VideoItem } from '../src/types.ts';

const DEFAULT_HEADERS: Record<string, string> = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  Cookie: 'CONSENT=YES+cb.20210328-17-p0.en+FX+478',
};

interface TextRun {
  text?: string;
}

interface YouTubeText {
  simpleText?: string;
  runs?: TextRun[];
}

function readText(obj: unknown): string {
  if (!obj || typeof obj !== 'object') return '';
  const t = obj as YouTubeText;
  if (typeof t.simpleText === 'string') return t.simpleText.trim();
  if (Array.isArray(t.runs)) {
    return t.runs
      .map((r) => (typeof r?.text === 'string' ? r.text : ''))
      .join('')
      .trim();
  }
  return '';
}

export function parseDurationToSeconds(durationText: string): number {
  if (!durationText) return 0;
  const cleaned = durationText.trim();
  if (!/^\d+(:\d{1,2}){1,2}$/.test(cleaned)) return 0;
  const parts = cleaned.split(':').map((n) => parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

export function formatDurationSeconds(totalSeconds: number): string {
  if (!totalSeconds || totalSeconds <= 0) return '0:00';
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
  }
  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
}

function formatClockDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '—';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

function extractBalancedJson(source: string, markers: string[]): unknown | null {
  for (const marker of markers) {
    const idx = source.indexOf(marker);
    if (idx === -1) continue;
    const startBrace = source.indexOf('{', idx + marker.length);
    if (startBrace === -1) continue;

    let depth = 0;
    let inString = false;
    let escaped = false;

    for (let i = startBrace; i < source.length; i++) {
      const ch = source[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === '\\') {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }

      if (ch === '"') {
        inString = true;
      } else if (ch === '{') {
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) {
          const jsonSlice = source.slice(startBrace, i + 1);
          try {
            return JSON.parse(jsonSlice);
          } catch {
            break;
          }
        }
      }
    }
  }
  return null;
}

function collectNodesByKey(
  node: unknown,
  targetKey: string,
  results: Record<string, unknown>[] = []
): Record<string, unknown>[] {
  if (!node || typeof node !== 'object') return results;
  if (Array.isArray(node)) {
    for (const item of node) {
      collectNodesByKey(item, targetKey, results);
    }
    return results;
  }
  const record = node as Record<string, unknown>;
  if (record[targetKey] && typeof record[targetKey] === 'object') {
    results.push(record[targetKey] as Record<string, unknown>);
  }
  for (const key of Object.keys(record)) {
    collectNodesByKey(record[key], targetKey, results);
  }
  return results;
}

function findFirstNodeByKey(node: unknown, targetKey: string): Record<string, unknown> | null {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node)) {
    for (const item of node) {
      const found = findFirstNodeByKey(item, targetKey);
      if (found) return found;
    }
    return null;
  }
  const record = node as Record<string, unknown>;
  if (record[targetKey] && typeof record[targetKey] === 'object') {
    return record[targetKey] as Record<string, unknown>;
  }
  for (const key of Object.keys(record)) {
    const found = findFirstNodeByKey(record[key], targetKey);
    if (found) return found;
  }
  return null;
}

function parseRendererVideo(renderer: Record<string, unknown>, fallbackIndex: number): VideoItem | null {
  const videoId = typeof renderer.videoId === 'string' ? renderer.videoId : '';
  if (!videoId) return null;

  const title = readText(renderer.title) || `Video ${videoId}`;
  const channel =
    readText(renderer.shortBylineText) ||
    readText(renderer.longBylineText) ||
    'Unknown Channel';

  let channelUrl: string | undefined;
  const bylineRuns = (renderer.shortBylineText as { runs?: Array<{ navigationEndpoint?: { commandMetadata?: { webCommandMetadata?: { url?: string } } } }> })?.runs;
  const rawChannelPath = bylineRuns?.[0]?.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url;
  if (rawChannelPath) {
    channelUrl = rawChannelPath.startsWith('http')
      ? rawChannelPath
      : `https://www.youtube.com${rawChannelPath}`;
  }

  const lengthText = readText(renderer.lengthText);
  const lengthSecondsRaw =
    typeof renderer.lengthSeconds === 'string'
      ? parseInt(renderer.lengthSeconds, 10)
      : typeof renderer.lengthSeconds === 'number'
        ? renderer.lengthSeconds
        : 0;

  const durationSeconds = lengthText
    ? parseDurationToSeconds(lengthText)
    : Number.isFinite(lengthSecondsRaw)
      ? lengthSecondsRaw
      : 0;
  const duration = lengthText || (durationSeconds > 0 ? formatClockDuration(durationSeconds) : '—');

  const indexText = readText(renderer.index);
  const parsedIndex = indexText ? parseInt(indexText, 10) : NaN;
  const index = Number.isFinite(parsedIndex) ? parsedIndex : fallbackIndex;

  const thumbs = (renderer.thumbnail as { thumbnails?: Array<{ url?: string }> })?.thumbnails;
  const thumbnail =
    thumbs && thumbs.length > 0 && thumbs[thumbs.length - 1]?.url
      ? thumbs[thumbs.length - 1].url!
      : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return {
    videoId,
    title,
    channel,
    channelUrl,
    duration,
    durationSeconds,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnail,
    index,
  };
}

function parseLockupVideo(lockup: Record<string, unknown>, fallbackIndex: number): VideoItem | null {
  const videoId = typeof lockup.contentId === 'string' ? lockup.contentId.trim() : '';
  if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;

  const lockupMeta = (lockup.metadata as { lockupMetadataViewModel?: Record<string, unknown> } | undefined)
    ?.lockupMetadataViewModel;
  const titleObj = lockupMeta?.title as { content?: string } | undefined;
  const title =
    (typeof titleObj?.content === 'string' && titleObj.content.trim()) || `Video ${videoId}`;

  const contentMeta = (
    lockupMeta?.metadata as { contentMetadataViewModel?: Record<string, unknown> } | undefined
  )?.contentMetadataViewModel;
  const rows = Array.isArray(contentMeta?.metadataRows)
    ? (contentMeta.metadataRows as Array<{ metadataParts?: Array<Record<string, unknown>> }>)
    : [];

  const firstPartText = rows[0]?.metadataParts?.[0]?.text as
    | {
        content?: string;
        commandRuns?: Array<{
          onTap?: {
            innertubeCommand?: {
              commandMetadata?: { webCommandMetadata?: { url?: string } };
            };
          };
        }>;
      }
    | undefined;

  const channel =
    (typeof firstPartText?.content === 'string' && firstPartText.content.trim()) ||
    'Unknown Channel';

  const rawChannelPath =
    firstPartText?.commandRuns?.[0]?.onTap?.innertubeCommand?.commandMetadata?.webCommandMetadata
      ?.url;
  const channelUrl = rawChannelPath
    ? rawChannelPath.startsWith('http')
      ? rawChannelPath
      : `https://www.youtube.com${rawChannelPath}`
    : undefined;

  let duration = '—';
  let durationSeconds = 0;
  const badges = collectNodesByKey(lockup.contentImage, 'thumbnailBadgeViewModel');
  for (const badge of badges) {
    const text = typeof badge.text === 'string' ? badge.text.trim() : '';
    const secs = parseDurationToSeconds(text);
    if (secs > 0) {
      duration = text;
      durationSeconds = secs;
      break;
    }
  }

  const thumbView = (
    lockup.contentImage as {
      thumbnailViewModel?: { image?: { sources?: Array<{ url?: string }> } };
    } | undefined
  )?.thumbnailViewModel;
  const sources = thumbView?.image?.sources;
  const thumbnail =
    sources && sources.length > 0 && sources[sources.length - 1]?.url
      ? sources[sources.length - 1].url!
      : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return {
    videoId,
    title,
    channel,
    channelUrl,
    duration,
    durationSeconds,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnail,
    index: fallbackIndex,
  };
}

function collectVideosFromNode(
  node: unknown,
  videoMap: Map<string, VideoItem>,
  maxVideos: number
): number {
  let added = 0;

  const legacyRenderers = collectNodesByKey(node, 'playlistVideoRenderer');
  for (const renderer of legacyRenderers) {
    if (videoMap.size >= maxVideos) break;
    const parsed = parseRendererVideo(renderer, videoMap.size + 1);
    if (parsed && !videoMap.has(parsed.videoId)) {
      videoMap.set(parsed.videoId, parsed);
      added++;
    }
  }

  const lockups = collectNodesByKey(node, 'lockupViewModel');
  for (const lockup of lockups) {
    if (videoMap.size >= maxVideos) break;
    const parsed = parseLockupVideo(lockup, videoMap.size + 1);
    if (parsed && !videoMap.has(parsed.videoId)) {
      videoMap.set(parsed.videoId, parsed);
      added++;
    }
  }

  return added;
}

function extractContinuationToken(node: unknown): string | null {
  const continuations = collectNodesByKey(node, 'continuationItemRenderer');
  for (const item of continuations) {
    const endpoint = item.continuationEndpoint as
      | { continuationCommand?: { token?: string } }
      | undefined;
    const token = endpoint?.continuationCommand?.token;
    if (token) return token;
  }

  const commands = collectNodesByKey(node, 'continuationCommand');
  for (const cmd of commands) {
    const token = typeof cmd.token === 'string' ? cmd.token : '';
    const requestType = typeof cmd.request === 'string' ? cmd.request : '';
    if (token && (!requestType || requestType === 'CONTINUATION_REQUEST_TYPE_BROWSE')) {
      return token;
    }
  }
  return null;
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

async function fetchPlaylistViaRss(playlistId: string): Promise<PlaylistMetadata | null> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(playlistId)}`;
  const res = await fetch(feedUrl, { headers: DEFAULT_HEADERS });
  if (!res.ok) return null;
  const xml = await res.text();
  if (!xml.includes('<feed')) return null;

  const feedTitleMatch = xml.match(/<feed[\s\S]*?<title>([\s\S]*?)<\/title>/);
  const feedAuthorMatch = xml.match(/<feed[\s\S]*?<author>\s*<name>([\s\S]*?)<\/name>/);

  const entryMatches = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  const videos: VideoItem[] = [];

  entryMatches.forEach((entry, idx) => {
    const vidMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
    const authorMatch = entry.match(/<author>\s*<name>([\s\S]*?)<\/name>/);
    const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
    if (!vidMatch) return;

    const videoId = vidMatch[1].trim();
    videos.push({
      videoId,
      title: titleMatch ? decodeXmlEntities(titleMatch[1].trim()) : `Video ${videoId}`,
      channel: authorMatch ? decodeXmlEntities(authorMatch[1].trim()) : 'Unknown Channel',
      duration: '—',
      durationSeconds: 0,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      index: idx + 1,
      publishedAt: publishedMatch ? publishedMatch[1].trim().slice(0, 10) : undefined,
    });
  });

  if (videos.length === 0) return null;

  return {
    playlistId,
    sourceType: 'playlist',
    title: feedTitleMatch ? decodeXmlEntities(feedTitleMatch[1].trim()) : `Playlist ${playlistId}`,
    channel: feedAuthorMatch ? decodeXmlEntities(feedAuthorMatch[1].trim()) : 'YouTube Creator',
    playlistUrl: `https://www.youtube.com/playlist?list=${playlistId}`,
    videoCount: videos.length,
    totalDurationSeconds: 0,
    totalDurationFormatted: '0:00',
    extractedAt: new Date().toISOString(),
    extractionMethod: 'rss',
    warnings: [
      'Fetched via YouTube RSS fallback (max 15 recent videos, durations unavailable).',
    ],
    videos,
  };
}

export function extractPlaylistId(raw: string): string | null {
  const trimmed = raw.trim();
  if (/^(PL|UU|LL|FL|OLAK5uy_|RD)[A-Za-z0-9_-]{10,}$/.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    const listParam = parsed.searchParams.get('list');
    if (listParam && listParam.length >= 8) {
      return listParam;
    }
  } catch {
    // not a valid URL
  }
  return null;
}

export function extractVideoIdsFromText(raw: string): string[] {
  const ids: string[] = [];
  const seen = new Set<string>();
  const tokens = raw.split(/[\s,;]+/).map((t) => t.trim()).filter(Boolean);

  for (const token of tokens) {
    let vid: string | null = null;
    if (/^[A-Za-z0-9_-]{11}$/.test(token)) {
      vid = token;
    } else {
      try {
        const u = new URL(token);
        if (u.hostname.includes('youtu.be')) {
          const candidate = u.pathname.replace(/^\//, '').split('/')[0];
          if (/^[A-Za-z0-9_-]{11}$/.test(candidate)) vid = candidate;
        } else if (u.hostname.includes('youtube.com')) {
          const v = u.searchParams.get('v');
          if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) {
            vid = v;
          } else {
            const pathMatch = u.pathname.match(/\/(shorts|live|embed|v)\/([A-Za-z0-9_-]{11})/);
            if (pathMatch) vid = pathMatch[2];
          }
        }
      } catch {
        // ignore invalid URL token
      }
    }

    if (vid && !seen.has(vid)) {
      seen.add(vid);
      ids.push(vid);
    }
  }
  return ids;
}

export function canonicalizeYouTubeVideoUrl(raw: string): string | null {
  const ids = extractVideoIdsFromText(raw);
  if (ids.length === 0) return null;
  return `https://www.youtube.com/watch?v=${ids[0]}`;
}

export interface ExtractionOptions {
  maxVideos?: number;
  preferVideo?: boolean;
  signal?: AbortSignal;
  onProgress?: (info: {
    loadedCount: number;
    expectedCount?: number;
    page: number;
    message: string;
  }) => void;
}

const DEFAULT_MAX_VIDEOS = 2500;
const HARD_MAX_VIDEOS = 5000;
const MAX_CONTINUATION_PAGES = 60;
const FETCH_TIMEOUT_MS = 15000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(
  url: string,
  init: RequestInit = {},
  retries = 2,
  externalSignal?: AbortSignal
): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (externalSignal?.aborted) {
      throw new Error('Extraction cancelled.');
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    const onExternalAbort = () => controller.abort();
    externalSignal?.addEventListener('abort', onExternalAbort, { once: true });

    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
      });
      clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);

      if (response.status === 429 || response.status >= 500) {
        if (attempt < retries) {
          await sleep(600 * (attempt + 1));
          continue;
        }
      }
      return response;
    } catch (err) {
      clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
      lastError = err;
      if (externalSignal?.aborted) {
        throw new Error('Extraction cancelled.');
      }
      if (attempt < retries) {
        await sleep(500 * (attempt + 1));
      }
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Network request failed.');
}

function parseExpectedVideoCount(initialData: unknown): number | undefined {
  const sidebarPrimary = findFirstNodeByKey(initialData, 'playlistSidebarPrimaryInfoRenderer');
  const stats = Array.isArray(sidebarPrimary?.stats) ? sidebarPrimary.stats : [];
  for (const stat of stats) {
    const txt = readText(stat);
    const match = txt.match(/([\d,]+)\s+videos?/i);
    if (match) {
      const n = parseInt(match[1].replace(/,/g, ''), 10);
      if (Number.isFinite(n) && n > 0) return n;
    }
  }

  const pageHeader = findFirstNodeByKey(initialData, 'pageHeaderViewModel');
  const metaRows = collectNodesByKey(pageHeader, 'metadataParts');
  const jsonText = JSON.stringify(metaRows);
  const match = jsonText.match(/([\d,]+)\s+videos?/i);
  if (match) {
    const n = parseInt(match[1].replace(/,/g, ''), 10);
    if (Number.isFinite(n) && n > 0) return n;
  }
  return undefined;
}

async function fetchSingleVideoMetadata(
  videoId: string,
  index: number,
  signal?: AbortSignal
): Promise<VideoItem> {
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  let title = `YouTube Video (${videoId})`;
  let channel = 'Unknown Channel';
  let channelUrl: string | undefined;
  let durationSeconds = 0;
  let duration = '—';

  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`;
    const oembedRes = await fetchWithRetry(oembedUrl, { headers: DEFAULT_HEADERS }, 1, signal);
    if (oembedRes.ok) {
      const data = (await oembedRes.json()) as {
        title?: string;
        author_name?: string;
        author_url?: string;
      };
      if (data.title) title = data.title;
      if (data.author_name) channel = data.author_name;
      if (data.author_url) channelUrl = data.author_url;
    }
  } catch {
    // ignore oembed failure
  }

  try {
    const watchRes = await fetchWithRetry(canonicalUrl, { headers: DEFAULT_HEADERS }, 1, signal);
    if (watchRes.ok) {
      const html = await watchRes.text();
      const lenMatch = html.match(/"lengthSeconds":\s*"?(\d+)"?/);
      const isoMatch = html.match(
        /<meta itemprop="duration" content="PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?"/
      );
      const approxMsMatch = html.match(/"approxDurationMs":\s*"?(\d+)"?/);
      const isoSecs = isoMatch
        ? (isoMatch[1] ? parseInt(isoMatch[1], 10) * 3600 : 0) +
          (isoMatch[2] ? parseInt(isoMatch[2], 10) * 60 : 0) +
          (isoMatch[3] ? parseInt(isoMatch[3], 10) : 0)
        : 0;
      const secs = lenMatch
        ? parseInt(lenMatch[1], 10)
        : isoSecs > 0
          ? isoSecs
          : approxMsMatch
            ? Math.round(parseInt(approxMsMatch[1], 10) / 1000)
            : 0;
      if (Number.isFinite(secs) && secs > 0) {
        durationSeconds = secs;
        duration = formatClockDuration(secs);
      }
    }
  } catch {
    // ignore watch page duration lookup failure
  }

  return {
    videoId,
    title,
    channel,
    channelUrl,
    duration,
    durationSeconds,
    url: canonicalUrl,
    thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    index,
  };
}

export async function extractPlaylistMetadata(
  playlistId: string,
  options: ExtractionOptions | number = {}
): Promise<PlaylistMetadata> {
  const opts: ExtractionOptions =
    typeof options === 'number' ? { maxVideos: options } : options;
  const maxVideos = Math.min(
    Math.max(1, opts.maxVideos ?? DEFAULT_MAX_VIDEOS),
    HARD_MAX_VIDEOS
  );

  opts.onProgress?.({
    loadedCount: 0,
    page: 0,
    message: 'Connecting to YouTube playlist...',
  });

  const playlistUrl = `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}&hl=en`;
  const res = await fetchWithRetry(playlistUrl, { headers: DEFAULT_HEADERS }, 2, opts.signal);

  if (!res.ok) {
    const rssFallback = await fetchPlaylistViaRss(playlistId);
    if (rssFallback) return rssFallback;
    throw new Error(`YouTube returned HTTP ${res.status} for playlist ${playlistId}.`);
  }

  const html = await res.text();
  const initialData = extractBalancedJson(html, [
    'var ytInitialData = ',
    'window["ytInitialData"] = ',
    'ytInitialData = ',
  ]);

  if (!initialData) {
    const rssFallback = await fetchPlaylistViaRss(playlistId);
    if (rssFallback) return rssFallback;
    throw new Error(
      'Unable to parse playlist data. Verify the playlist is Public or Unlisted (not Private).'
    );
  }

  const alerts = collectNodesByKey(initialData, 'alertRenderer');
  const alertText = alerts.map((a) => readText(a.text)).filter(Boolean).join(' ');

  const headerRenderer = findFirstNodeByKey(initialData, 'playlistHeaderRenderer');
  const pageHeaderViewModel = findFirstNodeByKey(initialData, 'pageHeaderViewModel');
  const metadataRenderer = findFirstNodeByKey(initialData, 'playlistMetadataRenderer');
  const microformatRenderer = findFirstNodeByKey(initialData, 'microformatDataRenderer');
  const videoOwnerRenderer = findFirstNodeByKey(initialData, 'videoOwnerRenderer');

  const pageHeaderTitle = (
    pageHeaderViewModel?.title as { dynamicTextViewModel?: { text?: { content?: string } } } | undefined
  )?.dynamicTextViewModel?.text?.content;

  const title =
    readText(headerRenderer?.title) ||
    (typeof pageHeaderTitle === 'string' ? pageHeaderTitle : '') ||
    (typeof metadataRenderer?.title === 'string' ? metadataRenderer.title : '') ||
    (typeof microformatRenderer?.title === 'string' ? microformatRenderer.title : '') ||
    `Playlist ${playlistId}`;

  const channel =
    readText(headerRenderer?.ownerText) ||
    readText(videoOwnerRenderer?.title) ||
    readText(headerRenderer?.subtitle) ||
    'YouTube Channel';

  let channelUrl: string | undefined;
  const ownerRuns = (
    (headerRenderer?.ownerText || videoOwnerRenderer?.title) as {
      runs?: Array<{
        navigationEndpoint?: { commandMetadata?: { webCommandMetadata?: { url?: string } } };
      }>;
    } | undefined
  )?.runs;
  const rawOwnerPath = ownerRuns?.[0]?.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url;
  if (rawOwnerPath) {
    channelUrl = rawOwnerPath.startsWith('http')
      ? rawOwnerPath
      : `https://www.youtube.com${rawOwnerPath}`;
  }

  const description =
    readText(headerRenderer?.descriptionText) ||
    (typeof microformatRenderer?.description === 'string' ? microformatRenderer.description : '') ||
    undefined;

  const expectedVideoCount = parseExpectedVideoCount(initialData);
  const videoMap = new Map<string, VideoItem>();
  collectVideosFromNode(initialData, videoMap, maxVideos);

  opts.onProgress?.({
    loadedCount: videoMap.size,
    expectedCount: expectedVideoCount,
    page: 1,
    message: `Loaded ${videoMap.size}${expectedVideoCount ? ` of ~${expectedVideoCount}` : ''} videos (page 1)...`,
  });

  // Follow InnerTube continuation tokens for large playlists (650 - 5000+ videos)
  const apiKeyMatch = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/);
  const clientVersionMatch = html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/);
  let continuationToken = extractContinuationToken(initialData);
  const seenTokens = new Set<string>();
  let pages = 1;
  let paginationInterrupted = false;

  while (
    continuationToken &&
    !seenTokens.has(continuationToken) &&
    apiKeyMatch &&
    videoMap.size < maxVideos &&
    pages < MAX_CONTINUATION_PAGES
  ) {
    if (opts.signal?.aborted) {
      paginationInterrupted = true;
      break;
    }
    seenTokens.add(continuationToken);
    pages++;

    try {
      const browseRes = await fetchWithRetry(
        `https://www.youtube.com/youtubei/v1/browse?key=${encodeURIComponent(apiKeyMatch[1])}`,
        {
          method: 'POST',
          headers: {
            ...DEFAULT_HEADERS,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            context: {
              client: {
                clientName: 'WEB',
                clientVersion: clientVersionMatch ? clientVersionMatch[1] : '2.20241101.00.00',
                hl: 'en',
                gl: 'US',
              },
            },
            continuation: continuationToken,
          }),
        },
        2,
        opts.signal
      );

      if (!browseRes.ok) {
        paginationInterrupted = true;
        break;
      }
      const browseJson = await browseRes.json();
      const added = collectVideosFromNode(browseJson, videoMap, maxVideos);
      if (added === 0) break;

      opts.onProgress?.({
        loadedCount: videoMap.size,
        expectedCount: expectedVideoCount,
        page: pages,
        message: `Loaded ${videoMap.size}${expectedVideoCount ? ` of ~${expectedVideoCount}` : ''} videos (page ${pages})...`,
      });

      continuationToken = extractContinuationToken(browseJson);
      // Small throttle between pages to avoid YouTube rate-limiting on huge playlists
      if (continuationToken && videoMap.size < maxVideos) {
        await sleep(120);
      }
    } catch {
      paginationInterrupted = true;
      break;
    }
  }

  const videos = Array.from(videoMap.values());
  if (videos.length === 0) {
    const rssFallback = await fetchPlaylistViaRss(playlistId);
    if (rssFallback) return rssFallback;
    throw new Error(
      alertText || 'No videos found in this playlist. Make sure it is Public or Unlisted and contains videos.'
    );
  }

  const totalDurationSeconds = videos.reduce((acc, v) => acc + v.durationSeconds, 0);
  const warnings: string[] = [];
  if (alertText) warnings.push(alertText);
  if (paginationInterrupted) {
    warnings.push(
      `Pagination stopped early after loading ${videos.length} videos due to network interruption or cancellation.`
    );
  } else if (continuationToken && videoMap.size >= maxVideos) {
    warnings.push(
      `Playlist reached the current extraction cap (${maxVideos} videos). Increase the limit if you need more.`
    );
  } else if (continuationToken && pages >= MAX_CONTINUATION_PAGES) {
    warnings.push(`Stopped after ${MAX_CONTINUATION_PAGES} pages (${videos.length} videos).`);
  }

  return {
    playlistId,
    sourceType: 'playlist',
    title,
    channel,
    channelUrl,
    description,
    playlistUrl,
    videoCount: videos.length,
    expectedVideoCount,
    totalDurationSeconds,
    totalDurationFormatted: formatDurationSeconds(totalDurationSeconds),
    extractedAt: new Date().toISOString(),
    extractionMethod: 'ytInitialData',
    warnings: warnings.length > 0 ? warnings : undefined,
    videos,
  };
}

export async function extractYouTubeInput(
  rawInput: string,
  options: ExtractionOptions | number = {}
): Promise<PlaylistMetadata> {
  const opts: ExtractionOptions =
    typeof options === 'number' ? { maxVideos: options } : options;
  const maxVideos = Math.min(
    Math.max(1, opts.maxVideos ?? DEFAULT_MAX_VIDEOS),
    HARD_MAX_VIDEOS
  );

  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Please paste a YouTube playlist URL, playlist ID, or video URLs.');
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 1 && !opts.preferVideo) {
    const playlistId = extractPlaylistId(lines[0]);
    if (playlistId) {
      return extractPlaylistMetadata(playlistId, opts);
    }
  }

  const videoIds = extractVideoIdsFromText(trimmed);
  if (videoIds.length === 0) {
    throw new Error(
      'No valid YouTube playlist or video URLs detected. Paste a URL like https://www.youtube.com/playlist?list=... or https://www.youtube.com/watch?v=...'
    );
  }

  const batchCap = Math.min(maxVideos, 1000);
  const limitedIds = videoIds.slice(0, batchCap);
  const videos: VideoItem[] = [];
  const concurrency = 8;

  for (let i = 0; i < limitedIds.length; i += concurrency) {
    if (opts.signal?.aborted) break;
    const chunk = limitedIds.slice(i, i + concurrency);
    const resolved = await Promise.all(
      chunk.map((vid, offset) => fetchSingleVideoMetadata(vid, i + offset + 1, opts.signal))
    );
    videos.push(...resolved);
    opts.onProgress?.({
      loadedCount: videos.length,
      expectedCount: limitedIds.length,
      page: Math.floor(i / concurrency) + 1,
      message: `Resolved ${videos.length} of ${limitedIds.length} pasted videos...`,
    });
  }

  const totalDurationSeconds = videos.reduce((acc, v) => acc + v.durationSeconds, 0);
  const isSingle = videos.length === 1;
  const warnings: string[] = [];
  if (videoIds.length > batchCap) {
    warnings.push(`Batch truncated at ${batchCap} unique URLs.`);
  }

  return {
    playlistId: isSingle ? videos[0].videoId : `batch-${Date.now()}`,
    sourceType: isSingle ? 'video' : 'batch',
    title: isSingle ? videos[0].title : `Custom Video Batch (${videos.length} videos)`,
    channel: isSingle ? videos[0].channel : 'Mixed Channels',
    playlistUrl: isSingle ? videos[0].url : '',
    videoCount: videos.length,
    expectedVideoCount: limitedIds.length,
    totalDurationSeconds,
    totalDurationFormatted: formatDurationSeconds(totalDurationSeconds),
    extractedAt: new Date().toISOString(),
    extractionMethod: 'oembed',
    warnings: warnings.length > 0 ? warnings : undefined,
    videos,
  };
}
