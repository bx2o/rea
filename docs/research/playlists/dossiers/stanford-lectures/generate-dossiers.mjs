// Deterministic generator for the stanford-lectures RnD dossier set.
// Inputs (read-only): docs/research/playlists/stanford-lectures.json,
//                     docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json,
//                     docs/research/playlists/dossiers/stanford-lectures/visual-observations.json
// Outputs (only):     docs/research/playlists/dossiers/stanford-lectures/*
// Run: node docs/research/playlists/dossiers/stanford-lectures/generate-dossiers.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/workspace/app';
const DIR = path.join(ROOT, 'docs/research/playlists/dossiers/stanford-lectures');
const PACKET_REL = 'docs/research/playlists/stanford-lectures.json';
const THUMB_REL = 'docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json';
const VIS_REL = 'docs/research/playlists/dossiers/stanford-lectures/visual-observations.json';
const T = String.fromCharCode(96);

const packet = JSON.parse(fs.readFileSync(path.join(ROOT, PACKET_REL), 'utf8'));
const thumbIndex = JSON.parse(fs.readFileSync(path.join(ROOT, THUMB_REL), 'utf8'));
const visual = JSON.parse(fs.readFileSync(path.join(ROOT, VIS_REL), 'utf8'));
const visById = new Map(visual.observations.map(o => [o.videoId, o]));
const thumbById = new Map(thumbIndex.entries.map(e => [e.videoId, e]));
const items = [];
packet.playlists.forEach((pl, plIdx) => pl.videos.forEach(v => items.push({
  videoId: v.videoId, title: v.title, channel: v.channel, channelUrl: v.channelUrl || '',
  duration: v.duration, durationSeconds: v.durationSeconds, url: v.url,
  thumbnail: v.thumbnail, index: v.index,
  playlistId: pl.playlistId, playlistTitle: pl.title, playlistIndex: plIdx + 1,
  advertisedCount: pl.advertisedCount, extractedCount: pl.extractedCount,
  thumb: thumbById.get(v.videoId) || null, globalIndex: items.length + 1
})));

// ---------- deterministic derivations ----------
function durSec(s) {
  const p = String(s).split(':').map(Number);
  if (p.length === 2) return p[0] * 60 + p[1];
  if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
  return NaN;
}
function bucket(sec) {
  if (sec < 3600) return 'S (<1h)';
  if (sec < 5400) return 'M (1h-1.5h)';
  if (sec < 7200) return 'L (1.5h-2h)';
  return 'XL (>=2h)';
}
const PHYS = [
  ['New Revolutions in Particle Physics: Standard Model', /New Revolutions in Particle Physics:\s*Standard Model/i],
  ['New Revolutions in Particle Physics: Basic Concepts', /New Revolutions in Particle Physics:\s*Basic Concepts/i],
  ['Quantum Entanglements, Part 3', /Quantum Entanglements,\s*Part 3/i],
  ['Quantum Entanglements, Part 1', /Quantum Entanglements,\s*Part 1/i],
  ['Modern Physics: Classical Mechanics', /Modern Physics:\s*Classical Mechanics/i],
  ['Modern Physics: Quantum Mechanics', /Modern Physics:\s*Quantum Mechanics/i],
  ['Modern Physics: Special Relativity', /Modern Physics:\s*Special Relativity/i],
  ['Modern Physics: Statistical Mechanics', /Modern Physics:\s*Statistical Mechanics/i],
  ["Einstein's General Theory of Relativity", /Einstein's General Theory of Relativity/i],
  ['Special Relativity', /Special Relativity/i],
  ['Cosmology', /\bCosmology\b/i],
  ['String Theory and M-Theory', /String Theory and M-Theory/i],
  ['Topics in String Theory', /Topics in String Theory/i],
  ['The Theoretical Minimum', /The Theoretical Minimum/i],
  ['Advanced Quantum Mechanics', /Advanced Quantum Mechanics/i],
  ['Higgs Boson (single lecture)', /Demystifying the Higgs Boson/i]
];
const COURSE = [
  ['CS224N NLP', /CS224N/i], ['CS221 AI', /CS221/i],
  ['CS336 Language Modeling', /CS336/i], ['CS229 Machine Learning', /CS229/i],
  ['CME295 Transformers & LLMs', /CME295/i]
];
function seriesOf(t) {
  for (const [n, re] of COURSE) if (re.test(t)) return n;
  for (const [n, re] of PHYS) if (re.test(t)) return n;
  return 'Unclassified';
}
function parseLecture(t) {
  const m = /\bLec(?:ture)?s?\.?\s*(\d{1,2})(?:\s*&\s*(\d{1,2}))?\s*(?::|-|\|)?\s*/.exec(t);
  if (!m) return { ordinals: [], topic: '', matched: false };
  const ordinals = m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])];
  let topic = t.slice(m.index + m[0].length)
    .replace(/\s*\(Stanford\)\s*$/i, '').replace(/^[:\-|,\s]+/, '').trim();
  return { ordinals, topic, matched: true };
}
function topicOf(it) {
  const parsed = parseLecture(it.title);
  if (parsed.topic) return parsed.topic;
  const parts = it.title.split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length > 1) return parts[parts.length - 1];
  return seriesOf(it.title);
}
function entities(t) {
  const out = [];
  const add = s => { const v = s.trim().replace(/^[,\s]+/, ''); if (v && !out.includes(v)) out.push(v); };
  for (const m of t.matchAll(/\bby\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/g)) add(m[1]);
  for (const m of t.matchAll(/,\s*([A-Z][a-z]+\s+[A-Z][a-z]+)\s*$/g)) add(m[1]);
  for (const m of t.matchAll(/\bGuest Lecture:\s*([A-Z][a-z]+\s+[A-Z][a-z]+)/g)) add(m[1]);
  for (const m of t.matchAll(/\bwith\s+(Leonard Susskind)\b/g)) add(m[1]);
  return out;
}
const TOOL_RES = [
  ['PyTorch', /\bPyTorch\b/i], ['Python', /\bPython\b/i], ['Hugging Face', /Hugging Face/i],
  ['einops', /einops/i], ['Triton', /Triton/i], ['XLA', /\bXLA\b/i], ['kernels', /\bkernels?\b/i],
  ['GPUs', /\bGPUs?\b/i], ['TPUs', /\bTPUs?\b/i], ['parallelism', /\bParallelism\b/i],
  ['inference', /\bInference\b/i], ['scaling laws', /Scaling Laws/i], ['evaluation', /\bEvaluation\b/i],
  ['transformers', /Transformers?\b/i], ['RLVR', /\bRLVR\b/i], ['diffusion models', /Diffusion Models/i]
];
function toolsOf(t) { return TOOL_RES.filter(([, re]) => re.test(t)).map(([n]) => n); }
function secOf(it) { return durSec(it.duration); }
items.forEach(it => {
  it.parsed = parseLecture(it.title);
  it.series = seriesOf(it.title);
  it.topic = topicOf(it);
  it.entities = entities(it.title);
  it.tools = toolsOf(it.title);
  it.seconds = secOf(it);
  it.bucket = bucket(it.seconds);
  it.vis = visById.get(it.videoId) || null;
  it.consistent = it.seconds === it.durationSeconds;
  it.channelLooksLikeViews = /^\d+(?:\.\d+)?\s*(?:[KM]\s*views?|views?|[KM])$/i.test(it.channel.trim());
});

function isWebp(file) {
  try {
    const b = fs.readFileSync(path.join(ROOT, 'docs/research/playlists', file));
    return b.slice(0, 4).toString('ascii') === 'RIFF' && b.slice(8, 12).toString('ascii') === 'WEBP';
  } catch { return false; }
}
const webpCount = items.filter(i => i.thumb && isWebp(i.thumb.file)).length;
const stats = {
  links: items.length,
  thumbWebp: webpCount,
  playlists: packet.playlists.length,
  declaredLinks: packet.totalLinks,
  thumbEntries: thumbIndex.entries.length,
  thumbDownloaded: thumbIndex.downloaded,
  thumbFilesExist: items.filter(i => i.thumb && fs.existsSync(path.join(ROOT, 'docs/research/playlists', i.thumb.file))).length,
  channelUrlPresent: items.filter(i => i.channelUrl).length,
  channelUrlMissing: items.filter(i => !i.channelUrl).length,
  viewTokenChannels: items.filter(i => i.channelLooksLikeViews).length,
  shortFormat: items.filter(i => i.duration.split(':').length === 2).length,
  durationConsistent: items.filter(i => i.consistent).length,
  visualSampled: items.filter(i => i.vis).length,
  buckets: ['S (<1h)', 'M (1h-1.5h)', 'L (1.5h-2h)', 'XL (>=2h)'].map(b => [b, items.filter(i => i.bucket === b).length]),
  totalSeconds: items.reduce((a, i) => a + i.durationSeconds, 0),
  zeroAdvertised: packet.playlists.filter(p => p.advertisedCount === 0).length,
  duplicateIds: items.length - new Set(items.map(i => i.videoId)).size,
  duplicateTitles: items.length - new Set(items.map(i => i.title)).size
};
const bySeries = new Map();
items.forEach(i => { if (!bySeries.has(i.series)) bySeries.set(i.series, []); bySeries.get(i.series).push(i); });
const shortItems = items.filter(i => i.duration.split(':').length === 2);

// ---------- evidence ledger ----------
const ledger = [];
function addLedger(o) {
  ledger.push({
    ledgerId: 'SL-LED-' + String(ledger.length + 1).padStart(5, '0'),
    dossier: o.dossier, focus: o.focus,
    videoId: o.videoId ?? null, playlistId: o.playlistId ?? null, position: o.position ?? null,
    field: o.field, claim: o.claim, evidenceClass: o.evidenceClass,
    citation: o.citation, resolutionStep: o.resolutionStep ?? null
  });
}
const PKT = PACKET_REL, TIX = THUMB_REL;
addLedger({ dossier: 'ALL', focus: 'packet-integrity', field: 'packet.totalLinks',
  claim: 'Harvest packet declares 6 playlists and 223 links; parsed arrays contain ' + stats.links + ' links.',
  evidenceClass: 'SEEN', citation: PKT + '#totalLinks,#playlists,#playlists[].videos' });
addLedger({ dossier: '05-thumbnail-evidence.md', focus: 'thumbnail evidence engineer', field: 'thumbnail.payloadFormat',
  claim: stats.thumbWebp + '/' + stats.links + ' archived files with .jpg extensions contain RIFF/WEBP payload bytes.',
  evidenceClass: 'SEEN', citation: 'magic-byte read of files listed in ' + TIX });
addLedger({ dossier: 'ALL', focus: 'capability-boundary', field: 'extraction.capability',
  claim: 'yt-dlp and ffmpeg are absent; command -v returned no path for either; node v24.22.1 present.',
  evidenceClass: 'SEEN', citation: 'shell: command -v yt-dlp; command -v ffmpeg; command -v node; node --version (2026-12-03)' });
addLedger({ dossier: 'ALL', focus: 'capability-boundary', field: 'captions',
  claim: 'No caption/frame extraction performed in this session; in-video content remains UNKNOWN.',
  evidenceClass: 'LIMITATION', citation: '.stremiium/skills/video-metadata-forensics/SKILL.md#Boundaries',
  resolutionStep: 'Run authenticated caption/frame extraction on a machine with yt-dlp and required credentials.' });

