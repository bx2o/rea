/**
 * Playlist discovery via the InnerTube search API.
 *
 * Modern YouTube search returns playlist hits as `lockupViewModel` nodes
 * (not the legacy `playlistRenderer`), so this walks for `contentId` values
 * beginning with `PL` and pulls the title, channel and item count from the
 * lockup metadata rows.
 *
 * Usage:
 *   node scripts/discover-playlists.mjs "<query>" [--max 15] [--out FILE]
 */
import fs from 'node:fs';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const WEB_KEY = 'AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8';
const CLIENT_VERSION = '2.20240726.00.00';

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const flag = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i === -1 ? d : args[i + 1];
};
const query = positional[0];
if (!query) {
  console.error('usage: node scripts/discover-playlists.mjs "<query>" [--max N] [--out FILE]');
  process.exit(2);
}
const maxResults = Number(flag('max', '15'));
const out = flag('out', null);

async function search(pageToken) {
  const body = {
    context: {
      client: { clientName: 'WEB', clientVersion: CLIENT_VERSION, hl: 'en', gl: 'US' },
    },
    query,
  };
  if (pageToken) body.continuation = pageToken;
  const res = await fetch('https://www.youtube.com/youtubei/v1/search?key=' + WEB_KEY, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': UA,
      'Accept-Language': 'en-US,en;q=0.9',
      'X-Youtube-Client-Name': '1',
      'X-Youtube-Client-Version': CLIENT_VERSION,
      Origin: 'https://www.youtube.com',
      Referer: 'https://www.youtube.com/',
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`innertube search HTTP ${res.status}`);
  return res.json();
}

function textOf(node) {
  if (!node) return '';
  if (typeof node.content === 'string') return node.content;
  if (typeof node.simpleText === 'string') return node.simpleText;
  if (Array.isArray(node.runs)) return node.runs.map((r) => r.text ?? '').join('');
  return '';
}

function extractLockups(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) return node.forEach((n) => extractLockups(n, out));
  const lv = node.lockupViewModel;
  if (lv?.contentId && String(lv.contentId).startsWith('PL')) {
    const meta = lv.metadata?.lockupMetadataViewModel ?? {};
    const title = textOf(meta.title);
    const rows = meta.metadata?.contentMetadataViewModel?.metadataRows ?? [];
    const parts = [];
    let channel = '';
    for (const row of rows) {
      for (const p of row.metadataParts ?? []) {
        const t = textOf(p.text);
        if (!t) continue;
        if (p.text?.commandRuns?.some((c) => c.onTap?.innertubeCommand?.commandMetadata?.webCommandMetadata?.apiUrl?.includes('/channel/'))) {
          channel = t;
        } else {
          parts.push(t);
        }
      }
    }
    const countText = parts.find((p) => /\d[\d,]*\s+videos?$/i.test(p.trim())) ?? '';
    const videoCount = Number((countText.match(/[\d,]+/)?.[0] ?? '0').replace(/,/g, ''));
    out.push({
      playlistId: lv.contentId,
      title,
      channel,
      videoCount,
      countText,
      url: `https://www.youtube.com/playlist?list=${lv.contentId}`,
    });
  }
  for (const v of Object.values(node)) extractLockups(v, out);
}

function findContinuation(node) {
  let token = null;
  (function walk(n) {
    if (token || !n || typeof n !== 'object') return;
    if (Array.isArray(n)) return n.forEach(walk);
    if (n.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token) {
      token = n.continuationItemRenderer.continuationEndpoint.continuationCommand.token;
      return;
    }
    if (n.nextContinuationData?.continuation) {
      token = n.nextContinuationData.continuation;
      return;
    }
    for (const v of Object.values(n)) walk(v);
  })(node);
  return token;
}

const results = [];
const seen = new Set();
let token = null;
let pages = 0;
while (pages < 3 && results.length < maxResults) {
  let json;
  try {
    json = await search(token);
  } catch (e) {
    if (results.length === 0) {
      console.error(String(e.message));
      process.exit(1);
    }
    break;
  }
  pages++;
  const pageItems = [];
  extractLockups(json, pageItems);
  for (const r of pageItems) {
    if (!seen.has(r.playlistId)) {
      seen.add(r.playlistId);
      results.push(r);
    }
  }
  token = findContinuation(json);
  if (!token) break;
}
const final = results.slice(0, maxResults);
const payload = { query, discoveredAt: new Date().toISOString(), pages, results: final };
if (out) {
  fs.writeFileSync(out, JSON.stringify(payload, null, 2));
  console.error(`wrote ${out} (${final.length} candidates over ${pages} page(s))`);
} else {
  process.stdout.write(JSON.stringify(payload, null, 2));
}
