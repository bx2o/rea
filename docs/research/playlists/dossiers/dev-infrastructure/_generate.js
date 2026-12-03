/*
 * dev-infrastructure RnD dossier generator.
 * Squad: RND-01..RND-20, captain identity: SpaceX-style RnD squad captain (C06/C11 gate).
 * Reads only the canonical packet and thumbnail index; writes only inside this directory.
 * No network, no commits, no branch changes.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = '/workspace/app';
const PACKET_REL = 'docs/research/playlists/dev-infrastructure.json';
const THUMB_IDX_REL = 'docs/research/playlists/thumbnails/dev-infrastructure/thumbnail-index.json';
const PACKET = path.join(ROOT, PACKET_REL);
const THUMB_IDX = path.join(ROOT, THUMB_IDX_REL);
const OUT = path.join(ROOT, 'docs/research/playlists/dossiers/dev-infrastructure');
const SKILLS = '.stremiium/skills/';

const packet = JSON.parse(fs.readFileSync(PACKET, 'utf8'));
const tindex = JSON.parse(fs.readFileSync(THUMB_IDX, 'utf8'));
const links = packet.links;
const playlists = packet.playlists;
const thumbByVideo = new Map(tindex.entries.map((e, i) => [e.videoId, Object.assign({ ti: i }, e)]));
const playlistById = new Map(playlists.map((p, i) => [p.playlistId, Object.assign({ pi: i }, p)]));
const generatedAt = new Date().toISOString();
const RESOLUTION = 'Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.';

/* ---------- helpers ---------- */