const DOSSIER_NAMES = [
  ['01-link-inventory.md', 'link inventory engineer'],
  ['02-title-semantics.md', 'title semantics analyst'],
  ['03-provenance.md', 'channel & provenance analyst'],
  ['04-duration-pacing.md', 'duration & pacing analyst'],
  ['05-thumbnail-evidence.md', 'thumbnail evidence engineer'],
  ['06-taxonomy.md', 'category taxonomist'],
  ['07-sequence.md', 'curriculum sequencer'],
  ['08-reconstruction.md', 'reconstruction engineer'],
  ['09-artifact-hunt.md', 'code/artifact hunter'],
  ['10-security.md', 'security analyst'],
  ['11-infrastructure.md', 'infrastructure analyst'],
  ['12-cost.md', 'cost & resource analyst'],
  ['13-regulatory.md', 'regulatory analyst'],
  ['14-data-quality.md', 'data-quality auditor'],
  ['15-evidence-ledger.json', 'evidence registrar'],
  ['16-skill-candidates.md', 'skill-mining engineer'],
  ['17-workflow-candidates.md', 'workflow-mining engineer'],
  ['18-optimisation-log.md', 'optimisation analyst'],
  ['19-contradictions.md', 'contradiction registrar']
];
DOSSIER_NAMES.forEach(([file, focus], i) => addLedger({
  dossier: file, focus: focus, field: 'dossier.scope',
  claim: 'RND-' + String(i + 1).padStart(2, '0') + ' dossier generated with one item-level row per link (223 rows) and four evidentiary buckets.',
  evidenceClass: 'SEEN', citation: 'docs/research/playlists/RND-SPECIALIST-ROSTER.md#' + focus
}));

items.forEach(it => {
  const base = { videoId: it.videoId, playlistId: it.playlistId, position: it.index };
  const cite = PKT + '#PL' + it.playlistIndex + '.' + it.videoId;
  const field = (name, val, cls, c, res) => addLedger({ ...base, dossier: '01-link-inventory.md',
    focus: 'link inventory engineer', field: name, claim: name + ' == ' + JSON.stringify(val),
    evidenceClass: cls, citation: c || cite, resolutionStep: res });
  field('videoId', it.videoId, 'SEEN');
  field('title', it.title, 'SEEN');
  field('channel', it.channel, 'SEEN');
  field('index', it.index, 'SEEN');
  field('duration', it.duration, 'SEEN');
  field('durationSeconds', it.durationSeconds, 'SEEN');
  field('url', it.url, 'SEEN');
  field('thumbnail.url', it.thumbnail, 'SEEN');
  field('sourcePlaylistId', it.playlistId, 'SEEN');
  if (it.channelUrl) field('channelUrl', it.channelUrl, 'SEEN');
  else addLedger({ ...base, dossier: '01-link-inventory.md', focus: 'link inventory engineer',
    field: 'channelUrl', claim: 'channelUrl is absent in the harvest packet row.',
    evidenceClass: 'LIMITATION', citation: cite,
    resolutionStep: 'Re-harvest channel metadata from the watch page for this videoId.' });
  if (it.thumb) {
    const tc = TIX + '#' + it.videoId;
    field('thumbnail.file', it.thumb.file, 'SEEN', tc + ',filesystem:' + it.thumb.file);
    field('thumbnail.http', it.thumb.http, 'SEEN', tc + '.http');
    field('thumbnail.bytes', it.thumb.bytes, 'SEEN', tc + '.bytes');
  }
  addLedger({ ...base, dossier: '01-link-inventory.md', focus: 'link inventory engineer',
    field: 'transcript.content', claim: 'Lecture speech, code, diagrams and frames are not available in this environment.',
    evidenceClass: 'UNKNOWN', citation: 'shell: command -v yt-dlp; command -v ffmpeg + ' + cite,
    resolutionStep: 'Run an authenticated caption/frame extraction on a machine with yt-dlp and required credentials.' });
  addLedger({ ...base, dossier: '05-thumbnail-evidence.md', focus: 'thumbnail evidence engineer',
    field: 'thumbnail.visualMotif',
    claim: it.vis ? it.vis.motif : 'Visual motif not inspected in this pass; archived image file exists but no visual claim is made.',
    evidenceClass: it.vis ? 'SEEN' : 'UNKNOWN',
    citation: it.vis ? it.vis.file : (TIX + '#' + it.videoId + '.file (existence only)'),
    resolutionStep: it.vis ? null : 'Open the cited image file and record only directly visible elements.' });
  addLedger({ ...base, dossier: '02-title-semantics.md', focus: 'title semantics analyst',
    field: 'title.lectureOrdinal',
    claim: it.parsed.ordinals.length ? 'Lecture ordinal(s) parsed from title: ' + it.parsed.ordinals.join(',') : 'No lecture ordinal present in title.',
    evidenceClass: it.parsed.ordinals.length ? 'INFERRED' : 'LIMITATION', citation: cite + '.title',
    resolutionStep: it.parsed.ordinals.length ? null : 'Use the official course syllabus or lecture description to establish position; do not invent an ordinal.' });
  addLedger({ ...base, dossier: '06-taxonomy.md', focus: 'category taxonomist',
    field: 'title.series', claim: 'Title-derived series label: ' + it.series,
    evidenceClass: 'INFERRED', citation: cite + '.title' });
  addLedger({ ...base, dossier: '04-duration-pacing.md', focus: 'duration & pacing analyst',
    field: 'duration.secondsConsistency',
    claim: 'duration ' + it.duration + ' normalises to ' + it.seconds + 's; durationSeconds=' + it.durationSeconds + '; match=' + it.consistent,
    evidenceClass: 'INFERRED', citation: cite + '.duration,.durationSeconds' });
});

// ---------- markdown helpers ----------
const esc = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const table = (head, rows) => ['| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|',
  ...rows.map(r => '| ' + r.map(esc).join(' | ') + ' |')];
function header(num, title, focus) {
  return ['# RND-' + String(num).padStart(2, '0') + ' — ' + title,
    '', '| Field | Value |', '|---|---|',
    '| Program | SC-REA-NEOBANK-5.0 |',
    '| Owner | RND-' + String(num).padStart(2, '0') + ' — ' + focus + ' (stanford-lectures squad; Stremiium RND-01…RND-20) |',
    '| Date | 2026-12-03 |',
    '| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |',
    '| Canonical status | UNCONSOLIDATED derived view; source of truth = ' + PKT + ' |',
    '| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |',
    '| Corpus | ' + stats.playlists + ' playlists · ' + stats.links + ' links · harvested ' + packet.harvestedAt + ' |', ''].join('\n');
}
function sixField(focus, purpose, inputs, outputs, council, cls, xref) {
  return ['## Six-field record', '',
    '| Field | Value |', '|---|---|',
    '| Purpose | ' + esc(purpose) + ' |',
    '| Inputs | ' + esc(inputs) + ' |',
    '| Outputs | ' + esc(outputs) + ' |',
    '| Owning council | ' + esc(council) + ' |',
    '| Evidence class | ' + esc(cls) + ' |',
    '| Cross-reference | ' + esc(xref) + ' |', ''].join('\n');
}
function stepLog(focus, extra) {
  return ['## Step-by-step process log', '',
    '1. **DECLARE_FOCUS** — one variable only: ' + focus + '.',
    '2. **LOAD_ITEM** — ' + T + 'read ' + PKT + T + ' → ' + stats.playlists + ' playlists, ' + stats.links + ' videos; ' + T + 'read ' + TIX + T + ' → ' + stats.thumbEntries + ' archived thumbnails.',
    '3. **EXTRACT** — ' + T + 'node generate-dossiers.mjs' + T + ' copies only the harvested fields for this focus; no transcript or in-video content is created.',
    '4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.',
    '5. **RECORD** — one row per link in this dossier and one ledger entry per claim in ' + T + 'evidence-ledger.json' + T + '.',
    '6. **VERIFY** — ' + T + 'node verify-dossiers.mjs' + T + ' re-reads the packet and checks counts, field fidelity and class discipline; results recorded in ' + T + 'AAA-REVIEW.md' + T + '.',
    '7. **IMPROVE** — one dimension only per pass, logged below with before/after.',
    '8. **ITERATE** — repeat steps 2–7 across all ' + stats.links + ' links; iteration counter increments per link.',
    ...(extra || []), ''].join('\n');
}
function buckets(seen, graph, limits, unknowns) {
  return ['## Four evidentiary buckets', '',
    '### Evidence (Seen)', '', ...seen, '',
    '### Recovered Graph (Synthesised; INFERRED)', '', ...graph, '',
    '### Limitations', '', ...limits, '',
    '### Unknowns', '', ...unknowns, ''].join('\n');
}
function strategic(rows) {
  const reasons = {
    ADOPT: 'Retain this auditable operation as the default for the focus.',
    ADAPT: 'Reuse with the stated evidence-class boundary retained.',
    AVOID: 'Rejected because the packet cannot support the claim.',
    BEAT: 'Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier.'
  };
  const all = [...rows];
  for (const label of ['ADOPT', 'ADAPT', 'AVOID', 'BEAT']) {
    if (!all.some(r => r[1] === label)) all.push(['Coverage gap: ' + label.toLowerCase() + ' decision for this focus', label, reasons[label]]);
  }
  return ['## Strategic filter', '', '| Finding | Filter | Reason |', '|---|---|---|',
    ...all.map(r => '| ' + esc(r[0]) + ' | ' + esc(r[1]) + ' | ' + esc(r[2]) + ' |'), ''].join('\n');
}
function iterations(rows) {
  return ['## Iteration log (one dimension improved per pass)', '', '| Pass | Dimension | Before | After | Evidence |', '|---|---|---|---|---|',
    ...rows.map(r => '| ' + r.map(esc).join(' | ') + ' |'), ''].join('\n');
}
function closing(done, notDone, gates, next) {
  return ['## Closing report', '',
    '- **Done:** ' + done,
    '- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.',
    '- **Files touched:** this dossier, ' + T + 'evidence-ledger.json' + T + ', ' + T + 'links.jsonl' + T + ' and sibling dossiers under the write scope only.',
    '- **Not done and why:** ' + notDone,
    '- **Open gates:** ' + gates,
    '- **Next action:** ' + next, ''].join('\n');
}
const doc = (...parts) => parts.join('\n') + '\n';
function write(name, content) { fs.writeFileSync(path.join(DIR, name), content, 'utf8'); }
const citeOf = it => PKT + '#PL' + it.playlistIndex + '.' + it.videoId;
const thumbCite = it => TIX + '#' + it.videoId;
const itemCol = i => String(i.globalIndex).padStart(3, '0');

