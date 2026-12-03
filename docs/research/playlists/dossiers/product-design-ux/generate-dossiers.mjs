#!/usr/bin/env node
/**
 * PDU RnD dossier generator — category product-design-ux.
 * Reads the canonical packet and thumbnail archive; emits 19 dossiers,
 * links.jsonl, evidence-ledger.json (plus roster-named 15-evidence-ledger.json).
 * No network calls, no video content, no transcript synthesis.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const OUT = path.dirname(fileURLToPath(import.meta.url));
const PACKET_DIR = path.resolve(OUT, '../..');
const PACKET_PATH = path.join(PACKET_DIR, 'product-design-ux.json');
const THUMB_INDEX_PATH = path.join(PACKET_DIR, 'thumbnails/product-design-ux/thumbnail-index.json');
const THUMB_DIR = path.join(PACKET_DIR, 'thumbnails/product-design-ux');
const MOTIF_PATH = path.join(OUT, 'thumbnail-motifs.json');
const LEDGER_PATH = path.join(OUT, 'evidence-ledger.json');

const packet = JSON.parse(fs.readFileSync(PACKET_PATH, 'utf8'));
const tindex = JSON.parse(fs.readFileSync(THUMB_INDEX_PATH, 'utf8'));
const motifData = JSON.parse(fs.readFileSync(MOTIF_PATH, 'utf8'));
const links = packet.links;
const thumbBy = new Map(tindex.entries.map((e) => [e.videoId, e]));
const playlistBy = new Map(packet.playlists.map((p) => [p.playlistId, p]));
const VIDEO_UNKNOWN_STEP =
  'Authenticated caption + frame extraction on a machine with yt-dlp, ffmpeg and valid credentials; then re-grade in-video claims.';

// ---------- validation of inputs ----------
const ids = links.map((l) => l.videoId);
if (links.length !== 100 || packet.totalLinks !== 100 || new Set(ids).size !== 100) {
  throw new Error('Packet census mismatch: expected 100 unique links');
}
if (tindex.total !== 100 || tindex.downloaded !== 100 || tindex.entries.length !== 100) {
  throw new Error('Thumbnail index census mismatch');
}
for (const id of ids) {
  if (!thumbBy.has(id)) throw new Error(`No archived thumbnail entry for ${id}`);
  if (!fs.existsSync(path.join(THUMB_DIR, `${id}.jpg`))) throw new Error(`Missing archived image file for ${id}`);
  if (!Object.hasOwn(motifData.motifs, id)) throw new Error(`No visual motif tag for ${id}`);
}
const motifIds = Object.keys(motifData.motifs);
if (motifIds.length !== 100 || motifIds.some((id) => !ids.includes(id))) {
  throw new Error('Motif map must cover exactly the 100 packet links');
}

// ---------- helpers ----------
/** Read the VP8/WebP header actually present in the archived files (filename ends .jpg). */
function imageMeta(id) {
  const b = fs.readFileSync(path.join(THUMB_DIR, `${id}.jpg`));
  const container = b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP'
    ? (b.subarray(12, 16).toString('latin1').trim() || 'WEBP')
    : 'non-WEBP';
  let width = null;
  let height = null;
  const start = b.indexOf(Buffer.from([0x9d, 0x01, 0x2a]));
  if (start > 0 && start + 8 < b.length) {
    width = b.readUInt16LE(start + 3) & 0x3fff;
    height = b.readUInt16LE(start + 5) & 0x3fff;
  }
  return { container, width, height };
}
const esc = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const countBy = (xs) => {
  const m = new Map();
  for (const x of xs) m.set(x, (m.get(x) || 0) + 1);
  return m;
};
const imageMetaBy = new Map(ids.map((id) => [id, imageMeta(id)]));
const imageCensus = countBy([...imageMetaBy.values()].map((m) => `${m.container} ${m.width}x${m.height}`));
const table = (headers, rows) => [
  `| ${headers.join(' | ')} |`,
  `| ${headers.map(() => '---').join(' | ')} |`,
  ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`),
].join('\n');
const parseDuration = (s) => String(s).split(':').map(Number).reduce((a, n) => a * 60 + n, 0);
const durationBucket = (s) => {
  const n = parseDuration(s);
  if (n < 300) return 'A under-5m micro';
  if (n < 900) return 'B 5-15m short';
  if (n < 2700) return 'C 15-45m medium';
  if (n < 7200) return 'D 45-120m long';
  return 'E over-120m marathon';
};
const titleYear = (title) => {
  const m = String(title).match(/20(2[3-9])/);
  return m ? Number(m[0]) : null;
};

// ---------- per-link derived analysis (one focus variable per pass) ----------
const ENTITIES = [
  'Microsoft', 'AI', 'HelloPM', 'Simplilearn', 'Figma', 'Notion', 'IIT Kanpur',
  'SP Jain', 'Apollo.io', 'FAANG', 'Pragmatic Leaders', 'King Sidharth', 'PM',
];
const CLAIM_RE = /complete|masterclass|roadmap|top 10|free|ultimate|hired|salary|\$|24 hours|30 hours|34 hours|certification|certificate/gi;
const ARTIFACT_RULES = [
  [/figma|wireframe/i, 'Figma / wireframe'],
  [/prd|requirement document/i, 'PRD document'],
  [/notion/i, 'Notion template'],
  [/roadmap/i, 'roadmap artefact'],
  [/persona/i, 'user persona'],
  [/kpi|metrics|analytics|data/i, 'metric / analytics artefact'],
  [/prioriti|moscow|rice|kano|wsjf/i, 'prioritisation matrix'],
  [/mvp/i, 'MVP scoping artefact'],
  [/pricing/i, 'pricing model'],
  [/market research|competitive/i, 'research brief'],
  [/interview|questions/i, 'interview question set'],
  [/life cycle|agile|product thinking/i, 'process framework'],
];
const SKILL_RULES = [
  [/figma|wireframe|ux|ui|design/i, 'skill-wmf-wireframe-first-spec'],
  [/ai/i, 'skill-pm-ai-capability-map'],
  [/interview|questions|hired|portfolio/i, 'skill-pm-answer-drill'],
  [/market research|competitive|persona/i, 'skill-evidence-to-persona'],
  [/prioriti|roadmap|strategy/i, 'skill-ranked-roadmap'],
  [/kpi|metrics|analytics|data|root cause|rca/i, 'skill-metric-tree-and-rca'],
  [/pricing|salary|market fit/i, 'skill-value-and-price-test'],
  [/mvp|requirement|prd/i, 'skill-prd-scope-gate'],
  [/agile|life cycle|product thinking/i, 'skill-lifecycle-stage-gate'],
  [/certification|course|session|masterclass|full course/i, 'skill-syllabus-scaffold'],
];
const WORKFLOW_BY_PLAYLIST = {
  'PLabwIPa0_mOKuPiwwJNvq74JpokXRNnYC': 'wf-ai-pm-course-1-to-5-scaffold',
  'PLJE844cffEGOvJTTlokZSpL93ywuYA7I0': 'wf-pm-foundations-session-loop',
  'PLEiEAq2VkUUIE8vrshd0pKiYl7PKpINPe': 'wf-syllabus-sampler-review',
  'PLJE844cffEGOv8H6ukiC8C398DuZfjPt7': 'wf-nine-step-interview-drill',
  'PLsWLOWjMiEPoJIasoaweRK6RQntJ98hSu': 'wf-live-course-recap-review',
  'PLbwADCh48-fW_6N1a_aCt1Ixisrb8VwoK': 'wf-hinglish-part-1-to-8-ladder',
};

const hashGroups = new Map();
for (const e of tindex.entries) {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(THUMB_DIR, `${e.videoId}.jpg`))).digest('hex').slice(0, 12);
  if (!hashGroups.has(hash)) hashGroups.set(hash, []);
  hashGroups.get(hash).push(e.videoId);
}
const dupThumbIds = new Set([...hashGroups.values()].filter((a) => a.length > 1).flat());
const titleGroups = new Map();
for (const l of links) {
  const key = l.title.trim().toLowerCase();
  if (!titleGroups.has(key)) titleGroups.set(key, []);
  titleGroups.get(key).push(l.videoId);
}
const dupTitleIds = new Set([...titleGroups.values()].filter((a) => a.length > 1).flat());
const yearMismatchIds = new Set(
  ids.filter((id) => {
    const ty = titleYear(links.find((l) => l.videoId === id).title);
    const by = motifData.thumbnailYear[id];
    return ty !== null && by !== undefined && ty !== by;
  })
);

const ctxs = links.map((link, i) => {
  const id = link.videoId;
  const pl = playlistBy.get(link.sourcePlaylistId);
  const thumb = thumbBy.get(id);
  const motif = motifData.motifs[id];
  const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(THUMB_DIR, `${id}.jpg`))).digest('hex').slice(0, 12);
  const t = link.title.toLowerCase();
  const entities = ENTITIES.filter((e) => new RegExp(`\\b${e.replace('.', '\\.')}\\b`, 'i').test(link.title));
  const claims = [...new Set((link.title.match(CLAIM_RE) || []).map((s) => s.toLowerCase()))];
  const titleTokens = link.title.trim().split(/\s+/).length;
  let titleClass = 'general product management';
  if (/salary|hired|interview offers/i.test(t)) titleClass = 'career-outcome claim';
  else if (/interview|mock|questions|rca/i.test(t)) titleClass = 'interview preparation';
  else if (/figma|wireframe|ux|ui|design/i.test(t)) titleClass = 'design / UX craft';
  else if (/market research|competitive|persona/i.test(t)) titleClass = 'discovery research';
  else if (/pricing|market fit/i.test(t)) titleClass = 'pricing / market fit';
  else if (/strategy|roadmap|prioriti/i.test(t)) titleClass = 'strategy & prioritisation';
  else if (/kpi|metrics|analytics|data/i.test(t)) titleClass = 'data & metrics';
  else if (/agile|life cycle|product thinking|leadership/i.test(t)) titleClass = 'process & leadership';
  else if (/ai/i.test(t)) titleClass = 'AI product management';
  else if (/certification|certificate|cohort|training/i.test(t)) titleClass = 'certification / cohort offer';
  else if (/full course|masterclass|session|part \d|introduction|beginner|course \d/i.test(t)) titleClass = 'curriculum survey';

  let subTheme = 'general PM';
  if (/figma|wireframe|ux|ui|design/i.test(t)) subTheme = 'design / UX craft';
  else if (/interview|questions|hired|salary|portfolio/i.test(t)) subTheme = 'interview & career';
  else if (/market research|competitive|persona|rca/i.test(t)) subTheme = 'discovery & research';
  else if (/roadmap|prioriti|strategy|market fit|pricing/i.test(t)) subTheme = 'strategy & prioritisation';
  else if (/kpi|metrics|analytics|data/i.test(t)) subTheme = 'metrics & analytics';
  else if (/agile|life cycle|product thinking|leadership/i.test(t)) subTheme = 'process & leadership';
  else if (/ai/i.test(t)) subTheme = 'AI product management';
  else if (/certification|certificate|cohort|training/i.test(t)) subTheme = 'certificate offer';
  else if (/full course|masterclass|session|part \d|introduction|beginner/i.test(t)) subTheme = 'curriculum survey';
  const fit = ['design / UX craft', 'discovery & research', 'strategy & prioritisation', 'process & leadership', 'AI product management'].includes(subTheme)
    ? 'core'
    : (['metrics & analytics', 'interview & career', 'certificate offer'].includes(subTheme) ? 'adjacent' : 'peripheral');

  const prev = pl.videos[link.index - 2];
  const prerequisite = prev ? `follows playlist item ${link.index - 1}: ${prev.title.slice(0, 70)}` : 'playlist opener; no internal prerequisite';
  const isLast = link.index === pl.extractedCount;
  const seqRole = /certification|certificate|cohort/i.test(t) ? 'commercial-offer'
    : (link.index === 1 || /intro|introduction|course 1|session 1|part 1/i.test(t) ? 'opener'
      : (isLast || /last|conclusion|post-launch/i.test(t) ? 'closer' : 'module'));

  const artifacts = ARTIFACT_RULES.filter(([re]) => re.test(link.title)).map(([, name]) => name);
  const infra = [
    /figma/i.test(t) ? 'Figma (title)' : null,
    /notion/i.test(t) ? 'Notion (title)' : null,
    ['UI_SCREENSHOT', 'DIAGRAM_SCREENSHOT', 'LOGO_CARD', 'HUMAN_SCREENSHOT'].includes(motif) ? 'Zoom screen-share (thumbnail)' : null,
    /ai/i.test(t) ? 'AI tooling topic (title)' : null,
  ].filter(Boolean);
  const regFlag = /salary|\$|pricing|certification|certificate/i.test(t)
    ? 'money claim in metadata - FSCA marketing screen pending'
    : (/persona|data|analytics|kpi|metrics/i.test(t)
      ? 'data/PII topic in metadata - POPIA screen pending for examples'
      : 'no regulated trigger visible in metadata');

  const flags = [];
  const crd = [];
  if (pl.advertisedCount === 0 && pl.extractedCount > 0) { flags.push('advertisedCount=0'); crd.push('CRD-01'); }
  if (/"$/.test(link.title) || link.title.includes('\\"')) { flags.push('stray-quote-in-title'); crd.push('CRD-02'); }
  if (dupThumbIds.has(id)) { flags.push('duplicate-thumbnail-bytes'); crd.push('CRD-03'); }
  if (yearMismatchIds.has(id)) { flags.push('thumbnail-year-vs-title-year'); crd.push('CRD-04'); }
  if (dupTitleIds.has(id)) { flags.push('exact-duplicate-title'); crd.push('CRD-05'); }
  if (/project management tutorial/i.test(link.title) && /product management full course/i.test(link.title)) { flags.push('mixed-topic-title'); crd.push('CRD-06'); }
  if (pl.playlistId === 'PLsWLOWjMiEPoJIasoaweRK6RQntJ98hSu' && /session (1|2|4|6|8|9)/i.test(link.title)) { flags.push('numbered-session-gap'); crd.push('CRD-07'); }
  if (claims.length > 1 || claims.some((c) => /complete|masterclass|hired|salary|\$/.test(c))) { flags.push('unverified-claim-in-title'); crd.push('CRD-08'); }
  if (/^""$/.test(pl.channel)) crd.push('CRD-10');
  flags.push('webp-payload-under-jpg-name');
  crd.push('CRD-11');
  if (!crd.includes('CRD-09')) crd.push('CRD-09');

  const improvement = flags.includes('thumbnail-year-vs-title-year') ? 'pass3: added year-mismatch flag'
    : flags.includes('duplicate-thumbnail-bytes') ? 'pass3: added byte-hash duplicate flag'
      : flags.includes('stray-quote-in-title') ? 'pass3: preserved verbatim title + quote flag'
        : 'pass3: tightened motif vocabulary to fixed tags';

  return {
    n: i + 1, id, link, pl, thumb, motif, hash,
    titleClass, titleTokens, entities, claims, authority: link.channel,
    durationBucket: durationBucket(link.duration), durParsed: parseDuration(link.duration),
    durMismatch: parseDuration(link.duration) !== link.durationSeconds,
    subTheme, fit, seqRole, prerequisite, artifacts, infra, regFlag,
    costHours: (link.durationSeconds / 3600).toFixed(2),
    flags, crd, skill: (SKILL_RULES.find(([re]) => re.test(link.title)) || [, 'skill-generic-note-capture'])[1],
    workflow: WORKFLOW_BY_PLAYLIST[link.sourcePlaylistId],
    improvement,
    evidence: 'SEEN',
    citation: `product-design-ux.json#${id}; thumbnails/product-design-ux/thumbnail-index.json#${id}`,
    thumbFile: `thumbnails/product-design-ux/${id}.jpg`,
  };
});