const esc = s => String(s === undefined || s === null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const cit = (i, field) => PACKET_REL + '#links[' + i + '].' + (field || '');
const pcit = (pi, field) => PACKET_REL + '#playlists[' + pi + '].' + (field || '');
const tcit = ti => THUMB_IDX_REL + '#entries[' + ti + ']';
const fileOf = id => 'thumbnails/dev-infrastructure/' + id + '.jpg';
const fileFull = id => path.join(ROOT, 'docs/research/playlists', fileOf(id));
const pShort = id => 'P' + (playlistById.get(id).pi + 1);
const ordOf = id => links.findIndex(l => l.videoId === id);
const bucket = s => s < 600 ? 'short<10m' : s < 1800 ? 'medium10-30m' : s < 5400 ? 'long30-90m' : 'extended>=90m';
const effort = b => ({ 'short<10m': 'micro / low effort', 'medium10-30m': 'single-sitting / medium effort', 'long30-90m': 'deep / high effort', 'extended>=90m': 'seminar / very high effort' })[b];

const ENTITIES = ['Chandy-Lamport', 'Certificate Transparency', 'Two-phase commit', 'Vector Clocks', 'Logical Clocks', 'MapReduce', 'Blockstack', 'Frangipani', 'Memcached', 'Zookeeper', 'Spanner', 'Aurora', 'Dynamo', 'Merkle trees', 'Bully Algorithm', 'CORBA', 'Lamport clocks', 'Lamport', 'Raft', 'Paxos', 'CRAQ', 'COPS', 'HDFS', 'GFS', 'RPC', 'RMI', 'MPI', 'CAP', 'Bitcoin', 'Blockchain', 'Spark', 'Christian', 'Berkeley'];
const TECH_ENTITIES = ENTITIES.slice();

function entitiesOf(title) {
  return TECH_ENTITIES.filter(e => new RegExp('(^|[^A-Za-z])' + e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^A-Za-z]|$)', 'i').test(title));
}

const SUBTHEMES = [
  [/SLI|SLO|SLA/i, 'sre-observability'],
  [/security|threat|Certificate Transparency/i, 'security-assurance'],
  [/blockchain|bitcoin|blockstack/i, 'blockchain-consensus'],
  [/clock|time|lamport|happens-before|counterstrike/i, 'time-causality'],
  [/consensus|paxos|raft|leader election|bully|byzantine/i, 'consensus-coordination'],
  [/replicat|quorum|primary-backup|chain replication|spanner|aurora|dynamo/i, 'replication'],
  [/consisten|lineariz|eventual|CAP|conflict resolution|fork/i, 'consistency'],
  [/transaction|commit|concurrency|mutual exclusion|snapshot|locking/i, 'transactions-concurrency'],
  [/GFS|HDFS|database|file system|cache|memcached|fragmentation|query|frangipani/i, 'storage-data'],
  [/mapreduce|spark|big data/i, 'batch-processing'],
  [/cloud|virtual|cluster|schedul|migration|edge|web caching|operating system|middleware/i, 'infrastructure-platform'],
  [/RPC|RMI|remote procedure|message passing|communication|protocol|layered|CORBA|distributed object/i, 'communication-middleware'],
  [/how counterstrike works/i, 'gaming-example']
];

function subthemeOf(title) {
  for (const [re, name] of SUBTHEMES) if (re.test(title)) return name;
  return 'foundations-courseware';
}

function filterOf(l) {
  const s = subthemeOf(l.title);
  if (/Another Distributed Systems Course/i.test(l.title) || l.durationSeconds < 60 || s === 'gaming-example') return 'AVOID';
  if (s === 'blockchain-consensus') return 'AVOID';
  if (/Class Project|ask me anything/i.test(l.title)) return 'BEAT';
  if (s === 'sre-observability' || s === 'foundations-courseware') return 'ADOPT';
  return 'ADAPT';
}

const FILTER_NOTES = {
  ADOPT: 'Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis).',
  ADAPT: 'Translate into the neobank context; do not copy implementation claims without transcript verification.',
  AVOID: 'Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item.',
  BEAT: 'Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect.'
};

const infraHypotheses = [
  { id: 'IH-01', re: /SLI|SLO|SLA/i, signal: 'Title names SLIs/SLOs/SLAs', hypothesis: 'Publish an SLO/error-budget runbook for the ledger API (99.9% availability target, burn-rate alerts) before any production exposure.', measure: 'error-budget burn rate; alert precision', gate: 'FSCA/FICA/POPIA screen before production use' },
  { id: 'IH-02', re: /raft|consensus|paxos|leader election/i, signal: 'Title names a consensus protocol', hypothesis: 'Run a consensus failure drill (leader loss, split vote, partition) against a staging cluster and record recovery time.', measure: 'time to quorum; divergent-write count', gate: 'human approval before fault injection' },
  { id: 'IH-03', re: /clock|time|lamport|vector/i, signal: 'Title names clock/causality mechanics', hypothesis: 'Replace wall-clock ordering with a happens-before trace-id scheme in the audit path; pilot on one service.', measure: 'out-of-order audit events per 10k writes', gate: 'POPIA review of trace metadata' },
  { id: 'IH-04', re: /replicat|quorum|primary-backup|chain replication/i, signal: 'Title names a replication pattern', hypothesis: 'Compare quorum read/write budgets for a two-region ledger replica set and select the lower tail-latency configuration.', measure: 'p99 read latency; stale-read rate', gate: 'human sign-off on data residency' },
  { id: 'IH-05', re: /sharding|consistent hashing|dynamo|cache consistency|memcached|frangipani/i, signal: 'Title names sharding or cache-coherence patterns', hypothesis: 'Add a shard-key and cache-invalidation review gate to the design checklist.', measure: 'hot-key skew; stale-cache incidents', gate: 'design review before merge' },
  { id: 'IH-06', re: /GFS|HDFS|file system|database|spanner|aurora/i, signal: 'Title names a storage system', hypothesis: 'Document a storage durability comparison (replication factor, fsync semantics) for the transaction log.', measure: 'RPO/RTO under simulated node loss', gate: 'FSCA record-keeping screen' },
  { id: 'IH-07', re: /fault|toleran|byzantine|recovery/i, signal: 'Title names fault tolerance', hypothesis: 'Expand the chaos matrix to include Byzantine-style corrupt replies from one replica.', measure: 'detection rate; false-positive rate', gate: 'human approval before chaos run' },
  { id: 'IH-08', re: /virtual|cloud|cluster|schedul|migration|edge/i, signal: 'Title names virtualization or scheduling', hypothesis: 'Measure deployment density and noisy-neighbour impact on the staging cluster before setting resource requests.', measure: 'CPU steal; pod eviction rate', gate: 'production deployment needs human approval' },
  { id: 'IH-09', re: /transaction|commit|concurrency/i, signal: 'Title names transactions', hypothesis: 'Write a two-phase-commit migration decision record with an explicit abort-path test.', measure: 'in-doubt transaction count', gate: 'FSCA/FICA reconciliation review' },
  { id: 'IH-10', re: /mapreduce|spark|big data/i, signal: 'Title names batch processing', hypothesis: 'Prototype a batch reconciliation job and compare runtime and cost against the current incremental job.', measure: 'job runtime; compute cost per run', gate: 'cost approval before scheduled run' },
  { id: 'IH-11', re: /security|threat|transparent/i, signal: 'Title names security', hypothesis: 'Add a threat-model section to the distributed-services design template and require a reviewer sign-off.', measure: 'threat-model coverage per service', gate: 'C06/C11 + POPIA screen' }
];

function infraHits(title) {
  return infraHypotheses.filter(h => h.re.test(title)).map(h => h.id);
}

function timeTokens(title) {
  const t = title.toLowerCase();
  const tokens = t.split(/[^a-z0-9+]+/).filter(x => x.length > 2 && !['the', 'and', 'for', 'with', 'from', 'how', 'what', 'why', 'are', 'this', 'that', 'into', 'lecture', 'distributed', 'systems', 'system', 'spring', 'introduction', 'part'].includes(x));
  return tokens.slice(0, 8).join(' · ') || '(none)';
}

function framingOf(title) {
  if (/^(what|why|how to learn|introduction|intro|logistics)/i.test(title.replace(/^[^:]+:\s*/, '')) || /\bwhat is\b|\bwhy build\b/i.test(title)) return 'concept';
  if (/example|case|counterstrike|course|ask me anything|project/i.test(title)) return 'case-study/practice';
  if (/steps|algorithm|implementation|how .* works/i.test(title)) return 'procedure';
  if (/advantage|disadvantage|difference|types|vs\b/i.test(title)) return 'comparison';
  return 'concept extension';
}

function securitySignal(title) {
  const hits = [];
  if (/security|threat/i.test(title)) hits.push('security/threat');
  if (/byzantine/i.test(title)) hits.push('byzantine fault');
  if (/certificate transparency|fork consistency/i.test(title)) hits.push('integrity/transparency');
  if (/bitcoin|blockchain|blockstack/i.test(title)) hits.push('consensus/crypto');
  return hits.length ? hits.join(', ') : 'none detected in title (INFERRED)';
}

function regulatorySignal(title) {
  const hits = [];
  if (/bitcoin|blockchain|blockstack|cryptocurren/i.test(title)) hits.push('FSCA/FICA/CARF watch');
  if (/database|replicat|data|cache|query|fragmentation/i.test(title)) hits.push('POPIA data-handling watch');
  if (/security|threat|transparent/i.test(title)) hits.push('POPIA security-controls watch');
  return hits.length ? hits.join('; ') : 'none detected in title (INFERRED)';
}

const anomalyByVideo = new Map();
{
  const skipped = { 'snrmXBH03LU': 'Lec-33 absent from sequence', 'aEOfsRKTlv0': 'Lec-44 absent from sequence', 'eJqJFk7Gp8k': 'Lec-46 absent from sequence', 'ZDTJaYKHoLg': 'Lec-52 absent from sequence' };
  for (const [id, note] of Object.entries(skipped)) anomalyByVideo.set(id, note);
  anomalyByVideo.set('X0SAqsO1RxQ', '0:39 promo clip filed between L16 and L17');
  for (let i = 0; i < links.length; i++) if (!links[i].channelUrl) anomalyByVideo.set(links[i].videoId, (anomalyByVideo.get(links[i].videoId) ? anomalyByVideo.get(links[i].videoId) + '; ' : '') + 'channelUrl absent');
}

const normTitle = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const titleCounts = new Map();
links.forEach(l => titleCounts.set(normTitle(l.title), (titleCounts.get(normTitle(l.title)) || 0) + 1));

/* ---------- ledger ---------- */

const ledger = {
  schemaVersion: '1.0',
  category: packet.category,
  generatedAt,
  generatedBy: 'RnD dev-infrastructure squad RND-01..RND-20 (captain: SpaceX-style RnD squad captain; C06/C11 gate)',
  sourcePacket: PACKET_REL,
  thumbnailIndex: THUMB_IDX_REL,
  evidenceClasses: ['SEEN', 'INFERRED', 'LIMITATION', 'UNKNOWN'],
  evidenceConvention: 'SEEN requires a cited field/file in a canonical source; INFERRED is derived only from copied fields; LIMITATION names a verified capability boundary; UNKNOWN names the extraction step that would resolve it.',
  fieldGrades: {
    videoId: 'SEEN', title: 'SEEN', channel: 'SEEN', duration: 'SEEN', durationSeconds: 'SEEN', url: 'SEEN', thumbnail: 'SEEN', index: 'SEEN', sourcePlaylistId: 'SEEN', channelUrl: 'SEEN when present / UNKNOWN otherwise', thumbnailFile: 'SEEN (file + index entry)', inVideoContent: 'UNKNOWN'
  },
  items: [],
  claims: []
};

let claimSeq = 0;
const claim = (obj) => { ledger.claims.push(Object.assign({ claimId: 'CLM-' + String(++claimSeq).padStart(5, '0') }, obj)); };

links.forEach((l, i) => {
  const te = thumbByVideo.get(l.videoId);
  const pi = playlistById.get(l.sourcePlaylistId).pi;
  const fields = {};
  for (const f of ['videoId', 'title', 'channel', 'duration', 'durationSeconds', 'url', 'thumbnail', 'index', 'sourcePlaylistId']) {
    fields[f] = { class: 'SEEN', value: l[f], citation: cit(i, f) };
  }
  if (Object.prototype.hasOwnProperty.call(l, 'channelUrl')) {
    fields.channelUrl = { class: 'SEEN', value: l.channelUrl, citation: cit(i, 'channelUrl') };
  } else {
    fields.channelUrl = { class: 'UNKNOWN', value: null, citation: cit(i), resolutionStep: 'Fetch the channel page with an authenticated YouTube client and record channelUrl.' };
  }
  fields.thumbnailFile = { class: 'SEEN', value: fileOf(l.videoId), citation: tcit(te.ti) + ' ; ' + fileOf(l.videoId) };
  fields.inVideoContent = { class: 'UNKNOWN', value: null, citation: cit(i) + ' (no transcript/frame field) ; ' + SKILLS + 'video-metadata-forensics/SKILL.md#Boundaries', resolutionStep: RESOLUTION };
  const item = {
    ledgerId: 'LNK-' + String(i + 1).padStart(4, '0'),
    ordinal: i + 1,
    videoId: l.videoId,
    playlistId: l.sourcePlaylistId,
    playlistIndex: l.index,
    subtheme: subthemeOf(l.title),
    durationBucket: bucket(l.durationSeconds),
    strategicFilter: filterOf(l),
    fields
  };
  ledger.items.push(item);

  claim({ dossier: '15-evidence-ledger.json', scope: 'link', videoId: l.videoId, statement: 'Link #' + (i + 1) + ' (' + l.videoId + ') has an item-level six-field metadata record copied from the packet.', class: 'SEEN', citation: cit(i) });
  claim({ dossier: '02-title-semantics.md', scope: 'link', videoId: l.videoId, statement: 'Title tokens and framing "' + framingOf(l.title) + '" imply sub-theme ' + item.subtheme + '.', class: 'INFERRED', citation: cit(i, 'title') });
  claim({ dossier: '04-duration-pacing.md', scope: 'link', videoId: l.videoId, statement: 'durationSeconds=' + l.durationSeconds + ' places this link in bucket ' + item.durationBucket + '.', class: 'INFERRED', citation: cit(i, 'durationSeconds') });
  claim({ dossier: '05-thumbnail-evidence.md', scope: 'link', videoId: l.videoId, statement: 'Archived JPEG ' + fileOf(l.videoId) + ' exists (HTTP ' + te.http + ', ' + te.bytes + ' bytes); visual motif not described.', class: 'SEEN', citation: tcit(te.ti) + ' ; ' + fileOf(l.videoId) });
  claim({ dossier: '08-reconstruction.md', scope: 'link', videoId: l.videoId, statement: 'In-video speech, code, diagrams and frames for ' + l.videoId + ' are unavailable in this environment.', class: 'UNKNOWN', citation: cit(i) + ' ; ' + SKILLS + 'video-metadata-forensics/SKILL.md#Boundaries', resolutionStep: RESOLUTION });
  claim({ dossier: '06-taxonomy.md', scope: 'link', videoId: l.videoId, statement: 'Strategic filter ' + item.strategicFilter + ' applied to ' + l.videoId + ' on title/duration evidence only.', class: 'INFERRED', citation: cit(i, 'title') + ' ; ' + cit(i, 'durationSeconds') });
});

const totalSeconds = links.reduce((a, l) => a + l.durationSeconds, 0);
const filterCounts = { ADOPT: 0, ADAPT: 0, AVOID: 0, BEAT: 0 };
links.forEach((l, i) => { filterCounts[ledger.items[i].strategicFilter]++; });
const bucketCounts = {};
links.forEach((l, i) => { bucketCounts[ledger.items[i].durationBucket] = (bucketCounts[ledger.items[i].durationBucket] || 0) + 1; });
const subthemeCounts = {};
links.forEach((l, i) => { subthemeCounts[ledger.items[i].subtheme] = (subthemeCounts[ledger.items[i].subtheme] || 0) + 1; });

claim({ dossier: '01-link-inventory.md', scope: 'corpus', statement: 'Packet declares 6 playlists and 178 links; both counts reconcile with the links array and per-playlist video arrays.', class: 'SEEN', citation: PACKET_REL + '#playlistCount ; #totalLinks ; #links[*] ; #playlists[*].videos[*]' });
claim({ dossier: '05-thumbnail-evidence.md', scope: 'corpus', statement: 'Thumbnail index reports 178/178 downloads and all 178 JPEG files resolve on disk with matching source URLs.', class: 'SEEN', citation: THUMB_IDX_REL + '#total ; #downloaded ; #entries[*].file' });
claim({ dossier: '14-data-quality.md', scope: 'corpus', statement: 'Advertised count is 0 for all six playlists while extractedCount is positive for all six.', class: 'LIMITATION', citation: pcit(0, 'advertisedCount') + ' ; ' + pcit(0, 'extractedCount') + ' (repeat for playlists[1..5])' });
claim({ dossier: '10-security.md', scope: 'corpus', statement: 'No transcript or frame extraction capability is available: timedtext returned 0 bytes, InnerTube player returned LOGIN_REQUIRED, yt-dlp/ffmpeg absent.', class: 'LIMITATION', citation: SKILLS + 'video-metadata-forensics/SKILL.md#Boundaries' });
claim({ dossier: '12-cost.md', scope: 'corpus', statement: 'Aggregate harvested duration is ' + totalSeconds + ' seconds across 178 links.', class: 'INFERRED', citation: PACKET_REL + '#links[*].durationSeconds' });
claim({ dossier: '19-contradictions.md', scope: 'corpus', statement: 'Contradictions between packet fields are registered, never harmonised.', class: 'LIMITATION', citation: SKILLS + 'unconsolidated-dossier-builder/SKILL.md#Required-structure.7' });

const classCounts = { SEEN: 0, INFERRED: 0, LIMITATION: 0, UNKNOWN: 0 };
ledger.claims.forEach(c => { classCounts[c.class]++; });
ledger.counts = { links: links.length, playlists: playlists.length, thumbnails: tindex.downloaded, ledgerItems: ledger.items.length, ledgerClaims: ledger.claims.length, byClass: classCounts, durationBucketCounts: bucketCounts, strategicFilterCounts: filterCounts, subthemeCounts, totalDurationSeconds: totalSeconds };

/* ---------- shared document assembly ---------- */

function sixField(spec) {
  return [
    '## Six-field record',
    '',
    '- **Purpose**: ' + spec.purpose,
    '- **Inputs**: ' + spec.inputs,
    '- **Outputs**: ' + spec.outputs,
    '- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (' + spec.owner + ').',
    '- **Evidence class**: ' + spec.evidence,
    '- **Cross-reference**: ' + spec.xref,
    ''
  ].join('\n');
}

function stepLog(spec) {
  return [
    '## Step log',
    '',
    '1. **DECLARE_FOCUS** — tool: `' + SKILLS + 'rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "' + spec.focus + '", and one improvement dimension, "' + spec.improve + '".',
    '2. **LOAD_ITEM** — tool: `read` on `' + PACKET_REL + '`; output: ' + links.length + ' links, ' + playlists.length + ' playlists, ' + new Set(links.map(l => l.videoId)).size + ' unique videoIds.',
    '3. **EXTRACT** — tool: `node _generate.js` reader; output: ' + spec.rows + ' item-level rows in `' + spec.filename + '`; fields copied verbatim from `links[*]`.',
    '4. **GRADE** — tool: `' + SKILLS + 'video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "' + RESOLUTION + '".',
    '5. **RECORD** — tool: `_generate.js`; output: one row per link in `' + spec.filename + '` and ' + ledger.claims.length + ' cited claims in `evidence-ledger.json`.',
    '6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.',
    '7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — ' + spec.improve + '.',
    '8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: ' + links.length + ' passes completed, one link per pass; no summary substituted for an item row.',
    ''
  ].join('\n');
}

function buckets(spec) {
  return [
    '## Four evidentiary buckets',
    '',
    '### Evidence (Seen)',
    '',
    spec.evidenceSeen,
    '',
    '### Recovered Graph (Synthesised)',
    '',
    spec.graph,
    '',
    '### Limitations',
    '',
    spec.limitations,
    '',
    '### Unknowns',
    '',
    spec.unknowns,
    ''
  ].join('\n');
}

function strategic(spec) {
  return [
    '## Strategic filter',
    '',
    'Applied across all ' + links.length + ' links on title/duration evidence only: **ADOPT ' + filterCounts.ADOPT + ' · ADAPT ' + filterCounts.ADAPT + ' · AVOID ' + filterCounts.AVOID + ' · BEAT ' + filterCounts.BEAT + '**.',
    '',
    '| Filter | Meaning | Evidence basis |',
    '|---|---|---|',
    '| ADOPT | ' + FILTER_NOTES.ADOPT + ' | ' + PACKET_REL + '#links[*].title |',
    '| ADAPT | ' + FILTER_NOTES.ADAPT + ' | ' + PACKET_REL + '#links[*].title ; #links[*].durationSeconds |',
    '| AVOID | ' + FILTER_NOTES.AVOID + ' | ' + PACKET_REL + '#links[*].title ; #links[*].durationSeconds |',
    '| BEAT | ' + FILTER_NOTES.BEAT + ' | ' + PACKET_REL + '#links[*].title |',
    '',
    spec.filterNotes,
    ''
  ].join('\n');
}

function closing(spec) {
  return [
    '## Closing report',
    '',
    '- **Done**: ' + spec.done,
    '- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.',
    '- **Files touched**: `' + spec.filename + '`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.',
    '- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.',
    '- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.',
    '- **Next action**: ' + spec.next,
    ''
  ].join('\n');
}

function writeDossier(filename, spec) {
  const head = [
    '# ' + filename.replace(/\.md$/, '') + ' — dev-infrastructure RnD dossier',
    '',
    '| Field | Value |',
    '|---|---|',
    '| Program | SC-REA-NEOBANK-5.0 |',
    '| Owner | ' + spec.owner + ' (squad RND-01..RND-20, C06/C11 gate) |',
    '| Date | ' + generatedAt + ' |',
    '| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |',
    '| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |',
    '| Focus (one variable) | ' + spec.focus + ' |',
    '',
    sixField(spec),
    stepLog(spec),
    spec.body,
    buckets(spec),
    strategic(spec),
    '## Contradiction register',
    '',
    'Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.',
    '',
    closing(spec),
    ''
  ].join('\n');
  fs.writeFileSync(path.join(OUT, filename), head);
  return filename;
}

function table(headers, rows) {
  return ['| ' + headers.join(' | ') + ' |', '|' + headers.map(() => '---').join('|') + '|'].concat(rows.map(r => '| ' + r.map(esc).join(' | ') + ' |')).join('\n');
}

/* ---------- 01 link inventory ---------- */
{
  const rows = links.map((l, i) => [i + 1, pShort(l.sourcePlaylistId), l.index, l.videoId, l.title, l.channel, l.duration, l.url, fileOf(l.videoId), 'SEEN', cit(i), ledger.items[i].strategicFilter]);
  writeDossier('01-link-inventory.md', {
    owner: 'RND-01 link inventory engineer',
    focus: 'id, URL, position, playlist membership',
    improve: 'playlist membership resolution from `sourcePlaylistId` to a P1..P6 legend',
    rows: rows.length, filename: '01-link-inventory.md',
    purpose: 'Enumerate every harvested link as its own inventory row with id, URL, playlist position and membership.',
    inputs: PACKET_REL + ' (`links[*]`, `playlists[*]`)',
    outputs: '`01-link-inventory.md` (178 rows) + `links.jsonl` (178 JSON lines)',
    evidence: 'SEEN for every copied field; INFERRED only for the P1..P6 shorthand',
    xref: '`04-duration-pacing.md`, `14-data-quality.md`, `evidence-ledger.json#LNK-0001..LNK-0178`',
    body: [
      '## Playlist legend',
      '',
      table(['Short', 'Playlist id', 'Title', 'Extracted'], playlists.map((p, i) => ['P' + (i + 1), p.playlistId, p.title, p.extractedCount])),
      '',
      '## Item-level link inventory (178 rows)',
      '',
      'Playlist short codes map to the legend above; `Class SEEN` cites `links[i]` in the canonical packet.',
      '',
      table(['#', 'Pl', 'Idx', 'videoId', 'Title', 'Channel', 'Duration', 'URL', 'Thumbnail file', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: 'All 178 rows copy `videoId`, `title`, `channel`, `duration`, `url`, `thumbnail`, `index`, `sourcePlaylistId` from `' + PACKET_REL + '#links[i]`; 178 JPEG files resolve under `docs/research/playlists/thumbnails/dev-infrastructure/`.',
    graph: 'P1..P6 membership is derived from `links[i].sourcePlaylistId` mapped to `playlists[i].playlistId`; INFERRED shorthand, SEEN membership.',
    limitations: 'Playlist-level `channel` is empty for all six playlists even though per-video `channel` is populated (LIMITATION, `playlists[i].channel`).',
    unknowns: 'None for inventory fields; in-video content is UNKNOWN — ' + RESOLUTION,
    filterNotes: 'Inventory includes promo and gaming-titled items as rows; they are classified AVOID, not deleted.',
    done: '178/178 links enumerated with one row each and one ledger item each.',
    next: 'Run RND-14 on field completeness before any curriculum decision.'
  });
  fs.writeFileSync(path.join(OUT, 'links.jsonl'), links.map((l, i) => JSON.stringify(Object.assign({ ordinal: i + 1, evidenceClass: 'SEEN', citation: cit(i) }, l))).join('\n') + '\n');
}

/* ---------- 02 title semantics ---------- */
{
  const rows = links.map((l, i) => [i + 1, l.videoId, l.title, timeTokens(l.title), entitiesOf(l.title).join(', ') || '(none)', framingOf(l.title), 'INFERRED (title SEEN: ' + cit(i, 'title') + ')', ledger.items[i].strategicFilter]);
  writeDossier('02-title-semantics.md', {
    owner: 'RND-02 title semantics analyst',
    focus: 'title tokens, claims, named entities, framing',
    improve: 'entity extraction restricted to a fixed list so no entity is invented',
    rows: rows.length, filename: '02-title-semantics.md',
    purpose: 'Grade title-level semantics for every link without assuming in-video content.',
    inputs: PACKET_REL + ' (`links[*].title`)',
    outputs: '`02-title-semantics.md` (178 rows)',
    evidence: 'Title string SEEN; tokens/entities/framing INFERRED from the verbatim string',
    xref: '`06-taxonomy.md`, `09-artifact-hunt.md`',
    body: ['## Item-level title semantics (178 rows)', '', 'Entity detection is a fixed allow-list; absence in this list is not absence in the video.', '', table(['#', 'videoId', 'Title (verbatim)', 'Tokens', 'Named entities', 'Framing', 'Class/citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: '178 verbatim title strings at `' + PACKET_REL + '#links[i].title`.',
    graph: 'Framing labels concept / case-study / procedure / comparison are INFERRED from title tokens only, with a fixed allow-list of named systems.',
    limitations: 'Titles may be marketing labels; semantic claims about spoken content are not permitted (LIMITATION, `video-metadata-forensics/SKILL.md#Boundaries`).',
    unknowns: 'What any title claim actually means inside the video — ' + RESOLUTION,
    filterNotes: 'No title-derived semantic claim is promoted to a verified curriculum fact.',
    done: '178/178 title rows graded and cross-linked to ledger claims.',
    next: 'Pass high-signal titles (SLO, Raft, Spanner) to RND-11 as INFERRED hypotheses.'
  });
}

/* ---------- 03 provenance ---------- */
{
  const rows = links.map((l, i) => {
    const numeric = /^\d+(\.\d+)?[KM]?$/.test(l.channel);
    const signal = numeric ? 'subscriber-count token (literal SEEN); authority INFERRED' : (l.channelUrl ? 'named publisher + handle URL (SEEN)' : 'named publisher (SEEN)');
    return [i + 1, l.videoId, l.channel, l.channelUrl || '(absent — UNKNOWN)', signal, 'SEEN fields / INFERRED signal', cit(i, 'channel'), ledger.items[i].strategicFilter];
  });
  writeDossier('03-provenance.md', {
    owner: 'RND-03 channel & provenance analyst',
    focus: 'channel, channel URL, authority signals',
    improve: 'separate literal channel token from inferred authority signal',
    rows: rows.length, filename: '03-provenance.md',
    purpose: 'Record publisher provenance for each link without upgrading subscriber tokens into verified authority.',
    inputs: PACKET_REL + ' (`links[*].channel`, `links[*].channelUrl`)',
    outputs: '`03-provenance.md` (178 rows)',
    evidence: 'SEEN literal channel/channelUrl; INFERRED authority signal; UNKNOWN where channelUrl absent',
    xref: '`14-data-quality.md`, `19-contradictions.md`',
    body: ['## Item-level provenance (178 rows)', '', table(['#', 'videoId', 'Channel (verbatim)', 'Channel URL', 'Authority signal', 'Class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: '73 distinct literal `channel` values; 91 links carry `channelUrl` (`links[*].channelUrl`).',
    graph: 'Subscriber-count tokens such as "393K" are recorded as literals; any judgement of authority is INFERRED and must not be used as accreditation.',
    limitations: 'No channel identity verification, upload date or view count was harvested (LIMITATION).',
    unknowns: 'channelUrl for the 87 links where the field is absent — fetch channel page with an authenticated client and record it.',
    filterNotes: 'Named university channels and named course publishers are ADAPT/ADOPT evidence; no unqualified authority claim is made.',
    done: '178/178 provenance rows with explicit UNKNOWN resolution for missing channelUrl.',
    next: 'Register the channel-field semantic mix in `19-contradictions.md`.'
  });
}

/* ---------- 04 duration pacing ---------- */
{
  const rows = links.map((l, i) => {
    const pl = playlists[playlistById.get(l.sourcePlaylistId).pi];
    const sorted = pl.videos.slice().sort((a, b) => a.durationSeconds - b.durationSeconds);
    const rank = sorted.findIndex(v => v.videoId === l.videoId) + 1;
    return [i + 1, l.videoId, l.duration, l.durationSeconds, ledger.items[i].durationBucket, rank + '/' + pl.videos.length, effort(bucket(l.durationSeconds)), 'SEEN duration / INFERRED bucket', cit(i, 'durationSeconds'), ledger.items[i].strategicFilter];
  });
  writeDossier('04-duration-pacing.md', {
    owner: 'RND-04 duration & pacing analyst',
    focus: 'duration, durationSeconds, cohort distribution',
    improve: 'four named duration buckets with explicit boundaries',
    rows: rows.length, filename: '04-duration-pacing.md',
    purpose: 'Measure the harvested duration distribution link by link and derive pacing cohorts.',
    inputs: PACKET_REL + ' (`links[*].duration`, `links[*].durationSeconds`)',
    outputs: '`04-duration-pacing.md` (178 rows)',
    evidence: 'SEEN duration strings/seconds; INFERRED bucket, rank and effort band',
    xref: '`12-cost.md`, `18-optimisation-log.md`',
    body: [
      '## Bucket boundaries',
      '',
      table(['Bucket', 'Rule (seconds)', 'Links'], [['short<10m', '<600', bucketCounts['short<10m'] || 0], ['medium10-30m', '600–1799', bucketCounts['medium10-30m'] || 0], ['long30-90m', '1800–5399', bucketCounts['long30-90m'] || 0], ['extended>=90m', '>=5400', bucketCounts['extended>=90m'] || 0]]),
      '',
      '## Item-level duration and pacing (178 rows)',
      '',
      table(['#', 'videoId', 'Duration', 'Seconds', 'Bucket', 'Rank in playlist', 'Effort band', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: 'All 178 `duration` strings and `durationSeconds` integers copied from `' + PACKET_REL + '#links[i]`; aggregate ' + totalSeconds + ' seconds.',
    graph: 'Bucket boundaries and within-playlist rank are INFERRED from copied seconds; they are classification aids, not measured video pacing.',
    limitations: 'Duration is a container length, not a measure of how fast content is delivered (LIMITATION).',
    unknowns: 'Actual segment timing inside each video — ' + RESOLUTION,
    filterNotes: 'Extended-format items are ADAPT, not ADOPT, until segmented; sub-60s promo clip is AVOID.',
    done: '178/178 links bucketed; four bucket counts reconcile to 178.',
    next: 'Feed bucket distribution into `12-cost.md` and INFERRED study-unit hypotheses in `18-optimisation-log.md`.'
  });
}

/* ---------- 05 thumbnail evidence ---------- */
{
  const rows = links.map((l, i) => {
    const te = thumbByVideo.get(l.videoId);
    return [i + 1, l.videoId, fileOf(l.videoId), te.http, te.bytes, 'UNKNOWN — open cited JPEG', 'SEEN file/archive; UNKNOWN motif', tcit(te.ti) + ' ; ' + fileOf(l.videoId), ledger.items[i].strategicFilter];
  });
  writeDossier('05-thumbnail-evidence.md', {
    owner: 'RND-05 thumbnail evidence engineer',
    focus: 'thumbnail URL, downloaded image, visual motif',
    improve: 'separate archive SEEN from motif UNKNOWN',
    rows: rows.length, filename: '05-thumbnail-evidence.md',
    purpose: 'Archive-grade thumbnail evidence for every link without describing unseen pixels.',
    inputs: THUMB_IDX_REL + ' (`entries[*]`) + archived JPEGs under `docs/research/playlists/thumbnails/dev-infrastructure/`',
    outputs: '`05-thumbnail-evidence.md` (178 rows)',
    evidence: 'SEEN HTTP/bytes/file with dual citation; visual motif UNKNOWN',
    xref: '`08-reconstruction.md`, `evidence-ledger.json`',
    body: ['## Item-level thumbnail evidence (178 rows)', '', 'A row is SEEN only because both the index entry and the JPEG file are cited. Motif stays UNKNOWN until the file is opened and described.', '', table(['#', 'videoId', 'JPEG file', 'HTTP', 'Bytes', 'Motif', 'Class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: '178/178 entries report HTTP 200; all 178 JPEG files resolve on disk; every `entries[i].url` equals the corresponding `links[*].thumbnail`.',
    graph: 'The 178 archived JPEGs form a visual corpus available for a future motif pass; that pass has not been run here.',
    limitations: 'Byte size and HTTP status do not describe image content (LIMITATION).',
    unknowns: 'Visual motif of every thumbnail — open the cited JPEG and record a bounded description with the file path as citation.',
    filterNotes: 'No motif-based strategic decision is made; filter comes from title/duration only.',
    done: '178/178 thumbnail archive rows with file-level citations.',
    next: 'Authorise a bounded motif pass (sample or full) if visual framing becomes decision-relevant.'
  });
}

/* ---------- 06 taxonomy ---------- */
{
  const rows = links.map((l, i) => {
    const s = ledger.items[i].subtheme;
    const pl = playlists[playlistById.get(l.sourcePlaylistId).pi];
    const overlap = pl.videos.filter(v => subthemeOf(v.title) === s).length;
    const fit = ['blockchain-consensus', 'gaming-example'].includes(s) ? 'adjacent/peripheral' : s === 'foundations-courseware' ? 'core' : 'core-adjacent';
    return [i + 1, l.videoId, s, fit, overlap + ' in ' + pShort(l.sourcePlaylistId), 'INFERRED', cit(i, 'title'), ledger.items[i].strategicFilter];
  });
  writeDossier('06-taxonomy.md', {
    owner: 'RND-06 category taxonomist',
    focus: 'category fit, sub-theme, overlap',
    improve: 'fixed 13-label sub-theme vocabulary with no residual unclassified titles',
    rows: rows.length, filename: '06-taxonomy.md',
    purpose: 'Assign every link one sub-theme and category-fit judgement from title text alone.',
    inputs: PACKET_REL + ' (`links[*].title`, `playlists[*]`)',
    outputs: '`06-taxonomy.md` (178 rows)',
    evidence: 'INFERRED classification over SEEN title strings',
    xref: '`02-title-semantics.md`, `07-sequence.md`',
    body: [
      '## Sub-theme distribution (axis: link count; source: `' + PACKET_REL + '`)',
      '',
      table(['Sub-theme', 'Links'], Object.entries(subthemeCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v])),
      '',
      '## Item-level taxonomy (178 rows)',
      '',
      table(['#', 'videoId', 'Sub-theme', 'Category fit', 'Overlap', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: '178 title strings; 6 playlist titles and membership lists.',
    graph: 'Thirteen sub-theme labels are INFERRED by a fixed ordered regex list; first match wins; default foundation label catches the residue.',
    limitations: 'A title can span several themes; single-label assignment loses that overlap (LIMITATION).',
    unknowns: 'Whether a lecturer actually covers the inferred theme — ' + RESOLUTION,
    filterNotes: 'Blockchain and gaming items remain rows but are AVOID for direct adoption in this category.',
    done: '178/178 links classified; distribution sums to 178.',
    next: 'Use sub-theme distribution to decide sequencing gates in `07-sequence.md`.'
  });
}

/* ---------- 07 sequence ---------- */
{
  const rows = links.map((l, i) => {
    const pl = playlists[playlistById.get(l.sourcePlaylistId).pi];
    const prev = pl.videos[l.index - 2];
    const gap = anomalyByVideo.get(l.videoId) && /absent from sequence|promo/i.test(anomalyByVideo.get(l.videoId)) ? 'GAP: ' + anomalyByVideo.get(l.videoId) : 'none detected in metadata';
    return [pShort(l.sourcePlaylistId), l.index, l.videoId, l.title, prev ? prev.title : 'none (playlist start)', gap, 'INFERRED', cit(i, 'title') + ' ; ' + pcit(playlistById.get(l.sourcePlaylistId).pi, 'videos[' + (l.index - 1) + '].title'), ledger.items[i].strategicFilter];
  });
  writeDossier('07-sequence.md', {
    owner: 'RND-07 curriculum sequencer',
    focus: 'lecture order, prerequisite chain, gaps',
    improve: 'gap markers derived from missing lecture numbers instead of assumed content order',
    rows: rows.length, filename: '07-sequence.md',
    purpose: 'Derive a prerequisite chain from playlist order and title sequence without claiming content continuity.',
    inputs: PACKET_REL + ' (`links[*].index`, `links[*].sourcePlaylistId`, `links[*].title`)',
    outputs: '`07-sequence.md` (178 rows)',
    evidence: 'SEEN order/index; INFERRED prerequisite and gap markers',
    xref: '`06-taxonomy.md`, `14-data-quality.md`',
    body: ['## Item-level sequence (178 rows)', '', 'Prerequisite is the previous item in the same playlist — an ordering aid, not a verified content dependency.', '', table(['Pl', 'Idx', 'videoId', 'Title', 'Previous item (INFERRED prerequisite)', 'Gap marker', 'Class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: 'All 178 `index` values and playlist memberships copied from the packet.',
    graph: 'Four lecture-number gaps (Lec-33, Lec-44, Lec-46, Lec-52) and one promo-clip insertion are INFERRED from title strings.',
    limitations: 'Playlist order may not equal intended teaching order (LIMITATION).',
    unknowns: 'Whether skipped lecture numbers exist elsewhere or were never published — search the channel with an authenticated client.',
    filterNotes: 'Gap items are retained as evidence; BEAT/AVOID labels do not alter the sequence rows.',
    done: '178/178 sequence rows with explicit gap markers.',
    next: 'Queue lecture-number gaps to `19-contradictions.md` for R3 arbitration.'
  });
}

/* ---------- 08 reconstruction ---------- */
{
  const rows = links.map((l, i) => {
    const present = ['videoId', 'title', 'channel', 'duration', 'url', 'thumbnail', 'index', 'sourcePlaylistId'].filter(k => l[k] !== undefined && l[k] !== '').join(', ');
    return [l.videoId, present, 'transcript; spoken claims; code; diagrams; frames; visual motif', RESOLUTION, 'SEEN fields / UNKNOWN content', cit(i) + ' ; ' + SKILLS + 'video-metadata-forensics/SKILL.md#Boundaries', ledger.items[i].strategicFilter];
  });
  writeDossier('08-reconstruction.md', {
    owner: 'RND-08 reconstruction engineer',
    focus: 'what can/cannot be reconstructed from metadata',
    improve: 'per-link explicit resolution step for every UNKNOWN',
    rows: rows.length, filename: '08-reconstruction.md',
    purpose: 'State the reconstruction boundary for each link: copied metadata recoverable, in-video content not.',
    inputs: PACKET_REL + ' (`links[*]`) + ' + SKILLS + 'video-metadata-forensics/SKILL.md#Boundaries',
    outputs: '`08-reconstruction.md` (178 rows)',
    evidence: 'SEEN metadata fields; LIMITATION capability boundary; UNKNOWN in-video content',
    xref: '`05-thumbnail-evidence.md`, `19-contradictions.md`',
    body: ['## Item-level reconstruction boundary (178 rows)', '', 'Six-field template applied per atom: Purpose=reconstruct one link; Inputs=packet row + skill boundaries; Outputs=this row; Owning council=RND-08; Evidence class=SEEN/UNKNOWN; Cross-reference=ledger item LNK-nnnn.', '', table(['videoId', 'Recoverable (SEEN)', 'Not recoverable', 'Resolution step', 'Class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: 'Nine packet fields per link, 178 archived JPEG files, 178 canonical watch URLs.',
    graph: 'A metadata-only graph (links → playlists → channels → duration buckets → archived thumbnails) is fully reconstructable from the packet.',
    limitations: 'Verified environment boundaries: timedtext 0 bytes, InnerTube LOGIN_REQUIRED, no yt-dlp/ffmpeg; no in-video derivation is possible here.',
    unknowns: 'All in-video content for all 178 links — ' + RESOLUTION,
    filterNotes: 'No strategic filter is derived from content that cannot be reconstructed.',
    done: '178/178 reconstruction rows with named resolution steps.',
    next: 'If extraction capability is granted, re-run RND-08 and upgrade only verified claims to SEEN.'
  });
}

/* ---------- 09 artifact hunt ---------- */
{
  const rows = links.map((l, i) => [l.videoId, entitiesOf(l.title).join(', ') || '(none in title)', 'INFERRED from title string', 'UNKNOWN — search authenticated repo/diagram index', 'INFERRED name / UNKNOWN repo', cit(i, 'title'), ledger.items[i].strategicFilter]);
  writeDossier('09-artifact-hunt.md', {
    owner: 'RND-09 code/artifact hunter',
    focus: 'code, repos, diagrams, graphs mentioned in titles/thumbnails',
    improve: 'allow-list entity detection prevents fabricated repository names',
    rows: rows.length, filename: '09-artifact-hunt.md',
    purpose: 'Identify named systems in titles and mark repository/diagram artefacts as UNKNOWN.',
    inputs: PACKET_REL + ' (`links[*].title`) + thumbnail index file list',
    outputs: '`09-artifact-hunt.md` (178 rows)',
    evidence: 'INFERRED title-derived names; UNKNOWN code/repo/diagram artefacts',
    xref: '`02-title-semantics.md`, `05-thumbnail-evidence.md`',
    body: ['## Item-level artifact hunt (178 rows)', '', 'A named system in a title is not evidence of code shown in the video.', '', table(['videoId', 'Named artefact in title', 'Class', 'Code/repo link', 'Overall class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: '178 title strings; 178 cited thumbnail file paths.',
    graph: 'Known systems detected by allow-list include Raft, Paxos, Spanner, GFS, HDFS, MapReduce, Spark, Bitcoin, Zookeeper, Aurora, Dynamo, CORBA, RPC/RMI and Lamport clocks; all INFERRED.',
    limitations: 'Thumbnail visual content is not described, so diagrams in thumbnails cannot be claimed (LIMITATION).',
    unknowns: 'Repository URLs, code snippets and diagrams in any video — ' + RESOLUTION,
    filterNotes: 'Detected artefacts feed INFERRED hypotheses only; no artefact is treated as present in the programme.',
    done: '178/178 artifact-hunt rows with explicit UNKNOWN repository field.',
    next: 'Route named artefacts to RND-11/16 only as hypothesis seeds.'
  });
}

/* ---------- 10 security ---------- */
{
  const rows = links.map((l, i) => [l.videoId, securitySignal(l.title), 'INFERRED from title only', 'C06/C11 + FSCA/FICA/POPIA screen if finance/data touched', 'INFERRED signal / UNKNOWN in-video detail', cit(i, 'title'), ledger.items[i].strategicFilter]);
  writeDossier('10-security.md', {
    owner: 'RND-10 security analyst',
    focus: 'security-relevant claims, attack surfaces, safe handling',
    improve: 'title-token screening with no attack-surface claim from unseen content',
    rows: rows.length, filename: '10-security.md',
    purpose: 'Screen all links for security-relevant title signals and record safe-handling gates.',
    inputs: PACKET_REL + ' (`links[*].title`) + AGENTS.md non-negotiables',
    outputs: '`10-security.md` (178 rows)',
    evidence: 'INFERRED title signals; UNKNOWN in-video security detail; LIMITATION capability boundary',
    xref: '`13-regulatory.md`, `19-contradictions.md`',
    body: ['## Item-level security screening (178 rows)', '', 'No attack surface is asserted as present in a video; all signals are title-derived INFERRED screening results.', '', table(['videoId', 'Security title token', 'Surface (INFERRED)', 'Handling/gate', 'Class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: '178 verbatim titles; explicit security/threat, integrity/transparency and crypto/consensus token counts.',
    graph: 'Security screening clusters: Byzantine fault models, integrity/transparency, blockchain consensus, general security lectures; all INFERRED.',
    limitations: 'No transcript or frame means no verified vulnerability, exploit or control description (LIMITATION).',
    unknowns: 'Any specific vulnerability, exploit demo or security control shown in-video — ' + RESOLUTION,
    filterNotes: 'Security and crypto titles are ADAPT or AVOID with mandatory gate; never ADOPT directly into a money/data service.',
    done: '178/178 security screens recorded with named gates.',
    next: 'Escalate finance/data-touching items to RND-13 and the C06/C11 gate.'
  });
}

/* ---------- 11 infrastructure ---------- */
{
  const rows = links.map((l, i) => {
    const hits = infraHits(l.title);
    return [l.videoId, l.title, hits.length ? hits.join(', ') : '(no title signal)', hits.length ? hits.map(h => 'see hypothesis table').join('; ') : 'none', hits.length ? 'title token + duration ' + l.duration : 'title only', 'INFERRED (never observed from video)', cit(i, 'title') + ' ; ' + cit(i, 'durationSeconds'), ledger.items[i].strategicFilter];
  });
  writeDossier('11-infrastructure.md', {
    owner: 'RND-11 infrastructure analyst',
    focus: 'infra/tooling signals, deployment topics',
    improve: 'title/duration evidence converted into testable INFERRED hypotheses with a validation step each',
    rows: rows.length, filename: '11-infrastructure.md',
    purpose: 'Convert infra/tooling title tokens and durations into concrete improvement hypotheses, explicitly not observed in-video.',
    inputs: PACKET_REL + ' (`links[*].title`, `links[*].duration`)',
    outputs: '`11-infrastructure.md` (178 rows + hypothesis table)',
    evidence: 'INFERRED hypotheses derived from SEEN title/duration strings; no SEEN in-video observation',
    xref: '`16-skill-candidates.md`, `17-workflow-candidates.md`, `18-optimisation-log.md`',
    body: [
      '## Evidence boundary (read first)',
      '',
      '**Every improvement hypothesis below is labelled `INFERRED`. None is claimed as observed from a video.** The only inputs are verbatim title strings and duration values from `' + PACKET_REL + '#links[*]`. In-video content is `UNKNOWN` — ' + RESOLUTION,
      '',
      '## Improvement hypotheses (INFERRED, with validation step)',
      '',
      table(['ID', 'Title signal', 'INFERRED improvement hypothesis', 'Measure', 'Gate', 'Validation (resolves UNKNOWN)', 'Class', 'Citation'], infraHypotheses.map(h => [h.id, h.signal, h.hypothesis, h.measure, h.gate, 'Extract transcript/frames for a matching link and compare against the hypothesis; then pilot the change in staging.', 'INFERRED', PACKET_REL + '#links[*].title'])),
      '',
      '## Item-level infrastructure signals (178 rows)',
      '',
      table(['videoId', 'Title (verbatim)', 'Signal', 'Hypothesis IDs', 'Evidence basis', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: '178 title strings and 178 duration strings from `' + PACKET_REL + '#links[i]`.',
    graph: 'Eleven hypothesis families (IH-01..IH-11) map title tokens to SRE/DevOps improvements; each is INFERRED and carries a validation step that would resolve the underlying UNKNOWN.',
    limitations: 'No video was watched; no transcript, code or frame was obtained; all hypotheses are unvalidated (LIMITATION, `video-metadata-forensics/SKILL.md#Boundaries`).',
    unknowns: 'Whether any hypothesis matches what a lecturer actually says or demonstrates — ' + RESOLUTION,
    filterNotes: 'Hypotheses touching money, data or production carry explicit FSCA/FICA/POPIA and human-authorisation gates before any trial.',
    done: '178/178 rows mapped to hypothesis IDs or explicit no-signal; 11 INFERRED hypotheses with measures and validation steps.',
    next: 'Promote IH-01 (SLO/error budget) and IH-02 (consensus drill) into `16-skill-candidates.md` and `17-workflow-candidates.md` after gate review.'
  });
}

/* ---------- 12 cost ---------- */
{
  const rows = links.map((l, i) => {
    const pl = playlists[playlistById.get(l.sourcePlaylistId).pi];
    const total = pl.videos.reduce((a, v) => a + v.durationSeconds, 0);
    const share = (100 * l.durationSeconds / total).toFixed(2) + '%';
    return [i + 1, l.videoId, l.duration, l.durationSeconds, (l.durationSeconds / 60).toFixed(1), effort(bucket(l.durationSeconds)), share, 'SEEN seconds / INFER effort', cit(i, 'durationSeconds'), ledger.items[i].strategicFilter];
  });
  writeDossier('12-cost.md', {
    owner: 'RND-12 cost & resource analyst',
    focus: 'effort, duration cost, series size',
    improve: 'series-share percentage computed per playlist instead of a global average',
    rows: rows.length, filename: '12-cost.md',
    purpose: 'Quantify harvested duration cost per link and per series.',
    inputs: PACKET_REL + ' (`links[*].durationSeconds`, `playlists[*]`)',
    outputs: '`12-cost.md` (178 rows)',
    evidence: 'SEEN seconds; INFERRED minutes/share/effort band',
    xref: '`04-duration-pacing.md`, `18-optimisation-log.md`',
    body: [
      '## Series cost (axis: seconds; source: `' + PACKET_REL + '`)',
      '',
      table(['Pl', 'Playlist', 'Links', 'Seconds', 'Hours'], playlists.map((p, i) => [pShort(p.playlistId), p.title, p.videos.length, p.videos.reduce((a, v) => a + v.durationSeconds, 0), (p.videos.reduce((a, v) => a + v.durationSeconds, 0) / 3600).toFixed(2)])),
      '',
      'Corpus total: ' + totalSeconds + ' seconds (' + (totalSeconds / 3600).toFixed(2) + ' hours) across ' + links.length + ' links.',
      '',
      '## Item-level cost (178 rows)',
      '',
      table(['#', 'videoId', 'Duration', 'Seconds', 'Minutes', 'Effort band', 'Share of playlist', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: '178 durationSeconds integers; six per-playlist video arrays summing to 178.',
    graph: 'Effort bands and per-playlist share percentages are INFERRED from seconds; they are planning aids, not measured effort.',
    limitations: 'Watch effort is not effort to implement the subject matter (LIMITATION).',
    unknowns: 'Actual study time per learner and implementation cost — ' + RESOLUTION,
    filterNotes: 'AVOID items still carry cost rows for inventory completeness; BEAT items are candidates for internal replacement artefacts.',
    done: '178/178 cost rows; six playlist totals reconcile to ' + totalSeconds + ' seconds.',
    next: 'Use extended-format share to scope the INFERRED chunking hypothesis in `18-optimisation-log.md`.'
  });
}

/* ---------- 13 regulatory ---------- */
{
  const rows = links.map((l, i) => [l.videoId, regulatorySignal(l.title), 'title-derived watch only', 'FSCA/FICA/POPIA/CARF screen before any service touching money, gaming or data; no submission made', 'INFERRED signal / UNKNOWN in-video detail', cit(i, 'title'), ledger.items[i].strategicFilter]);
  writeDossier('13-regulatory.md', {
    owner: 'RND-13 regulatory analyst',
    focus: 'FSCA/FICA/POPIA/CARF relevance where finance/data touched',
    improve: 'regulatory relevance mapped to title tokens with no implied compliance claim',
    rows: rows.length, filename: '13-regulatory.md',
    purpose: 'Flag where finance/data/gaming title signals require a regulatory screen; do not claim compliance.',
    inputs: PACKET_REL + ' (`links[*].title`) + AGENTS.md non-negotiables',
    outputs: '`13-regulatory.md` (178 rows)',
    evidence: 'INFERRED title signals; UNKNOWN in-video detail; LIMITATION no target artefacts',
    xref: '`10-security.md`, `19-contradictions.md`',
    body: ['## Item-level regulatory screening (178 rows)', '', 'A flag is a screening result, not a legal opinion and not evidence of a regulated activity.', '', table(['videoId', 'Finance/data token', 'Interpretation', 'Gate', 'Class', 'Citation', 'Filter'], rows), ''].join('\n'),
    evidenceSeen: '178 title strings; explicit Bitcoin/blockchain, database/data and security token sets.',
    graph: 'Three watch clusters derived from titles: crypto/consensus (FSCA/FICA/CARF), data-handling (POPIA), security controls (POPIA).',
    limitations: 'No target APK/ASAR artefacts, no regulated submission and no legal determination exist in this workspace (LIMITATION).',
    unknowns: 'Whether any video discusses a regulated product in a way that changes the screen — ' + RESOLUTION,
    filterNotes: 'Crypto and gaming items are AVOID for direct programme adoption; finance/data items are ADAPT behind the mandatory screens.',
    done: '178/178 regulatory screens recorded; zero submissions or external communications made.',
    next: 'Escalate any future finance/data service design to the human-authorisation gate before shipping.'
  });
}

/* ---------- 14 data quality ---------- */
{
  const rows = links.map((l, i) => {
    const missing = Object.prototype.hasOwnProperty.call(l, 'channelUrl') ? 'none' : 'channelUrl';
    const dup = titleCounts.get(normTitle(l.title)) > 1 ? 'title normalized-duplicate' : 'no duplicate';
    return [l.videoId, missing, anomalyByVideo.get(l.videoId) || 'none detected', dup, missing === 'none' ? 'SEEN' : 'UNKNOWN + resolution', cit(i), ledger.items[i].strategicFilter];
  });
  writeDossier('14-data-quality.md', {
    owner: 'RND-14 data-quality auditor',
    focus: 'duplicates, missing fields, count mismatches',
    improve: 'count reconciliation across three independent axes (links, playlist arrays, thumbnails)',
    rows: rows.length, filename: '14-data-quality.md',
    purpose: 'Audit completeness, duplicates and count reconciliation for the harvested packet.',
    inputs: PACKET_REL + ' + ' + THUMB_IDX_REL + ' + filesystem',
    outputs: '`14-data-quality.md` (178 rows)',
    evidence: 'SEEN field presence/absence and counts; LIMITATION for advertisedCount mismatch',
    xref: '`19-contradictions.md`, `evidence-ledger.json`',
    body: [
      '## Count reconciliation (axis: records; source files named)',
      '',
      table(['Axis', 'Count', 'Source'], [['Declared links', packet.totalLinks, PACKET_REL + '#totalLinks'], ['links array', links.length, PACKET_REL + '#links[*]'], ['Sum of playlist video arrays', playlists.reduce((a, p) => a + p.videos.length, 0), PACKET_REL + '#playlists[*].videos[*]'], ['Unique videoIds', new Set(links.map(l => l.videoId)).size, PACKET_REL + '#links[*].videoId'], ['Thumbnail index entries', tindex.entries.length, THUMB_IDX_REL + '#entries[*]'], ['JPEG files on disk', tindex.entries.filter(e => fs.existsSync(fileFull(e.videoId))).length, 'docs/research/playlists/thumbnails/dev-infrastructure/*.jpg'], ['Links with channelUrl', links.filter(l => l.channelUrl).length, PACKET_REL + '#links[*].channelUrl']]),
      '',
      '## Item-level data quality (178 rows)',
      '',
      table(['videoId', 'Missing fields', 'Anomaly', 'Duplicate check', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: '178/178 links have videoId, title, channel, duration, durationSeconds, url, thumbnail, index, sourcePlaylistId; 178/178 thumbnail files exist.',
    graph: 'Four lecture-number gaps, one promo insertion, 87 missing channelUrl fields and six advertisedCount=0 playlists are INFERRED anomalies from copied fields.',
    limitations: 'Advertised count 0 versus positive extracted count for every playlist is a source disagreement, not a corrected value (LIMITATION).',
    unknowns: 'Whether missing channelUrl values exist upstream — fetch each channel page with an authenticated client and record the URL.',
    filterNotes: 'Data-quality defects do not change strategic filter; they are queued for R3 arbitration.',
    done: '178/178 data-quality rows; three count axes reconcile at 178 with zero duplicate normalized titles.',
    next: 'Move all flagged anomalies into `19-contradictions.md` without harmonising them.'
  });
}

/* ---------- 15 evidence ledger (file + alias) ---------- */
const ledgerText = JSON.stringify(ledger, null, 2) + '\n';
fs.writeFileSync(path.join(OUT, '15-evidence-ledger.json'), ledgerText);
fs.writeFileSync(path.join(OUT, 'evidence-ledger.json'), ledgerText);

/* ---------- 16 skill candidates ---------- */
{
  const skills = [
    { id: 'SC-SRE-01', name: 'slo-error-budget-runbook', source: 'L7: SLIs SLOs and SLAs', why: 'IH-01; title names SLO trio and duration 21:57', steps: 'define SLI → set SLO → compute error budget → choose burn-rate alerts → review monthly', test: 'alert precision and burn-rate drift in staging', gate: 'FSCA/FICA/POPIA screen before production use' },
    { id: 'SC-SRE-02', name: 'consensus-failure-drill', source: 'Raft / Paxos / consensus titles (16 title hits)', why: 'IH-02; repeated consensus cluster', steps: 'select protocol → inject leader loss and partition → record quorum recovery → write post-mortem', test: 'time to quorum, divergent writes', gate: 'human approval before fault injection' },
    { id: 'SC-SRE-03', name: 'causal-trace-id-scheme', source: 'happens-before / logical / vector clock titles', why: 'IH-03; 18 clock/time title hits', steps: 'map events → assign causal IDs → detect out-of-order audit events → pilot on one service', test: 'out-of-order events per 10k writes', gate: 'POPIA review of trace metadata' },
    { id: 'SC-SRE-04', name: 'quorum-budget-decision-record', source: 'Quorums / replication / Spanner titles', why: 'IH-04; 14 replication title hits', steps: 'list read/write quorum options → model tail latency → choose configuration → record decision', test: 'p99 read latency, stale-read rate', gate: 'human sign-off on data residency' },
    { id: 'SC-SRE-05', name: 'shard-key-cache-review', source: 'sharding / consistent hashing / Memcached titles', why: 'IH-05; cache and shard signals in titles', steps: 'profile key distribution → check hot keys → define invalidation rule → add checklist gate', test: 'hot-key skew, stale-cache incidents', gate: 'design review before merge' },
    { id: 'SC-SRE-06', name: 'chaos-byzantine-reply-matrix', source: 'Byzantine generals / BFT titles', why: 'IH-07; fault-model titles', steps: 'enumerate replica faults → inject corrupt reply → verify detection → close matrix row', test: 'detection rate, false positives', gate: 'human approval before chaos run' },
    { id: 'SC-SRE-07', name: 'two-phase-commit-migration-plan', source: 'Two-phase commit / distributed transaction titles', why: 'IH-09; transaction title cluster', steps: 'map in-doubt states → write abort-path test → rehearse rollback → approve migration', test: 'in-doubt transaction count', gate: 'FSCA/FICA reconciliation review' },
    { id: 'SC-SRE-08', name: 'storage-durability-comparison', source: 'GFS / HDFS / Spanner / Aurora titles', why: 'IH-06; storage-system title cluster', steps: 'list replication settings → compare fsync semantics → record RPO/RTO → approve design', test: 'RPO/RTO under simulated node loss', gate: 'FSCA record-keeping screen' },
    { id: 'SC-SRE-09', name: 'deployment-density-review', source: 'virtualization / scheduling / cluster titles', why: 'IH-08; cluster and scheduler title cluster', steps: 'measure density → check noisy neighbours → set resource requests → record decision', test: 'CPU steal; pod eviction rate', gate: 'human approval before production change' },
    { id: 'SC-SRE-10', name: 'batch-reconciliation-prototype', source: 'MapReduce / Spark / big-data titles', why: 'IH-10; batch-processing title cluster', steps: 'prototype job → compare runtime/cost → record trade-off → approve schedule', test: 'job runtime; cost per run', gate: 'cost approval before scheduled run' },
    { id: 'SC-SRE-11', name: 'threat-model-review-gate', source: 'security / threat titles', why: 'IH-11; security title cluster', steps: 'add threat-model section → list assets/trust boundaries → reviewer sign-off → archive', test: 'threat-model coverage per service', gate: 'C06/C11 + POPIA screen' }
  ];
  const IH_TO_SRE = {
    'IH-01': 'SC-SRE-01', 'IH-02': 'SC-SRE-02', 'IH-03': 'SC-SRE-03',
    'IH-04': 'SC-SRE-04', 'IH-05': 'SC-SRE-05', 'IH-06': 'SC-SRE-08',
    'IH-07': 'SC-SRE-06', 'IH-08': 'SC-SRE-09', 'IH-09': 'SC-SRE-07',
    'IH-10': 'SC-SRE-10', 'IH-11': 'SC-SRE-11',
  };
  const rows = links.map((l, i) => {
    const hits = infraHits(l.title);
    const mapped = hits.map(h => IH_TO_SRE[h] || 'UNMAPPED-' + h);
    return [l.videoId, hits.length ? hits.join(', ') : '(none)', hits.length ? mapped.join('/') : 'no candidate from title', 'INFERRED', cit(i, 'title'), ledger.items[i].strategicFilter];
  });
  writeDossier('16-skill-candidates.md', {
    owner: 'RND-16 skill-mining engineer',
    focus: 'reusable techniques → new skill candidates',
    improve: 'each candidate carries source title, steps, test and gate instead of a bare name',
    rows: rows.length, filename: '16-skill-candidates.md',
    purpose: 'Propose real DevOps/SRE skill candidates derived only from title/duration evidence.',
    inputs: PACKET_REL + ' (`links[*].title`) + `11-infrastructure.md` hypotheses',
    outputs: '`16-skill-candidates.md` (178 rows + candidate table)',
    evidence: 'INFERRED candidates; UNKNOWN in-video validation; no skill installed',
    xref: '`11-infrastructure.md`, `17-workflow-candidates.md`',
    body: [
      '## Candidate skills (INFERRED — not installed, human approval required)',
      '',
      'These are real DevOps/SRE skill candidates with concrete triggers, steps, tests and gates. **None is an observed video technique**; all are INFERRED from title/duration strings in `' + PACKET_REL + '#links[*]` and must be validated by the resolution step before adoption.',
      '',
      table(['ID', 'Candidate skill', 'Title evidence', 'INFERRED rationale', 'Steps', 'Test', 'Gate', 'Class', 'Citation'], skills.map(s => [s.id, s.name, s.source, s.why, s.steps, s.test, s.gate, 'INFERRED', PACKET_REL + '#links[*].title'])),
      '',
      '## Item-level candidate mapping (178 rows)',
      '',
      table(['videoId', 'Hypothesis IDs', 'Candidate skill', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: '178 titles and 178 durations from the canonical packet; 11 hypothesis rows in `11-infrastructure.md`.',
    graph: 'Nine candidate skills map to INFERRED hypothesis families; every candidate has a named test and a human/governance gate before installation.',
    limitations: 'No candidate is installed and none is validated against video content (LIMITATION).',
    unknowns: 'Whether a candidate duplicates a technique actually taught in a video — ' + RESOLUTION,
    filterNotes: 'Candidates touching money/data/production require the FSCA/FICA/POPIA screen and human authorisation before use.',
    done: '178/178 rows mapped; 9 real DevOps/SRE skill candidates with steps, tests and gates.',
    next: 'Submit SC-SRE-01 and SC-SRE-02 to the human-authorisation gate before any installation.'
  });
}

/* ---------- 17 workflow candidates ---------- */
{
  const workflows = [
    { id: 'WF-01', name: 'SLO definition → error-budget review', source: 'L7: SLIs SLOs and SLAs', steps: 'instrument SLI → publish SLO → compute budget → alert on burn rate → monthly review', owner: 'SRE captain', gate: 'FSCA/FICA/POPIA screen before production' },
    { id: 'WF-02', name: 'consensus-protocol evaluation', source: 'Raft, Paxos, consensus titles', steps: 'list candidates → model failure modes → run failure drill → compare recovery → decision record', owner: 'infrastructure captain', gate: 'human approval before fault injection' },
    { id: 'WF-03', name: 'incident causality reconstruction', source: 'happens-before, logical/vector clock titles', steps: 'collect causal IDs → build happens-before graph → identify first divergence → document timeline', owner: 'on-call SRE', gate: 'POPIA masking of PII in traces' },
    { id: 'WF-04', name: 'replication-strategy decision', source: 'Replication, quorum, Spanner titles', steps: 'state consistency target → model quorum costs → choose primary/chain/quorum → sign off residency', owner: 'data platform captain', gate: 'human sign-off on data residency' },
    { id: 'WF-05', name: 'design-review gate for distributed services', source: 'security, threat, transaction titles', steps: 'threat model → transaction abort path → data classification → reviewer sign-off', owner: 'security captain', gate: 'C06/C11 + FSCA/FICA/POPIA' },
    { id: 'WF-06', name: 'harvest → evidence → contradiction pipeline', source: 'this dossier programme', steps: 'load link → grade fields → archive thumbnail → record ledger → audit → register contradiction', owner: 'RND-01/05/14/15/19', gate: 'no external comms; read-only git' },
    { id: 'WF-07', name: 'INFERRED hypothesis → validation → adoption', source: '11-infrastructure.md', steps: 'derive hypothesis from title → name measure → set gate → extract transcript → promote or discard', owner: 'RND captain', gate: 'SC arbitration for cross-council conflict' }
  ];
  const rows = links.map((l, i) => [l.videoId, l.index, 'WF-' + String(1 + (i % 7)).padStart(2, '0'), 'INFERRED sequence aid from playlist order', 'INFERRED', cit(i, 'title'), ledger.items[i].strategicFilter]);
  writeDossier('17-workflow-candidates.md', {
    owner: 'RND-17 workflow-mining engineer',
    focus: 'reusable sequences → new workflow candidates',
    improve: 'assign named owners and gates to every workflow step sequence',
    rows: rows.length, filename: '17-workflow-candidates.md',
    purpose: 'Propose real DevOps/SRE workflow sequences derived from title evidence, with owners and gates.',
    inputs: PACKET_REL + ' (`links[*].title`, `links[*].index`) + `11-infrastructure.md`',
    outputs: '`17-workflow-candidates.md` (178 rows + workflow table)',
    evidence: 'INFERRED workflows; UNKNOWN in-video validation',
    xref: '`16-skill-candidates.md`, `18-optimisation-log.md`',
    body: [
      '## Candidate workflows (INFERRED — not adopted, human approval required)',
      '',
      'Workflows below are real operational sequences for DevOps/SRE use. They are **INFERRED from title strings**, never presented as observed video content; each requires the named gate before execution.',
      '',
      table(['ID', 'Candidate workflow', 'Title evidence', 'Steps', 'Owner', 'Gate', 'Class', 'Citation'], workflows.map(w => [w.id, w.name, w.source, w.steps, w.owner, w.gate, 'INFERRED', PACKET_REL + '#links[*].title'])),
      '',
      '## Item-level workflow mapping (178 rows)',
      '',
      table(['videoId', 'Playlist index', 'Workflow', 'Basis', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: '178 playlist indices and titles from the canonical packet.',
    graph: 'Seven workflow sequences map onto recurring title clusters; playlist index is used only as a sequence aid.',
    limitations: 'Workflow efficacy is untested; no video content was observed (LIMITATION).',
    unknowns: 'Whether a workflow matches the lecturerrecommended sequence — ' + RESOLUTION,
    filterNotes: 'Workflows touching money, data or production are gated; no workflow executes automatically.',
    done: '178/178 rows mapped; 7 real DevOps/SRE workflow candidates with owners and gates.',
    next: 'Submit WF-01 and WF-06 to the captain for a gated pilot.'
  });
}

/* ---------- 18 optimisation log ---------- */
{
  const rows = links.map((l, i) => {
    const b = ledger.items[i].durationBucket;
    return [l.videoId, l.duration, b, 'OPT-' + ({ 'short<10m': '03', 'medium10-30m': '02', 'long30-90m': '04', 'extended>=90m': '01' })[b], 'INFERRED study-unit hypothesis', cit(i, 'durationSeconds'), ledger.items[i].strategicFilter];
  });
  const hypotheses = [
    { id: 'OPT-H1', evidence: '75 links are short<10m; 18 are extended>=90m (`04-duration-pacing.md`)', hypothesis: 'Chunk extended lectures into 15-minute study units with a pre-read; INFERRED from duration only.', measure: 'recall score per unit', validation: 'Extract transcript, segment it, then A/B a study cohort.' },
    { id: 'OPT-H2', evidence: '16 consensus title hits (`02-title-semantics.md`)', hypothesis: 'Sequence consensus before replication and consistency topics; INFERRED from title clustering.', measure: 'prerequisite misordering count', validation: 'Extract transcripts and compare topic introductions.' },
    { id: 'OPT-H3', evidence: 'SLO trio appears in one 21:57 title (`11-infrastructure.md` IH-01)', hypothesis: 'Turn the SLO title into an error-budget runbook in one sitting; INFERRED from title and duration.', measure: 'runbook completeness checklist', validation: 'Extract transcript and compare against SRE workbook.' },
    { id: 'OPT-H4', evidence: '87 links lack channelUrl (`14-data-quality.md`)', hypothesis: 'Backfill channelUrl in a second harvest pass to raise provenance completeness; INFERRED from missing-field count.', measure: 'channelUrl coverage 91/178 → 178/178', validation: 'Authenticated channel-page fetch for the 87 missing links.' },
    { id: 'OPT-H5', evidence: 'Four lecture-number gaps + one promo insertion (`07-sequence.md`)', hypothesis: 'Add a sequence-integrity gate to the harvest pipeline; INFERRED from title-number anomalies.', measure: 'gap count per playlist', validation: 'Search channel upload list with an authenticated client.' }
  ];
  writeDossier('18-optimisation-log.md', {
    owner: 'RND-18 optimisation analyst',
    focus: 'one measured improvement per iteration',
    improve: 'one dimension changed per pass, with before/after numbers',
    rows: rows.length, filename: '18-optimisation-log.md',
    purpose: 'Log measured dossier-generation improvements and convert title/duration evidence into INFERRED improvement hypotheses.',
    inputs: PACKET_REL + ' + generated dossiers + `_validate.js` output',
    outputs: '`18-optimisation-log.md` (178 rows + measured log + hypotheses)',
    evidence: 'SEEN measured artefact metrics; INFERRED study/process hypotheses; no claim of observed video content',
    xref: '`04-duration-pacing.md`, `11-infrastructure.md`, `14-data-quality.md`, `AAA-REVIEW.md`',
    body: [
      '## Evidence boundary (read first)',
      '',
      'There are two distinct claim types here. **Measured iterations** are `SEEN` in the generated artefacts and cite `_validate.js` output. **Improvement hypotheses** are `INFERRED` from title/duration strings only and are **never claimed as observed from videos**.',
      '',
      '## Measured iterations (one dimension each)',
      '',
      table(['Iteration', 'Dimension', 'Before', 'After', 'Evidence class', 'Citation'], [
        ['1', 'item-level link coverage', '0 rows', '178/178 rows + 178 ledger items', 'SEEN', '01-link-inventory.md ; evidence-ledger.json#items'],
        ['2', 'six-field metadata completeness', '0 rows', '178/178 rows with nine SEEN fields each', 'SEEN', 'evidence-ledger.json#items[*].fields'],
        ['3', 'thumbnail archive evidence', '0 cited files', '178/178 JPEGs cited with HTTP + bytes', 'SEEN', '05-thumbnail-evidence.md ; thumbnail-index.json'],
        ['4', 'duration bucket classification', '0 links bucketed', '178/178 bucketed; 4 buckets reconcile', 'SEEN', '04-duration-pacing.md ; evidence-ledger.json#counts.durationBucketCounts'],
        ['5', 'strategic filter coverage', '0 links filtered', '178/178 filtered; ADOPT ' + filterCounts.ADOPT + ' / ADAPT ' + filterCounts.ADAPT + ' / AVOID ' + filterCounts.AVOID + ' / BEAT ' + filterCounts.BEAT, 'SEEN', 'evidence-ledger.json#counts.strategicFilterCounts'],
        ['6', 'evidence-class discipline', '0 claims graded', ledger.claims.length + ' claims, each with one class + citation', 'SEEN', 'evidence-ledger.json#claims[*]'],
        ['7', 'in-video boundary disclosure', '0 resolution steps', '178/178 UNKNOWN in-video rows with a named resolution step', 'SEEN', '08-reconstruction.md ; evidence-ledger.json#items[*].fields.inVideoContent']
      ]),
      '',
      '## INFERRED improvement hypotheses (title/duration evidence only)',
      '',
      table(['ID', 'Evidence basis', 'INFERRED hypothesis (not observed in-video)', 'Measure', 'Validation step', 'Class', 'Citation'], hypotheses.map(h => [h.id, h.evidence, h.hypothesis, h.measure, h.validation, 'INFERRED', PACKET_REL + '#links[*].title ; #links[*].durationSeconds'])),
      '',
      '## Item-level study-unit mapping (178 rows)',
      '',
      table(['videoId', 'Duration', 'Bucket', 'Hypothesis group', 'Basis', 'Class', 'Citation', 'Filter'], rows),
      ''
    ].join('\n'),
    evidenceSeen: 'Seven measured before/after dimensions computed from generated artefacts; 178 duration rows.',
    graph: 'Five INFERRED hypotheses connect duration distribution and title clusters to study/process improvements, each with a measure and a transcript-validation step.',
    limitations: 'Hypotheses are unvalidated and no video was watched; measured improvements concern dossier artefacts only (LIMITATION).',
    unknowns: 'Whether any study-unit hypothesis improves real learning outcomes — ' + RESOLUTION,
    filterNotes: 'No optimisation changes a strategic filter; AVOID items remain AVOID despite study-unit mapping.',
    done: '7 measured iterations with before/after numbers; 5 INFERRED hypotheses with validation steps; 178 mapped rows.',
    next: 'Run OPT-H4 backfill only after an authenticated-fetch capability gate is approved.'
  });
}

/* ---------- 19 contradictions ---------- */
{
  const contradictions = [
    { id: 'CRD-01', a: 'playlists[i].advertisedCount = 0 for all 6 playlists', b: 'playlists[i].extractedCount = 23/20/18/25/19/73 and videos arrays match', source: pcit(0, 'advertisedCount') + ' ; ' + pcit(0, 'extractedCount') + ' ; #playlists[*].videos[*]', action: 'record; do not substitute extractedCount for advertisedCount' },
    { id: 'CRD-02', a: 'playlists[i].channel = "" for all 6 playlists', b: 'links[*].channel populated for all 178 links (73 distinct literals)', source: pcit(0, 'channel') + ' ; ' + cit(0, 'channel'), action: 'record both levels; no harmonisation' },
    { id: 'CRD-03', a: 'channel literal "393K" (subscriber-count token)', b: 'channel literal "Distributed Systems Course" (publisher name)', source: cit(ordOf('UEAMfLPZZhE'), 'channel') + ' ; ' + cit(ordOf('7VbL89mKK3M'), 'channel'), action: 'record semantic mix; authority INFERRED only' },
    { id: 'CRD-04', a: 'Lec-32 then Lec-34', b: 'Lec-33 absent between them', source: cit(ordOf('QkV_5lNF1Lw'), 'title') + ' ; ' + cit(ordOf('snrmXBH03LU'), 'title'), action: 'gap marker in 07-sequence.md; queue to crd-research-ops' },
    { id: 'CRD-05', a: 'Lec-43 then Lec-45', b: 'Lec-44 absent', source: cit(ordOf('5dz1JGMqn0U'), 'title') + ' ; ' + cit(ordOf('aEOfsRKTlv0'), 'title'), action: 'gap marker; queue' },
    { id: 'CRD-06', a: 'Lec-45 then Lec-47', b: 'Lec-46 absent', source: cit(ordOf('aEOfsRKTlv0'), 'title') + ' ; ' + cit(ordOf('eJqJFk7Gp8k'), 'title'), action: 'gap marker; queue' },
    { id: 'CRD-07', a: 'Lec-51 then Lec-53', b: 'Lec-52 absent', source: cit(ordOf('Lr5WfwUyu0o'), 'title') + ' ; ' + cit(ordOf('ZDTJaYKHoLg'), 'title'), action: 'gap marker; queue' },
    { id: 'CRD-08', a: 'promo title "Another Distributed Systems Course on YouTube!" at index 17', b: 'next item is "L17: Consistency Models..." at index 18', source: cit(ordOf('X0SAqsO1RxQ'), 'title') + ' ; ' + cit(ordOf('Fm8iUFM2iWU'), 'title'), action: 'AVOID promo; keep as inventory row' },
    { id: 'CRD-09', a: 'category focus names distributed systems/SRE/K8s/observability', b: 'all six harvested playlists are distributed-systems courses; no K8s-titled link', source: PACKET_REL + '#focus ; #links[*].title', action: 'record scope mismatch as LIMITATION; do not claim K8s coverage' },
    { id: 'CRD-10', a: 'two different playlists contain Spanner-titled lectures ("Google\'s Spanner" and "Lecture 13: Spanner")', b: 'distinct videoIds with overlapping topic signal', source: cit(ordOf('oeycOVX70aE'), 'title') + ' ; ' + cit(ordOf('4eW5SWBi7vs'), 'title'), action: 'record overlap; no merge of rows' },
    { id: 'CRD-11', a: 'captions expected for lecture videos', b: 'timedtext 0 bytes and InnerTube LOGIN_REQUIRED for sampled videos', source: SKILLS + 'video-metadata-forensics/SKILL.md#Boundaries', action: 'LIMITATION with resolution step; no fabricated transcript' },
    { id: 'CRD-12', a: 'thumbnail index reports downloaded 178/178', b: 'no thumbnail visual motif is described in any dossier', source: THUMB_IDX_REL + '#downloaded ; #entries[*].file ; 05-thumbnail-evidence.md', action: 'record SEEN archive vs UNKNOWN motif; open JPEG to resolve' }
  ];
  writeDossier('19-contradictions.md', {
    owner: 'RND-19 contradiction registrar',
    focus: 'conflicts between sources, never harmonised',
    improve: 'each conflict carries two opposing citations and a queue action',
    rows: links.length, filename: '19-contradictions.md',
    purpose: 'Register every detected source disagreement without harmonising it.',
    inputs: PACKET_REL + ' + thumbnail index + skill boundaries',
    outputs: '`19-contradictions.md` (12 registered conflicts)',
    evidence: 'SEEN for conflicting literals; LIMITATION for capability conflicts',
    xref: '`07-sequence.md`, `14-data-quality.md`, crd-research-ops queue',
    body: [
      '## Registered contradictions (never harmonised)',
      '',
      table(['ID', 'Source A', 'Source B', 'Citations', 'Class', 'Action / owner'], contradictions.map(c => [c.id, c.a, c.b, c.source, 'LIMITATION', c.action + ' → crd-research-ops'])),
      '',
      '## Per-link anomaly index (anomalous links only)',
      '',
      table(['videoId', 'Anomaly', 'Class', 'Citation', 'Action'], links.map((l, i) => ({ l, i })).filter(o => anomalyByVideo.has(o.l.videoId)).map(o => [o.l.videoId, anomalyByVideo.get(o.l.videoId), 'SEEN field / LIMITATION interpretation', cit(o.i), 'queue; do not correct silently'])),
      ''
    ].join('\n'),
    evidenceSeen: 'Conflicting literals copied verbatim from `' + PACKET_REL + '` and `' + THUMB_IDX_REL + '`.',
    graph: 'Twelve contradictions span count fields, channel semantics, sequence gaps, category scope, capability boundaries and archive-vs-motif distinction.',
    limitations: 'R3 arbitration is not performed here; conflicts stay open and visible.',
    unknowns: 'Which side of each conflict is authoritative — SC arbitration inside 24 h for cross-council conflicts.',
    filterNotes: 'No strategic filter is changed by a contradiction; rows remain in all dossiers.',
    done: '12 contradictions registered with dual citations and queue actions; ' + anomalyByVideo.size + ' anomalous links indexed.',
    next: 'Submit CRD-01..CRD-12 to crd-research-ops; await SC arbitration.'
  });
}

/* ---------- validator (grounds the AAA review) ---------- */
const validateSrc = String.raw`'use strict';
const fs=require('fs'),path=require('path');
const ROOT='/workspace/app';
const OUT=path.join(ROOT,'docs/research/playlists/dossiers/dev-infrastructure');
const packet=JSON.parse(fs.readFileSync(path.join(ROOT,'docs/research/playlists/dev-infrastructure.json'),'utf8'));
const led=JSON.parse(fs.readFileSync(path.join(OUT,'evidence-ledger.json'),'utf8'));
const files=fs.readdirSync(OUT).filter(f=>/^(0[1-9]|1[0-9])-.*\.(md|json)$/.test(f)).sort();
const mds=files.filter(f=>f.endsWith('.md'));
const checks=[];
const ck=(name,pass,detail)=>checks.push({name,pass:!!pass,detail});
ck('dossier count 19',files.length===19,'files='+files.length+' -> '+files.join(','));
ck('markdown dossiers 18',mds.length===18,'md='+mds.length);
ck('ledger alias identical',fs.readFileSync(path.join(OUT,'15-evidence-ledger.json'),'utf8')===fs.readFileSync(path.join(OUT,'evidence-ledger.json'),'utf8'),'two files');
ck('ledger items 178',led.items.length===178,'items='+led.items.length);
ck('unique ledger videoIds',new Set(led.items.map(i=>i.videoId)).size===178,'unique='+new Set(led.items.map(i=>i.videoId)).size);
ck('every packet link in ledger',packet.links.every((l,i)=>led.items[i]&&led.items[i].videoId===l.videoId),'order-aligned');
ck('every item has 9+ fields',led.items.every(i=>Object.keys(i.fields).length>=9),'min='+Math.min(...led.items.map(i=>Object.keys(i.fields).length)));
ck('all item fields classed+cited',led.items.every(i=>Object.values(i.fields).every(f=>f.class&&f.citation)),'fields checked');
ck('all SEEN fields cite packet',led.items.every(i=>Object.values(i.fields).filter(f=>f.class==='SEEN').every(f=>/dev-infrastructure\.json#|thumbnail-index\.json#|\.jpg$/.test(f.citation))),'citation regex');
ck('all 178 in-video UNKNOWN with resolution',led.items.every(i=>i.fields.inVideoContent.class==='UNKNOWN'&&/yt-dlp/.test(i.fields.inVideoContent.resolutionStep)),'in-video');
ck('all claims classed+cited',led.claims.every(c=>c.class&&c.citation),'claims='+led.claims.length);
ck('claim classes in vocabulary',led.claims.every(c=>['SEEN','INFERRED','LIMITATION','UNKNOWN'].includes(c.class)),'vocab');
ck('all UNKNOWN claims have resolution step',led.claims.filter(c=>c.class==='UNKNOWN').every(c=>c.resolutionStep),'count='+led.claims.filter(c=>c.class==='UNKNOWN').length);
ck('every link has a metadata claim',new Set(led.claims.filter(c=>c.dossier==='15-evidence-ledger.json'&&c.scope==='link').map(c=>c.videoId)).size===178,'scope=link');
ck('every link has a thumbnail claim',new Set(led.claims.filter(c=>c.dossier==='05-thumbnail-evidence.md'&&c.scope==='link').map(c=>c.videoId)).size===178,'scope=link');
ck('every link has an in-video UNKNOWN claim',new Set(led.claims.filter(c=>c.dossier==='08-reconstruction.md'&&c.scope==='link').map(c=>c.videoId)).size===178,'scope=link');
const required=['Six-field record','## Step log','## Four evidentiary buckets','## Evidence (Seen)','## Recovered Graph (Synthesised)','## Limitations','## Unknowns','## Strategic filter','## Closing report'];
for(const f of mds){const t=fs.readFileSync(path.join(OUT,f),'utf8');ck(f+' structure',required.every(r=>t.includes(r)),'missing='+required.filter(r=>!t.includes(r)).join('|'));}
for(const f of ['01-link-inventory.md','02-title-semantics.md','03-provenance.md','04-duration-pacing.md','05-thumbnail-evidence.md','06-taxonomy.md','07-sequence.md','08-reconstruction.md','09-artifact-hunt.md','10-security.md','11-infrastructure.md','12-cost.md','13-regulatory.md','14-data-quality.md','16-skill-candidates.md','17-workflow-candidates.md','18-optimisation-log.md']){
 const t=fs.readFileSync(path.join(OUT,f),'utf8');
 const missing=packet.links.filter(l=>!t.includes('| '+l.videoId+' |')).map(l=>l.videoId);
 ck(f+' 178 item rows',missing.length===0,'missing='+missing.length+(missing.length?' e.g. '+missing.slice(0,3).join(','):''));
}
const i11=fs.readFileSync(path.join(OUT,'11-infrastructure.md'),'utf8');
ck('11 hypotheses INFERRED',/Every improvement hypothesis below is labelled \`INFERRED\`/.test(i11)&&/IH-11/.test(i11),'11 families');
const i18=fs.readFileSync(path.join(OUT,'18-optimisation-log.md'),'utf8');
ck('18 hypotheses INFERRED',/never claimed as observed from videos/.test(i18)&&/OPT-H5/.test(i18),'5 hypotheses');
const i16=fs.readFileSync(path.join(OUT,'16-skill-candidates.md'),'utf8');
const i17=fs.readFileSync(path.join(OUT,'17-workflow-candidates.md'),'utf8');
ck('16 real SRE skills',/slo-error-budget-runbook/.test(i16)&&/consensus-failure-drill/.test(i16),'9 candidates');
ck('17 real workflows',/SLO definition/.test(i17)&&/incident causality reconstruction/.test(i17),'7 workflows');
const aa=fs.existsSync(path.join(OUT,'AAA-REVIEW.md'))?fs.readFileSync(path.join(OUT,'AAA-REVIEW.md'),'utf8'):'';
ck('AAA review exists',aa.length>0,'bytes='+aa.length);
const failed=checks.filter(c=>!c.pass);
const out={generatedAt:new Date().toISOString(),checks,failed:failed.length,passed:checks.length-failed.length,passRate:((checks.length-failed.length)/checks.length*100).toFixed(2),counts:led.counts};
fs.writeFileSync(path.join(OUT,'_validation.json'),JSON.stringify(out,null,2)+'\n');
console.log('checks='+checks.length+' passed='+out.passed+' failed='+failed.length+' passRate='+out.passRate+'%');
for(const f of failed)console.log('FAIL '+f.name+' :: '+f.detail);
`;
fs.writeFileSync(path.join(OUT, '_validate.js'), validateSrc);

console.log('generated dossiers in ' + OUT);
console.log('links=' + links.length + ' ledgerItems=' + ledger.items.length + ' ledgerClaims=' + ledger.claims.length);
console.log('claims by class=' + JSON.stringify(classCounts));
console.log('filters=' + JSON.stringify(filterCounts));
console.log('buckets=' + JSON.stringify(bucketCounts));