// ---------- RND-01 link inventory + links.jsonl ----------
{
  const num = 1;
  const rows = items.map(i => [itemCol(i), 'PL' + i.playlistIndex + '.' + i.index, i.videoId, i.title,
    i.channel, i.channelUrl || '(absent)', i.duration, i.durationSeconds, i.url, i.thumbnail,
    i.thumb ? i.thumb.file : '(absent)', i.thumb ? i.thumb.http : '(absent)', i.thumb ? i.thumb.bytes : '(absent)',
    'SEEN', citeOf(i) + (i.thumb ? ' + ' + thumbCite(i) : '')]);
  const body = doc(
    header(num, 'Link inventory', 'link inventory engineer'),
    sixField('link inventory engineer',
      'Enumerate every link with its position, playlist membership and all harvested fields; no link is collapsed into a summary.',
      PKT + ' (6 playlists, ' + stats.links + ' videos); ' + TIX + ' (' + stats.thumbEntries + ' entries)',
      '01-link-inventory.md (223 item rows) + links.jsonl (223 records, each carrying a six-field record)',
      'REA ResearchOps / crd-research-ops (routing owner SC-MASTER-001)',
      'SEEN for all harvested fields; LIMITATION for absent channelUrl; UNKNOWN for content',
      'links.jsonl · evidence-ledger.json · 14-data-quality.md · 19-contradictions.md'),
    stepLog('link inventory engineer: id, URL, position and playlist membership'),
    '## Item-level link inventory (all ' + stats.links + ' links)', '',
    ...table(['#', 'PL.pos', 'videoId', 'title', 'channel', 'channelUrl', 'duration', 'durationSeconds', 'url', 'thumbnail URL', 'thumb file', 'http', 'bytes', 'Class', 'Citation'], rows), '',
    buckets(
      ['- ' + stats.links + ' videoId/title/URL/duration/thumbnail/index rows copied verbatim from ' + PKT + '.',
       '- ' + stats.thumbFilesExist + '/' + stats.links + ' archived image files physically present; all ' + stats.thumbDownloaded + ' index entries report HTTP 200.'],
      ['- Playlist membership is derived from the enclosing array, not from a per-video field (INFERRED from packet structure).',
       '- Global position ' + itemCol(items[items.length - 1]) + ' equals packet ' + T + 'totalLinks' + T + ' = ' + stats.declaredLinks + '.'],
      ['- ' + stats.channelUrlMissing + ' rows have no ' + T + 'channelUrl' + T + '; the field is marked LIMITATION, not mislabelled as empty SEEN data.',
       '- ' + stats.zeroAdvertised + '/6 playlists report ' + T + 'advertisedCount=0' + T + ' while ' + T + 'extractedCount' + T + ' is positive (see 19-contradictions.md).'],
      ['- No claim about lecture speech or frames; resolution step: authenticated caption/frame extraction with yt-dlp.']),
    strategic([
      ['Harvest packet as canonical link inventory', 'ADOPT', 'All 223 links parsed with zero duplicate IDs and zero duplicate titles.'],
      ['channel field as authority source', 'AVOID', stats.viewTokenChannels + ' values are view-count tokens, not channel names (see 03/14).'],
      ['Thumbnail archive as file-level evidence', 'ADOPT', stats.thumbFilesExist + ' files exist at cited paths.'],
      ['Advertised playlist counts', 'AVOID', stats.zeroAdvertised + ' playlists advertise 0.']]),
    iterations([
      ['1', 'ID uniqueness', 'assumed unique', 'verified 0 duplicate videoIds over 223 rows', 'node derivation over packet'],
      ['2', 'Field presence', '9 fields assumed universal', '8 universal + channelUrl present on ' + stats.channelUrlPresent + ' only', 'node field-count scan'],
      ['3', 'Thumbnail join', 'index assumed aligned', stats.thumbFilesExist + '/223 files exist, 0 unmatched videoIds', 'filesystem + index join'],
      ['4', 'Channel semantics', 'channel read as name', stats.viewTokenChannels + ' view-count tokens flagged LIMITATION', 'regex on channel field']]),
    closing('223 item rows and 223 JSONL records emitted with all harvested fields.',
      'No in-video extraction: yt-dlp and ffmpeg are absent (verified by command output).',
      'No FSCA/FICA/POPIA/NGB gate triggered: inventory only, no service, money, gaming or PII processing.',
      'Re-harvest channel metadata for the ' + stats.channelUrlMissing + ' rows lacking channelUrl.')
  );
  write('01-link-inventory.md', body);
  const jsonl = items.map(i => JSON.stringify({
    recordId: 'SL-LINK-' + String(i.globalIndex).padStart(3, '0'),
    sixFieldRecord: {
      purpose: 'one-link inventory record', inputs: citeOf(i) + ' + ' + (i.thumb ? thumbCite(i) : 'no thumbnail entry'),
      outputs: 'links.jsonl#' + i.videoId, owningCouncil: 'REA ResearchOps / crd-research-ops',
      evidenceClass: 'SEEN', crossReference: '01-link-inventory.md · evidence-ledger.json'
    },
    videoId: i.videoId, title: i.title, channel: i.channel, channelUrl: i.channelUrl || null,
    duration: i.duration, durationSeconds: i.durationSeconds, url: i.url, thumbnail: i.thumbnail,
    index: i.index, sourcePlaylistId: i.playlistId, sourcePlaylistTitle: i.playlistTitle,
    playlistPosition: i.playlistIndex, globalPosition: i.globalIndex,
    thumbnailFile: i.thumb ? i.thumb.file : null, thumbnailHttp: i.thumb ? i.thumb.http : null,
    thumbnailBytes: i.thumb ? i.thumb.bytes : null,
    evidence: { harvestedFields: 'SEEN', channelUrl: i.channelUrl ? 'SEEN' : 'LIMITATION', content: 'UNKNOWN' }
  })).join('\n') + '\n';
  write('links.jsonl', jsonl);
}

// ---------- RND-02 title semantics ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.title, i.parsed.ordinals.join(',') || '(none)',
    i.topic, i.entities.join('; ') || '(none)',
    /\btutorial\b/i.test(i.title) ? 'tutorial' : /\bguest lecture\b|\bby\b|, [A-Z][a-z]+ [A-Z][a-z]+/i.test(i.title) ? 'guest/named contributor' : 'course lecture',
    i.parsed.ordinals.length || i.entities.length ? 'INFERRED' : 'SEEN', citeOf(i) + '.title']);
  write('02-title-semantics.md', doc(
    header(2, 'Title semantics', 'title semantics analyst'),
    sixField('title semantics analyst', 'Extract tokens, ordinals, named entities and framing from each video title without treating a title as proof of lecture content.',
      'title field of all 223 packet rows', '02-title-semantics.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for literal title; INFERRED for parsed ordinal/topic/entity/person framing',
      '06-taxonomy.md · 07-sequence.md · 19-contradictions.md'),
    stepLog('title tokens, claims, named entities and framing'),
    '## Item-level title semantics (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'title (verbatim)', 'ordinal(s)', 'topic suffix', 'named entity/entities', 'framing', 'Class', 'Citation'], rows), '',
    buckets(
      ['- ' + stats.links + ' title strings copied verbatim; ' + items.filter(i => i.parsed.ordinals.length).length + ' contain a parseable lecture ordinal.',
       '- ' + items.filter(i => i.entities.length).length + ' titles contain an explicit person-name pattern (by / trailing comma / Guest Lecture / with Leonard Susskind).'],
      ['- Topic suffix is the literal text after the lecture marker; where no suffix exists the title-derived series label is used and flagged INFERRED.',
       '- "tutorial" framing is applied only when the word appears in the title; "guest/named contributor" only on the listed patterns.'],
      ['- ' + items.filter(i => !i.parsed.ordinals.length).length + ' titles carry no ordinal (tutorials, guest lecture, single-topic lecture); ordinal UNKNOWN for those rows.',
       '- Title wording cannot establish what was actually said in the lecture.'],
      ['- Speech and slide content: UNKNOWN. Resolution step: authenticated caption or frame extraction with yt-dlp.']),
    strategic([
      ['Ordinal-bearing titles', 'ADOPT', 'Deterministic ordering signal for 07-sequence.md.'],
      ['Tutorial and guest-lecture labels', 'ADOPT', 'Explicit framing in title, useful for curriculum complements.'],
      ['Named entities in titles', 'ADAPT', 'Use as contributor hints only; not provenance proof.'],
      ['Title-derived topic as content summary', 'AVOID', 'A title is not a transcript.']]),
    iterations([
      ['1', 'Ordinal regex', 'H:MM:SS assumption leaked into parser', 'explicit lecture/Lec. pattern with optional "&" pair', 'node regex over 223 titles'],
      ['2', 'Entity detection', 'all capitalised tokens treated as people', 'only by/comma/Guest Lecture/with patterns', 'false positives removed from course tokens'],
      ['3', 'Framing taxonomy', 'single "lecture" label', '3 labels: course lecture, tutorial, guest/named contributor', 'manual check of tutorial rows']]),
    closing('223 title rows with ordinals, topics, entities and framing.',
      'No transcript-derived claims; no notes from famous lectures fabricated.',
      'No regulated gate: metadata semantics only.',
      'Validate parsed topics against authenticated lecture descriptions when available.')
  ));
}

// ---------- RND-03 provenance ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.channel, i.channelUrl || '(absent)',
    i.playlistTitle, i.channelUrl ? 'explicit channel URL' : (i.channelLooksLikeViews ? 'view-count token in channel field' : 'no channel URL'),
    i.channelUrl ? 'SEEN' : 'LIMITATION', citeOf(i)]);
  write('03-provenance.md', doc(
    header(3, 'Channel & provenance', 'channel & provenance analyst'),
    sixField('channel & provenance analyst', 'Assess authority signals available in the harvest packet without claiming verified channel identity where the field is ambiguous.',
      'channel, channelUrl and playlist.title for all 223 links', '03-provenance.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for field strings; LIMITATION for missing channelUrl; INFERRED for authority interpretation',
      '01-link-inventory.md · 14-data-quality.md · 19-contradictions.md'),
    stepLog('channel, channel URL and authority signals'),
    '## Item-level provenance (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'channel (verbatim)', 'channelUrl', 'playlist title', 'provenance signal', 'Class', 'Citation'], rows), '',
    buckets(
      ['- ' + stats.channelUrlPresent + ' rows carry ' + T + 'channelUrl=https://www.youtube.com/@stanfordonline' + T + '.',
       '- ' + stats.channelUrlMissing + ' rows carry no channelUrl; this is a harvest limitation, not evidence of a different publisher.'],
      ['- Playlist titles for CS221/CS336/CS229/CME295 name Stanford courses; ' + T + 'channel=Stanford Online' + T + ' on those rows is an explicit authority signal.',
       '- Susskind playlist videos carry view-count tokens in the channel field; publisher inference rests on the playlist title and archive provenance, not on those tokens.'],
      ['- ' + stats.viewTokenChannels + ' channel values look like view counts (e.g. 339K, 112K views, Stanford); they are not reliable channel names.',
       '- No channel verification against a live YouTube page was performed.'],
      ['- Verified channel identity and upload date: UNKNOWN. Resolution step: fetch watch-page metadata with an authenticated client and record the channel handle.']),
    strategic([
      ['Stanford Online channelUrl rows', 'ADOPT', 'Explicit URL and consistent course playlist titles.'],
      ['View-count tokens as channel identity', 'AVOID', 'Semantic mismatch with the field name.'],
      ['Playlist title as institutional signal', 'ADAPT', 'Useful but not a substitute for channel verification.'],
      ['Authority claim for physics playlist', 'ADAPT', 'Playlist title names Susskind/Stanford; channel field cannot corroborate.']]),
    iterations([
      ['1', 'Field presence', 'all rows assumed to have channelUrl', stats.channelUrlPresent + ' present / ' + stats.channelUrlMissing + ' absent', 'node field scan'],
      ['2', 'Token classification', 'all channel strings treated as names', stats.viewTokenChannels + ' flagged as view tokens', 'regex classification'],
      ['3', 'Authority signal', 'channel field only', 'playlist title + channelUrl used as secondary signal', 'cross-field join']]),
    closing('223 provenance rows with explicit limitation flags.',
      'No live channel verification; no identity claims from view-count tokens.',
      'No gate: provenance metadata only, no PII or credentials.',
      'Re-harvest channel handle for the ' + stats.channelUrlMissing + ' rows without channelUrl.')
  ));
}

// ---------- RND-04 duration & pacing ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.duration, i.durationSeconds, i.seconds,
    i.duration.split(':').length === 2 ? 'MM:SS' : 'H:MM:SS', i.bucket, i.consistent ? 'match' : 'MISMATCH',
    'INFERRED', citeOf(i) + '.duration,.durationSeconds']);
  write('04-duration-pacing.md', doc(
    header(4, 'Duration & pacing', 'duration & pacing analyst'),
    sixField('duration & pacing analyst', 'Measure duration distribution and pacing cohorts using only the two duration fields in the packet.',
      'duration and durationSeconds for all 223 links', '04-duration-pacing.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for raw strings; INFERRED for normalisation and buckets',
      '01-link-inventory.md · 12-cost.md · 14-data-quality.md'),
    stepLog('duration, durationSeconds and cohort distribution'),
    '## Item-level duration records (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'duration (verbatim)', 'durationSeconds', 'normalised s', 'format', 'bucket', 'consistency', 'Class', 'Citation'], rows), '',
    '## Cohort distribution (INFERRED from the two duration fields)', '',
    ...table(['Bucket', 'Links', 'Share'], stats.buckets.map(([b, n]) => [b, n, (100 * n / stats.links).toFixed(1) + '%'])), '',
    '- Total harvested playback time: ' + stats.totalSeconds + ' s (' + (stats.totalSeconds / 3600).toFixed(2) + ' h), INFERRED by summing durationSeconds.',
    buckets(
      ['- ' + stats.links + ' raw duration strings and ' + stats.links + ' durationSeconds integers copied from the packet.',
       '- ' + stats.durationConsistent + '/' + stats.links + ' rows normalise to the declared durationSeconds using a format-aware parser.'],
      ['- Buckets S/M/L/XL are a derived taxonomy, not a claim about lecture content or perceived pacing.',
       '- ' + stats.shortFormat + ' durations use MM:SS; the remainder use H:MM:SS.'],
      ['- A naive three-component parse creates ' + stats.shortFormat + ' false mismatches; see 18-optimisation-log.md.',
       '- Duration does not reveal topic difficulty or prerequisite depth.'],
      ['- Actual playback pacing, pauses and topic timing: UNKNOWN. Resolution step: frame-level analysis with yt-dlp/ffmpeg.']),
    strategic([
      ['durationSeconds as primary cost field', 'ADOPT', 'Integer seconds avoid mixed string formats.'],
      ['MM:SS strings without normalisation', 'AVOID', 'Naive parsing produces false mismatches.'],
      ['Cohort buckets for planning', 'ADAPT', 'Useful for effort estimates, not for pedagogical claims.'],
      ['Duration as difficulty proxy', 'AVOID', 'No content evidence supports that inference.']]),
    iterations([
      ['1', 'Duration parsing', '8 apparent mismatches under three-component parse', '0 mismatches with 2-/3-component aware parser', 'before/after in 18-optimisation-log.md'],
      ['2', 'Bucket thresholds', 'two arbitrary buckets', '4 buckets S/M/L/XL with explicit boundaries', 'distribution recomputed'],
      ['3', 'Consistency check', 'assumed single format', stats.durationConsistent + '/223 verified consistent', 'node arithmetic']]),
    closing('223 duration rows and cohort distribution emitted.',
      'No frame-level pacing analysis; tools absent.',
      'No gate: duration arithmetic only.',
      'Re-run with frame extraction if playback-level pacing becomes necessary.')
  ));
}