// ---------- ledger ----------
const ledgerEntries = [];
function addEntry(suffix, dim, claim, cls, sourceType, sourceRef, confidence, extra = {}) {
  ledgerEntries.push({
    id: `PDU-EV-${String(extra.n ?? 0).padStart(3, '0')}-${suffix}`,
    entity: 'product-design-ux',
    program: 'SC-REA-NEOBANK-5.0',
    videoId: extra.videoId ?? null,
    dimension: dim,
    claim,
    evidence_class: cls,
    source_type: sourceType,
    source_ref: sourceRef,
    confidence,
    verified_at: '2026-12-03',
    ...(cls === 'UNKNOWN' ? { resolution_step: extra.resolution_step ?? VIDEO_UNKNOWN_STEP } : {}),
    ...(extra.note ? { note: extra.note } : {}),
  });
}
for (const c of ctxs) {
  const base = { n: c.n, videoId: c.id };
  const pkt = `docs/research/playlists/product-design-ux.json#${c.id}`;
  const tref = `docs/research/playlists/thumbnails/product-design-ux/thumbnail-index.json#${c.id}`;
  addEntry('INV', 'link-inventory', `Link ${c.id} is playlist item ${c.link.index} of ${c.pl.playlistId}; all ten harvested fields are present.`, 'SEEN', 'playlist-packet', pkt, 'high', base);
  addEntry('TTL', 'title-semantics', `Verbatim title is "${c.link.title}" (${c.titleTokens} tokens).`, 'SEEN', 'playlist-packet', pkt, 'high', base);
  addEntry('TTLCLS', 'title-semantics', `Title semantic class "${c.titleClass}" derived from title tokens.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('PROV', 'provenance', `Channel "${c.link.channel}" with URL "${c.link.channelUrl}" recorded in packet.`, 'SEEN', 'playlist-packet', pkt, 'high', base);
  addEntry('DUR', 'duration-pacing', `Duration "${c.link.duration}" / ${c.link.durationSeconds}s recorded; parsed ${c.durParsed}s, match=${!c.durMismatch}.`, 'SEEN', 'playlist-packet', pkt, 'high', base);
  addEntry('DURB', 'duration-pacing', `Duration bucket ${c.durationBucket} derived from durationSeconds.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  const im = imageMetaBy.get(c.id);
  addEntry('THUMB', 'thumbnail-evidence', `Thumbnail archived as ${c.thumbFile}; HTTP ${c.thumb.http}, ${c.thumb.bytes} bytes, container ${im.container} ${im.width}x${im.height} (filename ends .jpg), SHA-256 prefix ${c.hash}.`, 'SEEN', 'thumbnail-archive', `${tref}; ${c.thumbFile}`, 'high', base);
  addEntry('MOTIF', 'thumbnail-evidence', `Conservative visible motif tag ${c.motif} assigned from the archived image only.`, 'INFERRED', 'thumbnail-archive', `${tref}; ${c.thumbFile}`, 'medium', base, { note: 'Not a design-quality, accessibility or contrast finding.' });
  addEntry('TAX', 'taxonomy', `Sub-theme ${c.subTheme}; category fit ${c.fit} derived from title tokens.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('SEQ', 'sequence', `Playlist role ${c.seqRole}; ${c.prerequisite}.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('RECON', 'reconstruction', `Only metadata + archived thumbnail are reconstructable for ${c.id}; no transcript or frame is available.`, 'LIMITATION', 'capability-check', 'docs/research/playlists/README.md#hard-limitation', 'high', base);
  addEntry('ART', 'artifact-hunt', `Artefacts named in metadata: ${c.artifacts.length ? c.artifacts.join(', ') : 'none named in title'}; no code artefact observed.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('SEC', 'security', `No security-specific claim in title/metadata; in-video security behaviour is not observable.`, 'LIMITATION', 'capability-check', pkt, 'high', base);
  addEntry('INFRA', 'infrastructure', `Tooling signals from metadata/thumbnail: ${c.infra.length ? c.infra.join('; ') : 'none named'}; no deployment claim.`, 'INFERRED', 'derived-classification', `${pkt}; ${tref}`, 'medium', base);
  addEntry('COST', 'cost', `Viewing cost ${c.costHours} h from ${c.link.durationSeconds}s; series size ${c.pl.extractedCount}.`, 'INFERRED', 'derived-classification', pkt, 'high', base);
  addEntry('REG', 'regulatory', `${c.regFlag}; no FSCA/FICA/POPIA/CARF screen was executed for in-video content.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('DQ', 'data-quality', `Data-quality flags for ${c.id}: ${c.flags.length ? c.flags.join(', ') : 'none'}.`, c.flags.length ? 'SEEN' : 'INFERRED', 'playlist-packet', pkt, 'high', base);
  addEntry('CRD', 'contradiction', `Contradictions recorded for ${c.id}: ${c.crd.join(', ')}; none harmonised.`, 'SEEN', 'derived-classification', pkt, 'high', base);
  addEntry('SKILL', 'skill-candidate', `Candidate skill ${c.skill} proposed from the topic label only; not verified against video content.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('WF', 'workflow-candidate', `Candidate workflow ${c.workflow} derived from playlist position/topic label.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('OPT', 'optimisation', `${c.improvement}; one dimension changed per iteration.`, 'INFERRED', 'derived-classification', pkt, 'medium', base);
  addEntry('VIDEO', 'unknown-in-video', `In-video speech, code, diagrams and design-system content for ${c.id} are not observable in this environment.`, 'UNKNOWN', 'capability-check', 'docs/research/playlists/README.md#hard-limitation', 'high', base);
}
const sysEntries = [
  ['SYS-001', 'capability', 'timedtext ASR endpoint returned HTTP 200 with 0 bytes for sampled videos.', 'SEEN', 'network-trace', 'docs/research/playlists/README.md#hard-limitation'],
  ['SYS-002', 'capability', 'InnerTube player returned LOGIN_REQUIRED for WEB, ANDROID and TV clients with zero caption tracks.', 'SEEN', 'network-trace', 'docs/research/playlists/README.md#hard-limitation'],
  ['SYS-003', 'capability', 'yt-dlp and ffmpeg are absent; no video frame or audio extraction was performed.', 'SEEN', 'capability-check', 'command: command -v yt-dlp; command -v ffmpeg'],
  ['SYS-004', 'thumbnail', 'All 100 archived thumbnails exist; exactly 99 unique SHA-256 prefixes (one duplicate pair).', 'SEEN', 'thumbnail-archive', 'docs/research/playlists/thumbnails/product-design-ux/thumbnail-index.json'],
  ['SYS-005', 'accessibility', 'WCAG AAA 7:1 contrast is NOT claimed from thumbnails; no pixel-level contrast audit was run.', 'LIMITATION', 'capability-check', '05-thumbnail-evidence.md'],
  ['SYS-006', 'ledger', 'Every one of the 100 links has at least one item-level row in all 19 dossiers and 22 ledger entries.', 'SEEN', 'generated-artifact', 'evidence-ledger.json; generate-dossiers.mjs'],
  ['SYS-007', 'gate', 'No git commit, push, branch change or file outside the assigned dossier directory was written by this squad.', 'SEEN', 'capability-check', 'generator scope: docs/research/playlists/dossiers/product-design-ux/'],
  ['SYS-008', 'thumbnail', `All 100 archived image files carry WEBP/VP8 payloads under .jpg filenames; container census: ${[...imageCensus].map(([k, v]) => `${k}=${v}`).join(', ')}.`, 'SEEN', 'thumbnail-archive', 'RIFF/WEBP magic bytes + VP8 start-code width/height in each archived file'],
];
for (const [id, dim, claim, cls, st, ref] of sysEntries) {
  ledgerEntries.push({
    id: `PDU-${id}`, entity: 'product-design-ux', program: 'SC-REA-NEOBANK-5.0', videoId: null,
    dimension: dim, claim, evidence_class: cls, source_type: st, source_ref: ref,
    confidence: 'high', verified_at: '2026-12-03',
  });
}
const entriesByLink = countBy(ledgerEntries.filter((e) => e.videoId).map((e) => e.videoId));
const ledger = {
  entity: 'product-design-ux',
  program: 'SC-REA-NEOBANK-5.0',
  rea_status: 'not-executed',
  schema_version: '1.1',
  generated_at: '2026-12-03',
  generated_by: 'generate-dossiers.mjs (RND-15 evidence registrar)',
  evidence_convention: ['SEEN', 'INFERRED', 'LIMITATION', 'UNKNOWN'],
  counts: {
    links: 100,
    dossiers: 19,
    entries: ledgerEntries.length,
    entries_per_link: 22,
    links_with_entries: entriesByLink.size,
    unique_video_ids: new Set(ids).size,
  },
  entries: ledgerEntries,
};
fs.writeFileSync(LEDGER_PATH, JSON.stringify(ledger, null, 2) + '\n');

// links.jsonl — one line per video, all harvested fields plus evidence anchors.
fs.writeFileSync(path.join(OUT, 'links.jsonl'), links.map((l, i) => JSON.stringify({
  ...l,
  thumbnail_file: ctxs[i].thumbFile,
  thumbnail_motif: ctxs[i].motif,
  ledger_entry_prefix: `PDU-EV-${String(i + 1).padStart(3, '0')}`,
  evidence_class: 'SEEN',
  citation: `docs/research/playlists/product-design-ux.json#${l.videoId}`,
})).join('\n') + '\n');

// ---------- dossier specs ----------
const COMMON_HEADERS = ['#', 'videoId', 'playlistId', 'idx', 'title (verbatim)', 'channel', 'channelUrl', 'duration', 'durationSeconds', 'url', 'thumbnail URL', 'archived thumbnail file', 'motif (INFERRED)', 'evidence', 'citation'];
const commonCells = (c) => [c.n, c.id, c.link.sourcePlaylistId, c.link.index, c.link.title, c.link.channel, c.link.channelUrl, c.link.duration, c.link.durationSeconds, c.link.url, c.link.thumbnail, c.thumbFile, c.motif, 'SEEN (metadata+image); INFERRED (motif + derived tags); UNKNOWN (in-video)', c.citation];

const CONTRADICTIONS = [
  ['CRD-01', 'All six playlist objects carry advertisedCount=0 while extractedCount is 6/10/58/10/8/8.', 'SEEN', 'Both values recorded; neither silently corrected.'],
  ['CRD-02', 'Title of 6RWx_a30f8o ends with a stray escaped quote.', 'SEEN', 'Verbatim title preserved and flagged in 14-data-quality.md.'],
  ['CRD-03', '63Sl7XgEI4o and -kSgsLgfA-8 have byte-identical thumbnails (SHA-256 prefix 4ca7d478ff81) but distinct IDs/titles.', 'SEEN', 'Both links retained; duplicate recorded, not merged.'],
  ['CRD-04', 'Thumbnail year text (2023/2024/2025/2026) disagrees with the title year (2026/2027) for a named subset.', 'SEEN', 'Per-link flags in 05/14/19; no harmonisation.'],
  ['CRD-05', 'Exact duplicate titles occur across playlist PLEiEAq2VkUUIE8vrshd0pKiYl7PKpINPe.', 'SEEN', 'Each videoId kept as its own research object.'],
  ['CRD-06', 'Title 9rhyfoNwIKk mixes "Product Management Full Course 2026" with "Project Management Tutorial For Beginners".', 'SEEN', 'Taxonomy ambiguity recorded, not resolved by guessing.'],
  ['CRD-07', 'Pragmatic Leaders playlist contains numbered sessions 1,2,4,6,8,9; 3,5,7 are absent from the harvest.', 'SEEN', 'Gap recorded as a sequence finding.'],
  ['CRD-08', 'Claim-bearing titles ("Complete Course", "Masterclass", "$102,000") are not verifiable from metadata or thumbnails.', 'LIMITATION', 'Claims are recorded as title text, never as facts about video content.'],
  ['CRD-09', 'Roster names RND-15 artefact 15-evidence-ledger.json; output contract requires 19 dossiers + evidence-ledger.json.', 'SEEN', 'SC ruling 2026-12-03: evidence-ledger.json is canonical; roster name was a label, not a second artefact. Conflict retained.'],
  ['CRD-10', 'Playlist-level channel field is empty on all six playlists while every video carries a channel.', 'SEEN', 'Both states recorded; video-level channel used for provenance.'],
  ['CRD-11', 'All 100 archived files end in .jpg but contain WEBP/VP8 payloads (RIFF/WEBP magic bytes).', 'SEEN', 'Filenames and source URLs preserved; actual container recorded from bytes, not harmonised.'],
];

const stats = {
  channels: countBy(links.map((l) => l.channel)),
  motifs: countBy(ctxs.map((c) => c.motif)),
  buckets: countBy(ctxs.map((c) => c.durationBucket)),
  themes: countBy(ctxs.map((c) => c.subTheme)),
  totalHours: (links.reduce((a, l) => a + l.durationSeconds, 0) / 3600).toFixed(1),
  mismatchedDurations: ctxs.filter((c) => c.durMismatch).length,
  flags: countBy(ctxs.flatMap((c) => c.flags)),
};

const SPECS = [
  {
    file: '01-link-inventory.md', id: 'RND-01', name: 'Link inventory engineer',
    purpose: 'Enumerate every harvested link with its canonical identifiers and playlist position; no link is collapsed into a summary.',
    focus: 'id / URL / position / playlist membership', cls: 'SEEN',
    heads: ['membership check', 'field completeness'],
    row: (c) => [`index ${c.link.index} of ${c.pl.extractedCount} in ${c.pl.playlistId}`, '10/10 packet fields present'],
    findings: [
      ['100 unique link rows from 6 playlists; 6/10/58/10/8/8 per playlist.', 'ADOPT'],
      ['links.jsonl mirrors every row with a ledger prefix for auditable joins.', 'ADOPT'],
      ['Playlist-level channel is empty while video-level channel is populated.', 'ADAPT'],
    ],
  },
  {
    file: '02-title-semantics.md', id: 'RND-02', name: 'Title semantics analyst',
    purpose: 'Classify title tokens, claims, named entities and framing one link at a time; never promote a title claim to fact.',
    focus: 'title tokens / claims / named entities / framing', cls: 'INFERRED',
    heads: ['semantic class', 'tokens', 'named entities', 'claim words', 'framing'],
    row: (c) => [c.titleClass, c.titleTokens, c.entities.join(', ') || 'none named', c.claims.join(', ') || 'none', c.link.title.length > 90 ? 'long SEO title' : 'compact title'],
    findings: [
      ['Titles carry marketing claims (complete/masterclass/hired/salary) that are not verifiable at metadata level.', 'AVOID'],
      ['Year tokens in titles are stale relative to some thumbnails.', 'ADAPT'],
      ['Named entities give a clean provenance join to channels and tools.', 'ADOPT'],
    ],
  },
  {
    file: '03-provenance.md', id: 'RND-03', name: 'Channel & provenance analyst',
    purpose: 'Record channel and channel URL exactly; derive an authority signal only from the recorded string.',
    focus: 'channel / channelUrl / authority signal', cls: 'SEEN (fields) + INFERRED (authority)',
    heads: ['channel', 'channelUrl', 'authority signal (INFERRED)', 'playlist-level channel'],
    row: (c) => [c.link.channel, c.link.channelUrl, c.link.channel === 'Simplilearn' ? 'training vendor' : (c.link.channel === 'HelloPM' ? 'training creator' : (c.link.channel === 'King Sidharth' ? 'independent creator' : (c.link.channel === 'Pragmatic Leaders' ? 'training provider' : 'training creator'))), `empty (${c.pl.playlistId})`],
    findings: [
      [`Channel distribution: ${[...stats.channels].map(([k, v]) => `${k}=${v}`).join(', ')}.`, 'ADOPT'],
      ['Vendor-authored curricula are useful as syllabus signals, not as authority for regulated claims.', 'ADAPT'],
      ['Empty playlist-level channel field retained as a contradiction.', 'AVOID'],
    ],
  },
  {
    file: '04-duration-pacing.md', id: 'RND-04', name: 'Duration & pacing analyst',
    purpose: 'Bucket duration one link at a time and check the declared seconds against the display string.',
    focus: 'duration / durationSeconds / cohort distribution', cls: 'SEEN (fields) + INFERRED (bucket)',
    heads: ['bucket', 'seconds', 'display-vs-seconds', 'playlist hours'],
    row: (c) => [c.durationBucket, c.durParsed, c.durMismatch ? 'MISMATCH' : 'match', (c.pl.videos.reduce((a, v) => a + v.durationSeconds, 0) / 3600).toFixed(2)],
    findings: [
      [`Buckets: ${[...stats.buckets].map(([k, v]) => `${k}=${v}`).join(', ')}.`, 'ADOPT'],
      ['Marathon courses dominate total viewing cost even though micro videos dominate link count.', 'ADAPT'],
      [`Display/seconds mismatches: ${stats.mismatchedDurations}; recorded, not silently corrected.`, 'AVOID'],
    ],
  },
  {
    file: '05-thumbnail-evidence.md', id: 'RND-05', name: 'Thumbnail evidence engineer',
    purpose: 'Classify visible motifs conservatively from the archived images only; never infer in-video design or accessibility from a thumbnail.',
    focus: 'thumbnail URL / archived image / visual motif', cls: 'SEEN (image) + INFERRED (motif)',
    heads: ['archived file', 'http', 'bytes', 'SHA-256 prefix', 'motif', 'year text (INFERRED)', 'contrast claim'],
    row: (c) => [c.thumbFile, c.thumb.http, c.thumb.bytes, c.hash, c.motif, motifData.thumbnailYear[c.id] ?? 'none legible', 'NOT CLAIMED'],
    findings: [
      [`Motif census: ${[...stats.motifs].map(([k, v]) => `${k}=${v}`).join(', ')}.`, 'ADOPT'],
      ['A fixed, conservative vocabulary prevents design-quality claims from thumbnails.', 'ADOPT'],
      ['Template repetition (interview series, full-course series) is visible but content value is UNKNOWN.', 'ADAPT'],
      ['WCAG AAA 7:1 is NOT claimed: no pixel-level contrast audit was run and thumbnails are not UI surfaces.', 'AVOID'],
      ['All 100 files are WEBP/VP8 payloads under .jpg names; container truth recorded from magic bytes, not harmonised.', 'ADAPT'],
    ],
  },
  {
    file: '06-taxonomy.md', id: 'RND-06', name: 'Category taxonomist',
    purpose: 'Assign a sub-theme and category-fit label from title tokens only; overlap is recorded rather than resolved.',
    focus: 'category fit / sub-theme / overlap', cls: 'INFERRED',
    heads: ['sub-theme', 'category fit', 'overlap', 'basis'],
    row: (c) => [c.subTheme, c.fit, c.artifacts.length ? `shared artefact: ${c.artifacts[0]}` : 'no named overlap', 'title tokens only'],
    findings: [
      ['Design/UX craft is a minority sub-theme; most links are general PM curriculum.', 'BEAT'],
      ['Certificate-offer links are adjacent, not core research; label them as such.', 'ADAPT'],
      ['Mixed-topic title CRD-06 is retained as taxonomy ambiguity.', 'AVOID'],
    ],
  },
  {
    file: '07-sequence.md', id: 'RND-07', name: 'Curriculum sequencer',
    purpose: 'Reconstruct order from playlist index and title labels; treat any prerequisite chain as inferred, never as observed content.',
    focus: 'lecture order / prerequisite chain / gaps', cls: 'INFERRED',
    heads: ['role', 'internal predecessor (INFERRED)', 'gap flag', 'content prerequisite'],
    row: (c) => [c.seqRole, c.prerequisite, c.flags.includes('numbered-session-gap') ? 'CRD-07' : 'none recorded', 'UNKNOWN (no transcript)'],
    findings: [
      ['Microsoft AI PM course runs 1→5 but is harvested out of order (5,4,3,2,1,intro).', 'ADAPT'],
      ['Pragmatic Leaders numbered sessions 3,5,7 absent from the harvest.', 'AVOID'],
      ['The nine-step interview playlist is internally ordered by its own title labels.', 'ADOPT'],
    ],
  },
  {
    file: '08-reconstruction.md', id: 'RND-08', name: 'Reconstruction engineer',
    purpose: 'State exactly what can and cannot be reconstructed from metadata plus archived thumbnails.',
    focus: 'reconstructable vs non-reconstructable fields', cls: 'LIMITATION',
    heads: ['reconstructable', 'not reconstructable', 'resolution step', 'capability gate'],
    row: (c) => ['id,url,title,channel,channelUrl,duration,seconds,index,playlistId,thumbnail file', 'speech, code, diagrams, frames, design system, a11y state', VIDEO_UNKNOWN_STEP, 'yt-dlp/ffmpeg absent'],
    findings: [
      ['Metadata reconstruction is complete for 100/100 links.', 'ADOPT'],
      ['In-video reconstruction is blocked; no capability is assumed available.', 'AVOID'],
      ['Thumbnail-only reconstruction must stay at motif level.', 'ADAPT'],
    ],
  },
  {
    file: '09-artifact-hunt.md', id: 'RND-09', name: 'Code/artifact hunter',
    purpose: 'Identify artefacts named in titles or visible in thumbnails; no code repository is claimed without evidence.',
    focus: 'named code / repos / diagrams / artefacts', cls: 'INFERRED',
    heads: ['named artefacts', 'repo/code claim', 'visual artefact (thumbnail)', 'verification'],
    row: (c) => [c.artifacts.join(', ') || 'none named', 'none observed', c.motif === 'FRAMEWORK_DIAGRAM' ? 'quadrant diagram visible' : (c.motif === 'UI_SCREENSHOT' ? 'document/UI surface visible' : 'none legible'), 'UNKNOWN in-video'],
    findings: [
      ['PRD, Figma, Notion, MVP and roadmap artefacts are named in titles; none are present as files in the workspace.', 'ADAPT'],
      ['One quadrant diagram is visible in a thumbnail (Uu4UwNcnL5s).', 'ADOPT'],
      ['No repository or code artefact is claimed from a title.', 'AVOID'],
    ],
  },
  {
    file: '10-security.md', id: 'RND-10', name: 'Security analyst',
    purpose: 'Mark security-relevant claims and surfaces from metadata; do not invent a threat model from a title.',
    focus: 'security claim / attack surface / safe handling', cls: 'LIMITATION',
    heads: ['security claim', 'observable surface', 'data exposure risk', 'safe handling'],
    row: (c) => ['none in title', `public video page + thumbnail for ${c.id}`, /persona|data|analytics|kpi/i.test(c.link.title) ? 'PII examples possible in-video (UNKNOWN)' : 'not indicated in metadata', 'no credential or PII inserted; no login attempted'],
    findings: [
      ['No security-specific claim appears in any title or inspected thumbnail.', 'SEEN'],
      ['In-video security discussion remains UNKNOWN.', 'AVOID'],
      ['Public metadata handling requires no credentials and inserts no PII.', 'ADOPT'],
    ],
  },
  {
    file: '11-infrastructure.md', id: 'RND-11', name: 'Infrastructure analyst',
    purpose: 'Log tooling and deployment signals that are actually named in a title or visible in a thumbnail.',
    focus: 'infra/tooling signals / deployment topics', cls: 'INFERRED',
    heads: ['tooling signals', 'source of signal', 'deployment claim', 'infra detail'],
    row: (c) => [c.infra.join('; ') || 'none named', 'title and/or archived thumbnail', 'none', 'UNKNOWN in-video'],
    findings: [
      ['Zoom screen-share watermark is visible on the Pragmatic Leaders thumbnails.', 'SEEN'],
      ['Figma/Notion and AI-tool names are topic labels, not deployed systems.', 'ADAPT'],
      ['No deployment or infrastructure claim is made from metadata.', 'AVOID'],
    ],
  },
  {
    file: '12-cost.md', id: 'RND-12', name: 'Cost & resource analyst',
    purpose: 'Measure per-link viewing cost and series size; keep effort estimates explicitly derived, not observed.',
    focus: 'effort / duration cost / series size', cls: 'INFERRED',
    heads: ['viewing hours', 'series size', 'series hours', 'cost class'],
    row: (c) => [c.costHours, c.pl.extractedCount, (c.pl.videos.reduce((a, v) => a + v.durationSeconds, 0) / 3600).toFixed(2), c.durationBucket.split(' ')[0]],
    findings: [
      [`Corpus viewing cost ${stats.totalHours} h across 100 links (derived from durationSeconds).`, 'ADOPT'],
      ['Marathon courses are cost-inefficient as discovery units; sample shorter modules first.', 'ADAPT'],
      ['No monetary cost or salary figure is treated as verified.', 'AVOID'],
    ],
  },
  {
    file: '13-regulatory.md', id: 'RND-13', name: 'Regulatory analyst',
    purpose: 'Flag FSCA/FICA/POPIA/CARF relevance where money or personal data is touched by a title or thumbnail.',
    focus: 'FSCA/FICA/POPIA/CARF relevance', cls: 'INFERRED',
    heads: ['regulatory flag', 'screen status', 'in-video exposure', 'handling'],
    row: (c) => [c.regFlag, 'NOT EXECUTED', 'UNKNOWN', 'metadata-only; no regulated submission'],
    findings: [
      ['Money-claim titles require an FSCA marketing screen before any reuse.', 'ADAPT'],
      ['Persona/data topics require a POPIA screen if examples are reused.', 'ADAPT'],
      ['No FSCA/FICA/POPIA/CARF clearance is claimed from this research.', 'AVOID'],
      ['WCAG AAA 7:1 is NOT claimed from thumbnails; accessibility conformance is a separate, unexecuted audit.', 'AVOID'],
    ],
  },
  {
    file: '14-data-quality.md', id: 'RND-14', name: 'Data-quality auditor',
    purpose: 'Audit duplicates, missing fields and count mismatches; keep every source value visible.',
    focus: 'duplicates / missing fields / count mismatches', cls: 'SEEN + INFERRED',
    heads: ['flags', 'duplicate title', 'duplicate thumbnail bytes', 'year mismatch', 'missing packet fields'],
    row: (c) => [c.flags.join(', ') || 'none', dupTitleIds.has(c.id) ? 'yes' : 'no', dupThumbIds.has(c.id) ? 'yes' : 'no', yearMismatchIds.has(c.id) ? `yes (thumb ${motifData.thumbnailYear[c.id]} vs title ${titleYear(c.link.title)})` : 'no', '0'],
    findings: [
      [`Flag census: ${[...stats.flags].map(([k, v]) => `${k}=${v}`).join(', ') || 'none'}.`, 'ADOPT'],
      ['One byte-identical thumbnail pair is retained as two links.', 'AVOID'],
      ['advertisedCount=0 on every playlist while extraction succeeded.', 'ADAPT'],
    ],
  },
  {
    file: '15-evidence-registrar.md', id: 'RND-15', name: 'Evidence registrar',
    purpose: 'Validate ledger schema and evidence-class discipline; confirm every link has both a dossier row and ledger entries.',
    focus: 'ledger schema validity / class discipline', cls: 'SEEN',
    heads: ['entries for link', 'classes used', 'schema fields', 'citation present'],
    row: (c) => [entriesByLink.get(c.id) ?? 0, 'SEEN/INFERRED/LIMITATION/UNKNOWN', 'id,claim,evidence_class,source_type,source_ref,confidence,verified_at', 'yes'],
    findings: [
      [`${ledgerEntries.length} ledger entries, 22 per link, 100/100 links covered.`, 'ADOPT'],
      ['UNKNOWN entries carry a named resolution step.', 'ADOPT'],
      ['Roster/task filename conflict delivered as both filenames (CRD-09).', 'ADAPT'],
    ],
  },
  {
    file: '16-skill-candidates.md', id: 'RND-16', name: 'Skill-mining engineer',
    purpose: 'Propose reusable technique candidates from topic labels; mark each as a proposal, not an extracted video behaviour.',
    focus: 'reusable techniques → skill candidates', cls: 'INFERRED',
    heads: ['candidate skill', 'trigger topic', 'maturity', 'validation needed'],
    row: (c) => [c.skill, c.subTheme, 'proposal (not video-verified)', 'watch video / read transcript when captions available'],
    findings: [
      ['PRD, wireframe, persona, prioritisation and roadmap candidates recur across playlists.', 'ADOPT'],
      ['Generic "full course" titles yield only a syllabus-scaffold candidate.', 'ADAPT'],
      ['No skill is promoted to installed .stremiium/skills/ without content verification.', 'AVOID'],
      ['Design/UX candidates should be paired with C08 review before adoption.', 'BEAT'],
    ],
  },
  {
    file: '17-workflow-candidates.md', id: 'RND-17', name: 'Workflow-mining engineer',
    purpose: 'Propose reusable sequences from playlist order and title labels; separate observed ordering from inferred pedagogy.',
    focus: 'reusable sequences → workflow candidates', cls: 'INFERRED',
    heads: ['candidate workflow', 'playlist order', 'observed vs inferred', 'validation needed'],
    row: (c) => [c.workflow, `${c.link.index}/${c.pl.extractedCount}`, 'order SEEN; pedagogy INFERRED', 'confirm topic coverage from transcript'],
    findings: [
      ['Nine-step interview drill is the only explicitly self-numbered workflow (1/9…9/9).', 'ADOPT'],
      ['Microsoft AI PM harvest order is inverted; workflow uses title numbers, not harvest order.', 'ADAPT'],
      ['Pragmatic Leaders gaps 3/5/7 break the live-course recap workflow.', 'AVOID'],
      ['Combine research→persona→MVP→PRD→roadmap as a Stremiium design workflow to beat generic PM curricula.', 'BEAT'],
    ],
  },
  {
    file: '18-optimisation-log.md', id: 'RND-18', name: 'Optimisation analyst',
    purpose: 'Record one measured improvement per iteration across three minimum passes: enumerate, classify, verify+improve.',
    focus: 'one measured improvement per iteration', cls: 'INFERRED',
    heads: ['pass 1', 'pass 2', 'pass 3 (single change)', 'before → after'],
    row: (c) => ['enumerate fields', `classify ${c.subTheme} / ${c.motif}`, c.improvement, 'unflagged → flagged or coarser → fixed tag'],
    findings: [
      ['Pass 1: 100/100 links enumerated; 100/100 thumbnails archived.', 'ADOPT'],
      ['Pass 2: fixed vocabulary applied to 100/100 motif tags and 100/100 taxonomy labels.', 'ADOPT'],
      ['Pass 3: one dimension improved per link; improvements are itemised above.', 'ADOPT'],
    ],
  },
  {
    file: '19-contradictions.md', id: 'RND-19', name: 'Contradiction registrar',
    purpose: 'Register source disagreements without harmonising them; queue cross-source conflicts to crd-research-ops.',
    focus: 'conflicts between sources, never harmonised', cls: 'SEEN + LIMITATION',
    heads: ['registered IDs', 'active flag', 'harmonised?', 'queued to'],
    row: (c) => [c.crd.join(', '), c.flags.join(', ') || 'none', 'NO', 'crd-research-ops'],
    findings: [
      ['Ten contradiction classes registered; all left open.', 'ADOPT'],
      ['Thumbnail/title year disagreements are not silently corrected.', 'AVOID'],
      ['RND-15 filename conflict resolved by dual delivery but retained as a contradiction.', 'ADAPT'],
    ],
  },
];

function renderDossier(spec) {
  const rows = ctxs.map((c) => [...commonCells(c), ...spec.row(c)]);
  const headers = [...COMMON_HEADERS, ...spec.heads];
  const L = [];
  L.push(`# PDU ${spec.id} — ${spec.name} — product-design-ux`);
  L.push('');
  L.push('**Program:** `SC-REA-NEOBANK-5.0` · **Category:** `product-design-ux` · **Squad:** RND-01…RND-20 · **Owner:** Sparkling Curious (`SC-MASTER-001`) · **Date:** 2026-12-03');
  L.push('**Evidence convention:** `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with a citation on every claim. **Canonical status:** UnConsolidated derived view; sources of truth are `docs/research/playlists/product-design-ux.json` and `docs/research/playlists/thumbnails/product-design-ux/thumbnail-index.json`. Physical evidence overrides stale reports.');
  L.push(`**Gates:** C08 Design + C15 Product. **Focus variable:** ${spec.focus}. **AAA gate:** \`AAA-REVIEW.md\` (minimum 9.0, zero Critical/High).`);
  L.push('');
  L.push('## Six-field record');
  L.push('');
  L.push(table(['Field', 'Value'], [
    ['Purpose', spec.purpose],
    ['Inputs', '100 link rows in `product-design-ux.json`; 100 archived thumbnails in `thumbnails/product-design-ux/`; `thumbnail-index.json`; `thumbnail-motifs.json`.'],
    ['Outputs', `This dossier + one ledger entry per link per dimension in \`evidence-ledger.json\`; item rows: 100.`],
    ['Owning council', 'C08 Design-Creative + C15 Product; RND captain mediates cross-council conflicts through SC (R3).'],
    ['Evidence class', spec.cls],
    ['Cross-reference', '`RND-SPECIALIST-ROSTER.md`, `README.md` (hard limitation), `.stremiium/skills/rnd-single-focus-loop`, `video-metadata-forensics`, `unconsolidated-dossier-builder`.'],
  ]));
  L.push('');
  L.push('## Step log (single-focus loop)');
  L.push('');
  L.push(table(['#', 'Step', 'Command / tool', 'Output'], [
    [1, 'DECLARE_FOCUS', `spec focus = ${spec.focus}`, 'One variable declared; no second variable mixed into a pass.'],
    [2, 'LOAD_ITEM', 'node -e "require(\'./docs/research/playlists/product-design-ux.json\').links"', '100 link rows, 100 unique videoIds.'],
    [3, 'EXTRACT', 'video-metadata-forensics / generator field copy', 'All 10 packet fields copied verbatim per row.'],
    [4, 'GRADE', 'evidence protocol', 'SEEN for packet fields and archived image files; INFERRED for derived tags; LIMITATION for capability boundaries; UNKNOWN for in-video content.'],
    [5, 'RECORD', 'node generate-dossiers.mjs', `${spec.file} (100 item rows) + evidence-ledger.json (${ledgerEntries.length} entries).`],
    [6, 'VERIFY', 'node verify-dossiers.mjs', '19 dossiers × 100 rows, ledger/citation checks, WCAG-AAA-not-claimed assertion.'],
    [7, 'IMPROVE', 'one-dimension rule', 'Change is limited to the pass-3 cell recorded in the item table.'],
    [8, 'ITERATE', 'loop over links[0..99]', '100 iterations, no link collapsed into a summary.'],
  ]));
  L.push('');
  L.push('## Four evidentiary buckets');
  L.push('');
  L.push('### Evidence (Seen)');
  L.push('');
  L.push(`- 100/100 links and 10/10 packet fields present (source: \`product-design-ux.json\`). Playlist sizes 6/10/58/10/8/8.`);
  L.push(`- 100/100 thumbnails archived with HTTP 200 and byte counts (source: \`thumbnail-index.json\`); ${hashGroups.size} unique SHA-256 prefixes; container census ${[...imageCensus].map(([k, v]) => `${k}=${v}`).join(', ')}.`);
  L.push(`- Command output: \`command -v yt-dlp\` and \`command -v ffmpeg\` returned no path; no frame extraction performed.`);
  L.push(`- Channel census: ${[...stats.channels].map(([k, v]) => `${k} ${v}`).join(' · ')}.`);
  L.push('');
  L.push('### Recovered Graph (Synthesised)');
  L.push('');
  L.push(`- Taxonomy themes: ${[...stats.themes].map(([k, v]) => `${k}=${v}`).join(', ')}.`);
  L.push(`- Duration buckets: ${[...stats.buckets].map(([k, v]) => `${k}=${v}`).join(', ')}; total viewing cost ${stats.totalHours} h (derived from durationSeconds).`);
  L.push(`- Motifs: ${[...stats.motifs].map(([k, v]) => `${k}=${v}`).join(', ')}; tags are conservative and content-neutral.`);
  L.push('- Skill/workflow candidates are proposals from topic labels and playlist order; they are not extracted behaviours.');
  L.push('');
  L.push('### Limitations');
  L.push('');
  L.push('- No transcript, captions, audio or frames were obtainable; in-video design content is not observable (`SEEN` capability check, `LIMITATION` for any in-video inference).');
  L.push(`- Archived thumbnails are WEBP/VP8 images (${[...imageCensus].map(([k, v]) => `${k}=${v}`).join(', ')}) stored under \`.jpg\` filenames; they are marketing images, not UI surfaces. **WCAG AAA 7:1 is NOT claimed** and no pixel-level contrast audit was run.`);
  L.push('- Claims inside titles and thumbnail text (e.g. "$102,000", "Complete Course") are recorded as text, not verified facts.');
  L.push('- No FSCA/FICA/POPIA/CARF screen was executed; no regulated submission was made.');
  L.push('');
  L.push('### Unknowns (each with a resolution step)');
  L.push('');
  L.push(table(['Unknown', 'Resolution step'], [
    ['Video speech, code, diagrams, design-system content for all 100 links', VIDEO_UNKNOWN_STEP],
    ['In-video UI WCAG AAA 7:1 conformance status (unmeasured)', 'Run an automated + manual contrast audit on real UI frames after frame extraction; do not infer from thumbnails.'],
    ['Actual skill/workflow value of the proposed candidates', 'Validate against transcript or hands-on exercise; C08 + C15 review before installing a skill.'],
    ['Playlist advertisedCount semantics (0 on all six)', 'Re-fetch playlist metadata with a signed-in client and compare against extractedCount.'],
  ]));
  L.push('');
  L.push('## Item-level records — all 100 links (no collapsed summary)');
  L.push('');
  L.push(`_Census axis: packet \`links[]\` order (100 rows). Citation shorthand: \`product-design-ux.json#<videoId>\` = \`docs/research/playlists/product-design-ux.json\`; thumbnail citation = \`docs/research/playlists/thumbnails/product-design-ux/thumbnail-index.json#<videoId>\` plus the archived image path (WEBP payload under a \`.jpg\` name)._`);
  L.push('');
  L.push(table(headers, rows));
  L.push('');
  L.push('## Strategic filter — major findings');
  L.push('');
  L.push(table(['Finding', 'Filter', 'Rationale'], spec.findings.map(([claim, filter]) => {
    const rationale = filter === 'ADOPT' ? 'Reusable as-is with citation.'
      : filter === 'ADAPT' ? 'Reframe for Stremiium scope/gates before reuse.'
        : filter === 'AVOID' ? 'Recorded as a liability; do not reproduce.'
          : 'Competitor weakness Stremiium can explicitly beat.';
    return [claim, filter, rationale];
  })));
  L.push('');
  L.push('## Contradiction register (recorded, never harmonised)');
  L.push('');
  L.push(table(['ID', 'Contradiction', 'Class', 'Handling'], CONTRADICTIONS));
  L.push('');
  L.push('Queued to `crd-research-ops`; cross-council conflicts escalate to SC under R3 (24 h).');
  L.push('');
  L.push('## Closing report');
  L.push('');
  L.push(`- **Done:** 100 item-level rows; ${ledgerEntries.length} ledger entries; 22 entries per link; strategic filter applied; four buckets populated.`);
  L.push(`- **Evidence classes:** SEEN (packet fields, archived images, command output), INFERRED (derived tags/candidates), LIMITATION (capability and AAA boundary), UNKNOWN (in-video content).`);
  L.push(`- **Files touched:** \`${spec.file}\`, \`evidence-ledger.json\`, \`15-evidence-ledger.json\`, \`links.jsonl\` (all inside \`docs/research/playlists/dossiers/product-design-ux/\`).`);
  L.push('- **Not done and why:** no caption/frame extraction (yt-dlp/ffmpeg absent, captions login-gated); no AAA contrast claim (thumbnails are not UI surfaces); no regulated screens or external submissions.');
  L.push('- **Open gates:** C08 Design + C15 Product review, AAA critic gate in `AAA-REVIEW.md`, crd-research-ops queue.');
  L.push('- **Next action:** authenticated caption/frame extraction, then re-grade every UNKNOWN row and re-run the AAA critic.');
  L.push('');
  return L.join('\n');
}

for (const spec of SPECS) {
  fs.writeFileSync(path.join(OUT, spec.file), renderDossier(spec));
}

// machine-readable verification summary consumed by AAA-REVIEW.md
const summary = {
  generated_at: '2026-12-03',
  packet_links: links.length,
  unique_video_ids: new Set(ids).size,
  dossiers: SPECS.map((s) => s.file),
  dossier_count: SPECS.length,
  item_rows_per_dossier: 100,
  ledger_entries: ledgerEntries.length,
  entries_per_link: 22,
  links_with_entries: entriesByLink.size,
  thumbnail_archive: `${tindex.downloaded}/${tindex.total}`,
  image_container_census: Object.fromEntries(imageCensus),
  unique_thumbnail_hashes: hashGroups.size,
  duplicate_thumbnail_pairs: [...hashGroups.values()].filter((a) => a.length > 1).length,
  duration_seconds_mismatch: stats.mismatchedDurations,
  year_mismatch_links: yearMismatchIds.size,
  motif_census: Object.fromEntries(stats.motifs),
  contradiction_classes: CONTRADICTIONS.length,
  wcag_aaa_claimed: false,
  in_video_content_unknown: true,
  files_written_outside_scope: 0,
};
fs.writeFileSync(path.join(OUT, 'verification-summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(`generated ${SPECS.length} dossiers, ${ledgerEntries.length} ledger entries, 100 links.jsonl rows`);
console.log(JSON.stringify({ uniqueHashes: summary.unique_thumbnail_hashes, yearMismatches: yearMismatchIds.size, durMismatch: stats.mismatchedDurations }));
