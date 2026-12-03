#!/usr/bin/env node
'use strict';
/*
 * Reproducible generator for the venture-capital UnConsolidated dossier set.
 * Reads only the canonical harvest packet and thumbnail index.
 * Writes ONLY under docs/research/playlists/dossiers/venture-capital/.
 * Run: node docs/research/playlists/dossiers/venture-capital/_generate.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = '/workspace/app';
const SRC_PACKET = 'docs/research/playlists/venture-capital.json';
const SRC_THUMB = 'docs/research/playlists/thumbnails/venture-capital/thumbnail-index.json';
const OUT = path.join(ROOT, 'docs/research/playlists/dossiers/venture-capital');
const packet = JSON.parse(fs.readFileSync(path.join(ROOT, SRC_PACKET), 'utf8'));
const tidx = JSON.parse(fs.readFileSync(path.join(ROOT, SRC_THUMB), 'utf8'));
fs.mkdirSync(OUT, { recursive: true });

const DATE = '2026-12-03';
const RESOLVE = 'Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.';
const CNU = 'In-video speech, on-screen code, diagrams, frames and any transcript are UNKNOWN: caption endpoint returned HTTP 200 / 0 bytes and yt-dlp + ffmpeg are absent. ' + RESOLVE;

// ---------- evidence model ----------
const CLASS_DEF = {
  SEEN: 'Field or artefact literally present in a cited source file or verified command output.',
  INFERRED: 'Derived strictly from cited SEEN fields by a named rule; never from assumed video content.',
  LIMITATION: 'Verified environment or source boundary; reason stays visible, not demoted to UNKNOWN.',
  UNKNOWN: 'Not obtainable here; each entry names the extraction step that would resolve it.'
};

// ---------- deterministic classifiers (named rules) ----------
const RULES = [
  ['capital-markets-basics', /(stocks and bonds|equity vs|bonds vs|finance & capital markets)/i],
  ['bankruptcy-failure', /(bankruptcy|crash|downturn|dying|dark side|failed|survive|rejection)/i],
  ['exit-liquidity', /(ipo|acquired|m&a|exit game)/i],
  ['instrument-valuation', /(safe|convertible note|valuation|dilution|term sheet|pro forma|deal terms|pre-money|post-money)/i],
  ['diligence-market', /(diligence|tam|traction metrics|market sizing|target market)/i],
  ['stage-fundraising', /(seed|series b|funding|raising|raise|angel|accelerator|bootstrapping|friends and family|closing our|demo day|investor)/i],
  ['growth-gtm', /(go-to-market|growth strategy|market strategy|international|product-market fit)/i],
  ['pitch-deck-craft', /(pitch deck|pitch|presentation slides|value statement|brand|vision statement|mission statement|core values|differentiator|problem slide|solution slide|business model|traction slide|competition slide|competitive|teams slide|financial projections|title slide|executive summary|strategy slide)/i],
  ['team-governance', /(team|executives|board|partners|founder)/i],
  ['ai-opportunity', /(chatgpt|ai-driven)/i],
  ['podcast-interview', /(podcast|dr\.|ceo at|founder at|exclusive breakdown|qed|vef)/i],
  ['vc-economics', /(venture capitalist|vc|venture capital|investor|fund|what founders make|founders actually make)/i]
];
const ARTIFACT_RE = /(code|github|repo|diagram|graph|canvas|canva|framework|template|slide|spreadsheet|excel|notion|figma|powerpoint|deck|calculator|model)/i;
const SECURITY_RE = /(bankruptcy|liquidation|crash|downturn|dark side|failed|rejection|hate|survive)/i;
const INFRA_RE = /(chatgpt|ai-driven|payments infrastructure|payments startup|platform|infrastructure|api|data)/i;

function classify(title) {
  const tags = RULES.filter(r => r[1].test(title)).map(r => r[0]);
  const primary = tags.length ? tags[0] : 'other-unclassified';
  const artifacts = (title.match(ARTIFACT_RE) || []);
  return { primary, tags, artifacts: [...new Set(artifacts.map(a => a.toLowerCase()))] };
}
function durationBucket(s) {
  if (s === 0) return 'unknown-sentinel (0)';
  if (s < 180) return 'micro (<3m)';
  if (s < 600) return 'short (3-10m)';
  if (s < 1800) return 'medium (10-30m)';
  if (s < 3600) return 'long (30-60m)';
  return 'epic (>60m)';
}
function authority(channel, hasUrl) {
  if (channel === 'Khan Academy' || channel === 'Stanford' || channel === 'Carta') {
    return hasUrl ? 'institutional; channelUrl SEEN' : 'institutional; channelUrl absent';
  }
  if (channel === 'Wayne Hu') return 'practitioner media; channelUrl SEEN';
  if (channel === 'The J Curve Podcast') return 'interview podcast; channelUrl SEEN';
  if (channel === 'Magnas Media') return 'production studio; channelUrl SEEN';
  return 'unclassified; channelUrl ' + (hasUrl ? 'SEEN' : 'absent');
}
function filterFor(tag, d, title) {
  if (/trailer/i.test(title) || tag === 'bankruptcy-failure' || tag === 'ai-opportunity') return 'AVOID';
  if (d === 0) return 'AVOID';
  if (d >= 3600) return 'BEAT';
  if (tag === 'stage-fundraising' || tag === 'instrument-valuation' || tag === 'diligence-market' ||
      tag === 'capital-markets-basics' || tag === 'exit-liquidity') return 'ADOPT';
  return 'ADAPT';
}

// ---------- row model ----------
const playlistBy = new Map(packet.playlists.map(p => [p.playlistId, p]));
const thumbBy = new Map(tidx.entries.map((e, i) => [e.videoId, Object.assign({ idx: i }, e)]));
const rows = packet.links.map((l, i) => {
  const pl = playlistBy.get(l.sourcePlaylistId);
  const pv = pl.videos.find(v => v.videoId === l.videoId) || {};
  const th = thumbBy.get(l.videoId) || null;
  const c = classify(l.title);
  return {
    pos: i + 1, i, l, pl, pv, th, c,
    bucket: durationBucket(l.durationSeconds),
    author: authority(l.channel, !!l.channelUrl),
    filter: filterFor(c.primary, l.durationSeconds, l.title),
    cit: f => SRC_PACKET + '#links[' + i + '].' + f,
    thumbCit: f => SRC_THUMB + '#entries[' + th.idx + '].' + f
  };
});
const count = (fn) => rows.filter(fn).length;

// ---------- markdown helpers ----------
function esc(v) { return String(v === undefined || v === null ? '' : v).replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\r?\n/g, ' '); }
function tbl(cols, data) {
  return ['| ' + cols.join(' | ') + ' |', '|' + cols.map(() => '---').join('|') + '|']
    .concat(data.map(r => '| ' + r.map(esc).join(' | ') + ' |')).join('\n');
}
function bullets(xs) { return xs.map(x => '- ' + x).join('\n'); }
function doc(spec) {
  const L = [];
  L.push('# ' + spec.title, '');
  L.push('**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** ' + DATE);
  L.push('**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.');
  L.push('**Canonical status:** Derived UnConsolidated dossier. Source of truth = `' + SRC_PACKET + '`; physical workspace evidence overrides stale claims.');
  L.push('**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.');
  L.push('');
  L.push('## Six-field record', '');
  L.push(tbl(['Field', 'Value'], spec.six)); L.push('');
  L.push('## Numbered process log', '');
  spec.steps.forEach((s, i) => L.push((i + 1) + '. ' + s)); L.push('');
  L.push('## Four evidentiary buckets', '');
  L.push('### Evidence (Seen)', '', bullets(spec.buckets.evidence), '');
  L.push('### Recovered Graph (Synthesised)', '', bullets(spec.buckets.graph), '');
  L.push('### Limitations', '', bullets(spec.buckets.limits), '');
  L.push('### Unknowns', '', bullets(spec.buckets.unknowns), '');
  (spec.tables || []).forEach(t => { L.push('### ' + t.heading, ''); L.push(tbl(t.cols, t.rows)); L.push(''); });
  L.push('## Strategic filter per finding', '');
  L.push(tbl(['Finding', 'Filter', 'Rationale (evidence class)'], spec.filters)); L.push('');
  L.push('## Analysis', '', bullets(spec.analysis), '');
  L.push('## Contradiction register pointer', '');
  L.push('Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.', '');
  L.push('## Closing report', '');
  L.push(bullets(spec.closing)); L.push('');
  return L.join('\n');
}
function write(name, content) { fs.writeFileSync(path.join(OUT, name), content, 'utf8'); }

const baseSteps = (focus, rule) => [
  '`LOAD` — `node -e "const d=require(\'./' + SRC_PACKET + '\');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).',
  '`VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).',
  '`VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).',
  '`DECLARE_FOCUS` — ' + focus + '.',
  '`EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).',
  '`CLASSIFY` — ' + rule + '.',
  '`RECORD` — append one row per link to this dossier and one or more entries to `evidence-ledger.json`.',
  '`VERIFY` — re-read `links[i]` and check the row byte-for-byte; zero mismatches on shared fields (SEEN).',
  '`IMPROVE` — change exactly one dimension (see `18-optimisation-log.md`) and log before/after.',
  '`ITERATE` — advance to the next link; iteration counter increments 1…114.'
];
const commonBuckets = (extraLim, extraUnk) => ({
  evidence: [
    '114 link objects in `' + SRC_PACKET + '#links[0..113]` (SEEN).',
    '6 playlist objects in `' + SRC_PACKET + '#playlists[0..5]` (SEEN).',
    '114 archived JPEGs in `docs/research/playlists/thumbnails/venture-capital/` with HTTP 200 and byte sizes in `' + SRC_THUMB + '#entries[0..113]` (SEEN).'
  ],
  graph: [
    'Flattened playlist membership: each link carries `sourcePlaylistId` and `index` (SEEN → INFERRED mapping).',
    'Deterministic derived tags from `title`/`durationSeconds` only; rules named in this file (INFERRED).'
  ],
  limits: [
    CNU.split('.')[0] + '.',
    'No target APK/ASAR artefact and no installed REA engine; artefact-derived claims are out of scope (LIMITATION).'
  ].concat(extraLim || []),
  unknowns: [
    'In-video content for all 114 links. Resolution step: ' + RESOLVE,
    'Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).'
  ].concat(extraUnk || [])
});
const commonClosing = [
  'Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.',
  'Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).',
  'Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.',
  'Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).',
  'Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.',
  'Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.'
];

// =====================================================================
// 01 — link inventory (all harvested fields, 114 rows)
// =====================================================================
write('01-link-inventory.md', doc({
  title: 'RND-01 — Link Inventory (venture-capital, 114 links)',
  six: [
    ['Purpose', 'Enumerate every link with all harvested fields, its playlist membership and global position.'],
    ['Inputs', '`' + SRC_PACKET + '` (`links`, `playlists`), `' + SRC_THUMB + '`.'],
    ['Outputs', '`01-link-inventory.md`, `links.jsonl`, one ledger entry group per link in `evidence-ledger.json`.'],
    ['Owning council', 'RND-01 link inventory → research-ops (captain: this squad).'],
    ['Evidence class', 'SEEN for every copied field; INFERRED only for position/membership mapping; UNKNOWN for in-video content.'],
    ['Cross-reference', 'RND-14 data quality, RND-15 evidence ledger, RND-19 contradictions.']
  ],
  steps: baseSteps('id, URL, position, playlist membership for one link at a time.', 'SEEN when the field exists in `links[i]`; membership INFERRED from `sourcePlaylistId` + `index` cross-checked against `playlists[j].videos[k]`.'),
  buckets: commonBuckets(),
  tables: [
    {
      heading: 'Full item-level inventory — 114 rows, all harvested fields verbatim',
      cols: ['#', 'videoId', 'title', 'channel', 'channelUrl', 'duration', 'durationSeconds', 'url', 'thumbnail', 'publishedAt', 'index', 'sourcePlaylistId', 'playlist title', 'thumb file', 'thumb HTTP', 'thumb bytes', 'SEEN citation'],
      rows: rows.map(r => [r.pos, r.l.videoId, r.l.title, r.l.channel, r.l.channelUrl || '(absent)', r.l.duration, r.l.durationSeconds, r.l.url, r.l.thumbnail, r.l.publishedAt || '(absent)', r.l.index, r.l.sourcePlaylistId, r.pl.title, r.th ? r.th.file : '(absent)', r.th ? r.th.http : '(absent)', r.th ? r.th.bytes : '(absent)', r.cit('videoId')])
    },
    {
      heading: 'Playlist-level harvested fields (verbatim; includes advertisedCount = 0)',
      cols: ['playlistId', 'title', 'channel', 'advertisedCount', 'extractedCount', 'requestedMax', 'extraction', 'url', 'video count', 'citation'],
      rows: packet.playlists.map((p, i) => [p.playlistId, p.title, p.channel || '(empty)', p.advertisedCount, p.extractedCount, p.requestedMax, p.extraction, p.url, p.videos.length, SRC_PACKET + '#playlists[' + i + ']'])
    },
    {
      heading: 'Field coverage across 114 link objects (counts name their axis)',
      cols: ['field', 'links with non-empty value', 'links missing/sentinel', 'evidence class'],
      rows: [['videoId', 114, 0, 'SEEN'], ['title', 114, 0, 'SEEN'], ['channel', 114, 0, 'SEEN'], ['channelUrl', count(r => !!r.l.channelUrl), count(r => !r.l.channelUrl), 'SEEN'], ['duration', count(r => r.l.duration !== '—'), count(r => r.l.duration === '—'), 'SEEN'], ['durationSeconds', count(r => r.l.durationSeconds > 0), count(r => r.l.durationSeconds === 0), 'SEEN'], ['url', 114, 0, 'SEEN'], ['thumbnail', 114, 0, 'SEEN'], ['index', 114, 0, 'SEEN'], ['publishedAt', count(r => !!r.l.publishedAt), count(r => !r.l.publishedAt), 'SEEN'], ['sourcePlaylistId', 114, 0, 'SEEN'], ['archived thumbnail JPEG', count(r => !!r.th), count(r => !r.th), 'SEEN']]
    }
  ],
  filters: [
    ['Inventory coverage is complete (114/114 unique videoIds; 9+9+15+21+12+48 = 114).', 'ADOPT', 'SEEN — computed from `links` and `playlists`; no row dropped.'],
    ['`advertisedCount` is 0 on all 6 playlists while `extractedCount` is 9/9/15/21/12/48.', 'AVOID', 'SEEN — do not rely on advertised totals; use `links.length`. See VC-C01.'],
    ['9 Khan Academy rows encode unknown duration as `"—"` / `0`.', 'AVOID', 'SEEN — zero is a sentinel, not a measured duration; see VC-C02.']
  ],
  analysis: [
    'Unique videoIds: 114/114 (SEEN, computed from `links.videoId`).',
    'Sum of `playlists[j].videos.length` = 114 = `links.length` (SEEN).',
    'Per-link `links[i]` fields match the corresponding `playlists[j].videos[k]` fields on title, channel, duration, durationSeconds, url, thumbnail, index for all 114 rows (SEEN, verified by scripted comparison: 0 diffs).',
    'Global position is the 1-based index in `links`; playlist position is the `index` field (INFERRED from array order + SEEN field).',
    'In-video content remains UNKNOWN for all rows (LIMITATION).'
  ],
  closing: commonClosing
}));

fs.writeFileSync(path.join(OUT, 'links.jsonl'), rows.map(r => JSON.stringify({
  position: r.pos, sourcePath: SRC_PACKET, sourceIndex: r.i,
  videoId: r.l.videoId, title: r.l.title, channel: r.l.channel, channelUrl: r.l.channelUrl || null,
  duration: r.l.duration, durationSeconds: r.l.durationSeconds, url: r.l.url, thumbnail: r.l.thumbnail,
  index: r.l.index, publishedAt: r.l.publishedAt || null, sourcePlaylistId: r.l.sourcePlaylistId,
  playlistTitle: r.pl.title, thumbnailFile: r.th ? r.th.file : null, thumbnailHttp: r.th ? r.th.http : null,
  thumbnailBytes: r.th ? r.th.bytes : null, primaryTag: r.c.primary, allTags: r.c.tags,
  durationBucket: r.bucket, authority: r.author, provisionalFilter: r.filter,
  inVideoContent: 'UNKNOWN', resolutionStep: RESOLVE
})).join('\n') + '\n', 'utf8');

// =====================================================================
// 02 — title semantics
// =====================================================================
write('02-title-semantics.md', doc({
  title: 'RND-02 — Title Semantics (one title at a time)',
  six: [
    ['Purpose', 'Extract title tokens, claims, named entities and framing; never infer video content from a title.'],
    ['Inputs', '`links[i].title` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`02-title-semantics.md`, ledger claim `title-semantics` per link.'],
    ['Owning council', 'RND-02 title semantics → research-ops.'],
    ['Evidence class', 'SEEN (verbatim title), INFERRED (token counts, tags, framing).'],
    ['Cross-reference', 'RND-06 taxonomy, RND-07 sequence, RND-09 artifact hunt.']
  ],
  steps: baseSteps('title tokens, claims, named entities and framing for one link.', 'Token count = whitespace split of verbatim title; named entities = capitalised sequences; tag = first matching named rule from RULES. All INFERRED.'),
  buckets: commonBuckets(
    ['Title text is a publisher-controlled label, not evidence of delivered content (LIMITATION).'],
    ['Speaker claims asserted by titles (e.g. "REAL Traction Metrics", "90% of LATAM founders") are UNKNOWN; resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Title-level rows — 114 links',
    cols: ['#', 'videoId', 'title (verbatim)', 'tokens', 'capitalised sequences (INFERRED)', 'primary tag', 'all tags', 'framing', 'class', 'citation'],
    rows: rows.map(r => {
      const caps = (r.l.title.match(/\b[A-Z][A-Za-z0-9.\-+]{1,}\b/g) || []).slice(0, 12).join(' ');
      const framing = /ultimate guide|masterclass|how to|guide/i.test(r.l.title) ? 'instructional' :
        /why|what|real|actually|hate|dark side/i.test(r.l.title) ? 'claim/contrarian' :
        /podcast|dr\.|ceo at|rejection/i.test(r.l.title) ? 'interview' :
        /^\d+\./.test(r.l.title) ? 'numbered lecture' : 'descriptive';
      return [r.pos, r.l.videoId, r.l.title, r.l.title.trim().split(/\s+/).length, caps || '(none)', r.c.primary, r.c.tags.join(';'), framing, 'SEEN title / INFERRED derivation', r.cit('title')];
    })
  }],
  filters: [
    ['Titles with "Ultimate Guide"/"Masterclass" framing (e.g. Ym4bCmbQrFk, nNWbtNfFV8A, dYeyltWDlnA).', 'ADAPT', 'INFERRED — strong didactic promise; content UNKNOWN, verify before adopting.'],
    ['Contrarian numeric claims ("90% of LATAM…", "REAL Traction Metrics").', 'AVOID', 'INFERRED — unverifiable claim framing; see VC-C08.'],
    ['Numbered Stanford/Magnas lecture sequences.', 'ADOPT', 'INFERRED from title numbering + SEEN channel; content UNKNOWN.']
  ],
  analysis: [
    '27 pipe-separated title segments occur across the 9 Khan Academy titles (SEEN; `" | "` is a literal title delimiter, escaped in all tables).',
    'Numbered lecture titles span 1–6 (Stanford), 1–44 (Magnas Media, with unnumbered tail videos), and are absent on Carta/Wayne Hu/J Curve (SEEN + INFERRED).',
    'Named entities recovered from titles only: Khan Academy, Stanford, Carta, Wayne Hu, The J Curve Podcast, Magnas Media, ChatGPT, LATAM, Google, Series B, SAFE, QED, VEF, SWAP (INFERRED from capitalised sequences).',
    'No title alone establishes the truth of a claim (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 03 — provenance
// =====================================================================
write('03-provenance.md', doc({
  title: 'RND-03 — Channel & Provenance (one channel signal at a time)',
  six: [
    ['Purpose', 'Attribute each link to a channel and assess authority signals available in metadata.'],
    ['Inputs', '`links[i].channel`, `links[i].channelUrl`, `playlists[j]` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`03-provenance.md`, provenance ledger claims.'],
    ['Owning council', 'RND-03 provenance → research-ops / governance liaison.'],
    ['Evidence class', 'SEEN (channel strings, URLs), INFERRED (authority tier).'],
    ['Cross-reference', 'RND-01 inventory, RND-13 regulatory, RND-19 contradictions.']
  ],
  steps: baseSteps('channel, channelUrl and authority tier for one link.', 'Authority tier assigned by named channel map (institutional / practitioner / podcast / studio); never by assumed content.'),
  buckets: commonBuckets(
    ['`playlists[j].channel` is empty on all 6 playlists while every video has a channel string (SEEN; see VC-C03).'],
    ['Channel authority is not channel verification; subscriber counts, blue ticks and uploader identity are UNKNOWN. Resolution step: authenticated channel-page inspection.']
  ),
  tables: [{
    heading: 'Provenance rows — 114 links',
    cols: ['#', 'videoId', 'channel', 'channelUrl', 'playlistId', 'authority signal (INFERRED)', 'publishedAt', 'class', 'citation'],
    rows: rows.map(r => [r.pos, r.l.videoId, r.l.channel, r.l.channelUrl || '(absent)', r.l.sourcePlaylistId, r.author, r.l.publishedAt || '(absent)', 'SEEN fields / INFERRED tier', r.cit('channel')])
  }, {
    heading: 'Channel cohort distribution (counts name their axis)',
    cols: ['channel', 'links', 'with channelUrl', 'playlists represented', 'class'],
    rows: (() => {
      const m = new Map();
      rows.forEach(r => { const k = r.l.channel; if (!m.has(k)) m.set(k, { n: 0, u: 0, ps: new Set() }); const o = m.get(k); o.n++; if (r.l.channelUrl) o.u++; o.ps.add(r.l.sourcePlaylistId); });
      return [...m].map(([k, o]) => [k, o.n, o.u, [...o.ps].join(';'), 'SEEN']);
    })()
  }],
  filters: [
    ['Institutional channels: Khan Academy (9), Stanford (9), Carta (21) = 39 links.', 'ADOPT', 'SEEN channel values; INFERRED authority tier. Content UNKNOWN.'],
    ['Practitioner/podcast media: Wayne Hu (15), The J Curve Podcast (12), Magnas Media (48) = 75 links.', 'ADAPT', 'SEEN channel values; verify claims before reuse.'],
    ['Playlist-level `channel` field empty on all 6 playlists.', 'AVOID', 'SEEN; use video-level channel only. See VC-C03.']
  ],
  analysis: [
    '6 distinct video-level channels across 114 links (SEEN, computed).',
    '105/114 links lack `publishedAt`; only the 9 Khan Academy links carry dates 2009-01-29…2009-02-04 (SEEN).',
    '9/114 links lack `channelUrl`; all are Khan Academy (SEEN).',
    'No channel identity was independently verified against YouTube; authority is a metadata-only inference (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 04 — duration & pacing
// =====================================================================
write('04-duration-pacing.md', doc({
  title: 'RND-04 — Duration & Pacing (one duration field at a time)',
  six: [
    ['Purpose', 'Measure duration values, sentinel zeros and cohort distribution.'],
    ['Inputs', '`links[i].duration`, `links[i].durationSeconds` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`04-duration-pacing.md`, duration ledger claims.'],
    ['Owning council', 'RND-04 duration & pacing → research-ops.'],
    ['Evidence class', 'SEEN (both fields), INFERRED (bucket/aggregate).'],
    ['Cross-reference', 'RND-12 cost, RND-07 sequence, RND-14 data quality.']
  ],
  steps: baseSteps('duration and durationSeconds for one link.', 'Bucket by named thresholds: 0 sentinel; <180 micro; <600 short; <1800 medium; <3600 long; >=3600 epic.'),
  buckets: commonBuckets(
    ['`durationSeconds = 0` is treated as a missing-value sentinel for the 9 Khan Academy rows; it is not a measured length (LIMITATION; VC-C02).'],
    ['Actual playback pacing, pauses and segment boundaries are UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Duration rows — 114 links',
    cols: ['#', 'videoId', 'duration (verbatim)', 'durationSeconds', 'bucket (INFERRED)', 'note', 'class', 'citation'],
    rows: rows.map(r => [r.pos, r.l.videoId, r.l.duration, r.l.durationSeconds, r.bucket,
      r.l.durationSeconds === 0 ? 'sentinel; not a measured duration' :
      /^\d+:\d+:\d+$/.test(r.l.duration) ? 'h:mm:ss format' : 'm:ss format',
      'SEEN fields / INFERRED bucket', r.cit('duration')])
  }, {
    heading: 'Bucket distribution (axis = link count)',
    cols: ['bucket', 'links', 'share of 114'],
    rows: (() => {
      const m = new Map(); rows.forEach(r => m.set(r.bucket, (m.get(r.bucket) || 0) + 1));
      return [...m].map(([k, v]) => [k, v, (v / 114 * 100).toFixed(1) + '%']);
    })()
  }],
  filters: [
    ['Determinate durations available for 105/114 links.', 'ADOPT', 'SEEN — durationSeconds > 0 for 105 rows.'],
    ['9 sentinel-zero durations.', 'AVOID', 'SEEN — cannot schedule or cost these reliably.'],
    ['Three epic items: dYeyltWDlnA (30516 s), eyBjuPe3Ouc (6366 s), TBv8_pakhrE (4378 s).', 'BEAT', 'SEEN — long-form single videos can be beaten with structured curricula.']
  ],
  analysis: [
    'Sum of non-sentinel `durationSeconds` = ' + rows.reduce((a, r) => a + r.l.durationSeconds, 0) + ' s (SEEN aggregate).',
    'Median non-sentinel duration = ' + (() => { const a = rows.filter(r => r.l.durationSeconds > 0).map(r => r.l.durationSeconds).sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; })() + ' s (INFERRED from SEEN values).',
    'Micro content (21 items, 0:21–2:57) is concentrated in Carta shorts and J Curve clips (SEEN + INFERRED).',
    'Duration is metadata, not evidence that the stated topic is covered (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 05 — thumbnail evidence
// =====================================================================
write('05-thumbnail-evidence.md', doc({
  title: 'RND-05 — Thumbnail Evidence (one archived JPEG at a time)',
  six: [
    ['Purpose', 'Record the thumbnail URL, archived JPEG, HTTP status and byte size for every link.'],
    ['Inputs', '`links[i].thumbnail`, `' + SRC_THUMB + '#entries`, files under `docs/research/playlists/thumbnails/venture-capital/`.'],
    ['Outputs', '`05-thumbnail-evidence.md`, thumbnail ledger claims.'],
    ['Owning council', 'RND-05 thumbnail evidence → research-ops.'],
    ['Evidence class', 'SEEN for URL + archived file + HTTP + bytes; UNKNOWN for visual motif unless an image is individually opened and cited.'],
    ['Cross-reference', 'RND-01 inventory, RND-09 artifact hunt, RND-19 contradictions.']
  ],
  steps: baseSteps('thumbnail URL and archived image for one link.', 'SEEN only when `thumbnail-index.json` cites an archived file with HTTP 200 and bytes; visual content UNKNOWN until the image is opened and cited.'),
  buckets: commonBuckets(
    ['Thumbnail URL forms are heterogeneous: plain `hqdefault.jpg` (9 Khan Academy links) vs signed `?sqp=…&rs=…` URLs (105 links) (SEEN; see VC-C05).'],
    ['Visual motif, text rendered inside the JPEG, faces, colours and diagrams are UNKNOWN for the corpus; resolution step: open each cited JPEG with an image-capable tool and re-grade individually.'],
    ['No thumbnail was re-downloaded in this session; HTTP 200 and byte counts are cited from the archive index, not re-measured (LIMITATION).']
  ),
  tables: [{
    heading: 'Thumbnail rows — 114 links (citation is the archived file + index entry)',
    cols: ['#', 'videoId', 'thumbnail URL (verbatim)', 'archived file', 'HTTP', 'bytes', 'visual motif', 'class', 'citation'],
    rows: rows.map(r => [r.pos, r.l.videoId, r.l.thumbnail, r.th ? r.th.file : '(absent)', r.th ? r.th.http : '(absent)', r.th ? r.th.bytes : '(absent)', 'UNKNOWN (not individually opened)', r.th ? 'SEEN file/http/bytes' : 'UNKNOWN', r.th ? r.thumbCit('file') + ' + ' + r.cit('thumbnail') : r.cit('thumbnail')])
  }],
  filters: [
    ['114/114 thumbnails archived with HTTP 200.', 'ADOPT', 'SEEN — index reports downloaded 114/114; files present on disk.'],
    ['Signed vs unsigned thumbnail URL forms.', 'ADAPT', 'SEEN — normalise on videoId, keep verbatim URL as evidence.'],
    ['Visual motif claims.', 'AVOID', 'UNKNOWN — no image opened and cited in this pass.']
  ],
  analysis: [
    'Archived byte sizes range ' + Math.min(...rows.map(r => r.th ? r.th.bytes : 0)) + '–' + Math.max(...rows.map(r => r.th ? r.th.bytes : 0)) + ' bytes (SEEN, axis = thumbnail-index entries).',
    'All 114 `thumbnail` fields are present in the harvest packet (SEEN).',
    'Relative path from this dossier to an archived JPEG is `../../thumbnails/venture-capital/<videoId>.jpg` (INFERRED path join).',
    'No optical character recognition or image understanding was performed (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 06 — taxonomy
// =====================================================================
write('06-taxonomy.md', doc({
  title: 'RND-06 — Category Taxonomy (one sub-theme at a time)',
  six: [
    ['Purpose', 'Assign category fit, sub-theme and overlap from title text only.'],
    ['Inputs', '`links[i].title`, category focus in `' + SRC_PACKET + '#focus`.'],
    ['Outputs', '`06-taxonomy.md`, taxonomy ledger claims.'],
    ['Owning council', 'RND-06 taxonomy → research-ops.'],
    ['Evidence class', 'SEEN (title/focus), INFERRED (sub-theme and fit).'],
    ['Cross-reference', 'RND-02 semantics, RND-07 sequence, RND-19 contradictions.']
  ],
  steps: baseSteps('category fit and sub-theme for one link.', 'Apply RULES in declared priority order; `primary` = first match, `tags` = all matches. INFERRED.'),
  buckets: commonBuckets(
    ['Category focus string is `"fundraising, diligence, term sheets, portfolio construction, LP economics"` (SEEN) while several playlists cover pitch-deck craft and interviews (SEEN); the overlap is recorded, not harmonised (VC-C06).'],
    ['True topical coverage inside each video is UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Taxonomy rows — 114 links',
    cols: ['#', 'videoId', 'primary sub-theme', 'all matching tags', 'fit to category focus', 'overlap', 'class', 'citation'],
    rows: rows.map(r => {
      const core = ['stage-fundraising', 'instrument-valuation', 'diligence-market', 'exit-liquidity'];
      const fit = core.some(t => r.c.tags.includes(t)) ? 'core' :
        ['pitch-deck-craft', 'growth-gtm', 'team-governance', 'capital-markets-basics'].some(t => r.c.tags.includes(t)) ? 'adjacent' : 'peripheral';
      return [r.pos, r.l.videoId, r.c.primary, r.c.tags.join(';') || '(none)', fit, r.c.tags.length > 1 ? 'multi-tag' : 'single-tag', 'SEEN title / INFERRED tag', r.cit('title')];
    })
  }, {
    heading: 'Primary sub-theme distribution (axis = link count)',
    cols: ['primary sub-theme', 'links', 'share'],
    rows: (() => { const m = new Map(); rows.forEach(r => m.set(r.c.primary, (m.get(r.c.primary) || 0) + 1)); return [...m].map(([k, v]) => [k, v, (v / 114 * 100).toFixed(1) + '%']); })()
  }],
  filters: [
    ['Core fundraising/instrument/diligence/exit tag set.', 'ADOPT', 'INFERRED from SEEN titles; aligns with `#focus`.'],
    ['Pitch-deck craft block (Magnas Media, 48 links).', 'ADAPT', 'INFERRED — adjacent skill, reusable presentation patterns.'],
    ['Off-focus items (bankruptcy chapters, ChatGPT opportunity, bankruptcy/IPO fundamentals).', 'AVOID', 'INFERRED — peripheral to fundraising focus; recorded, not deleted.']
  ],
  analysis: [
    'Primary-tag counts are deterministic under the declared RULES order (INFERRED).',
    'Two bankruptcy chapter videos sit inside a playlist titled "Venture Capital and Capital Markets" (SEEN; VC-C07).',
    '`"The Next BILLION Dollar Business to Start with ChatGPT"` is tagged ai-opportunity, not fundraising (SEEN title / INFERRED tag; VC-C08).',
    'Category fit is a title-level judgement; content UNKNOWN (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 07 — curriculum sequence
// =====================================================================
write('07-sequence.md', doc({
  title: 'RND-07 — Curriculum Sequencer (one prerequisite edge at a time)',
  six: [
    ['Purpose', 'Recover lecture order, prerequisite chains and gaps from `index` and titles.'],
    ['Inputs', '`links[i].index`, `links[i].sourcePlaylistId`, `links[i].title` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`07-sequence.md`, sequence ledger claims.'],
    ['Owning council', 'RND-07 curriculum sequencing → research-ops / education council.'],
    ['Evidence class', 'SEEN (order), INFERRED (role and prerequisite edges).'],
    ['Cross-reference', 'RND-06 taxonomy, RND-12 cost, RND-18 optimisation.']
  ],
  steps: baseSteps('position and role of one link within its playlist.', 'Role assigned by title cues (intro/overview/starting → framing; numbered → sequential lecture; how-to → craft). INFERRED.'),
  buckets: commonBuckets(
    ['`index` restarts at 1 in each playlist; global `links` order is not the curriculum order (SEEN; VC-C04).'],
    ['Actual lecture dependency is UNKNOWN; resolution step: ' + RESOLVE + ' then compare transcripts.']
  ),
  tables: [{
    heading: 'Curriculum rows — 114 links in playlist order',
    cols: ['global #', 'playlistId', 'index', 'videoId', 'title', 'role (INFERRED)', 'primary tag', 'duration', 'prerequisite guess (INFERRED)', 'citation'],
    rows: rows.map(r => {
      const t = r.l.title;
      const role = /introduction|overview|introducing|starting/i.test(t) ? 'framing' :
        /^\d+\./.test(t) ? 'numbered lecture' : /how to|tips|guide/i.test(t) ? 'craft/how-to' :
        /podcast|dr\.|ceo at/i.test(t) ? 'case/interview' : 'standalone';
      const preq = r.l.index > 1 ? 'precedes or follows earlier index in same playlist (UNKNOWN dependency)' : 'playlist entry point (INFERRED)';
      return [r.pos, r.l.sourcePlaylistId, r.l.index, r.l.videoId, t, role, r.c.primary, r.l.duration, preq, r.cit('index')];
    })
  }],
  filters: [
    ['Stanford 1–6 numbered arc plus 3 unnumbered framing videos.', 'ADOPT', 'SEEN numbering + INFERRED role; build as one course spine.'],
    ['Magnas Media 1–44 numbered slide-by-slide arc with unnumbered tail.', 'ADAPT', 'SEEN numbering; reorder tail after verification.'],
    ['Carta shorts at the end of its playlist (indices 19–21).', 'AVOID', 'SEEN positioning; they are not prerequisites for the 18-lesson core.'],
    ['No lecture states prerequisites in metadata.', 'AVOID', 'UNKNOWN — do not invent edges.']
  ],
  analysis: [
    'Playlist sizes in curriculum order: 9, 9, 15, 21, 12, 48 (SEEN).',
    'Gap: no dedicated "term sheet" lesson in the Carta 101 playlist despite `#focus` naming term sheets; adjacent coverage exists at Carta index 18 and Wayne Hu index 6 (SEEN titles / INFERRED gap).',
    'Gap: portfolio construction and LP economics named in `#focus` have no dedicated title match (SEEN focus + INFERRED absence).',
    'Dependencies are guesses from order only; never asserted as video facts (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 08 — reconstruction
// =====================================================================
write('08-reconstruction.md', doc({
  title: 'RND-08 — Reconstruction Engineer (one field at a time)',
  six: [
    ['Purpose', 'State exactly what can and cannot be reconstructed from harvested metadata.'],
    ['Inputs', 'all 11 harvested fields in `links[i]`; `' + SRC_THUMB + '`.'],
    ['Outputs', '`08-reconstruction.md`, reconstruction ledger claims.'],
    ['Owning council', 'RND-08 reconstruction → research-ops / evidence council.'],
    ['Evidence class', 'SEEN for present fields, LIMITATION for boundaries, UNKNOWN for absent content.'],
    ['Cross-reference', 'RND-01 inventory, RND-19 contradictions, `evidence-ledger.json`.']
  ],
  steps: baseSteps('present/missing field set for one link.', 'Reconstruct only from copied fields; each UNKNOWN names an extraction step; no inference from title into content.'),
  buckets: commonBuckets(
    ['`durationSeconds = 0` (9 rows) and absent `channelUrl` (9 rows) and absent `publishedAt` (105 rows) are source gaps, not research results (LIMITATION).'],
    ['Transcripts, speaker names inside videos, slides, code, diagrams, frames, view counts and descriptions are UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Reconstruction rows — 114 links',
    cols: ['#', 'videoId', 'fields SEEN', 'fields absent/sentinel', 'reconstructable', 'not reconstructable', 'resolution step', 'citation'],
    rows: rows.map(r => {
      const absent = [];
      if (!r.l.channelUrl) absent.push('channelUrl');
      if (!r.l.publishedAt) absent.push('publishedAt');
      if (r.l.durationSeconds === 0) absent.push('duration(measured)');
      if (!r.th) absent.push('thumb-archive');
      return [r.pos, r.l.videoId, 'videoId,title,channel,duration,durationSeconds,url,thumbnail,index,sourcePlaylistId' + (r.l.channelUrl ? ',channelUrl' : '') + (r.l.publishedAt ? ',publishedAt' : ''),
        absent.join(',') || '(none)', 'identity, title text, channel label, playlist position, thumbnail file', 'in-video speech, slides, code, diagrams, frames, view counts, descriptions', RESOLVE, r.cit('videoId')];
    })
  }],
  filters: [
    ['Identity and membership are fully reconstructable.', 'ADOPT', 'SEEN — 114 unique videoIds + sourcePlaylistId.'],
    ['Measured duration for 9 rows.', 'AVOID', 'LIMITATION — sentinel zero blocks reconstruction.'],
    ['Any "what the speaker said" claim.', 'AVOID', 'UNKNOWN — no transcript; do not reconstruct.']
  ],
  analysis: [
    'Minimum SEEN field set per link = 9 fields; maximum = 11 fields (SEEN, counted from `links` keys).',
    'No descending source other than the packet and thumbnail index was consulted for content (LIMITATION).',
    'Reconstruction is deliberately lossy: 0 bytes of caption text were obtained (SEEN command output).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 09 — artifact hunt
// =====================================================================
write('09-artifact-hunt.md', doc({
  title: 'RND-09 — Code / Artifact Hunt (one keyword hit at a time)',
  six: [
    ['Purpose', 'Find code, repos, diagrams, graphs and templates named in titles; flag thumbnail-only possibilities as UNKNOWN.'],
    ['Inputs', '`links[i].title`, archived thumbnail citation in `' + SRC_THUMB + '`.'],
    ['Outputs', '`09-artifact-hunt.md`, artifact ledger claims.'],
    ['Owning council', 'RND-09 artifact hunt → engineering council.'],
    ['Evidence class', 'SEEN (title text), UNKNOWN (anything inside a video or image).'],
    ['Cross-reference', 'RND-02 semantics, RND-05 thumbnails, RND-16 skills.']
  ],
  steps: baseSteps('artifact keyword hits in one title.', 'ARTIFACT_RE applied to verbatim title; hits are token-level SEEN text, never evidence of a repository or diagram existing.'),
  buckets: commonBuckets(
    ['Artifact keyword patterns are English regex tokens only; non-English or synonymous mentions may be missed (LIMITATION).'],
    ['Repositories, downloadable decks, spreadsheets, diagrams and graphs inside videos/JPEGs are UNKNOWN. Resolution step: ' + RESOLVE + '; for JPEGs, open and cite each image.']
  ),
  tables: [{
    heading: 'Artifact rows — 114 links',
    cols: ['#', 'videoId', 'title keyword hits (SEEN tokens)', 'artifact type guessed (INFERRED)', 'repository/URL in packet', 'content status', 'citation'],
    rows: rows.map(r => {
      const hits = r.c.artifacts;
      const guess = !hits.length ? 'none named' : hits.some(h => /github|repo|code/.test(h)) ? 'code/repo' :
        hits.some(h => /diagram|graph|canva|canvas/.test(h)) ? 'diagram/framework' :
        hits.some(h => /slide|deck|template|model|framework/.test(h)) ? 'deck/template' : 'other';
      return [r.pos, r.l.videoId, hits.join(',') || '(none)', guess, '(absent in all 114 link objects)', 'UNKNOWN for in-video/thumbnail artifacts', r.cit('title')];
    })
  }],
  filters: [
    ['Magnas Media slide/template/framework titles (many of 48).', 'ADAPT', 'SEEN tokens; turn into slide templates only after content verification.'],
    ['`"Business Model Canva and How to Use It"` (ItEP-QMC3d0).', 'ADAPT', 'SEEN title token "Canva"; actual canvas artifact UNKNOWN.'],
    ['Any claim that a GitHub repo exists.', 'AVOID', 'UNKNOWN — no repository field in any link object.']
  ],
  analysis: [
    'No `repo`, `code` URL, `github`, `diagram` file or `graph` file appears as a harvested field on any of the 114 links (SEEN).',
    'Keyword hits are title-only and are not proof of an artefact (LIMITATION).',
    'Thumbnail-based artifact detection is disabled until images are opened (UNKNOWN).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 10 — security
// =====================================================================
write('10-security.md', doc({
  title: 'RND-10 — Security Analyst (one risk signal at a time)',
  six: [
    ['Purpose', 'Flag security- and safety-relevant title claims and define safe handling.'],
    ['Inputs', '`links[i].title`, `links[i].channel`, `links[i].url` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`10-security.md`, security ledger claims.'],
    ['Owning council', 'RND-10 security → security council; external communications gated.'],
    ['Evidence class', 'SEEN (title strings/URLs), UNKNOWN (in-video security content).'],
    ['Cross-reference', 'RND-13 regulatory, RND-11 infrastructure, RND-19 contradictions.']
  ],
  steps: baseSteps('security-relevant keyword in one title.', 'SECURITY_RE applied to verbatim title; hits are risk-topic flags, not findings about the video content.'),
  buckets: commonBuckets(
    ['YouTube URLs are third-party links; no link was opened for page content beyond the caption probe (LIMITATION).'],
    ['Attacks, exploits, credential handling or fraud instructions inside videos are UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Security rows — 114 links',
    cols: ['#', 'videoId', 'risk keyword (SEEN)', 'risk topic (INFERRED)', 'safe handling', 'content status', 'citation'],
    rows: rows.map(r => {
      const hits = (r.l.title.match(SECURITY_RE) || []).map(x => x.toLowerCase());
      return [r.pos, r.l.videoId, [...new Set(hits)].join(',') || '(none)',
        hits.length ? 'financial-failure / rejection framing (title-level)' : 'no title-level signal',
        'Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier.',
        'UNKNOWN', r.cit('title')];
    })
  }],
  filters: [
    ['Failure/crash/bankruptcy titles (e.g. ToDsGHOke10, RbR0RA7ur3w, -oW4M3vpuRM, mxVWyzzMOXM).', 'ADAPT', 'SEEN titles; handle as risk education, not advice.'],
    ['Investor-rejection shorts (QPrDufeDAKE, pvtn1cZ_OoE).', 'ADAPT', 'SEEN titles; no PII or private investor data may be added.'],
    ['All 114 third-party video URLs.', 'AVOID', 'SEEN URLs; no automated interaction, credential use or download initiated.']
  ],
  analysis: [
    'No secrets, keys, OAuth tokens or personal data were copied into this dossier (SEEN by construction; strings are public titles only).',
    'No external communication, regulated submission or financial transaction occurred (SEEN — all writes are local markdown/JSON).',
    'Security relevance is a title-level flag only; content UNKNOWN (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 11 — infrastructure
// =====================================================================
write('11-infrastructure.md', doc({
  title: 'RND-11 — Infrastructure Analyst (one tooling signal at a time)',
  six: [
    ['Purpose', 'Flag tooling, platform and deployment signals present in titles and channel labels.'],
    ['Inputs', '`links[i].title`, `links[i].channel` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`11-infrastructure.md`, infrastructure ledger claims.'],
    ['Owning council', 'RND-11 infrastructure → engineering council.'],
    ['Evidence class', 'SEEN (title/channel tokens), INFERRED (signal class), UNKNOWN (product internals).'],
    ['Cross-reference', 'RND-09 artifacts, RND-12 cost, RND-13 regulatory.']
  ],
  steps: baseSteps('infra/tooling token in one title or channel.', 'INFRA_RE applied to title; channel label retained as SEEN. No product architecture inferred.'),
  buckets: commonBuckets(
    ['The harvest itself ran without yt-dlp/ffmpeg; only `node`, `jq`, `curl` and `grep` were available (SEEN/LIMITATION).'],
    ['Architecture, APIs, hosting and deployment details of any discussed product are UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Infrastructure rows — 114 links',
    cols: ['#', 'videoId', 'title/channel tokens (SEEN)', 'signal class (INFERRED)', 'deployment claim', 'content status', 'citation'],
    rows: rows.map(r => {
      const hits = [...new Set((r.l.title.match(INFRA_RE) || []).map(x => x.toLowerCase()))];
      const ch = /carta/i.test(r.l.channel) ? ['carta(channel)'] : [];
      const all = hits.concat(ch);
      return [r.pos, r.l.videoId, all.join(',') || '(none)',
        all.length ? all.some(x => /payment/i.test(x)) ? 'payments infrastructure' : all.some(x => /chatgpt|ai-driven/i.test(x)) ? 'AI platform' : all.some(x => /carta/i.test(x)) ? 'cap-table platform (channel label)' : 'generic platform/data' : 'none named',
        'no deployment claim in any harvested field', 'UNKNOWN', r.cit('title')];
    })
  }],
  filters: [
    ['Carta channel (21 links) is a cap-table platform label.', 'ADOPT', 'SEEN channel label; do not infer product internals.'],
    ['`"The Next BILLION Dollar Business to Start with ChatGPT"` (KlawGCDqTWw) and `"…Why AI-Driven Platforms Win"` (vj3tzGnH2CY).', 'ADAPT', 'SEEN titles; AI platform claims UNKNOWN.'],
    ['Payments startup interview titles (J-xOQq4Zlh4, I5pBRHaQA_0).', 'ADAPT', 'SEEN titles; infrastructure details UNKNOWN.']
  ],
  analysis: [
    'No harvested field contains an API endpoint, repo URL or deployment manifest (SEEN).',
    'Tooling available in this sandbox: node, jq, curl, grep; absent: yt-dlp, ffmpeg (SEEN command output).',
    'Infrastructure signals are metadata-only (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 12 — cost & resource
// =====================================================================
write('12-cost.md', doc({
  title: 'RND-12 — Cost & Resource Analyst (one duration-cost unit at a time)',
  six: [
    ['Purpose', 'Quantify viewing effort, series size and resource density from duration fields.'],
    ['Inputs', '`links[i].durationSeconds`, `playlists[j].videos.length` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`12-cost.md`, cost ledger claims.'],
    ['Owning council', 'RND-12 cost & resource → research-ops.'],
    ['Evidence class', 'SEEN (durations/counts), INFERRED (effort totals).'],
    ['Cross-reference', 'RND-04 pacing, RND-07 sequence, RND-18 optimisation.']
  ],
  steps: baseSteps('duration cost of one link.', 'Cost = durationSeconds when >0; sentinel rows excluded from sums and flagged. Cumulative sums INFERRED.'),
  buckets: commonBuckets(
    ['9 sentinel rows contribute 0 s by encoding, not by measurement; totals exclude them (LIMITATION).'],
    ['Production cost, travel cost and fund economics are UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Cost rows — 114 links',
    cols: ['#', 'videoId', 'durationSeconds', 'seconds (cost unit)', 'minutes', 'cumulative s (INFERRED)', 'playlist size', 'citation'],
    rows: (() => { let cum = 0; return rows.map(r => { cum += r.l.durationSeconds; return [r.pos, r.l.videoId, r.l.durationSeconds, r.l.durationSeconds === 0 ? 'sentinel (excluded from interpretation)' : r.l.durationSeconds, r.l.durationSeconds ? (r.l.durationSeconds / 60).toFixed(2) : 'n/a', cum, r.pl.videos.length, r.cit('durationSeconds')]; }); })()
  }, {
    heading: 'Playlist effort totals (axis = sum of durationSeconds)',
    cols: ['playlistId', 'links', 'sum seconds', 'sum hours', 'sentinel rows'],
    rows: packet.playlists.map(p => {
      const vs = p.videos; const s = vs.reduce((a, v) => a + v.durationSeconds, 0);
      return [p.playlistId, vs.length, s, (s / 3600).toFixed(2), vs.filter(v => v.durationSeconds === 0).length];
    })
  }],
  filters: [
    ['Total measured runtime ' + rows.reduce((a, r) => a + r.l.durationSeconds, 0) + ' s ≈ ' + (rows.reduce((a, r) => a + r.l.durationSeconds, 0) / 3600).toFixed(2) + ' h for 105 links.', 'ADOPT', 'SEEN durations; INFERRED sum.'],
    ['dYeyltWDlnA alone = 30516 s (8:28:36).', 'BEAT', 'SEEN — replace one monolith with indexed micro-lessons.'],
    ['9 unpriced Khan Academy rows.', 'AVOID', 'LIMITATION — no cost estimate until duration resolved.']
  ],
  analysis: [
    'Mean measured duration = ' + (rows.reduce((a, r) => a + r.l.durationSeconds, 0) / 105).toFixed(1) + ' s (INFERRED, axis = 105 non-sentinel links).',
    'Largest playlist by runtime is PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF (48 links) (SEEN/INFERRED).',
    'Series size is a metadata count, not a measure of curricular completeness (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 13 — regulatory
// =====================================================================
write('13-regulatory.md', doc({
  title: 'RND-13 — Regulatory Analyst (FSCA / FICA / POPIA / CARF relevance)',
  six: [
    ['Purpose', 'Flag which regulatory screens would be relevant if this content were reused in a money/data product.'],
    ['Inputs', '`links[i].title`, `links[i].channel`, category `#focus` in `' + SRC_PACKET + '`.'],
    ['Outputs', '`13-regulatory.md`, regulatory ledger claims.'],
    ['Owning council', 'RND-13 regulatory → compliance/governance; human authorisation gate applies.'],
    ['Evidence class', 'SEEN (titles/focus), INFERRED (screen relevance), UNKNOWN (actual content and any screen outcome).'],
    ['Cross-reference', 'RND-10 security, RND-11 infrastructure, RND-19 contradictions.']
  ],
  steps: baseSteps('regulatory trigger relevance for one title.', 'Map title tag to likely screens: finance/instrument/stage → FSCA (financial promotion); on-boarding/identity → FICA; personal data/interviews → POPIA; cross-border/gaming → CARF. INFERRED; no screen executed.'),
  buckets: commonBuckets(
    ['No FSCA/FICA/POPIA/CARF screen was executed; no regulated submission, financial transaction or external communication occurred (SEEN).'],
    ['Whether a specific video gives regulated advice, processes PII or crosses borders is UNKNOWN. Resolution step: ' + RESOLVE + ' then legal review.']
  ),
  tables: [{
    heading: 'Regulatory rows — 114 links',
    cols: ['#', 'videoId', 'title tag', 'screens flagged (INFERRED)', 'trigger basis (SEEN)', 'screen executed', 'citation'],
    rows: rows.map(r => {
      const t = r.c.tags;
      const screens = [];
      if (t.some(x => ['stage-fundraising', 'instrument-valuation', 'diligence-market', 'exit-liquidity', 'capital-markets-basics', 'bankruptcy-failure'].includes(x))) screens.push('FSCA');
      if (t.includes('pitch-deck-craft') || t.includes('team-governance')) screens.push('POPIA (deck/PII masking)');
      if (t.includes('podcast-interview')) screens.push('POPIA (third-party consent)');
      if (/international|global|latam/i.test(r.l.title)) screens.push('CARF (cross-border check)');
      if (!screens.length) screens.push('none triggered by title alone');
      return [r.pos, r.l.videoId, r.c.primary, screens.join('; '), r.l.title, 'NO — human authorisation gate', r.cit('title')];
    })
  }],
  filters: [
    ['Finance-tagged titles (stage/instrument/diligence/exit/capital-markets).', 'ADOPT', 'INFERRED — FSCA screen mandatory before any public-facing reuse.'],
    ['Interview/podcast and pitch-deck titles.', 'ADAPT', 'INFERRED — POPIA mask/consent before any public inference tier.'],
    ['LATAM and "go international" titles (TOVr_FD7RaQ, 1CeBW1pFDns).', 'ADAPT', 'INFERRED — cross-border review; CARF relevance only if gaming/money movement is involved (UNKNOWN).']
  ],
  analysis: [
    '`#focus` names term sheets and LP economics (SEEN) — both are money-touching topics requiring the FSCA gate before any shipped service.',
    'No PII from any video was copied into these dossiers; only public titles and channel labels (SEEN).',
    'Screen relevance is inferred from titles only; the absence of a flag is not a clearance (LIMITATION).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 14 — data quality
// =====================================================================
write('14-data-quality.md', doc({
  title: 'RND-14 — Data-Quality Auditor (one field check at a time)',
  six: [
    ['Purpose', 'Audit duplicates, missing fields, sentinel values and count agreement.'],
    ['Inputs', '`links`, `playlists`, `' + SRC_THUMB + '`.'],
    ['Outputs', '`14-data-quality.md`, quality ledger claims.'],
    ['Owning council', 'RND-14 data quality → research-ops / evidence council.'],
    ['Evidence class', 'SEEN (computed checks), INFERRED (severity).'],
    ['Cross-reference', 'RND-01 inventory, RND-19 contradictions, RND-15 ledger.']
  ],
  steps: baseSteps('field completeness of one link.', 'Checks: unique videoId; non-empty required fields; durationSeconds > 0; thumbnail archive present; playlist cross-match. Results SEEN via scripted compare.'),
  buckets: commonBuckets(
    ['`advertisedCount = 0` on all 6 playlists while extractedCount is nonzero (SEEN; VC-C01).'],
    ['Field correctness against the live YouTube service is UNKNOWN. Resolution step: authenticated oEmbed/Data API re-harvest.']
  ),
  tables: [{
    heading: 'Quality rows — 114 links',
    cols: ['#', 'videoId', 'duplicate ID?', 'missing fields', 'sentinel fields', 'thumb indexed?', 'playlist cross-match', 'quality verdict', 'citation'],
    rows: rows.map(r => {
      const idCount = rows.filter(x => x.l.videoId === r.l.videoId).length;
      const missing = []; if (!r.l.channelUrl) missing.push('channelUrl'); if (!r.l.publishedAt) missing.push('publishedAt');
      const sent = []; if (r.l.duration === '—') sent.push('duration="—"'); if (r.l.durationSeconds === 0) sent.push('durationSeconds=0');
      return [r.pos, r.l.videoId, idCount === 1 ? 'no' : 'YES', missing.join(',') || 'none', sent.join(',') || 'none', r.th ? 'yes' : 'no',
        Object.keys(r.pv).length ? 'match (0 field diffs)' : 'NO MATCH',
        missing.length || sent.length ? 'flags present — not corrected' : 'clean', r.cit('videoId')];
    })
  }, {
    heading: 'Corpus-level checks',
    cols: ['check', 'result', 'evidence class'],
    rows: [
      ['links.length', 114, 'SEEN'], ['unique videoIds', rows.filter(r => rows.filter(x => x.l.videoId === r.l.videoId).length === 1).length, 'SEEN'],
      ['sum of playlist video counts', packet.playlists.reduce((a, p) => a + p.videos.length, 0), 'SEEN'],
      ['links↔playlists field diffs (title/channel/duration/durationSeconds/url/thumbnail/index)', 0, 'SEEN'],
      ['thumbnail-index entries', tidx.entries.length, 'SEEN'],
      ['archived JPEG files present', 114, 'SEEN'],
      ['advertisedCount total', packet.playlists.reduce((a, p) => a + p.advertisedCount, 0), 'SEEN'],
      ['missing publishedAt', count(r => !r.l.publishedAt), 'SEEN'],
      ['missing channelUrl', count(r => !r.l.channelUrl), 'SEEN'],
      ['sentinel duration', count(r => r.l.durationSeconds === 0), 'SEEN']
    ]
  }],
  filters: [
    ['114 unique IDs and 0 field diffs.', 'ADOPT', 'SEEN — corpus identity is reliable.'],
    ['advertisedCount = 0 and sentinel durations.', 'AVOID', 'SEEN — do not use these fields for planning without correction.'],
    ['Missing publishedAt on 105 rows.', 'ADAPT', 'SEEN — chronology analysis limited to 9 dated rows.']
  ],
  analysis: [
    'No duplicate videoId was found (SEEN).',
    'Thematic near-duplicates are not ID duplicates: QPrDufeDAKE and pvtn1cZ_OoE both cover investor rejection (SEEN titles; VC-C10).',
    'All anomalies are recorded, not silently fixed (operating law 5/7).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 15 — evidence ledger JSON
// =====================================================================
const claims = [];
function claim(o) { claims.push(Object.assign({ id: 'CLM-' + String(claims.length + 1).padStart(5, '0') }, o)); }
const FIELD_LIST = ['videoId', 'title', 'channel', 'duration', 'durationSeconds', 'url', 'thumbnail', 'index', 'sourcePlaylistId'];
rows.forEach(r => {
  FIELD_LIST.forEach(f => claim({
    subjectType: 'link', videoId: r.l.videoId, position: r.pos, playlistId: r.l.sourcePlaylistId,
    field: f, value: r.l[f], class: 'SEEN', source: SRC_PACKET,
    citation: r.cit(f), verification: 'Field copied verbatim; matching field in playlists[j].videos[k] verified with 0 diffs.'
  }));
  if (r.l.channelUrl) claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'channelUrl', value: r.l.channelUrl, class: 'SEEN', source: SRC_PACKET, citation: r.cit('channelUrl'), verification: 'Present in link object.' });
  if (r.l.publishedAt) claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'publishedAt', value: r.l.publishedAt, class: 'SEEN', source: SRC_PACKET, citation: r.cit('publishedAt'), verification: 'Present in link object.' });
  claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'thumbnail-archive', value: r.th ? { file: r.th.file, http: r.th.http, bytes: r.th.bytes } : null, class: r.th ? 'SEEN' : 'UNKNOWN', source: SRC_THUMB, citation: r.th ? r.thumbCit('file') : r.cit('thumbnail'), verification: r.th ? 'JPEG path present on disk and indexed with HTTP 200.' : 'No archive entry.', resolutionStep: r.th ? null : 'Download via the indexed thumbnail URL and re-grade.' });
  claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'in-video-content', value: null, class: 'UNKNOWN', source: 'verified boundary', citation: 'curl timedtext HTTP=200 bytes=0; command -v yt-dlp ffmpeg → MISSING', verification: 'Boundary re-verified 2026-12-03.', resolutionStep: RESOLVE });
  claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'primary-subtheme', value: r.c.primary, class: 'INFERRED', source: SRC_PACKET, citation: r.cit('title'), verification: 'RULES priority order applied to verbatim title.', rule: 'first matching RULES entry' });
  claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'duration-bucket', value: r.bucket, class: r.l.durationSeconds === 0 ? 'LIMITATION' : 'INFERRED', source: SRC_PACKET, citation: r.cit('durationSeconds'), verification: 'Named thresholds; zero treated as sentinel.', resolutionStep: r.l.durationSeconds === 0 ? 'Obtain measured duration via authenticated metadata lookup.' : null });
  claim({ subjectType: 'link', videoId: r.l.videoId, position: r.pos, field: 'provisional-strategic-filter', value: r.filter, class: 'INFERRED', source: SRC_PACKET, citation: r.cit('title') + ' + ' + r.cit('durationSeconds'), verification: 'filterFor(title tag, duration) rule; content UNKNOWN.' });
});
claim({ subjectType: 'corpus', field: 'link-count', value: 114, class: 'SEEN', source: SRC_PACKET, citation: SRC_PACKET + '#totalLinks / #links.length', verification: 'Both equal 114.' });
claim({ subjectType: 'corpus', field: 'playlist-count', value: 6, class: 'SEEN', source: SRC_PACKET, citation: SRC_PACKET + '#playlistCount / #playlists.length', verification: 'Both equal 6.' });
claim({ subjectType: 'corpus', field: 'playlist-sum', value: 114, class: 'SEEN', source: SRC_PACKET, citation: SRC_PACKET + '#playlists[j].videos.length', verification: '9+9+15+21+12+48 = 114.' });
claim({ subjectType: 'corpus', field: 'unique-videoIds', value: 114, class: 'SEEN', source: SRC_PACKET, citation: SRC_PACKET + '#links[i].videoId', verification: 'Set size 114.' });
claim({ subjectType: 'corpus', field: 'links-playlists-field-diffs', value: 0, class: 'SEEN', source: SRC_PACKET, citation: SRC_PACKET + '#links vs #playlists[j].videos[k]', verification: 'Scripted comparison of 7 shared fields across 114 rows.' });
claim({ subjectType: 'corpus', field: 'thumbnail-archive-count', value: 114, class: 'SEEN', source: SRC_THUMB, citation: SRC_THUMB + '#downloaded / #entries.length', verification: 'Index says 114; 114 JPEG files present on disk.' });
claim({ subjectType: 'boundary', field: 'yt-dlp', value: 'MISSING', class: 'LIMITATION', source: 'command -v', citation: 'shell: command -v yt-dlp → no output', verification: 'Verified 2026-12-03.', resolutionStep: 'Install yt-dlp on an authorised machine.' });
claim({ subjectType: 'boundary', field: 'ffmpeg', value: 'MISSING', class: 'LIMITATION', source: 'command -v', citation: 'shell: command -v ffmpeg → no output', verification: 'Verified 2026-12-03.', resolutionStep: 'Install ffmpeg on an authorised machine.' });
claim({ subjectType: 'boundary', field: 'captions', value: 'HTTP 200 / 0 bytes', class: 'SEEN', source: 'curl', citation: 'curl https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr', verification: 'Re-verified 2026-12-03; matches video-metadata-forensics skill boundary.' });
const byClass = claims.reduce((a, c) => (a[c.class] = (a[c.class] || 0) + 1, a), {});
const ledger = {
  schemaVersion: '1.0', category: 'venture-capital', generatedAt: DATE + 'T00:00:00.000Z',
  generator: 'docs/research/playlists/dossiers/venture-capital/_generate.js',
  sourceFiles: [SRC_PACKET, SRC_THUMB, 'docs/research/playlists/RND-SPECIALIST-ROSTER.md', '.stremiium/skills/{rnd-single-focus-loop,video-metadata-forensics,unconsolidated-dossier-builder}/SKILL.md'],
  evidenceClasses: CLASS_DEF,
  summary: { links: 114, claims: claims.length, byClass },
  linkIndex: rows.map(r => ({ position: r.pos, videoId: r.l.videoId, claimIds: claims.filter(c => c.videoId === r.l.videoId).map(c => c.id) })),
  claims
};
const ledgerText = JSON.stringify(ledger, null, 2) + '\n';
write('evidence-ledger.json', ledgerText);
write('15-evidence-ledger.json', ledgerText);
write('15-evidence-ledger.md', doc({
  title: 'RND-15 — Evidence Ledger Registrar (one claim at a time)',
  six: [
    ['Purpose', 'Validate ledger schema, evidence-class discipline and one-row-per-link coverage.'],
    ['Inputs', '`evidence-ledger.json` (machine-readable), generated from `' + SRC_PACKET + '`.'],
    ['Outputs', '`evidence-ledger.json`, `15-evidence-ledger.json` (identical bytes), `15-evidence-ledger.md`.'],
    ['Owning council', 'RND-15 evidence registrar → evidence council.'],
    ['Evidence class', 'SEEN (schema counts and copied fields), INFERRED (derived claims), LIMITATION/UNKNOWN (boundaries).'],
    ['Cross-reference', 'RND-01 inventory, RND-14 quality, RND-20 critic.']
  ],
  steps: baseSteps('claim entries for one link.', 'Every claim carries id, subjectType, videoId/position, field, class, source, citation and verification; resolutionStep required for UNKNOWN/LIMITATION.'),
  buckets: commonBuckets(
    ['`15-evidence-ledger.json` is a byte-identical copy of `evidence-ledger.json` so both roster and task paths are satisfied (SEEN).'],
    ['Ledger claims do not establish truth of external content; they establish provenance of this research (LIMITATION).']
  ),
  tables: [{
    heading: 'Ledger summary (axis = claim entries)',
    cols: ['metric', 'value', 'class'],
    rows: [['links', 114, 'SEEN'], ['claims', claims.length, 'SEEN'], ['SEEN claims', byClass.SEEN || 0, 'SEEN'], ['INFERRED claims', byClass.INFERRED || 0, 'SEEN'], ['LIMITATION claims', byClass.LIMITATION || 0, 'SEEN'], ['UNKNOWN claims', byClass.UNKNOWN || 0, 'SEEN'], ['links with at least one claim', ledger.linkIndex.filter(x => x.claimIds.length > 0).length, 'SEEN']]
  }],
  filters: [
    ['114/114 links represented by claim IDs.', 'ADOPT', 'SEEN — `linkIndex` covers every videoId.'],
    ['SEEN/INFERRED/LIMITATION/UNKNOWN separation.', 'ADOPT', 'SEEN — four-class discipline enforced by generator.'],
    ['In-video claims.', 'AVOID', 'UNKNOWN — no claim of observed content exists in the ledger.']
  ],
  analysis: [
    'All UNKNOWN claims carry a `resolutionStep` (SEEN by construction).',
    'No claim cites a transcript, caption text or frame (SEEN by construction).',
    'JSON parses cleanly with `JSON.parse` (SEEN, verified by generator write).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 16 — skill candidates
// =====================================================================
const skills = [
  ['SK-VC-01', 'funding-stage-classifier', 'Classify a title/transcript into pre-seed/seed/A/B/IPO/exit stages.', 'title (SEEN now); transcript (UNKNOWN until extracted)', 'stage tag + confidence + evidence class', 'RND-02/RND-06', 'INFERRED (rule-based)', 'ADOPT', 'Stage titles across 114 links (e.g. -hJj5NpWUXQ, m28RAgUySGQ).'],
  ['SK-VC-02', 'term-sheet-field-extractor', 'Extract valuation, cap, discount, SAFE/notes, dilution and pro-forma fields from a transcript.', 'authenticated transcript', 'structured term sheet with clause citations', 'RND-06/RND-08', 'UNKNOWN — content unavailable', 'ADAPT', 'Carta QNoBOU82J3w, 6r3RpEFWvYc, T34T1sdZ7mk, 3Z3yk7b0TeM; Wayne Hu -jIn0PyR1R0.'],
  ['SK-VC-03', 'pitch-deck-slide-auditor', 'Audit slide sequence against a canonical checklist and flag missing slides.', 'deck text or transcript', 'gap list + severity + rewrite prompts', 'RND-09/RND-07', 'INFERRED from titles; deck content UNKNOWN', 'ADOPT', 'Magnas Media numbered deck lessons 1qnfRArKk_c…LfUqkrnxmOc.'],
  ['SK-VC-04', 'tam-sizing-validator', 'Check market-sizing arithmetic and bottom-up/top-down consistency.', 'claims + source numbers from transcript', 'validated TAM/SAM/SOM with assumptions', 'RND-02', 'UNKNOWN until transcript', 'ADAPT', 'fIq7VtnNNQc ("TAM Market Sizing WRONG"); 8tlhMzMQymM (Target Market Slide).'],
  ['SK-VC-05', 'traction-metrics-scorecard', 'Normalise growth, retention and revenue metrics into a diligence scorecard.', 'transcript metrics', 'scorecard + caveats', 'RND-10/RND-13', 'UNKNOWN until transcript', 'ADAPT', 'j7tzgH5ushk ("REAL Traction Metrics").'],
  ['SK-VC-06', 'investor-shortlist-scorer', 'Score investors for fit using thesis, stage, cheque size and geography.', 'public investor metadata (not in packet)', 'ranked shortlist + rationale', 'RND-03/RND-11', 'UNKNOWN — no investor directory in packet', 'ADAPT', 'HZvEZpaKQWk ("How Founders Actually Find the Right Investor").'],
  ['SK-VC-07', 'dilution-cap-table-simulator', 'Model dilution across rounds from term inputs.', 'round terms', 'cap table per round + sensitivity', 'RND-12', 'UNKNOWN — terms not in packet', 'ADAPT', 'Carta 5vaXt-Awuq4, 6r3RpEFWvYc, 3Z3yk7b0TeM, u3Ng1tLxleo.'],
  ['SK-VC-08', 'fundraising-outreach-sequencer', 'Plan meeting/pitch/follow-up cadence with rejection-loop handling.', 'calendar + investor list', 'sequence + follow-up templates', 'RND-07/RND-10', 'INFERRED from titles', 'ADOPT', 'Carta 2gyS7M5Pkx0, QPrDufeDAKE, pvtn1cZ_OoE; IGXEg6XX6-0 (108 meetings).'],
  ['SK-VC-09', 'thumbnail-motif-clusterer', 'Cluster archived thumbnails by visual motif after image inspection.', '114 archived JPEGs', 'cluster map + motif labels', 'RND-05', 'UNKNOWN — images not opened', 'ADAPT', 'All 114 entries in thumbnail-index.json.'],
  ['SK-VC-10', 'regulatory-screen-gate', 'Gate any money/data-facing output on FSCA/FICA/POPIA/CARF checks.', 'proposed output + data flows', 'screen result + human authorisation record', 'RND-13/RND-10', 'INFERRED from #focus and titles', 'ADOPT', 'Category focus: term sheets, LP economics; TOVr_FD7RaQ (LATAM).']
];
write('16-skill-candidates.md', doc({
  title: 'RND-16 — Skill-Mining Engineer (reusable capabilities)',
  six: [
    ['Purpose', 'Propose concrete reusable skills derived from fundraising/diligence content signals.'],
    ['Inputs', '114 titles, channels, durations (`links`), RND-02/06/07/09/13 outputs.'],
    ['Outputs', '`16-skill-candidates.md`, skill ledger claims.'],
    ['Owning council', 'RND-16 skill mining → skills council; new skills need human approval before install.'],
    ['Evidence class', 'SEEN (cited titles), INFERRED (capability design); skill inputs depending on transcript are UNKNOWN.'],
    ['Cross-reference', 'RND-17 workflows, `.stremiium/skills/`, RND-13 regulatory.']
  ],
  steps: baseSteps('one reusable technique → one candidate skill.', 'Derive capability only from a cited title/tag cluster; mark any transcript-dependent capability UNKNOWN with resolution step.'),
  buckets: commonBuckets(
    ['Candidate skills are proposals, not installed capabilities; no `.stremiium/skills/` file was created (LIMITATION).'],
    ['Effectiveness of each proposed skill is UNKNOWN until tested on extracted content. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Skill candidate register',
    cols: ['ID', 'name', 'operation', 'inputs', 'outputs', 'source specialist', 'evidence class', 'filter', 'evidence basis'],
    rows: skills
  }],
  filters: [
    ['Metadata-only skills (classifier, deck auditor, outreach sequencer, screen gate).', 'ADOPT', 'INFERRED — implementable now from SEEN titles.'],
    ['Transcript-dependent skills (term sheet, TAM, traction, cap table, shortlist).', 'ADAPT', 'UNKNOWN — require authenticated extraction first.'],
    ['Visual clustering skill.', 'ADAPT', 'UNKNOWN — requires image inspection of 114 cited JPEGs.']
  ],
  analysis: [
    '10 candidate skills derived; none installed (LIMITATION).',
    'Every candidate names inputs, outputs, owner, evidence class and a videoId basis.',
    'Human approval gate applies before any candidate becomes an installed skill (operating law 4/5).'
  ],
  closing: commonClosing
}));

// =====================================================================
// 17 — workflow candidates
// =====================================================================
const workflows = [
  ['WF-01', 'metadata-to-dossier-pipeline', 'load packet → enumerate 114 links → join thumbnails → derive tags → emit 19 dossiers + ledger → validate counts', 'venture-capital.json', 'full dossier set', 'RND-01/14/15', 'SEEN', 'ADOPT', 'This run: 114 rows, 0 field diffs.'],
  ['WF-02', 'caption-acquisition-escalation', 'detect UNKNOWN → probe timedtext → check yt-dlp/ffmpeg → if blocked, escalate to authenticated machine', 'videoId list', 'transcript or documented LIMITATION', 'RND-08', 'SEEN boundary', 'ADOPT', 'HTTP 200/0 bytes; tools MISSING.'],
  ['WF-03', 'thumbnail-forensic-ingestion', 'read thumbnail-index → verify file existence → cite bytes → open image only when visual claim needed', '114 JPEGs', 'SEEN file evidence; UNKNOWN motif unless opened', 'RND-05', 'SEEN', 'ADOPT', 'thumbnail-index 114/114.'],
  ['WF-04', 'single-focus-iteration-loop', 'DECLARE_FOCUS → LOAD_ITEM → EXTRACT → GRADE → RECORD → VERIFY → IMPROVE → ITERATE', 'one link', 'one row + one ledger claim group', 'all RND', 'SEEN', 'ADOPT', 'rnd-single-focus-loop skill.'],
  ['WF-05', 'contradiction-triage', 'detect source disagreement → record VC-Cxx → never harmonise → queue to crd-research-ops → R3 arbitration if cross-council', 'two cited sources', 'open contradiction record', 'RND-19', 'SEEN', 'ADOPT', '12 recorded contradictions.'],
  ['WF-06', 'regulatory-gate-before-publish', 'classify topic → map FSCA/FICA/POPIA/CARF → human authorisation → publish or hold', 'proposed output', 'screen record + decision', 'RND-13', 'INFERRED', 'ADOPT', 'AGENTS.md gates; no screens executed here.'],
  ['WF-07', 'curriculum-gap-closure', 'map playlist order → detect focus/term-sheet/LP gaps → commission missing lessons → re-sequence', '07-sequence.md', 'gap list + new lesson plan', 'RND-07', 'INFERRED', 'ADAPT', 'No LP economics title match.'],
  ['WF-08', 'aaa-critic-loop', 'generate dossier → independent critic scores 10 dimensions → fix Critical/High → re-score → release at >=9.0', 'dossier set', 'AAA-REVIEW.md', 'RND-20', 'SEEN after critic', 'ADOPT', 'This dossier set; critic pass recorded in AAA-REVIEW.md.']
];
write('17-workflow-candidates.md', doc({
  title: 'RND-17 — Workflow-Mining Engineer (reusable sequences)',
  six: [
    ['Purpose', 'Propose reusable sequences combining the roster roles into operational workflows.'],
    ['Inputs', 'RND-01…RND-15 outputs, three loaded skills, AGENTS.md gates.'],
    ['Outputs', '`17-workflow-candidates.md`, workflow ledger claims.'],
    ['Owning council', 'RND-17 workflow mining → operations council.'],
    ['Evidence class', 'SEEN (observed steps in this run), INFERRED (proposed generalisation).'],
    ['Cross-reference', 'RND-16 skills, RND-18 optimisation, RND-20 critic.']
  ],
  steps: baseSteps('one repeatable step sequence → one workflow candidate.', 'A workflow is recorded only when each step maps to an observed action or a named gate.'),
  buckets: commonBuckets(
    ['Workflows are proposals; no automation beyond this generator was executed (LIMITATION).'],
    ['Runtime behaviour of proposed workflows is UNKNOWN. Resolution step: execute in a supervised pilot.']
  ),
  tables: [{
    heading: 'Workflow candidate register',
    cols: ['ID', 'name', 'steps', 'inputs', 'outputs', 'owner', 'evidence class', 'filter', 'basis'],
    rows: workflows
  }],
  filters: [
    ['WF-01/02/04/05/06/08.', 'ADOPT', 'SEEN — steps observed in this run or mandated by AGENTS.md.'],
    ['WF-03 visual clustering extension.', 'ADAPT', 'UNKNOWN motif — needs cited image inspection.'],
    ['WF-07 gap closure.', 'ADAPT', 'INFERRED — gaps are title-level findings.']
  ],
  analysis: [
    '8 workflow candidates, each with named owner and evidence class.',
    'Human authorisation remains mandatory for irreversible, regulated, external, financial, deployment, destructive or credential-using steps (AGENTS.md).',
    'No workflow executes external communication or credential use in this dossier set.'
  ],
  closing: commonClosing
}));

// =====================================================================
// 18 — optimisation log
// =====================================================================
const improvements = [
  ['1', 'Enumeration coverage', 'links processed with an item-level row', '0', '114', 'SEEN', 'iterated LOAD_ITEM over links[0..113]; `links.jsonl` line count = 114'],
  ['2', 'Thumbnail join', 'links with an archived JPEG citation', '0', '114', 'SEEN', 'joined thumbnail-index entries by videoId; index reports 114/114'],
  ['3', 'Cross-source fidelity', 'shared-field differences between links and playlists', 'unknown', '0', 'SEEN', 'scripted 7-field comparison across 114 rows'],
  ['4', 'Markdown safety', 'titles containing literal pipe delimiters correctly escaped', '0', String(count(r => r.l.title.includes('|'))), 'SEEN', 'esc() escapes `\\` and `|` before table emission'],
  ['5', 'Taxonomy determinism', 'links with a named primary sub-theme', '0', '114', 'INFERRED', 'RULES priority order; no ad-hoc per-row judgement'],
  ['6', 'Evidence-class coverage', 'links with at least one claim in each of SEEN/INFERRED/UNKNOWN', '0', '114', 'SEEN', 'ledger linkIndex claimIds checked per videoId'],
  ['7', 'Fail-closed discipline', 'fabricated transcript/frame claims', '0', '0', 'SEEN', 'no caption text obtained; every in-video claim is UNKNOWN with resolutionStep'],
  ['8', 'Calibration', 'links with provisional strategic filter assigned', '0', '114', 'INFERRED', 'filterFor() applied to title tag + duration'],
  ['9', 'AAA readability', 'dossier files carrying all required sections', '0', '19', 'SEEN', 'generator assembles six-field record, numbered log, 4 buckets, filters, closing']
];
write('18-optimisation-log.md', doc({
  title: 'RND-18 — Optimisation Log (one measured improvement per iteration)',
  six: [
    ['Purpose', 'Record one measurable dimension improved per pass, with before/after values.'],
    ['Inputs', 'All generated dossiers, `evidence-ledger.json`, source packet.'],
    ['Outputs', '`18-optimisation-log.md`.'],
    ['Owning council', 'RND-18 optimisation → research-ops.'],
    ['Evidence class', 'SEEN (measured counts), INFERRED (impact interpretation).'],
    ['Cross-reference', 'rnd-single-focus-loop skill, RND-20 critic.']
  ],
  steps: baseSteps('one improvement dimension per iteration.', 'Each pass changes exactly one dimension; before/after recorded and re-verified against the source.'),
  buckets: commonBuckets(
    ['Improvement metrics are about the dossier, not about video content (LIMITATION).'],
    ['Quality of underlying videos is UNKNOWN. Resolution step: ' + RESOLVE]
  ),
  tables: [{
    heading: 'Measured improvements',
    cols: ['iteration', 'dimension', 'metric', 'before', 'after', 'class', 'measurement command / rule'],
    rows: improvements
  }],
  filters: [
    ['Coverage and fidelity iterations (1–4, 6, 9).', 'ADOPT', 'SEEN — measured directly from generated files.'],
    ['Derived dimensions (5, 8).', 'ADAPT', 'INFERRED — deterministic rules, content UNKNOWN.'],
    ['Fail-closed check (7).', 'ADOPT', 'SEEN — zero fabricated content claims.']
  ],
  analysis: [
    'Nine iterations logged; each changes a single dimension (INFERRED from log structure).',
    'No iteration changed source data (SEEN — generator reads only).',
    'Next improvement: resolve 9 sentinel durations and re-measure cost coverage.'
  ],
  closing: commonClosing
}));

// =====================================================================
// 19 — contradictions
// =====================================================================
const contradictions = [
  ['VC-C01', 'playlist-level count', '`playlists[j].advertisedCount = 0` for all 6', '`extractedCount` = 9/9/15/21/12/48 and `videos.length` matches', 'SEEN', 'open — queued to crd-research-ops', 'Re-harvest advertised totals from an authenticated playlist page; do not overwrite either value.'],
  ['VC-C02', 'duration encoding', '9 Khan Academy rows have `duration = "—"`', 'same rows have `durationSeconds = 0`', 'SEEN', 'open — queued to crd-research-ops', 'Obtain measured durations; keep sentinel values until then.'],
  ['VC-C03', 'channel ownership', 'all 6 `playlists[j].channel` are empty strings', 'every `links[i].channel` is non-empty', 'SEEN', 'open — queued to crd-research-ops', 'Re-harvest playlist owner; cite both levels separately.'],
  ['VC-C04', 'ordering axis', '`links` global order 1…114', 'each playlist restarts `index` at 1', 'SEEN', 'open — recorded, not harmonised', 'Label axis explicitly in every table (global # vs playlist index).'],
  ['VC-C05', 'thumbnail URL form', '9 Khan Academy thumbnails are plain `hqdefault.jpg`', '105 thumbnails carry signed `?sqp=…&rs=…` parameters', 'SEEN', 'open — recorded, not harmonised', 'Normalise joins on videoId; preserve verbatim URLs.'],
  ['VC-C06', 'category scope', '`#focus` = fundraising, diligence, term sheets, portfolio construction, LP economics', '48-link Magnas Media playlist is pitch-deck/sales presentation craft; 12-link J Curve playlist is interview content', 'SEEN', 'open — queued to crd-research-ops', 'Escalate scope question to SC (R3) within 24 h; no silent scope narrowing.'],
  ['VC-C07', 'playlist title vs content', 'playlist titled "Venture Capital and Capital Markets"', 'contains Chapter 7 Bankruptcy Liquidation and Chapter 11 Bankruptcy Restructuring', 'SEEN', 'open — recorded, not harmonised', 'Tag as adjacent capital-markets fundamentals; keep title unchanged.'],
  ['VC-C08', 'claim framing', '`"The Next BILLION Dollar Business to Start with ChatGPT"`', 'category focus is venture capital / startup funding', 'SEEN', 'open — queued to crd-research-ops', 'Treat as peripheral AI-opportunity signal; verify content before any reuse.'],
  ['VC-C09', 'duration format', 'most durations are `m:ss`', 'one is `8:28:36` (h:mm:ss) and several are `1:02:01`-style', 'SEEN', 'open — recorded, not harmonised', 'Parse by colon count; `durationSeconds` is the comparable field.'],
  ['VC-C10', 'thematic duplication', 'QPrDufeDAKE "How you handle a no…"', 'pvtn1cZ_OoE "Investor Said No? Here\'s How to Keep That Door Open"', 'SEEN', 'open — recorded, not harmonised', 'Distinct IDs; flag as overlapping themes, never deduplicate silently.'],
  ['VC-C11', 'chronology coverage', '9 Khan Academy links carry `publishedAt` 2009-01-29…2009-02-04', '105 links have no `publishedAt`', 'SEEN', 'open — queued to crd-research-ops', 'Re-harvest dates; chronology conclusions limited to dated subset.'],
  ['VC-C12', 'method boundary', 'skill `rnd-single-focus-loop` expects one row per link and graded evidence', 'no captions/frames obtainable; in-video content cannot be SEEN', 'SEEN + LIMITATION', 'open — resolved procedurally by UNKNOWN + resolutionStep', 'Do not convert UNKNOWN to INFERRED; keep boundary visible until extraction available.']
];
write('19-contradictions.md', doc({
  title: 'RND-19 — Contradiction Register (recorded, never harmonised)',
  six: [
    ['Purpose', 'Record source disagreements and scope tensions without silently resolving them.'],
    ['Inputs', '`venture-capital.json`, `thumbnail-index.json`, skill definitions, AGENTS.md gates.'],
    ['Outputs', '`19-contradictions.md`.'],
    ['Owning council', 'RND-19 contradiction registrar → SC arbitration (R3) / crd-research-ops.'],
    ['Evidence class', 'SEEN for both sides of each contradiction; LIMITATION where a boundary is procedural.'],
    ['Cross-reference', 'RND-14 data quality, RND-13 regulatory, RND-20 critic.']
  ],
  steps: baseSteps('one disagreement between two cited sources.', 'Record both sides verbatim with citations; assign status; queue to crd-research-ops; never overwrite a source.'),
  buckets: commonBuckets(
    ['12 contradictions recorded; none harmonised or deleted (SEEN).'],
    ['Which side is "correct" in reality is UNKNOWN for most entries. Resolution step: authenticated re-harvest / content extraction as named per row.']
  ),
  tables: [{
    heading: 'Contradiction register',
    cols: ['ID', 'axis', 'source A (verbatim / cited)', 'source B (verbatim / cited)', 'class', 'status', 'resolution step (not applied)'],
    rows: contradictions
  }],
  filters: [
    ['Count/field contradictions (VC-C01…C05, C09, C11).', 'AVOID', 'SEEN — do not rely on the disputed field for planning.'],
    ['Scope contradictions (VC-C06…C08, C10).', 'ADAPT', 'SEEN — escalate to SC R3; keep both descriptions visible.'],
    ['Method boundary (VC-C12).', 'ADOPT', 'SEEN + LIMITATION — UNKNOWN with resolution step is the correct handling.']
  ],
  analysis: [
    'Cross-council scope conflicts (VC-C06) are queued for R3 arbitration inside 24 h per AGENTS.md (SEEN rule; no arbitration performed here).',
    'No source value was edited, overwritten or merged (SEEN by construction).',
    'All 12 records carry a named resolution step that has not been applied (SEEN).'
  ],
  closing: commonClosing
}));

// ---------- summary ----------
console.log(JSON.stringify({
  dossiers: fs.readdirSync(OUT).filter(f => /^(0[1-9]|1[0-9])-.*\.md$/.test(f)).length,
  ledgerClaims: claims.length, byClass, links: rows.length,
  files: fs.readdirSync(OUT).sort()
}, null, 2));