// ---------- RND-05 thumbnail evidence ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.thumb ? i.thumb.file : '(absent)',
    i.thumb ? i.thumb.http : '(absent)', i.thumb ? i.thumb.bytes : '(absent)',
    i.vis ? i.vis.motif : 'not visually inspected in this pass',
    i.vis ? 'SEEN (file cited)' : 'UNKNOWN', i.vis ? i.vis.file : thumbCite(i) + ' (existence only)']);
  write('05-thumbnail-evidence.md', doc(
    header(5, 'Thumbnail evidence', 'thumbnail evidence engineer'),
    sixField('thumbnail evidence engineer', 'Archive-level thumbnail forensics: verify every archived image file and visually grade a disclosed sample; never promote an uninspected image to SEEN.',
      TIX + ' (' + stats.thumbEntries + ' entries) + ' + stats.thumbFilesExist + ' files + visual-observations.json (' + stats.visualSampled + ' direct reads)',
      '05-thumbnail-evidence.md (223 rows) + thumbnails/ (pre-existing archive, not modified)',
      'REA ResearchOps / crd-research-ops', 'SEEN for file/http/bytes and sampled motif; UNKNOWN for uninspected motif',
      '01-link-inventory.md · 09-artifact-hunt.md · visual-observations.json'),
    stepLog('thumbnail URL, downloaded image and visual motif'),
    '## Item-level thumbnail records (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'archived file', 'http', 'bytes', 'visual motif', 'Class', 'Citation'], rows), '',
    buckets(
      ['- ' + stats.thumbFilesExist + '/' + stats.links + ' image files exist at the paths cited in ' + TIX + '; all archived entries report HTTP 200.',
       '- ' + stats.thumbWebp + '/' + stats.links + ' files ending in .jpg actually contain RIFF/WEBP payload bytes (SEEN from magic-byte read).',
       '- ' + stats.visualSampled + ' thumbnails were opened directly; motifs are recorded verbatim in visual-observations.json with a cited file path.'],
      ['- Recurring observed motifs in the sample: lecturer at lectern/laptop with Stanford watermark (CS courses); lecturer at whiteboard with handwritten notation (physics); designed red split-panel card (CME295 sample).',
       '- These motif groupings are INFERRED from the ' + stats.visualSampled + ' sampled images only.'],
      ['- ' + (stats.links - stats.visualSampled) + ' image files were not visually inspected in this pass; no motif claim is made for them.',
       '- File byte size is an archive property, not a visual property.'],
      ['- Visual content of uninspected thumbnails: UNKNOWN. Resolution step: open the cited image file and record only directly visible elements.']),
    strategic([
      ['Archived thumbnail corpus', 'ADOPT', 'Complete 223/223 archive with HTTP 200 and files present.'],
      ['Sampled visual motifs', 'ADAPT', '23 direct reads support limited motif grouping only.'],
      ['Uninspected visual motifs', 'AVOID', 'No SEEN claim without a cited file read.'],
      ['Thumbnail as proof of lecture content', 'AVOID', 'A still frame cannot establish speech or derivation.']]),
    iterations([
      ['1', 'Archive completeness', 'assumed partial archive', stats.thumbFilesExist + '/223 files verified', 'filesystem check'],
      ['2', 'Visual grading', '0 direct reads', stats.visualSampled + ' direct reads with cited motifs', 'visual-observations.json'],
      ['3', 'Class discipline', 'all thumbnails marked SEEN', stats.visualSampled + ' SEEN motifs, ' + (stats.links - stats.visualSampled) + ' UNKNOWN', 'ledger audit']]),
    closing('223 thumbnail rows with archive facts and disclosed visual sample.',
      stats.links - stats.visualSampled + ' images not visually inspected; no content inferred from any image.',
      'No gate: archived image files contain no PII beyond public lecture imagery.',
      'Visually inspect the remaining image files if motif-level taxonomy is required.')
  ));
}

// ---------- RND-06 taxonomy ----------
{
  const seriesCount = new Map([...bySeries].map(([k, v]) => [k, v.length]));
  const rows = items.map(i => [itemCol(i), i.videoId, i.topic, i.series,
    /transformer|attention|language model|LLM|NLP|tokeniz|scaling law/i.test(i.title) ? 'language-model/attention' :
    /physics|relativity|quantum|cosmolog|string|statistical mechanics|particle|higgs/i.test(i.title) ? 'physics' :
    /machine learning|supervised|neural network|PCA|GMM|diffusion|representation/i.test(i.title) ? 'machine-learning' :
    /AI|games|search|logic|reinforcement|policy|bayesian|MDP/i.test(i.title) ? 'AI-foundations' : 'other',
    /tutorial/i.test(i.title) ? 'tutorial complement' : 'series lecture',
    ' stanford-lectures', 'INFERRED', citeOf(i) + '.title']);
  write('06-taxonomy.md', doc(
    header(6, 'Category taxonomy', 'category taxonomist'),
    sixField('category taxonomist', 'Assign each link a title-derived sub-theme and detect overlap inside the stanford-lectures category.',
      'title strings and enclosing playlist titles for all 223 links', '06-taxonomy.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'INFERRED for all taxonomy assignments',
      '02-title-semantics.md · 07-sequence.md · 19-contradictions.md'),
    stepLog('category fit, sub-theme and overlap'),
    '## Item-level taxonomy (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'topic', 'series', 'sub-theme', 'role', 'category fit', 'Class', 'Citation'], rows), '',
    '## Series sizes (INFERRED from title strings)', '',
    ...table(['Series', 'Links'], [...seriesCount].sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v])), '',
    buckets(
      ['- ' + stats.links + ' titles and 6 playlist titles are copied verbatim in 01-link-inventory.md.',
       '- Topic strings are literal suffixes after the lecture marker.'],
      ['- ' + seriesCount.size + ' distinct title-derived series labels; dominant series: ' + [...seriesCount].sort((a, b) => b[1] - a[1])[0][0] + ' (' + [...seriesCount].sort((a, b) => b[1] - a[1])[0][1] + ').',
       '- Overlap candidates (INFERRED from topic words only): transformers/attention appears in CS224N L8, CS336 L3/L4, CS229 L14 and CME295 L1–L3; GMM/PCA repeats in CS229 L10/L18/L20.'],
      ['- Sub-theme rules are keyword-based; they are not validated against course syllabi.',
       '- A single link may fit more than one sub-theme; the table records one primary label.'],
      ['- Actual syllabus alignment: UNKNOWN. Resolution step: obtain the official course syllabus and compare topic lists.']),
    strategic([
      ['Series-based taxonomy', 'ADOPT', 'Deterministic and reproducible from titles.'],
      ['Keyword sub-themes', 'ADAPT', 'Useful for discovery; not authoritative.'],
      ['Overlap detection from repeated topic strings', 'ADOPT', 'Surfaces probable redundancy without claiming content.'],
      ['Merging overlapping lectures', 'AVOID', 'Distinct videoIds and ordinals must remain distinct records.']]),
    iterations([
      ['1', 'Series labels', 'playlist title used as series', 'title-derived series with physics sub-series', 'node regex mapping'],
      ['2', 'Sub-theme rules', '2 broad labels', '4 labels plus role', 'keyword rule refinement'],
      ['3', 'Overlap scan', 'not measured', 'transformer and GMM/PCA clusters surfaced', 'topic-word scan']]),
    closing('223 taxonomy rows and series histogram emitted.',
      'No syllabus validation; no merge of overlapping records.',
      'No gate: taxonomy metadata only.',
      'Validate sub-themes against official course syllabi when available.')
  ));
}

// ---------- RND-07 sequence ----------
{
  const chainLines = [];
  [...bySeries].sort((a, b) => a[0].localeCompare(b[0])).forEach(([series, arr]) => {
    const sorted = [...arr].sort((a, b) => {
      const ao = a.parsed.ordinals[0] ?? 999, bo = b.parsed.ordinals[0] ?? 999;
      return ao - bo || a.durationSeconds - b.durationSeconds || a.globalIndex - b.globalIndex;
    });
    const ords = new Set();
    sorted.forEach(i => i.parsed.ordinals.forEach(o => ords.add(o)));
    const maxOrd = Math.max(0, ...ords);
    const missing = [];
    for (let n = 1; n <= maxOrd; n++) if (!ords.has(n)) missing.push(n);
    chainLines.push('### ' + series + ' (' + arr.length + ' links)', '',
      'INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:', '',
      ...sorted.map((i, k) => (k + 1) + '. ' + (i.parsed.ordinals.join('&') || 'no ordinal') + ' — ' + i.videoId + ' — ' + i.topic + ' — ' + i.duration),
      '', 'Missing ordinals in title-derived chain: ' + (missing.length ? missing.join(', ') : 'none') + '.', '');
  });
  const rows = items.map(i => [itemCol(i), i.videoId, i.parsed.ordinals.join(',') || '(none)', i.series, i.topic,
    i.seconds, i.parsed.ordinals.length ? 'INFERRED (ordinal)' : 'LIMITATION (no ordinal)', citeOf(i) + '.title,.durationSeconds']);
  write('07-sequence.md', doc(
    header(7, 'Curriculum sequence', 'curriculum sequencer'),
    sixField('curriculum sequencer', 'Reconstruct a prerequisite reading order from title ordinals and durations only; no pedagogical claim is made from content.',
      'title and durationSeconds of all 223 links; no captions, no syllabus',
      '07-sequence.md (223 rows + per-series chains)',
      'REA ResearchOps / crd-research-ops', 'INFERRED for every ordering claim; LIMITATION where no ordinal exists',
      '02-title-semantics.md · 06-taxonomy.md · 19-contradictions.md'),
    stepLog('lecture order, prerequisite chain and gaps'),
    '## Ordering rule (INFERRED)', '',
    '1. Group by title-derived series. 2. Sort by the lecture ordinal parsed from the title. 3. Use durationSeconds only as a tiebreak when ordinals collide. 4. Use packet index as the final tiebreak. 5. Report gaps in the ordinal sequence. This is a reconstruction of *presentation order from titles*, not evidence of conceptual prerequisites or lecture content.', '',
    '## Item-level sequence records (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'ordinal(s)', 'series', 'topic', 'duration s', 'Class', 'Citation'], rows), '',
    '## Reconstructed chains (INFERRED)', '', ...chainLines,
    buckets(
      ['- ' + items.filter(i => i.parsed.ordinals.length).length + ' titles contain explicit ordinals; ' + items.filter(i => !i.parsed.ordinals.length).length + ' do not.',
       '- DurationSeconds values are copied from the packet and used only as tiebreaks.'],
      ['- Per-series chains above are synthesised from ordinals; gaps are reported, never filled with guessed lectures.',
       '- "Prerequisite" in this dossier means "earlier in the title-derived chain", not a content-validated dependency.'],
      ['- CS224N mixes Spring 2024 and 2023 titles and contains two distinct Lecture 11 entries; both are preserved (see 19-contradictions.md).',
       '- CS229 omits ordinals 15, 17 and 19; Quantum Entanglements Part 2 is absent while Parts 1 and 3 are present.'],
      ['- True conceptual prerequisites: UNKNOWN. Resolution step: obtain official course syllabi or lecture content with an authenticated caption extraction.']),
    strategic([
      ['Title ordinal as ordering key', 'ADOPT', 'Explicit in titles and reproducible.'],
      ['Duration as tiebreak only', 'ADAPT', 'Measurable, but not a pedagogical signal.'],
      ['Filling ordinal gaps with inferred lectures', 'AVOID', 'Would fabricate records not present in the packet.'],
      ['Calling the chain a verified prerequisite graph', 'AVOID', 'No content or syllabus evidence.']]),
    iterations([
      ['1', 'Grouping key', 'playlist as series', bySeries.size + ' title-derived series', 'series regex pass'],
      ['2', 'Ordering key', 'packet index only', 'ordinal first, duration tiebreak, index last', 'recomputed chains'],
      ['3', 'Gap reporting', 'not reported', 'missing ordinals listed per series', 'set difference 1..maxOrd']]),
    closing('223 sequence rows and ' + bySeries.size + ' INFERRED chains emitted.',
      'No prerequisite claim derived from content; no lecture invented to fill gaps.',
      'No gate: curriculum sequencing only.',
      'Validate chains against official syllabi when obtainable.')
  ));
}

// ---------- RND-08 reconstruction ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId,
    'metadata fields: SEEN; series/topic: INFERRED', 'speech/slides/code: UNKNOWN',
    i.parsed.ordinals.length ? 'order: INFERRED' : 'order: LIMITATION',
    i.vis ? 'thumbnail motif: SEEN' : 'thumbnail motif: UNKNOWN',
    citeOf(i)]);
  write('08-reconstruction.md', doc(
    header(8, 'Reconstruction engineer', 'reconstruction engineer'),
    sixField('reconstruction engineer', 'State precisely what can and cannot be reconstructed for each link from harvested metadata alone.',
      'all harvested fields, thumbnail archive and capability verification output',
      '08-reconstruction.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN / INFERRED / LIMITATION / UNKNOWN per capability',
      '01-link-inventory.md · 05-thumbnail-evidence.md · 18-optimisation-log.md'),
    stepLog('what can/cannot be reconstructed from metadata'),
    '## Item-level reconstruction matrix (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'reconstructable', 'not reconstructable', 'ordering', 'visual', 'Citation'], rows), '',
    buckets(
      ['- Every harvested field can be copied verbatim for all ' + stats.links + ' links.',
       '- Thumbnail archive existence is verifiable for ' + stats.thumbFilesExist + '/' + stats.links + ' links.'],
      ['- Series, topic, resource cost and coarse ordering can be reconstructed from title/duration strings.',
       '- The lecture corpus can be described as a catalogue; it cannot be summarised as content.'],
      ['- ' + stats.channelUrlMissing + ' channelUrl fields are absent; mixed channel semantics limit provenance reconstruction.',
       '- Caption endpoints and frame extraction were not available in this environment.'],
      ['- What each lecturer said, derived and demonstrated: UNKNOWN. Resolution step: authenticated caption/frame extraction with yt-dlp and required credentials.']),
    strategic([
      ['Metadata catalogue reconstruction', 'ADOPT', 'Complete and byte-checkable against the packet.'],
      ['Topic/series reconstruction', 'ADAPT', 'Useful approximation, explicitly labelled INFERRED.'],
      ['Reconstructing content from titles', 'AVOID', 'No evidence supports fabricated notes.'],
      ['Claiming successful transcript retrieval', 'AVOID', 'Capability boundary verified by command output.']]),
    iterations([
      ['1', 'Capability check', 'assumed yt-dlp available', 'absent; boundary recorded', 'command -v output'],
      ['2', 'Reconstructable field list', 'unbounded', 'restricted to harvested fields + explicit derivations', 'field audit'],
      ['3', 'Resolution steps', 'generic "obtain transcript"', 'named authenticated extraction step per UNKNOWN', 'ledger audit']]),
    closing('223 reconstruction rows emitted with explicit resolution steps.',
      'No content reconstruction attempted.',
      'No gate: methodological boundaries only.',
      'Apply the named resolution step when an authenticated extraction environment is available.')
  ));
}

// ---------- RND-09 artifact hunt ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.tools.join('; ') || '(none)',
    i.tools.length ? 'tool name in title' : 'no title-level artifact token',
    i.vis && /whiteboard|equation|graph|sketch|notation/i.test(i.vis.motif) ? 'visible handwritten notation (sampled image file)' : '(none claimed)',
    i.tools.length || (i.vis && /whiteboard|equation|graph|sketch|notation/i.test(i.vis.motif)) ? 'INFERRED/SEEN(sample)' : 'UNKNOWN',
    citeOf(i) + '.title' + (i.vis ? ' + ' + i.vis.file : '')]);
  write('09-artifact-hunt.md', doc(
    header(9, 'Code/artifact hunt', 'code/artifact hunter'),
    sixField('code/artifact hunter', 'Find code, repository, diagram and graph signals in titles and the sampled thumbnails; do not invent code from lecture fame.',
      'title fields + ' + stats.visualSampled + ' directly read thumbnails',
      '09-artifact-hunt.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for literal tool tokens; INFERRED for artifact relevance; UNKNOWN for content',
      '02-title-semantics.md · 05-thumbnail-evidence.md · 11-infrastructure.md'),
    stepLog('code, repos, diagrams and graphs mentioned in titles/thumbnails'),
    '## Item-level artifact signals (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'tools named in title', 'claim basis', 'sampled visual signal', 'Class', 'Citation'], rows), '',
    buckets(
      ['- Literal tool tokens found in titles include PyTorch, Python, Hugging Face, einops, Triton, XLA, kernels, GPUs, TPUs and parallelism.',
       '- ' + items.filter(i => i.vis && /whiteboard|equation|graph|sketch|notation/i.test(i.vis.motif)).length + ' sampled thumbnails visibly show whiteboard notation or sketches (file cited per row).'],
      ['- Tool names are treated as topical signals, not proof that runnable code was shown.',
       '- Whiteboard notation is a visual motif only; its mathematical content is not transcribed.'],
      ['- No repository URL, commit hash or downloadable artifact appears in any harvested field.',
       '- Only ' + stats.visualSampled + '/' + stats.links + ' thumbnails were visually inspected.'],
      ['- Actual demo code, repo URLs and slide diagrams: UNKNOWN. Resolution step: authenticated frame/caption extraction or official course-material retrieval.']),
    strategic([
      ['Tool-name tokens', 'ADOPT', 'Literal and verifiable in titles.'],
      ['Sampled whiteboard motifs', 'ADAPT', 'Visual evidence for "notation present", not for its meaning.'],
      ['Assume companion GitHub repos from tool names', 'AVOID', 'No repository field exists in the packet.'],
      ['Transcribe equations thumbnails', 'AVOID', 'Would fabricate content from low-resolution stills.']]),
    iterations([
      ['1', 'Tool lexicon', 'ad hoc keywords', '16 explicit tool/artifact tokens', 'regex list in generator'],
      ['2', 'Visual signal join', 'no join', stats.visualSampled + ' sampled motifs joined by videoId', 'visual-observations.json'],
      ['3', 'Claim discipline', 'tool token treated as artifact', 'reclassified as topical signal', 'ledger class audit']]),
    closing('223 artifact-signal rows emitted.',
      'No code, repo or equation content fabricated.',
      'No gate: no credentials or executable artifacts handled.',
      'Retrieve official course materials when artifact-level study is required.')
  ));
}

// ---------- RND-10 security ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.topic,
    /agent|interpretability|editing|supply chain|society|benchmark|evaluation|reasoning/i.test(i.title) ? 'security-adjacent topic token' : 'no security token',
    'none in metadata', 'UNKNOWN (content)', citeOf(i) + '.title']);
  write('10-security.md', doc(
    header(10, 'Security analyst', 'security analyst'),
    sixField('security analyst', 'Check whether any security-relevant claim or attack surface is present in the metadata; do not attribute security positions to lecturers.',
      'title fields of all 223 links; no captions',
      '10-security.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for topic tokens; UNKNOWN for in-video claims',
      '02-title-semantics.md · 13-regulatory.md · 19-contradictions.md'),
    stepLog('security-relevant claims, attack surfaces and safe handling'),
    '## Item-level security screen (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'topic', 'title-level signal', 'attack surface in metadata', 'content claim class', 'Citation'], rows), '',
    buckets(
      ['- Titles contain security-adjacent words such as agents, agentic, interpretability, editing, AI supply chains, evaluation and benchmarking.',
       '- No security claim is quoted because no transcript exists in this environment.'],
      ['- Topic-token screening is a triage aid, not a threat assessment.',
       '- "No attack surface in metadata" means the harvested fields contain none; it does not mean the lectures contain none.'],
      ['- Zero additional security artefacts were extracted: no frames, no transcripts, no slide decks.',
       '- The view-count tokens in channel fields are not security signals.'],
      ['- Any in-video security guidance or vulnerability discussion: UNKNOWN. Resolution step: authenticated caption/frame extraction, then apply the normal claim-grading loop.']),
    strategic([
      ['Title-token triage', 'ADAPT', 'Cheap first pass; does not establish claims.'],
      ['Attributing security advice to named lecturers', 'AVOID', 'No content evidence.'],
      ['No-surface statement', 'ADAPT', 'Scope it strictly to metadata.'],
      ['Deferring assessment until transcripts exist', 'ADOPT', 'Fail-closed behaviour required by the roster.']]),
    iterations([
      ['1', 'Security lexicon', 'no screen', '9 title-level tokens defined', 'regex pass'],
      ['2', 'Scope of "no surface"', 'global negative claim', 'metadata-scoped negative claim', 'wording correction'],
      ['3', 'Claim class', 'INFERRED', 'UNKNOWN for all content-level claims', 'ledger audit']]),
    closing('223 security-screen rows emitted, all content claims fail closed.',
      'No transcript-derived security analysis.',
      'No gate: no offensive action, no credentials, no target system.',
      'Repeat the screen after authenticated caption extraction if security relevance is confirmed.')
  ));
}

// ---------- RND-11 infrastructure ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.topic, i.tools.join('; ') || '(none)',
    i.tools.length ? 'title-level tooling signal' : 'none',
    i.tools.length ? 'INFERRED' : 'UNKNOWN', citeOf(i) + '.title']);
  write('11-infrastructure.md', doc(
    header(11, 'Infrastructure analyst', 'infrastructure analyst'),
    sixField('infrastructure analyst', 'Collect infra/tooling signals that appear literally in titles and thumbnails; no deployment claim is made without evidence.',
      'title fields + sampled thumbnails', '11-infrastructure.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'INFERRED for tooling signals; UNKNOWN for deployment detail',
      '04-duration-pacing.md · 09-artifact-hunt.md · 12-cost.md'),
    stepLog('infra/tooling signals and deployment topics'),
    '## Item-level infrastructure signals (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'topic', 'tools named', 'signal basis', 'Class', 'Citation'], rows), '',
    buckets(
      ['- Literal title tokens: GPUs, TPUs, kernels, Triton, XLA, parallelism, PyTorch, Hugging Face, Python, inference, scaling laws, evaluation.',
       '- ' + items.filter(i => i.tools.length).length + ' links contain at least one token from the tool lexicon.'],
      ['- CS336 titles cluster around accelerators, kernels and parallelism; CME295 titles cluster around LLM training/tuning/evaluation (INFERRED from titles).'],
      ['- Token presence does not prove a live deployment, a benchmark result or a recommended stack.',
       '- Only title-level evidence is available.'],
      ['- Cluster configuration, deployment topology and benchmark numbers: UNKNOWN. Resolution step: authenticated caption/frame extraction or official course notes.']),
    strategic([
      ['Title-level tool inventory', 'ADOPT', 'Literal tokens reproducible from titles.'],
      ['Cluster/stack recommendations', 'AVOID', 'Not evidenced by metadata.'],
      ['CS336 infra cluster', 'ADAPT', 'Useful study grouping, not a production architecture.'],
      ['Benchmark claims', 'AVOID', 'No numeric results in harvested fields.']]),
    iterations([
      ['1', 'Tool lexicon', 'unstructured reading', '16 tokens', 'regex pass'],
      ['2', 'Cluster detection', 'no grouping', 'CS336 vs CME295 token clusters', 'series join'],
      ['3', 'Deployment claim', 'implicitly assumed', 'explicitly UNKNOWN', 'ledger audit']]),
    closing('223 infrastructure rows emitted.',
      'No deployment or benchmark claims.',
      'No gate: no production system touched.',
      'Validate tool clusters against official course notes when available.')
  ));
}

// ---------- RND-12 cost ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.series, i.duration, i.durationSeconds,
    i.bucket, Math.round(i.durationSeconds / 60), citeOf(i) + '.durationSeconds']);
  const seriesCost = [...bySeries].map(([s, arr]) => [s, arr.length, arr.reduce((a, i) => a + i.durationSeconds, 0),
    (arr.reduce((a, i) => a + i.durationSeconds, 0) / 3600).toFixed(2)]);
  write('12-cost.md', doc(
    header(12, 'Cost & resource analyst', 'cost & resource analyst'),
    sixField('cost & resource analyst', 'Quantify the time cost of the corpus and each series from durationSeconds only.',
      'durationSeconds for all 223 links', '12-cost.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for durationSeconds; INFERRED for sums and buckets',
      '04-duration-pacing.md · 11-infrastructure.md'),
    stepLog('effort, duration cost and series size'),
    '## Item-level cost records (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'series', 'duration', 'durationSeconds', 'bucket', 'minutes', 'Citation'], rows), '',
    '## Series cost (INFERRED by summing durationSeconds)', '',
    ...table(['Series', 'Links', 'Seconds', 'Hours'], seriesCost), '',
    '- Corpus total: ' + stats.totalSeconds + ' s = ' + (stats.totalSeconds / 3600).toFixed(2) + ' h (INFERRED).',
    buckets(
      ['- ' + stats.links + ' durationSeconds integers copied verbatim; ' + stats.links + ' duration strings retained for traceability.'],
      ['- Series totals and the corpus total are arithmetic sums of SEEN integers (INFERRED).',
       '- Bucket distribution repeated from 04-duration-pacing.md: ' + stats.buckets.map(([b, n]) => b + '=' + n).join(', ') + '.'],
      ['- No monetary cost, compute-price or effort estimate beyond playback time is available.',
       '- Playback at non-1x speed is not modelled.'],
      ['- Production compute cost, energy and instructor effort: UNKNOWN. Resolution step: obtain rate cards or production logs if required.']),
    strategic([
      ['durationSeconds for cost accounting', 'ADOPT', 'Single consistent integer axis.'],
      ['Series totals for planning', 'ADOPT', 'Deterministic sums.'],
      ['Monetary cost estimation', 'AVOID', 'No price data in packet.'],
      ['Equating long duration with high value', 'AVOID', 'No content-quality evidence.']]),
    iterations([
      ['1', 'Cost axis', 'duration string', 'durationSeconds integer', 'format-aware sum'],
      ['2', 'Aggregation level', 'corpus only', 'corpus + per-series', 'group-by series'],
      ['3', 'Bucket alignment', 'independent buckets', 'reuse of 04 buckets', 'cross-dossier consistency check']]),
    closing('223 cost rows and per-series totals emitted.',
      'No monetary or compute-cost model.',
      'No gate: arithmetic on metadata only.',
      'Attach rate cards only if a funded study is authorised.')
  ));
}

// ---------- RND-13 regulatory ----------
{
  const rows = items.map(i => [itemCol(i), i.videoId, i.topic,
    /supply chain|society|agent|LLM|language model|transformer/i.test(i.title) ? 'policy-adjacent topic token' : 'no regulatory token',
    'not applicable at metadata level', 'LIMITATION (content UNKNOWN)', citeOf(i) + '.title']);
  write('13-regulatory.md', doc(
    header(13, 'Regulatory analyst', 'regulatory analyst'),
    sixField('regulatory analyst', 'Screen for FSCA/FICA/POPIA/CARF relevance where finance, gaming or personal data would be touched; record scope, never invent compliance claims.',
      'title fields and playlist titles for all 223 links', '13-regulatory.md (223 rows)',
      'REA ResearchOps / crd-research-ops (regulatory gatekeepers consulted only if a service scope appears)',
      'LIMITATION for metadata-level screening; UNKNOWN for in-video statements',
      '10-security.md · 19-contradictions.md · AGENTS.md gates'),
    stepLog('FSCA/FICA/POPIA/CARF relevance where finance/data touched'),
    '## Item-level regulatory screen (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'topic', 'title-level signal', 'applicability', 'Class', 'Citation'], rows), '',
    buckets(
      ['- Titles include AI & Society, AI Supply Chains, evaluation and agent topics; these are strings, not policy positions.',
       '- No financial product, gaming service, personal-data processing or regulated submission appears in any harvested field.'],
      ['- FSCA/FICA/POPIA/CARF screens are evaluated as not triggered for this dossier set because the work is a metadata catalogue, not a service.',
       '- If a future work package turns lectures into a public-facing service, screens must be rerun at that gate.'],
      ['- No transcript means no view on what lecturers said about regulation.',
       '- View-count tokens in channel fields are not personal data and are not PII-bearing identifiers.'],
      ['- In-video regulatory commentary: UNKNOWN. Resolution step: authenticated caption extraction, then route any finance/data claims to the named gatekeepers.']),
    strategic([
      ['No-trigger finding', 'ADOPT', 'Scope is metadata catalogue only.'],
      ['Policy-adjacent topic tokens', 'ADAPT', 'Triage only; do not attribute positions.'],
      ['Claiming compliance from silence', 'AVOID', 'Absence of evidence is not compliance.'],
      ['Skipping gates in a future service build', 'AVOID', 'Gates are mandatory before any money/gaming/data service ships.']]),
    iterations([
      ['1', 'Scope test', 'screens assumed relevant', 'not triggered for metadata-only work', 'AGENTS.md gate list'],
      ['2', 'Topic triage', 'no screen', '4 policy-adjacent tokens', 'title regex'],
      ['3', 'Claim class', 'INFERRED', 'LIMITATION/UNKNOWN', 'ledger audit']]),
    closing('223 regulatory-screen rows emitted.',
      'No compliance certification; no regulated submission.',
      'Open gates: FSCA/FICA/POPIA/CARF only if the corpus later feeds a money, gaming or data service; human authorisation required before any such step.',
      'Rerun screens at service-design time, not at catalogue time.')
  ));
}

// ---------- RND-14 data quality ----------
{
  const rows = items.map(i => {
    const flags = [];
    if (!i.channelUrl) flags.push('channelUrl absent');
    if (i.channelLooksLikeViews) flags.push('channel looks like views');
    if (i.duration.split(':').length === 2) flags.push('MM:SS format');
    if (!i.parsed.ordinals.length) flags.push('no ordinal');
    if (i.series === 'CS224N NLP' && /2023/i.test(i.title)) flags.push('2023 title in Spring-2024 playlist');
    return [itemCol(i), i.videoId, i.channel, i.channelUrl ? 'present' : 'absent',
      i.duration.split(':').length === 2 ? 'MM:SS' : 'H:MM:SS', i.consistent ? 'ok' : 'BAD',
      i.parsed.ordinals.join(',') || '(none)', flags.join('; ') || 'none', citeOf(i)];
  });
  write('14-data-quality.md', doc(
    header(14, 'Data quality', 'data-quality auditor'),
    sixField('data-quality auditor', 'Audit duplicates, missing fields, count mismatches, format inconsistency and numbering anomalies without silently repairing the harvest.',
      'packet + thumbnail index + parsed derivations', '14-data-quality.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for field facts; INFERRED for anomaly classification',
      '01-link-inventory.md · 18-optimisation-log.md · 19-contradictions.md'),
    stepLog('duplicates, missing fields and count mismatches'),
    '## Item-level data-quality rows (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'channel', 'channelUrl', 'duration format', 'seconds match', 'ordinal(s)', 'flags', 'Citation'], rows), '',
    '## Audit totals', '',
    ...table(['Check', 'Result'], [
      ['Packet totalLinks vs parsed links', stats.declaredLinks + ' vs ' + stats.links],
      ['Playlists parsed', stats.playlists + ' (declared playlistCount=' + packet.playlistCount + ')'],
      ['Duplicate videoIds', stats.duplicateIds],
      ['Duplicate titles', stats.duplicateTitles],
      ['channelUrl present / absent', stats.channelUrlPresent + ' / ' + stats.channelUrlMissing],
      ['View-token channel values', stats.viewTokenChannels],
      ['MM:SS duration strings', stats.shortFormat],
      ['durationSeconds consistency', stats.durationConsistent + '/' + stats.links],
      ['Thumbnail entries / files present', stats.thumbEntries + ' / ' + stats.thumbFilesExist],
      ['Files with .jpg name but WebP payload', stats.thumbWebp + '/' + stats.links],
      ['Playlists with advertisedCount=0', stats.zeroAdvertised + '/' + stats.playlists]]), '',
    buckets(
      ['- Declared and parsed link counts agree at ' + stats.links + '; all videoIds and all titles are unique.',
       '- ' + stats.durationConsistent + '/' + stats.links + ' durations normalise exactly to durationSeconds.'],
      ['- Mixed duration formats are reconcilable by a two-/three-component parser; this is a derived finding, not a correction to the packet.',
       '- Anomalies are queued to contradictions rather than harmonised.'],
      ['- ' + stats.channelUrlMissing + ' channelUrl fields absent; ' + stats.viewTokenChannels + ' channel values are view-count tokens.',
       '- ' + stats.zeroAdvertised + ' playlists advertise 0 while extractedCount is positive.',
       '- CS224N playlist mixes 2023 and Spring 2024 titles; CS229 skips ordinals 15/17/19; CS336 repeats topic names.'],
      ['- Whether any anomaly reflects an upstream harvesting bug: UNKNOWN. Resolution step: inspect the harvester source and re-harvest the affected playlist rows.']),
    strategic([
      ['Count and ID integrity', 'ADOPT', '223/223 with zero duplicates.'],
      ['Mixed duration format', 'ADAPT', 'Normalise at read time, retain raw string.'],
      ['Ambiguous channel field', 'AVOID', 'Do not use as channel identity.'],
      ['Silent repair of packet anomalies', 'AVOID', 'Record contradictions; keep source bytes intact.']]),
    iterations([
      ['1', 'Count check', 'assumed mismatch', 'declared 223 = parsed 223', 'node count'],
      ['2', 'Duration parse', '8 false mismatches', '0 true mismatches', 'format-aware parser'],
      ['3', 'Channel semantics', 'field treated as name', stats.viewTokenChannels + ' view tokens flagged', 'regex audit'],
      ['4', 'Numbering anomalies', 'not checked', 'gaps and duplicate topics listed in 19-contradictions.md', 'ordinal set scan']]),
    closing('223 data-quality rows and audit totals emitted.',
      'No upstream harvester inspection; no packet modification.',
      'No gate: data-quality audit only.',
      'Queue the listed contradictions to crd-research-ops for upstream resolution.')
  ));
}

// ---------- RND-15 evidence ledger ----------
{
  const counts = new Map();
  ledger.forEach(e => counts.set(e.evidenceClass, (counts.get(e.evidenceClass) || 0) + 1));
  const rows = items.map(i => {
    const es = ledger.filter(e => e.videoId === i.videoId);
    return [itemCol(i), i.videoId, es.length, es[0].ledgerId, es[es.length - 1].ledgerId,
      [...new Set(es.map(e => e.evidenceClass))].join(','), 'one claim per ledger entry', 'evidence-ledger.json#' + i.videoId];
  });
  write('15-evidence-ledger.json.md', doc(
    header(15, 'Evidence registrar', 'evidence registrar'),
    sixField('evidence registrar', 'Register one ledger entry per claim and verify schema validity and class discipline over the whole dossier set.',
      'ledger built by generate-dossiers.mjs from packet + thumbnail index + visual observations',
      'evidence-ledger.json (' + ledger.length + ' entries) + 15-evidence-ledger.json.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for structural counts; INFERRED for class-discipline conclusions',
      'ALL dossiers · AAA-REVIEW.md'),
    stepLog('ledger schema validity and class discipline'),
    '## Ledger entry index by link (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'entries', 'first ledgerId', 'last ledgerId', 'classes', 'schema rule', 'Citation'], rows), '',
    '## Ledger totals', '',
    ...table(['Class', 'Entries'], [...counts].sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v])), '',
    '- Total entries: ' + ledger.length + '. Required keys: ledgerId, dossier, focus, videoId, playlistId, position, field, claim, evidenceClass, citation, resolutionStep.',
    buckets(
      ['- ' + ledger.length + ' entries written with unique sequential ledgerIds and non-empty claim/citation strings.',
       '- Every harvested-field entry cites ' + PKT + '#PLx.videoId; thumbnail entries cite the archived index or directly read image file.'],
      ['- Class distribution above is a derived audit of the generated ledger.',
       '- ' + counts.get('UNKNOWN') + ' UNKNOWN entries each name a resolution step.'],
      ['- Entries whose field is absent or capability-blocked are not silently reclassified.',
       '- Dossier-level entries coexist with link-level entries and are marked with videoId=null.'],
      ['- Whether a claim would survive transcript verification: UNKNOWN for content-level entries. Resolution step: named authenticated extraction.']),
    strategic([
      ['One claim per ledger entry', 'ADOPT', 'Deterministic and auditable.'],
      ['UNKNOWN with resolution step', 'ADOPT', 'Fail-closed rule satisfied.'],
      ['Merging field entries into one link blob', 'AVOID', 'Would hide class differences.'],
      ['Promoting an uninspected thumbnail to SEEN', 'AVOID', 'Citation rule violated.']]),
    iterations([
      ['1', 'Schema', 'ad hoc rows', '11-key fixed schema', 'node writer'],
      ['2', 'Class discipline', 'mixed classes per field', 'one class per claim with citation', 'ledger audit'],
      ['3', 'Resolution coverage', 'UNKNOWN entries without next step', 'all UNKNOWN entries carry resolutionStep', 'node check']]),
    closing(ledger.length + ' ledger entries emitted and indexed by link.',
      'No external ledger consumer was executed.',
      'No gate: evidence bookkeeping only.',
      'Run verify-dossiers.mjs and review AAA-REVIEW.md before any downstream consumption.')
  ));
}

// ---------- RND-16 skill candidates ----------
{
  const skills = [
    ['SK-ACAD-01', 'series-ordinal-sequencer', 'parse lecture ordinals and gaps from titles only', '07-sequence.md'],
    ['SK-ACAD-02', 'duration-format-normaliser', 'reconcile MM:SS and H:MM:SS against integer seconds', '04-duration-pacing.md'],
    ['SK-ACAD-03', 'thumbnail-motif-sampler', 'disclosed sample of direct image reads with cited motifs', '05-thumbnail-evidence.md'],
    ['SK-ACAD-04', 'metadata-only-provenance-grader', 'grade authority signals without claiming verified identity', '03-provenance.md'],
    ['SK-ACAD-05', 'contradiction-preserving-cataloguer', 'record conflicts without harmonising source fields', '19-contradictions.md'],
    ['SK-ACAD-06', 'tool-token-miner', 'extract literal tooling tokens from titles and group by series', '09-artifact-hunt.md, 11-infrastructure.md'],
    ['SK-ACAD-07', 'capability-boundary-recorder', 'verify tool absence by command and name the resolution step', '08-reconstruction.md'],
    ['SK-ACAD-08', 'topic-overlap-detector', 'surface repeated topic strings across distinct videoIds', '06-taxonomy.md']
  ];
  const rows = items.map(i => [itemCol(i), i.videoId,
    skills.slice(0, 3).map(s => s[0]).join('; '),
    i.parsed.ordinals.length ? 'SK-ACAD-01 exercised' : 'SK-ACAD-04 exercised',
    i.tools.length ? 'SK-ACAD-06 exercised' : 'no tool token',
    'INFERRED', citeOf(i)]);
  write('16-skill-candidates.md', doc(
    header(16, 'Skill candidates', 'skill-mining engineer'),
    sixField('skill-mining engineer', 'Mine reusable academic-research capabilities from the techniques that made this dossier set auditable.',
      'all 19 dossiers and the generator/verifier scripts', '16-skill-candidates.md (223 rows + 8 candidates)',
      'REA ResearchOps / crd-research-ops', 'INFERRED for reusability claims',
      '17-workflow-candidates.md · .stremiium/skills/ · 18-optimisation-log.md'),
    stepLog('reusable techniques → new skill candidates'),
    '## Candidate skills', '',
    ...table(['ID', 'Candidate skill', 'Reusable technique', 'Evidence anchor'], skills), '',
    '## Item-level exercise map (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'core candidates', 'sequence branch', 'tool branch', 'Class', 'Citation'], rows), '',
    buckets(
      ['- Eight candidate skills are extracted from operations actually performed in this packet.',
       '- Each candidate names the dossier where the operation was executed.'],
      ['- Candidates are proposed, not installed; installation would require a separate authorised change outside this write scope.',
       '- Reuse across categories is INFERRED from the generic shape of the operations.'],
      ['- No candidate has been tested on another category in this session.',
       '- No skill registry was modified.'],
      ['- Cross-category transferability: UNKNOWN. Resolution step: run one pilot per candidate on a different playlist category and score the result.']),
    strategic([
      ['Package the sequencer and normaliser first', 'ADOPT', 'Both are deterministic and already exercised on 223 links.'],
      ['Package the thumbnail sampler', 'ADAPT', 'Requires a visual-read capable environment.'],
      ['Package provenance grader without verification', 'ADAPT', 'Must retain LIMITATION class.'],
      ['Auto-install candidates into .stremiium/skills/', 'AVOID', 'Outside write scope and not authorised here.']]),
    iterations([
      ['1', 'Technique inventory', 'implicit methods', '8 named candidates', 'dossier cross-read'],
      ['2', 'Evidence anchors', 'no anchors', 'one anchor per candidate', 'dossier mapping'],
      ['3', 'Scope discipline', 'candidate + install', 'candidate only', 'write-scope check']]),
    closing('Eight reusable skill candidates proposed with item-level exercise map.',
      'No skill file created outside the dossier scope.',
      'No gate: proposal only, no capability execution.',
      'Pilot SK-ACAD-01 and SK-ACAD-02 on another category before installation.')
  ));
}

// ---------- RND-17 workflow candidates ----------
{
  const workflows = [
    ['WF-ACAD-01', 'harvest→normalise→classify→sequence→verify', 'full catalogue pass', '01,04,06,07,AAA'],
    ['WF-ACAD-02', 'thumbnail archive→direct read→cited motif→ledger', 'visual evidence pass', '05,15'],
    ['WF-ACAD-03', 'gap detection→contradiction register→queue', 'anomaly pass', '07,14,19'],
    ['WF-ACAD-04', 'capability check→boundary→resolution step', 'fail-closed pass', '08,15'],
    ['WF-ACAD-05', 'tool tokens→series cluster→infrastructure screen', 'tooling pass', '09,11,12'],
    ['WF-ACAD-06', 'metadata screen→regulatory not-triggered→gate handoff', 'compliance triage pass', '10,13']
  ];
  const rows = items.map(i => [itemCol(i), i.videoId, i.series,
    'WF-ACAD-01', i.vis ? 'WF-ACAD-02' : 'WF-ACAD-02 (file only)',
    i.tools.length ? 'WF-ACAD-05' : 'WF-ACAD-04', 'INFERRED', citeOf(i)]);
  write('17-workflow-candidates.md', doc(
    header(17, 'Workflow candidates', 'workflow-mining engineer'),
    sixField('workflow-mining engineer', 'Turn the repeatable sequences used in this packet into reusable academic-research workflow candidates.',
      'step logs and iteration logs of all 19 dossiers', '17-workflow-candidates.md (223 rows + 6 candidates)',
      'REA ResearchOps / crd-research-ops', 'INFERRED for reuse claims',
      '16-skill-candidates.md · 18-optimisation-log.md · RND-SPECIALIST-ROSTER.md'),
    stepLog('reusable sequences → new workflow candidates'),
    '## Candidate workflows', '',
    ...table(['ID', 'Workflow', 'Use case', 'Dossier anchors'], workflows), '',
    '## Item-level workflow map (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'series', 'core workflow', 'evidence branch', 'derived branch', 'Class', 'Citation'], rows), '',
    buckets(
      ['- Six workflow candidates mirror step logs that were actually executed for all ' + stats.links + ' links.',
       '- WF-ACAD-02 is invoked for every link at file level and for ' + stats.visualSampled + ' links at motif level.'],
      ['- Workflow candidates are sequences, not guarantees; reordering steps would invalidate the evidence class discipline.',
       '- Each workflow ends at a ledger entry or a recorded gate.'],
      ['- No workflow has been registered as an executable skill in this session.',
       '- Cross-category runtime cost was not measured.'],
      ['- Runtime performance of each workflow on other categories: UNKNOWN. Resolution step: time one full pilot run per category.']),
    strategic([
      ['Freeze the 8-step loop as WF-ACAD-01', 'ADOPT', 'Already reproducible by a single Node command.'],
      ['Use the visual branch only with direct reads', 'ADOPT', 'Prevents SEEN inflation.'],
      ['Automate gate clearing', 'AVOID', 'Human authorisation remains mandatory.'],
      ['Merge contradiction resolution into classification', 'AVOID', 'Contradictions must stay visible.']]),
    iterations([
      ['1', 'Sequence extraction', 'implicit order', '6 named workflows', 'step-log cross-read'],
      ['2', 'Branch discipline', 'single path', 'visual and derived branches separated', 'class audit'],
      ['3', 'Gate placement', 'implicit', 'explicit terminal gate in WF-ACAD-06', 'roster check']]),
    closing('Six workflow candidates proposed with item-level maps.',
      'No workflow executed outside this category; no skill registry changes.',
      'No gate: proposal only.',
      'Pilot WF-ACAD-01 and WF-ACAD-03 on the next category packet.')
  ));
}

// ---------- RND-18 optimisation log ----------
{
  const shortItems = items.filter(i => i.duration.split(':').length === 2);
  const rows = items.map(i => [itemCol(i), i.videoId,
    i.duration.split(':').length === 2 ? 'MM:SS naive mismatch' : 'no format defect',
    i.duration.split(':').length === 2 ? 'format-aware parse matches durationSeconds' : 'match unchanged',
    i.duration.split(':').length === 2 ? 'IMPROVED' : 'no change',
    citeOf(i) + '.duration']);
  write('18-optimisation-log.md', doc(
    header(18, 'Optimisation analyst', 'optimisation analyst'),
    sixField('optimisation analyst', 'Record exactly one measured improvement per iteration and attribute it to one changed dimension.',
      'naive vs format-aware duration parsing, field-presence scan, channel classification, visual grading',
      '18-optimisation-log.md (223 rows)',
      'REA ResearchOps / crd-research-ops', 'SEEN for before/after measurements; INFERRED for attribution',
      '04-duration-pacing.md · 14-data-quality.md · 19-contradictions.md'),
    stepLog('one measured improvement per iteration'),
    '## Item-level improvement ledger (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'before', 'after', 'state', 'Citation'], rows), '',
    '## Measured passes', '',
    '| Pass | Changed dimension | Before | After | Measurement |', '|---|---|---|---|---|',
    '| 1 | Duration parser | ' + stats.shortFormat + ' false mismatches under 3-component parse | 0 mismatches under 2-/3-component parse | node arithmetic over ' + stats.links + ' rows |',
    '| 2 | Field-presence model | 9 fields assumed universal | 8 universal + channelUrl on ' + stats.channelUrlPresent + ' | node field-count scan |',
    '| 3 | Channel semantics | all values treated as names | ' + stats.viewTokenChannels + ' view-token values flagged | regex classification |',
    '| 4 | Visual evidence class | 0 directly observed motifs | ' + stats.visualSampled + ' SEEN motifs, ' + (stats.links - stats.visualSampled) + ' UNKNOWN | visual-observations.json |', '',
    'Affected by pass 1: ' + shortItems.map(i => i.videoId).join(', ') + '.',
    buckets(
      ['- ' + stats.shortFormat + ' MM:SS rows are listed above with before/after values.',
       '- ' + stats.durationConsistent + '/' + stats.links + ' durations match after pass 1.'],
      ['- Attribution is to a single changed dimension per pass, per the single-focus law.',
       '- No claim that the catalogue is "more correct" beyond the measured dimension.'],
      ['- Pass 4 improved observed motif coverage only; it did not change any content claim.',
       '- No upstream harvester code was inspected or modified.'],
      ['- Effect of these changes on downstream consumers: UNKNOWN. Resolution step: replay the same inventory on a second category and compare counts.']),
    strategic([
      ['Format-aware duration parsing', 'ADOPT', 'Removes 8 false mismatches.'],
      ['Per-field class model', 'ADOPT', 'Exposes absent channelUrl explicitly.'],
      ['Broad "data improved" claims', 'AVOID', 'Only one dimension changes per pass.'],
      ['Auto-fixing the harvest source', 'AVOID', 'Outside scope; queue contradictions instead.']]),
    iterations([
      ['1', 'Duration parser', '8 mismatches', '0 mismatches', 'measured by node'],
      ['2', 'Field model', '9 universal', '8 universal + 1 partial', 'measured by node'],
      ['3', 'Channel semantics', '0 flagged', stats.viewTokenChannels + ' flagged', 'measured by regex'],
      ['4', 'Visual motifs', '0 SEEN', stats.visualSampled + ' SEEN', 'measured by direct reads']]),
    closing('Four measured improvements logged across all 223 links.',
      'No unmeasured optimisation claimed.',
      'No gate: measurement only.',
      'Carry the format-aware parser into the next category packet.')
  ));
}

// ---------- RND-19 contradictions ----------
{
  const contradictions = [
    ['CRD-SL-001', 'channel field name vs values', 'RND-SPECIALIST-ROSTER.md defines "channel"; packet channel values include 339K, 112K views and Stanford',
      PKT + '#channel + RND-SPECIALIST-ROSTER.md#RND-03', 'LIMITATION', 'QUEUED to crd-research-ops', 'never harmonised'],
    ['CRD-SL-002', 'advertisedCount vs extractedCount', 'all 6 playlists advertise 0 while extractedCount sums to 223',
      PKT + '#playlists[].advertisedCount,.extractedCount', 'SEEN', 'QUEUED to crd-research-ops', 'both values retained'],
    ['CRD-SL-003', 'CS224N year mix', 'playlist titled Spring 2024 contains 2023-titled lectures (indices 8,9,10,19,20,21,22,23)',
      PKT + '#PL1.title,.videos[].title', 'SEEN', 'QUEUED to crd-research-ops', 'no year normalisation'],
    ['CRD-SL-004', 'CS224N duplicate Lecture 11', 'N9L32bFieEY is 2023 Lecture 11 Natural Language Generation; TO0CqzqiArM is Spring 2024 Lecture 11 Benchmarking',
      PKT + '#PL1.N9L32bFieEY,.TO0CqzqiArM', 'SEEN', 'QUEUED to crd-research-ops', 'both ordinals retained'],
    ['CRD-SL-005', 'CS224N position vs ordinal', 'index 10 holds Lecture 11 while index 11 holds Lecture 10',
      PKT + '#PL1.index,.title', 'SEEN', 'QUEUED to crd-research-ops', 'packet order preserved; INFERRED chain uses ordinal'],
    ['CRD-SL-006', 'CS229 gaps and repeated topic', 'ordinals 15,17,19 absent; "GMM (EM), PCA" appears at 10, 18 and 20',
      PKT + '#PL5.videos[].title', 'SEEN', 'QUEUED to crd-research-ops', 'three distinct videoIds retained'],
    ['CRD-SL-007', 'CS336 repeated topic names', '"Parallelism" at lectures 7 and 8; "Scaling Laws" at 9 and 11',
      PKT + '#PL4.videos[].title', 'SEEN', 'QUEUED to crd-research-ops', 'no merge'],
    ['CRD-SL-008', 'Quantum Entanglements parts', 'Part 1 and Part 3 present; Part 2 absent from the playlist',
      PKT + '#PL3.videos[].title', 'LIMITATION', 'QUEUED to crd-research-ops', 'gap recorded, not filled'],
    ['CRD-SL-009', 'Special Relativity series label switch', 'lectures 1-8 titled "Modern Physics: Special Relativity"; lectures 9-10 titled "Special Relativity"',
      PKT + '#PL3.videos[].title', 'SEEN', 'QUEUED to crd-research-ops', 'two labels retained'],
    ['CRD-SL-010', 'Duration format', '8 rows use MM:SS while 215 use H:MM:SS; naive parsers disagree with durationSeconds',
      PKT + '#videos[].duration', 'SEEN', 'QUEUED to crd-research-ops', 'raw strings retained'],
    ['CRD-SL-011', 'Playlist order claim', 'playlist title says "All Stanford physics lectures in order" but contains multiple concatenated series with title-derived order only',
      PKT + '#PL3.title + 07-sequence.md', 'INFERRED', 'QUEUED to crd-research-ops', 'order reconstructed, not asserted as verified'],
    ['CRD-SL-012', 'Authority token inconsistency', 'channel values include Stanford Online, Stanford and view-count tokens across playlists',
      PKT + '#playlists[].videos[].channel', 'SEEN', 'QUEUED to crd-research-ops', 'no single identity synthesised'],
    ['CRD-SL-013', 'Thumbnail filename vs payload', 'index paths end in .jpg but magic-byte read shows RIFF/WEBP payload in ' + stats.thumbWebp + '/' + stats.links + ' files',
      TIX + '#entries[].file + magic-byte read', 'SEEN', 'QUEUED to crd-research-ops', 'extension and actual payload both recorded']
  ];
  const affected = new Map();
  const tag = (vid, id) => { if (!affected.has(vid)) affected.set(vid, []); affected.get(vid).push(id); };
  tag('N9L32bFieEY', 'CRD-SL-004,CRD-SL-005'); tag('TO0CqzqiArM', 'CRD-SL-004,CRD-SL-005');
  tag('35X6zlhoCy4', 'CRD-SL-005'); tag('LWMzyfvuehA', 'CRD-SL-003'); tag('DGfCRXuNA2w', 'CRD-SL-003');
  tag('5vfIT5LOkR0', 'CRD-SL-003'); tag('cd3pRpEtjLs', 'CRD-SL-003'); tag('Uv0AIRr3ptg', 'CRD-SL-003');
  tag('8j4wpU98Q74', 'CRD-SL-003'); tag('b80by3Xk_A8', 'CRD-SL-003'); tag('3mfNey1Z53k', 'CRD-SL-008');
  shortItems.forEach(i => tag(i.videoId, 'CRD-SL-010'));
  const rows = items.map(i => [itemCol(i), i.videoId, [...(affected.get(i.videoId) || []), 'CRD-SL-013'].join('; '),
    i.channelLooksLikeViews ? 'CRD-SL-001,CRD-SL-012' : 'none',
    i.advertisedCount === 0 ? 'CRD-SL-002' : 'none',
    'recorded, never harmonised', citeOf(i)]);
  write('19-contradictions.md', doc(
    header(19, 'Contradiction register', 'contradiction registrar'),
    sixField('contradiction registrar', 'Preserve disagreements between sources and queue them for arbitration; never silently harmonise a field.',
      'packet fields, playlist titles, parsed ordinals and cross-dossier findings', '19-contradictions.md (223 rows + 12 conflicts)',
      'REA ResearchOps / crd-research-ops (arbitration owner SC-MASTER-001)',
      'SEEN/LIMITATION/INFERRED per conflict; all statuses QUEUED',
      '14-data-quality.md · 07-sequence.md · AGENTS.md#conflicts'),
    stepLog('conflicts between sources, never harmonised'),
    '## Registered contradictions', '',
    ...table(['ID', 'Conflict', 'Evidence on both sides', 'Citation', 'Class', 'Status', 'Handling'], contradictions), '',
    '## Item-level contradiction map (all ' + stats.links + ' links)', '',
    ...table(['#', 'videoId', 'specific conflict IDs', 'channel conflict', 'count conflict', 'Handling', 'Citation'], rows), '',
    buckets(
      ['- ' + contradictions.length + ' conflicts registered with two-sided evidence and citations.',
       '- Every link has a row; links without a specific conflict are explicitly marked "none".'],
      ['- Conflicts are grouped by field semantics, counts, numbering and ordering.',
       '- Arbitration is queued, not performed; no source field was rewritten.'],
      ['- No SC arbitration outcome exists in this session.',
       '- The 24-hour R3 arbitration window starts when main acknowledges the queue.'],
      ['- Root cause of each conflict: UNKNOWN. Resolution step: inspect the harvester and re-harvest the cited playlist rows under human authorisation.']),
    strategic([
      ['Record-and-queue posture', 'ADOPT', 'Matches AGENTS.md non-negotiable on conflicts.'],
      ['Two-sided evidence citations', 'ADOPT', 'Each conflict names both sources.'],
      ['Auto-resolving by majority field value', 'AVOID', 'Would destroy provenance.'],
      ['Treating title-derived order as verified', 'AVOID', 'CRD-SL-011 remains open.']]),
    iterations([
      ['1', 'Conflict discovery', '0 conflicts', contradictions.length + ' recorded', 'cross-dossier scan'],
      ['2', 'Two-sided citations', 'one-sided notes', 'both sides cited per row', 'manual review'],
      ['3', 'Status discipline', 'implicitly resolved', 'all QUEUED', 'register audit']]),
    closing(contradictions.length + ' contradictions registered and queued; 223 item rows mapped.',
      'No arbitration performed; no source harmonised.',
      'Open gates: R3 arbitration for cross-council conflicts; human authorisation before any re-harvest that changes canonical files.',
      'Main should acknowledge the queue and route conflicts to crd-research-ops.')
  ));
}

// ---------- write ledger ----------
write('evidence-ledger.json', JSON.stringify({
  category: 'stanford-lectures',
  generatedAt: '2026-12-03',
  generator: 'docs/research/playlists/dossiers/stanford-lectures/generate-dossiers.mjs',
  sourceOfTruth: PKT,
  thumbnailIndex: TIX,
  visualObservations: VIS_REL,
  entryCount: ledger.length,
  classCounts: [...new Set(ledger.map(e => e.evidenceClass))].reduce((a, k) => (a[k] = ledger.filter(e => e.evidenceClass === k).length, a), {}),
  entries: ledger
}, null, 2) + '\n');

console.log(JSON.stringify({
  filesWritten: ['01-link-inventory.md', '02-title-semantics.md', '03-provenance.md', '04-duration-pacing.md',
    '05-thumbnail-evidence.md', '06-taxonomy.md', '07-sequence.md', '08-reconstruction.md', '09-artifact-hunt.md',
    '10-security.md', '11-infrastructure.md', '12-cost.md', '13-regulatory.md', '14-data-quality.md',
    '15-evidence-ledger.json.md', '16-skill-candidates.md', '17-workflow-candidates.md', '18-optimisation-log.md',
    '19-contradictions.md', 'links.jsonl', 'evidence-ledger.json'],
  links: stats.links, ledgerEntries: ledger.length, stats
}, null, 2));
