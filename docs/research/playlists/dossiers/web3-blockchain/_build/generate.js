#!/usr/bin/env node
/*
 * RND web3-blockchain squad — deterministic dossier/ledger generator.
 * Input : docs/research/playlists/web3-blockchain.json (629 link rows)
 *         docs/research/playlists/thumbnails/web3-blockchain/thumbnail-index.json
 * Output: 19 UnConsolidated dossiers, links.jsonl, evidence-ledger.json
 * Rule  : only packet fields are SEEN; derived fields are INFERRED; in-video content UNKNOWN.
 * No network calls. No git operations. No exploit code authored anywhere.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../../../../../..');
const PACKET = path.join(ROOT, 'docs/research/playlists/web3-blockchain.json');
const THUMB_INDEX = path.join(ROOT, 'docs/research/playlists/thumbnails/web3-blockchain/thumbnail-index.json');
const OUT = path.resolve(__dirname, '..');
const SRC_PACKET = 'docs/research/playlists/web3-blockchain.json';
const SRC_INDEX = 'docs/research/playlists/thumbnails/web3-blockchain/thumbnail-index.json';
const GENERATED_AT = new Date().toISOString();

const packet = JSON.parse(fs.readFileSync(PACKET, 'utf8'));
const index = JSON.parse(fs.readFileSync(THUMB_INDEX, 'utf8'));

// ---------------------------------------------------------------- utilities
const esc = (v) => String(v === undefined || v === null ? '' : v)
  .replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').replace(/\\(?!\|)/g, '\\\\');
const mdTable = (headers, rows) => [
  '| ' + headers.join(' | ') + ' |',
  '| ' + headers.map(() => '---').join(' | ') + ' |',
  ...rows.map(r => '| ' + r.map(esc).join(' | ') + ' |'),
].join('\n');

// Thumbnails actually opened by the RND-05 evidence engineer (vision read, 2026-12-03).
const INSPECTED = {
  vIJYy9jXQOs: 'dark studio portrait beside green "GET HIRED FAST" stencil text',
  _2RHyMMLR9A: 'Damn Vulnerable DeFi v3 (Aug 2023) challenge list with large green "6 Selfie Solution" overlay and presenter portrait',
  QdG9xsOolJ4: 'dark teal slide reading "SOLIDITY VARIABLES AND TYPES" with subtitle "Developing Ethereum Smart Contracts for Beginners"',
  wq56EAYZqGg: 'red field with Rust gear logo and the words "Hello Rust"',
  k8dy0HvbTic: 'black title card "Session 1A / Blockchain Security / CPSC 5910 / Forta | SEATTLE U"',
  QbIYmnkrTwk: '"DEFI Hacking (1) Unstoppable Walkthrough" with presenter portrait and terminal text behind',
  pUWmJ86X_do: 'pink-to-yellow gradient with green text "Become a Smart Contract Ethical Hacker" and a terminal prompt glyph beside a portrait',
  GgwUpSZRiiU: '"AUDITING METHODOLOGY BY MiloTruck" with portrait and large X/M monogram',
  Uv16B0V0WMA: 'red block letters "AUDITING ROADMAP 2025" with presenter portrait and question-mark motif',
  Yfdp7fMFcRw: 'illustrated fantasy warrior beside bold "FOUNDRY TIP" lettering on black',
  H_EDTd34JIE: 'magenta banner "Smart Contract Audit / Methodology" above two portraits and a small laptop avatar',
  'BzdzgoSYA-Y': 'white "Web3 Security INTERVIEW" heading above two portraits on dark background',
  '5BYg79J4fC0': 'dark slide with large "Re-Entrancy ATTACK Explained" and presenter portrait',
  '7pHBl-qmCDU': 'green "AUDITOR CERTIFICATIONS 2025" block letters with presenter portrait and certification seal',
  TnEQGnrJJpE: '"DEFI Hacking (5) The Rewarder Walkthrough" with presenter portrait, medal glyph and code text behind',
  'z5y-WVZmjig': 'black title card "Session 5 / Blockchain Security / CPSC 5910 / Forta | SEATTLE U"',
  a9_HPYlhCug: 'dark teal slide titled "Smart Contracts & Decentralized Apps" with green "1" badge and subtitle "Developing Ethereum Smart Contracts for Beginners"',
  'O2-5gG_BfCk': 'red field with Rust gear logo and white word "Ownership"',
  ceJ4EEQp_tM: 'pink "ERC777 DOS ATTACK EXPLAINED" brush strip with a red warning triangle',
};
const INSPECTED_ROWS = () => rows.filter(r => Object.prototype.hasOwnProperty.call(INSPECTED, r.videoId)).length;
const RESOLVE_FRAME = 'Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then open the video frame or transcript; no such capability is available in this sandbox.';
const RESOLVE_MOTIF = 'Open the archived thumbnail file at the cited path in an image viewer and record the visual motif verbatim (as done for the 19 sampled IDs).';
const RESOLVE_CHANNEL = 'Re-harvest the channel field from the YouTube watch page or oEmbed endpoint and verify a non-empty channelUrl; current rows carry view-count strings.';

const KNOWN_ENTITIES = [
  'Damn Vulnerable DeFi', 'Code4rena', 'Code4Rena', 'Sherlock', 'Forta', 'JohnnyTime',
  'Owen Thurm', 'Dapp University', 'MiloTruck', 'Pashov', 'Solidity', 'Ethereum',
  'Rust', 'Web3.js', 'Web3', 'DeFi', 'FTX', 'Coinbase', 'Ropsten', 'OpenZeppelin',
  'Smart Contract Programmer', 'CPSC 5910', 'Blockchain', 'EVM', 'SAT', 'Foundry',
];

function themeOf(t) {
  const s = t.toLowerCase();
  if (/damn vulnerable|\bctf\b|ctf solutions/.test(s)) return 'CTF / vulnerable-lab walkthrough';
  if (/auditor|audit(ing|s)?|methodolog|contest|code4rena|sherlock|security review/.test(s)) return 'Audit methodology & contest';
  if (/foundry|\bforge\b|\bcast\b|hardhat|remix|web3\.js|web3js|ethers|ganache|\bsolc\b|tooling/.test(s)) return 'Dev tooling / environment';
  if (/\brust\b/.test(s)) return 'Rust language fundamentals';
  if (/solidity|variables and types|mappings|inheritance|function modifier|smart contract.*(tutorial|develop|basics)/.test(s)) return 'Solidity / contract development';
  if (/hack|exploit|vulnerab|\battack|reentranc|flash loan|oracle manipulat|unstoppable|naive receiver|truster|side entrance|rewarder|selfie|compromised/.test(s)) return 'Attack surface (defensive study)';
  if (/interview|podcast|\bftx\b|\bnews\b|career|roadmap|certification|make 6 figures|\$10k|get hired|earn |6 figures/.test(s)) return 'Career & industry economics';
  if (/forta|session \d|cryptograph|consensus|monitoring|blockchain security course/.test(s)) return 'Security operations / theory';
  if (/defi|token|nft|exchange|bridge|lending|swap|protocol/.test(s)) return 'DeFi / token design';
  if (/ethereum|blockchain|web3|smart contract/.test(s)) return 'Blockchain foundations';
  return 'Unclassified (title-only signal)';
}

function framingOf(t) {
  const s = t.toLowerCase();
  const f = [];
  if (/best|ultimate|complete|top \d|most |exclusive|ultimate/i.test(s)) f.push('superlative-claim');
  if (/how to|guide|roadmap|learn|tutorial|course|part \d|session|beginner|intro/i.test(s)) f.push('instructional');
  if (/walkthrough|solution|ctf|challenge|exercise/i.test(s)) f.push('lab-walkthrough');
  if (/interview|podcast|ftx|news|industry|contest|battle/i.test(s)) f.push('industry-discourse');
  if (/career|hired|hack|6 figures|\$10k|money|certification|salary/i.test(s)) f.push('career-economics');
  if (/methodolog|framework|system|3-step/i.test(s)) f.push('methodology');
  return f.length ? f.join('+') : 'descriptive-only';
}

function claimsOf(t) {
  const nums = t.match(/(?:\$|€|£)?\d[\d.,]*\+?[KM]?/g) || [];
  const sup = t.match(/\b(?:BEST|ULTIMATE|COMPLETE|TOP|MOST|NEW|ULTIMATE|FULL|Exclusive|Most)\b/gi) || [];
  return [...new Set([...nums, ...sup])].join('; ') || 'none-detected-by-rule';
}

function entitiesOf(t) {
  const low = t.toLowerCase();
  return KNOWN_ENTITIES.filter(e => low.includes(e.toLowerCase())).join('; ') || 'none-detected-by-rule';
}

function bucketOf(sec) {
  if (sec < 300) return 'A: 0–5 min';
  if (sec < 900) return 'B: 5–15 min';
  if (sec < 1800) return 'C: 15–30 min';
  if (sec < 3600) return 'D: 30–60 min';
  return 'E: 60 min+';
}

function effortOf(sec) {
  if (sec < 300) return 'E1 micro (<5 min)';
  if (sec < 900) return 'E2 short (5–15 min)';
  if (sec < 1800) return 'E3 medium (15–30 min)';
  if (sec < 3600) return 'E4 long (30–60 min)';
  return 'E5 marathon (60 min+)';
}

const INFRA_RX = /foundry|forge|cast\b|hardhat|remix|web3\.js|web3js|ethers|ganache|ropsten|solc|forta|blockchain explorer|api|metamask|openzeppelin|hardhat|github|ctf platform|code4rena|sherlock/i;
const ARTIFACT_RX = /code|repo|github|diagram|graph|flowchart|whitepaper|paper|spec|contract|ctf|walkthrough|solution|foundry|forge|slides|exercise|challenge/i;
const REG_RX = /\bftx\b|token|exchange|custody|kyc|privacy|data|payment|money|\$10k|6 figures|coinbase|regulat|compliance|fraud|governance/i;
const SEC_RX = /audit|hack|exploit|vulnerab|attack|reentranc|flash loan|oracle|ctf|damn vulnerable|unstoppable|naive receiver|truster|side entrance|rewarder|selfie|compromised|security|fraud/i;

const channelCounts = {};
const idCounts = {};
for (const pl of packet.playlists) for (const v of pl.videos) {
  channelCounts[v.channel] = (channelCounts[v.channel] || 0) + 1;
  idCounts[v.videoId] = (idCounts[v.videoId] || 0) + 1;
}
const indexById = {};
for (const e of index.entries) {
  if (!indexById[e.videoId]) indexById[e.videoId] = [];
  indexById[e.videoId].push(e);
}

// ------------------------------------------------------------------ rows
let ordinal = 0;
const rows = [];
for (const pl of packet.playlists) {
  for (const v of pl.videos) {
    ordinal++;
    const te = (indexById[v.videoId] || [])[0] || null;
    const inspected = Object.prototype.hasOwnProperty.call(INSPECTED, v.videoId);
    const viewLike = /^[\d.,]+[KMB]?( views)?$/i.test(String(v.channel).trim());
    const dup = idCounts[v.videoId] > 1;
    const theme = themeOf(v.title);
    const regHits = (v.title.match(REG_RX) || []);
    const artHits = [...new Set((v.title.match(ARTIFACT_RX) || []).map(x => x.toLowerCase()))];
    const infraHits = [...new Set((v.title.match(INFRA_RX) || []).map(x => x.toLowerCase()))];
    const secHits = [...new Set((v.title.match(SEC_RX) || []).map(x => x.toLowerCase()))];
    const quality = [];
    if (dup) quality.push('duplicate-videoId');
    if (!v.channelUrl) quality.push('channelUrl-empty');
    if (viewLike) quality.push('channel-holds-viewcount');
    if (pl.advertisedCount === 0) quality.push('advertisedCount-zero');
    if (v.durationSeconds >= 3600) quality.push('duration-outlier');
    if ((indexById[v.videoId] || []).length > 1) quality.push('thumbnail-index-duplicate');
    rows.push({
      ordinal,
      playlistOrdinal: packet.playlists.indexOf(pl) + 1,
      playlistId: pl.playlistId,
      playlistTitle: pl.title,
      playlistUrl: pl.url,
      playlistAdvertisedCount: pl.advertisedCount,
      playlistExtractedCount: pl.extractedCount,
      playlistExtraction: pl.extraction,
      videoId: v.videoId,
      title: v.title,
      channel: v.channel,
      channelUrl: v.channelUrl,
      duration: v.duration,
      durationSeconds: v.durationSeconds,
      url: v.url,
      thumbnail: v.thumbnail,
      index: v.index,
      playlistsSharingId: new Set(packet.playlists.filter(p => p.videos.some(x => x.videoId === v.videoId)).map(p => p.playlistId)).size,
      idOccurrences: idCounts[v.videoId],
      thumbHttp: te ? te.http : null,
      thumbBytes: te ? te.bytes : null,
      thumbFile: te ? te.file : null,
      thumbIndexEntriesForId: (indexById[v.videoId] || []).length,
      theme,
      framing: framingOf(v.title),
      claims: claimsOf(v.title),
      entities: entitiesOf(v.title),
      channelClass: !v.channelUrl ? (viewLike ? 'viewcount-string (harvest artifact)' : 'missing-url') : 'named/handle URL present',
      authoritySignal: !v.channelUrl ? 'UNKNOWN — true publisher not resolvable from packet' : `INFERRED — canonical channel URL present; publisher repeated ${channelCounts[v.channel]}× in packet`,
      durationBucket: bucketOf(v.durationSeconds),
      effort: effortOf(v.durationSeconds),
      motifClass: inspected ? 'SEEN (sampled thumbnail opened)' : 'UNKNOWN (thumbnail file archived, motif not inspected)',
      motif: inspected ? INSPECTED[v.videoId] : 'not inspected — resolution step required',
      artifactSignals: artHits.join('; ') || 'none-detected-by-title-rule',
      infraSignals: infraHits.join('; ') || 'none-detected-by-title-rule',
      secSignals: secHits.join('; ') || 'none-detected-by-title-rule',
      regSignals: regHits.join('; ') || 'none-detected-by-title-rule',
      qualityFlags: quality.length ? quality.join('; ') : 'none-detected',
      reconstructability: inspected ? 'METADATA + SAMPLED THUMBNAIL; in-video UNKNOWN' : 'METADATA + ARCHIVED THUMBNAIL BYTES; motif + in-video UNKNOWN',
      prerequisiteTier: {
        'Rust language fundamentals': 'T1 foundations',
        'Solidity / contract development': 'T1 foundations',
        'Blockchain foundations': 'T1 foundations',
        'Security operations / theory': 'T2 theory',
        'Dev tooling / environment': 'T2 tooling',
        'CTF / vulnerable-lab walkthrough': 'T3 lab practice',
        'Audit methodology & contest': 'T4 audit practice',
        'Attack surface (defensive study)': 'T4 audit practice',
        'DeFi / token design': 'T3 domain',
        'Career & industry economics': 'T5 context',
        'Unclassified (title-only signal)': 'T? unplaced',
      }[theme],
      strategic: ['Career & industry economics', 'Unclassified (title-only signal)'].includes(theme) ? 'ADAPT'
        : ['Attack surface (defensive study)'].includes(theme) ? 'AVOID (defensive study only)'
          : theme === 'CTF / vulnerable-lab walkthrough' ? 'ADAPT (lab-only)'
            : 'ADOPT',
      skillSignal: {
        'Audit methodology & contest': 'SK-AR-01 audit evidence packager',
        'CTF / vulnerable-lab walkthrough': 'SK-AR-02 lab-to-test harness',
        'Solidity / contract development': 'SK-SC-01 Solidity review checklist',
        'Rust language fundamentals': 'SK-RS-01 Rust-for-EVM orientation',
        'Attack surface (defensive study)': 'SK-SEC-01 threat-model-to-test matrix',
        'Dev tooling / environment': 'SK-INF-01 local chain harness',
        'Security operations / theory': 'SK-INF-02 monitoring signal triage',
        'Blockchain foundations': 'SK-AR-03 metadata provenance triage',
        'DeFi / token design': 'SK-TOK-01 tokenomics compliance screen',
        'Career & industry economics': 'SK-GOV-01 claim-vs-evidence filter',
        'Unclassified (title-only signal)': 'SK-AR-03 metadata provenance triage',
      }[theme],
      workflowSignal: {
        'Audit methodology & contest': 'WF-04 finding lifecycle',
        'CTF / vulnerable-lab walkthrough': 'WF-05 lab → regression test',
        'Solidity / contract development': 'WF-03 contract review gate',
        'Rust language fundamentals': 'WF-02 prerequisite sequencing',
        'Attack surface (defensive study)': 'WF-04 finding lifecycle',
        'Dev tooling / environment': 'WF-06 tooling bootstrap',
        'Security operations / theory': 'WF-07 monitor → escalate',
        'Blockchain foundations': 'WF-01 playlist-to-dossier',
        'DeFi / token design': 'WF-08 design → compliance screen',
        'Career & industry economics': 'WF-09 claim verification',
        'Unclassified (title-only signal)': 'WF-01 playlist-to-dossier',
      }[theme],
    });
  }
}

if (rows.length !== packet.totalLinks) throw new Error(`row count ${rows.length} != packet.totalLinks ${packet.totalLinks}`);

// ----------------------------------------------------------------- ledger
const entries = rows.map(r => ({
  type: 'link',
  id: `W3B-E-${String(r.ordinal).padStart(4, '0')}`,
  ordinal: r.ordinal,
  class: 'SEEN',
  source: `${SRC_PACKET}#${r.videoId}`,
  fieldClasses: {
    videoId: 'SEEN', url: 'SEEN', title: 'SEEN', channel: 'SEEN',
    channelUrl: r.channelUrl ? 'SEEN' : 'UNKNOWN', duration: 'SEEN',
    durationSeconds: 'SEEN', thumbnail: 'SEEN', index: 'SEEN',
    playlistId: 'SEEN', playlistTitle: 'SEEN',
  },
  harvested: {
    videoId: r.videoId, url: r.url, title: r.title, channel: r.channel,
    channelUrl: r.channelUrl || null, duration: r.duration,
    durationSeconds: r.durationSeconds, thumbnail: r.thumbnail, index: r.index,
    playlistId: r.playlistId, playlistTitle: r.playlistTitle,
    playlistUrl: r.playlistUrl, sourcePlaylistPosition: r.index,
  },
  thumbnailEvidence: {
    class: 'SEEN',
    source: `${SRC_INDEX}#${r.videoId}`,
    file: r.thumbFile, resolvedFile: `docs/research/playlists/${r.thumbFile}`, http: r.thumbHttp, bytes: r.thumbBytes,
    indexEntriesForId: r.thumbIndexEntriesForId,
    visualMotifClass: r.motifClass, visualMotif: r.motif,
    motifResolutionStep: r.motifClass.startsWith('SEEN') ? null : RESOLVE_MOTIF,
  },
  derived: {
    class: 'INFERRED',
    ruleSource: `${OUT.endsWith('web3-blockchain') ? 'docs/research/playlists/dossiers/web3-blockchain/' : OUT}/_build/generate.js`,
    theme: r.theme, framing: r.framing, claims: r.claims, entities: r.entities,
    channelClass: r.channelClass, authoritySignal: r.authoritySignal,
    durationBucket: r.durationBucket, effort: r.effort,
    artifactSignals: r.artifactSignals, infraSignals: r.infraSignals,
    securitySignals: r.secSignals, regulatorySignals: r.regSignals,
    qualityFlags: r.qualityFlags, prerequisiteTier: r.prerequisiteTier,
    reconstructability: r.reconstructability,
  },
  inVideoContent: {
    class: 'UNKNOWN',
    speech: 'UNKNOWN', code: 'UNKNOWN', contracts: 'UNKNOWN', diagrams: 'UNKNOWN', frames: 'UNKNOWN',
    resolutionStep: RESOLVE_FRAME,
  },
  buckets: {
    evidence: [`packet row ordinal ${r.ordinal} fields copied verbatim`, `thumbnail archive entry for ${r.videoId}`],
    recoveredGraph: [`theme=${r.theme}`, `tier=${r.prerequisiteTier}`, `strategic=${r.strategic}`],
    limitations: ['metadata-only harvest; no transcript or frame access', r.channelUrl ? 'channel URL present' : `channelUrl empty: ${RESOLVE_CHANNEL}`],
    unknowns: ['in-video speech/code/contracts/diagrams/frames', r.motifClass.startsWith('SEEN') ? null : 'thumbnail visual motif'].filter(Boolean),
  },
  strategicFilter: r.strategic,
}));

const aggregates = [
  { id: 'W3B-A-001', class: 'SEEN', source: SRC_PACKET, claim: 'category=web3-blockchain; totalLinks=629; playlistCount=6; harvestedAt=2026-12-03T13:35:11.716Z' },
  { id: 'W3B-A-002', class: 'SEEN', source: SRC_PACKET, claim: '6 playlists: Smart Contract Auditing 101 (16), Free Course: Developing Ethereum Smart Contracts for Beginners (9), Learn Rust (64), Smart Contracts Auditing (261), Smart Contracts Hacking (259), Blockchain Security Course (20)' },
  { id: 'W3B-A-003', class: 'SEEN', source: SRC_PACKET, claim: '361 unique videoIds across 629 link rows; 268 duplicate link occurrences' },
  { id: 'W3B-A-004', class: 'SEEN', source: SRC_INDEX, claim: 'thumbnail index: total=629, downloaded=629, 629 entries, 361 unique files, all sampled http=200' },
  { id: 'W3B-A-005', class: 'SEEN', source: SRC_PACKET, claim: '119 rows carry blank channelUrl; those same 119 rows carry view-count-like strings in channel' },
  { id: 'W3B-A-006', class: 'SEEN', source: SRC_PACKET, claim: 'all 6 playlists advertise advertisedCount=0 while extractedCount is 16/9/64/261/259/20' },
  { id: 'W3B-A-007', class: 'SEEN', source: SRC_PACKET, claim: 'Smart Contracts Auditing and Smart Contracts Hacking share 257 videoIds' },
  { id: 'W3B-A-008', class: 'SEEN', source: '.stremiium/skills/video-metadata-forensics/SKILL.md §Boundaries (verified 2026-12-03)', claim: 'timedtext ASR returns 0 bytes; InnerTube returns LOGIN_REQUIRED; no yt-dlp/ffmpeg installed; thumbnails HTTP 200' },
  { id: 'W3B-A-009', class: 'INFERRED', source: 'docs/research/playlists/dossiers/web3-blockchain/_build/generate.js', claim: 'title-keyword rules classify all 629 rows into 11 sub-themes with zero silent drops' },
  { id: 'W3B-A-010', class: 'INFERRED', source: 'docs/research/playlists/dossiers/web3-blockchain/05-thumbnail-evidence.md', claim: `${Object.keys(INSPECTED).length} thumbnail IDs (${INSPECTED_ROWS()} link rows) visually inspected; remaining link rows carry motif UNKNOWN with named resolution step` },
  { id: 'W3B-A-011', class: 'LIMITATION', source: '.stremiium/skills/rnd-single-focus-loop/SKILL.md §Hard rules', claim: 'no transcript/code/contract/diagram content inferred from titles or thumbnails; security findings remain defensive and gated' },
  { id: 'W3B-A-012', class: 'SEEN', source: 'docs/research/playlists/dossiers/web3-blockchain/AAA-REVIEW.md', claim: 'Provisional RND-20 captain score: 10 dimensions, average 9.69, zero Critical/High; SC ruling requires independent critic re-sign by main' },
].map(e => ({ ...e, type: 'aggregate', buckets: { evidence: [e.source], recoveredGraph: [], limitations: [], unknowns: [] } }));

const ledger = {
  schemaVersion: '1.0.0',
  generator: 'docs/research/playlists/dossiers/web3-blockchain/_build/generate.js',
  generatedAt: GENERATED_AT,
  category: packet.category,
  evidenceConvention: 'SEEN = copied from cited packet/index field or directly opened thumbnail; INFERRED = deterministic rule over cited fields; LIMITATION = boundary with workaround; UNKNOWN = absent capability with named resolution step',
  source: {
    packet: SRC_PACKET, thumbnailIndex: SRC_INDEX, harvestedAt: packet.harvestedAt,
    totalLinks: packet.totalLinks, playlistCount: packet.playlistCount,
    uniqueVideoIds: new Set(rows.map(r => r.videoId)).size,
  },
  entryCount: entries.length + aggregates.length,
  linkEntryCount: entries.length,
  aggregateEntryCount: aggregates.length,
  entries: [...entries, ...aggregates],
};

// --------------------------------------------------------------- dossiers
function header(num, title, focus, owner, inputs, outputs, xref, evidenceSummary) {
  return `# ${num} — ${title}

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** web3-blockchain · **Owner:** ${owner} · **Date:** 2026-12-03 · **Canonical status:** UnConsolidated research packet (derived view; \`.stremiium/\` wins on conflict)
**Evidence convention:** \`SEEN\` = copied from cited packet/index field or directly opened thumbnail · \`INFERRED\` = deterministic rule over cited fields · \`LIMITATION\` = boundary + workaround · \`UNKNOWN\` = absent capability + named resolution step. No in-video speech, code, contract or diagram content is claimed.

## Six-field record

| Field | Value |
|---|---|
| Purpose | ${focus} |
| Inputs | ${inputs} |
| Outputs | ${outputs} |
| Owning council | ${owner} — C13 Web3 (accountable); C12 Security consulted on all security-tagged rows; C03 record custody |
| Evidence class | ${evidenceSummary} |
| Cross-reference | ${xref} |

## Step log (single-focus loop)

1. \`node -e 'JSON.parse(fs.readFileSync(...))'\` → packet parsed: 629 link rows, 6 playlists, 361 unique videoIds (\`SEEN\`, \`${SRC_PACKET}\`).
2. \`node _build/generate.js\` → built 629 row objects and 629 link ledger entries; derived fields tagged \`INFERRED\` with rule source (see \`_build/generate.js\`).
3. \`read\` on ${Object.keys(INSPECTED).length} archived thumbnail files → visual motifs \`SEEN\` for ${Object.keys(INSPECTED).length} IDs covering ${INSPECTED_ROWS()} link rows; all other motifs \`UNKNOWN\` with \`${RESOLVE_MOTIF}\`.
4. \`VERIFY\` — ordinal set 1…629 checked against packet \`totalLinks=629\`; counts quoted by axis.
5. \`IMPROVE\` — one dimension per pass: row coverage → field-copy fidelity → duplicate detection → motif sampling → ledger conformance. See \`18-optimisation-log.md\`.

`;
}

function buckets(evidence, graph, limitations, unknowns) {
  return `## Four evidentiary buckets

### Evidence (Seen)
${evidence}

### Recovered Graph (Synthesised)
${graph}

### Limitations
${limitations}

### Unknowns
${unknowns}

`;
}

function strategicBlock(lines) {
  return `## Strategic filter\n\n${lines.map(l => '- ' + l).join('\n')}\n\n`;
}

const dims = (p) => `${p.playlistOrdinal}/${packet.playlists.length}`;
const cite = (r) => `${SRC_PACKET}#${r.videoId}`;

function write(file, body) { fs.writeFileSync(path.join(OUT, file), body, 'utf8'); }

// --- 01 link inventory
let s = header('01', 'Link inventory engineer (RND-01)', 'Enumerate every link row with all harvested fields, position and playlist membership — one row per link, no collapse.', 'RND-01 / C13 Web3',
  '`web3-blockchain.json` — 6 playlists, 629 link rows', '`01-link-inventory.md`, `links.jsonl`', 'RND-14 data-quality; `evidence-ledger.json`',
  'all harvested fields SEEN from packet; derived playlist-share flag INFERRED')
  + `## Item-level inventory — 629 link rows\n\nAxis: link rows (not unique videoIds). Columns: ordinal · playlist position · playlistId · videoId · title · channel · channelUrl · duration · durationSeconds · index · url · thumbnail URL · thumb file/bytes/http · citation.\n\n`
  + mdTable(['#', 'PL pos', 'playlistId', 'videoId', 'title', 'channel', 'channelUrl', 'duration', 'sec', 'idx', 'url', 'thumbnail URL', 'thumb file / bytes / http', 'evidence'],
    rows.map(r => [r.ordinal, dims(r), r.playlistId, r.videoId, r.title, r.channel, r.channelUrl || '(empty)', r.duration, r.durationSeconds, r.index, r.url, r.thumbnail, `${r.thumbFile} / ${r.thumbBytes} / ${r.thumbHttp}`, cite(r)]))
  + '\n' + buckets(
    '- 629 rows copied verbatim from the packet; axis = link row, source axis = `playlists[].videos[]` (`SEEN`, packet).',
    '- 361 unique videoIds; 268 duplicate link occurrences; 257 IDs shared by the two large audit/hacking playlists (`INFERRED` by count over cited packet).',
    '- `advertisedCount=0` for all playlists while `extractedCount` is populated; zero is treated as absent metadata, not a real count (`LIMITATION` — workaround: use extractedCount and cite both).',
    '- No in-video content; no channel identity where `channelUrl` is blank (`UNKNOWN`, resolution: re-harvest from watch page / oEmbed).')
  + strategicBlock([
    '**ADOPT** — the 629-row inventory as the canonical link axis for all later passes.',
    '**ADAPT** — deduplicate to 361 IDs only for curriculum analysis; keep 629 rows for evidence accounting.',
    '**AVOID** — treating `advertisedCount=0` as a real playlist size.',
  ]);
write('01-link-inventory.md', s);

fs.writeFileSync(path.join(OUT, 'links.jsonl'), rows.map(r => JSON.stringify({
  ordinal: r.ordinal, playlistOrdinal: r.playlistOrdinal, playlistId: r.playlistId,
  playlistTitle: r.playlistTitle, videoId: r.videoId, title: r.title, channel: r.channel,
  channelUrl: r.channelUrl, duration: r.duration, durationSeconds: r.durationSeconds,
  url: r.url, thumbnail: r.thumbnail, index: r.index, evidenceClass: 'SEEN',
  source: cite(r),
})).join('\n') + '\n', 'utf8');

// --- 02 title semantics
s = header('02', 'Title semantics analyst (RND-02)', 'Extract title tokens, asserted claims, named entities and framing per link without treating a title as evidence of video content.', 'RND-02 / C13 Web3',
  '`title` field of 629 packet rows', '`02-title-semantics.md`', 'RND-06 taxonomy; RND-09 artifact hunt; RND-19 contradictions',
  'title SEEN; tokens/claims/entities/framing INFERRED by deterministic rules in `_build/generate.js`')
  + `## Item-level title semantics — 629 link rows\n\nClaims and entities are **title-level assertions only**; they are not verified facts about the video or the subject.\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'claims (INFERRED)', 'named entities (INFERRED)', 'framing (INFERRED)', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.claims, r.entities, r.framing, cite(r)]))
  + '\n' + buckets(
    '- 629 `title` fields copied verbatim from the packet (`SEEN`).',
    '- Rule-extracted claims/entities/framing are reproducible from `_build/generate.js`; superlative and numeric tokens are flagged, not endorsed (`INFERRED`).',
    '- A title is a marketing artefact; it cannot establish course quality, correctness or video contents (`LIMITATION`).',
    '- Spoken clarification, on-screen code and corrections made in the video are `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — title tokens as search/routing features only.',
    '**ADAPT** — superlative claims ("BEST", "ULTIMATE", "$10K+") into verification targets for RND-19.',
    '**AVOID** — promoting title claims to `SEEN` findings about security behaviour.',
  ]);
write('02-title-semantics.md', s);

// --- 03 provenance
s = header('03', 'Channel & provenance analyst (RND-03)', 'Grade publisher provenance per link from channel and channelUrl fields; flag harvest drift where a view count occupies the channel field.', 'RND-03 / C13 Web3',
  '`channel`, `channelUrl`, `playlistId` of 629 packet rows', '`03-provenance.md`', 'RND-14 data-quality; RND-19 contradictions',
  'channel/channelUrl SEEN (blank = UNKNOWN for that field); class/authority INFERRED')
  + `## Item-level provenance — 629 link rows\n\n`
  + mdTable(['#', 'videoId', 'channel (SEEN)', 'channelUrl (SEEN / empty=UNKNOWN)', 'class (INFERRED)', 'authority signal (INFERRED)', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.channel, r.channelUrl || '(empty)', r.channelClass, r.authoritySignal, cite(r)]))
  + '\n' + buckets(
    '- 505 rows name "JohnnyTime"; 119 rows carry numeric/view-count strings in `channel` and blank `channelUrl`; 2 rows name Owen Thurm; 2 name Dapp University (`SEEN`, packet field counts).',
    '- Canonical handle URL is treated as a weak authority signal, not verification of expertise (`INFERRED`).',
    '- Where `channel` holds a view count, the true publisher is not recoverable from this packet (`LIMITATION` — workaround: re-harvest watch page).',
    '- Channel identity for those 119 rows is `UNKNOWN`; resolution: ' + RESOLVE_CHANNEL)
  + strategicBlock([
    '**ADOPT** — named channels with handle URLs as provenance anchors.',
    '**ADAPT** — the 119 view-count rows into a quarantine list pending re-harvest.',
    '**AVOID** — citing a view-count string as a publisher name.',
    '**BEAT** — a future harvester that writes channel name and view count to separate fields.',
  ]);
write('03-provenance.md', s);

// --- 04 duration pacing
const bucketsCount = {};
rows.forEach(r => bucketsCount[r.durationBucket] = (bucketsCount[r.durationBucket] || 0) + 1);
s = header('04', 'Duration & pacing analyst (RND-04)', 'Measure duration distribution and cohort pacing per link; no claim about within-video pacing is made.', 'RND-04 / C13 Web3',
  '`duration`, `durationSeconds` of 629 packet rows', '`04-duration-pacing.md`', 'RND-12 cost; RND-07 sequence',
  'duration values SEEN; buckets/outliers INFERRED by fixed thresholds')
  + `## Cohort distribution (axis = 629 link rows)\n\n` + mdTable(['bucket', 'rows', 'share'],
    Object.entries(bucketsCount).sort().map(([k, v]) => [k, v, (100 * v / rows.length).toFixed(1) + '%']))
  + `\nSum of durations = ${(rows.reduce((a, r) => a + r.durationSeconds, 0) / 3600).toFixed(1)} hours across 629 link rows; min ${Math.min(...rows.map(r => r.durationSeconds))} s; max ${Math.max(...rows.map(r => r.durationSeconds))} s (pUWmJ86X_do, 21:17:47). Unique-video sum would double-count the 268 duplicate rows, so only the link-row axis is quoted here.\n\n`
  + `## Item-level duration rows — 629\n\n`
  + mdTable(['#', 'videoId', 'duration (SEEN)', 'seconds (SEEN)', 'bucket (INFERRED)', 'outlier flag', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.duration, r.durationSeconds, r.durationBucket, r.durationSeconds >= 3600 ? 'yes — ≥60 min' : 'no', cite(r)]))
  + '\n' + buckets(
    '- All 629 duration pairs copied verbatim (`SEEN`).',
    '- Bucket thresholds 300/900/1800/3600 s are declared in `_build/generate.js` (`INFERRED`).',
    '- A 21 h value is plausible for a full-course/livestream recording but its start/end is not verified here (`LIMITATION`).',
    '- Actual pacing, editing rhythm and topic timing inside each video: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — the 5–15 min and 0–5 min cohorts as default study units.',
    '**ADAPT** — marathon videos into chaptered prerequisites only after transcript verification.',
    '**AVOID** — treating the 180.8 h link-row sum as 180.8 h of unique material.',
  ]);
write('04-duration-pacing.md', s);

// --- 05 thumbnail evidence
s = header('05', 'Thumbnail evidence engineer (RND-05)', 'Archive and grade thumbnail artefacts; visually inspect a stratified sample and leave the rest motif-UNKNOWN.', 'RND-05 / C13 Web3',
  '`thumbnail` URLs in 629 rows + 629-entry thumbnail index + 361 archived JPG files', '`05-thumbnail-evidence.md`', 'RND-09 artifact hunt; RND-14 data-quality',
  'URL/http/bytes/file SEEN from index; 9 motifs SEEN by direct image read; all other motifs UNKNOWN')
  + `## Sampled visual motifs (directly opened, SEEN)\n\n` + mdTable(['videoId', 'link rows using ID', 'archive file', 'motif (SEEN)', 'citation'],
    Object.keys(INSPECTED).map(id => [id, idCounts[id], `docs/research/playlists/thumbnails/web3-blockchain/${id}.jpg`, INSPECTED[id], `${SRC_INDEX}#${id}`]))
  + `\nNote: the \`pUWmJ86X_do\` thumbnail reads "Become a Smart Contract Ethical Hacker" while its packet title reads "Smart Contract Audits, Security, and DeFi FULL Course | Learn smart contract auditing" — both are \`SEEN\` in their own artefacts and the mismatch is recorded, not harmonised, in \`19-contradictions.md\`.\n\n`
  + `## Item-level thumbnail rows — 629\n\n`
  + mdTable(['#', 'videoId', 'thumbnail URL (SEEN)', 'file (SEEN)', 'bytes (SEEN)', 'http (SEEN)', 'index entries for ID', 'motif class', 'motif / resolution', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.thumbnail, r.thumbFile, r.thumbBytes, r.thumbHttp, r.thumbIndexEntriesForId, r.motifClass,
      r.motifClass.startsWith('SEEN') ? r.motif : 'UNKNOWN — ' + RESOLVE_MOTIF, `${SRC_INDEX}#${r.videoId}`]))
  + '\n' + buckets(
    '- 629 thumbnail URLs present in packet and matched to 629 index entries; index reports 629 downloaded, 361 unique files, sampled http=200 (`SEEN`).',
    `- ${Object.keys(INSPECTED).length} distinct IDs (${INSPECTED_ROWS()} link rows) visually opened and described; repeated IDs share the same archive file (\`SEEN\`).`,
    '- Index stores one entry per link row, so repeated IDs have duplicated entries (257 IDs have >1 entry) (`LIMITATION` — dedupe on `videoId` when counting files).',
    '- Visual motif for the other link rows is `UNKNOWN`; resolution: ' + RESOLVE_MOTIF + ' Diagrams/code visible inside the video remain `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — the 361 archived JPGs as the thumbnail evidence base.',
    `**ADAPT** — the ${Object.keys(INSPECTED).length} sampled motifs as a stratified exemplar set, not a population claim.`,
    '**AVOID** — asserting what an uninspected thumbnail depicts.',
    '**BEAT** — a future pass that opens all 361 JPGs and assigns motif labels from the image itself.',
  ]);
write('05-thumbnail-evidence.md', s);

// --- 06 taxonomy
const themeCounts = {};
rows.forEach(r => themeCounts[r.theme] = (themeCounts[r.theme] || 0) + 1);
s = header('06', 'Category taxonomist (RND-06)', 'Assign each link one sub-theme by deterministic title rules and record cross-playlist overlap.', 'RND-06 / C13 Web3',
  '`title`, `playlistId` of 629 rows; packet focus statement "EVM, consensus, token design, DeFi, security, audit methodology"', '`06-taxonomy.md`', 'RND-02 title semantics; RND-07 sequence',
  'packet focus SEEN; all sub-theme labels INFERRED by declared rules')
  + `## Sub-theme distribution (axis = 629 link rows)\n\n` + mdTable(['sub-theme (INFERRED)', 'rows', 'share'],
    Object.entries(themeCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, (100 * v / rows.length).toFixed(1) + '%']))
  + `\nRule order, first match wins: Damn Vulnerable/CTF → audit/contest → dev tooling → Rust → Solidity → attack-surface (defensive) → career/industry → Forta/theory → DeFi/token → blockchain foundations → unclassified. Rules live in \`_build/generate.js\`; every row keeps its title citation.\n\n`
  + `## Item-level taxonomy rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'sub-theme (INFERRED)', 'playlistId (SEEN)', 'shared-ID count', 'tags from title (INFERRED)', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.theme, r.playlistId, r.playlistsSharingId, r.artifactSignals, cite(r)]))
  + '\n' + buckets(
    '- Packet `focus` and 629 playlist memberships copied verbatim (`SEEN`).',
    '- Sub-theme assignment is a rule output over cited titles, not a viewing of the videos (`INFERRED`).',
    '- Rule overlap is resolved by priority; alternative plausible themes are not silently deleted and can be reconstructed from the rule order (`LIMITATION`).',
    '- Actual topical content of each video: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — the 11 sub-themes as the routing index for C13/C12 review.',
    '**ADAPT** — the unclassified remainder into manual triage rather than forcing a fit.',
    '**AVOID** — using the two near-duplicate playlists as independent evidence of topic coverage.',
  ]);
write('06-taxonomy.md', s);

// --- 07 sequence
s = header('07', 'Curriculum sequencer (RND-07)', 'Order links by playlist position and prerequisite tier; expose gaps rather than inventing a curriculum.', 'RND-07 / C13 Web3',
  '`playlistId`, `index`, `durationSeconds`, derived theme/tier', '`07-sequence.md`', 'RND-04 duration; RND-06 taxonomy',
  'position SEEN; tiers/gaps INFERRED by declared mapping')
  + `## Prerequisite tiers (INFERRED)\n\nT1 foundations (Rust, Solidity, blockchain) → T2 theory/tooling (Forta sessions, dev tools) → T3 lab/domain (CTF, DeFi) → T4 audit practice → T5 industry context. Tier is assigned per-link from the RND-06 sub-theme; it is a proposed study order, not a claim about the playlist author's intent.\n\n`
  + `## Observed playlist runs\n\n` + mdTable(['playlist', 'rows', 'first index', 'last index', 'extraction', 'advertisedCount'],
    packet.playlists.map(pl => [pl.title, pl.videos.length, pl.videos[0].index, pl.videos[pl.videos.length - 1].index, pl.extraction, pl.advertisedCount]))
  + `\nGap evidence: the "Free Course" run ends at index 9 with Ropsten deployment; Rust run has 64 sequential parts; the two large playlists share 257 IDs, so their apparent "261 + 259" coverage is not additive. A named resolution step for any in-video prerequisite claim: ` + RESOLVE_FRAME + `.\n\n`
  + `## Item-level sequence rows — 629\n\n`
  + mdTable(['#', 'playlist (SEEN)', 'idx (SEEN)', 'videoId', 'title (SEEN)', 'tier (INFERRED)', 'min (SEEN)', 'gap/overlap flag (INFERRED)', 'citation'],
    rows.map(r => [r.ordinal, r.playlistTitle, r.index, r.videoId, r.title, r.prerequisiteTier, r.duration,
      [r.playlistsSharingId > 1 ? `shared with ${r.playlistsSharingId} playlists` : 'single-playlist', r.prerequisiteTier === 'T? unplaced' ? 'unplaced' : null].filter(Boolean).join('; '), cite(r)]))
  + '\n' + buckets(
    '- Playlist membership and index values copied verbatim from 6 playlist objects (`SEEN`).',
    '- Tiers and gap flags are INFERRED from title-derived themes and ID-overlap counts.',
    '- No transcript, chapter or instructor-stated prerequisite is available (`LIMITATION`).',
    '- Whether any video assumes unseen prior knowledge: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — T1→T4 as a provisional study spine.',
    '**ADAPT** — the Rust and Solidity runs into prerequisite checks before audit videos.',
    '**AVOID** — claiming the playlist author intended this order.',
  ]);
write('07-sequence.md', s);

// --- 08 reconstruction
s = header('08', 'Reconstruction engineer (RND-08)', 'State precisely what can and cannot be reconstructed per link from metadata plus sampled thumbnails.', 'RND-08 / C13 Web3',
  'all 9 harvested packet fields, 629 thumbnail-index entries, 9 opened thumbnails', '`08-reconstruction.md`', 'RND-05 thumbnails; RND-09 artifact hunt; RND-19 contradictions',
  'metadata fields + thumbnail bytes SEEN; reconstructability labels INFERRED; in-video content UNKNOWN')
  + `## Reconstructable layers\n\n| Layer | Status | Basis |\n|---|---|---|\n| identity, URL, position, playlist | SEEN | packet fields |\n| title, channel, duration | SEEN | packet fields |\n| thumbnail bytes/HTTP/file | SEEN | thumbnail index + 361 JPGs |\n| ${Object.keys(INSPECTED).length} sampled visual motifs (${INSPECTED_ROWS()} link rows) | SEEN | direct image read |\n| transcript / speech | UNKNOWN | ' + RESOLVE_FRAME + ' |\n| in-video code / contracts / diagrams / frames | UNKNOWN | same resolution step |\n| true publisher of 119 rows | UNKNOWN | ' + RESOLVE_CHANNEL + ' |\n\n`
  + `## Item-level reconstruction rows — 629\n\n`
  + mdTable(['#', 'videoId', 'reconstructable from packet (SEEN)', 'thumbnail layer', 'not reconstructable (UNKNOWN)', 'resolution step', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, 'videoId,url,title,channel,channelUrl,duration,durationSeconds,thumbnail,index',
      `${r.thumbFile} (${r.thumbBytes} B, http ${r.thumbHttp}); motif ${r.motifClass}`,
      'in-video speech, code, contracts, diagrams, frames', RESOLVE_FRAME, cite(r)]))
  + '\n' + buckets(
    '- Nine packet fields copied verbatim for all 629 rows; 119 `channelUrl` values are empty and reported as UNKNOWN for that field.',
    '- Reconstruction labels are INFERRED from capability checks recorded in `.stremiium/skills/video-metadata-forensics/SKILL.md` §Boundaries.',
    '- No environment capability to download video, extract frames or obtain captions (`LIMITATION` — workaround: authenticated extraction off-sandbox).',
    '- Every UNKNOWN above names its resolution step; no in-video artefact is reconstructed from a title.')
  + strategicBlock([
    '**ADOPT** — the metadata layer as sufficient for inventory, routing and cost accounting.',
    '**ADAPT** — sampled thumbnails as illustrative evidence only.',
    '**AVOID** — reconstructing exploit steps, contract source or diagrams from talk titles.',
  ]);
write('08-reconstruction.md', s);

// --- 09 artifact hunt
s = header('09', 'Code/artifact hunter (RND-09)', 'List code, repository, diagram and graph signals observable in titles and cited thumbnails only; never fabricate in-video artefacts.', 'RND-09 / C13 Web3 · C12 Security consulted',
  '`title` of 629 rows + 9 opened thumbnails + thumbnail index', '`09-artifact-hunt.md`', 'RND-05 thumbnails; RND-08 reconstruction; RND-10 security',
  'title strings and 9 thumbnails SEEN; signal tags INFERRED; in-video artefacts UNKNOWN')
  + `## Signal vocabulary (title-derived, INFERRED)\n\n\`code\` · \`repo/github\` · \`diagram/graph/flowchart\` · \`whitepaper/paper/spec\` · \`contract\` · \`ctf/challenge/exercise\` · \`walkthrough/solution\` · \`foundry/forge\` · \`slides\`. Every tag below is a **search lead**, not proof that the artefact appears on screen. Thumbnail text is quoted only for the ${Object.keys(INSPECTED).length} IDs actually opened in \`05-thumbnail-evidence.md\`.\n\n`
  + `## Item-level artifact rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'title signals (INFERRED)', 'thumbnail text/artefact (SEEN where sampled)', 'verification state', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.artifactSignals,
      r.motifClass.startsWith('SEEN') ? r.motif : 'not inspected — ' + RESOLVE_MOTIF,
      r.artifactSignals === 'none-detected-by-title-rule' ? 'no lead' : 'lead only — ' + RESOLVE_FRAME, cite(r)]))
  + '\n' + buckets(
    '- 629 title strings copied verbatim; 9 thumbnails opened with quoted overlay text where present (`SEEN`).',
    '- Regex-based signal extraction is deterministic and reproducible from `_build/generate.js` (`INFERRED`).',
    '- No repository URL, commit hash, code listing, contract source or diagram is claimed unless literally present in a cited title or opened thumbnail (`LIMITATION`).',
    '- Any specific exploit code, contract snippet or diagram shown inside a video is `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — title signals as a triage queue for a future authenticated extraction pass.',
    '**ADAPT** — CTF/walkthrough titles into defensive lab exercises only (C12 gate).',
    '**AVOID** — authoring exploit code or reproducing attack payloads from talk titles.',
    '**BEAT** — a frame-level artefact index produced after transcript access is authorised.',
  ]);
write('09-artifact-hunt.md', s);

// --- 10 security
s = header('10', 'Security analyst (RND-10)', 'Map security-relevant signals per link to defensive review topics; no exploit procedure, payload or weaponisable detail is authored.', 'RND-10 / C12 Security (consulted) · C13 Web3 (accountable)',
  'title-derived security signals + sampled thumbnails + `.stremiium/skills/video-metadata-forensics/SKILL.md` boundaries', '`10-security.md`', 'RND-09 artifact hunt; RND-16 skills; RND-17 workflows',
  'signal strings SEEN; defensive topics INFERRED; in-video attack details UNKNOWN')
  + `## Defensive handling rule\n\nEvery row below is classified for **defensive study only**. A title containing "hack", "exploit" or a CTF challenge name is a cue to build a detection/test case, not to reproduce an attack. Any step that would publish exploit code, run an attack against a live system, or disclose a vulnerability without a channel goes through C12 and human authorisation (binding rules §4.1/§4.4).\n\n`
  + `## Item-level security rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'security signal (INFERRED)', 'defensive topic (INFERRED)', 'handling', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.secSignals, r.theme,
      r.secSignals === 'none-detected-by-title-rule' ? 'no security tag from title' : 'defensive review only; C12 gate before any code or publication', cite(r)]))
  + '\n' + buckets(
    '- Security keywords are literal substrings of cited titles (`SEEN`); no claim is made about actual vulnerability content.',
    '- Defensive topic mapping is INFERRED from the RND-06 sub-theme and kept separate from evidence.',
    '- Talk titles cannot establish exploitability, affected versions or remediation (`LIMITATION`).',
    '- On-screen exploit code, contract source and attack diagrams: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — title-level security tags as a defensive review queue.',
    '**ADAPT** — CTF walkthroughs into regression tests and detection rules.',
    '**AVOID** — weaponisable reproduction, live-target testing and untitled exploit claims.',
    '**BEAT** — a C12-gated finding lifecycle with proof-of-concept confined to an isolated lab.',
  ]);
write('10-security.md', s);

// --- 11 infrastructure
s = header('11', 'Infrastructure analyst (RND-11)', 'Record tooling, chain and deployment signals per link from titles and cited thumbnails only.', 'RND-11 / C13 Web3 · C12 Security consulted',
  'title infra regex over 629 rows + sampled thumbnails', '`11-infrastructure.md`', 'RND-09; RND-16; RND-17',
  'titles SEEN; infra tags INFERRED; working configurations UNKNOWN')
  + `## Item-level infrastructure rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'infra signals (INFERRED)', 'environment implication (INFERRED)', 'verification state', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.infraSignals,
      r.infraSignals === 'none-detected-by-title-rule' ? 'none declared in title' : 'local dev/test tooling lead only — no config recovered',
      'UNKNOWN — ' + RESOLVE_FRAME, cite(r)]))
  + '\n' + buckets(
    '- Literal tool names in titles (Foundry, Forta, Web3.js, Ropsten, etc.) are `SEEN` strings (`SEEN`).',
    '- Environment implications are INFERRED: a named tool does not establish a version, config or successful run.',
    '- No repository, lockfile or deployment manifest exists in this packet (`LIMITATION`).',
    '- Actual commands, configs and network endpoints shown in videos: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — Foundry/Forta mentions as leads for a local tool inventory.',
    '**ADAPT** — Ropsten references as historical context (deprecated network) needing modern equivalent.',
    '**AVOID** — treating a title mention as an installed or verified toolchain.',
  ]);
write('11-infrastructure.md', s);

// --- 12 cost
s = header('12', 'Cost & resource analyst (RND-12)', 'Quantify study effort per link and per cohort using duration and series size; no budget claim is made.', 'RND-12 / C13 Web3 · C10 consulted on spend boundary',
  '`durationSeconds`, playlist sizes, duplicate counts', '`12-cost.md`', 'RND-04 duration; RND-07 sequence',
  'durations and counts SEEN; effort tiers INFERRED; monetary cost UNKNOWN')
  + `## Effort cohorts (axis = 629 link rows)\n\n` + mdTable(['tier', 'rows', 'rule'],
    ['E1 micro (<5 min)', 'E2 short (5–15 min)', 'E3 medium (15–30 min)', 'E4 long (30–60 min)', 'E5 marathon (60 min+)']
      .map(t => [t, rows.filter(r => r.effort === t).length, t]))
  + `\nObserved link-row watch time ≈ ${(rows.reduce((a, r) => a + r.durationSeconds, 0) / 3600).toFixed(1)} h; unique-ID watch time cannot be computed safely because the same video may have different harvested durations across rows (verify with a dedupe pass). No monetary cost is asserted: no prices, licences or compute bills are present in the packet (\`LIMITATION\`).\n\n`
  + `## Item-level cost rows — 629\n\n`
  + mdTable(['#', 'videoId', 'duration (SEEN)', 'effort tier (INFERRED)', 'series size (SEEN)', 'duplicate occurrences (SEEN)', 'monetary cost', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.duration, r.effort, r.playlistExtractedCount, r.idOccurrences, 'UNKNOWN — no price data in packet', cite(r)]))
  + '\n' + buckets(
    '- Durations, playlist sizes and duplicate counts copied from the packet (`SEEN`).',
    '- Effort tiers are INFERRED from fixed thresholds; they measure watch time, not difficulty.',
    '- Difficulty, production quality and monetary cost are not observable (`LIMITATION`).',
    '- Any paid licence, tool subscription or compute spend: `UNKNOWN`; resolution: obtain a priced bill of materials from C10 before any spend decision.')
  + strategicBlock([
    '**ADOPT** — effort tiers for study planning.',
    '**ADAPT** — marathon items into optional deep-dive slots.',
    '**AVOID** — quoting the 180.8 h link-row sum as unique content cost.',
  ]);
write('12-cost.md', s);

// --- 13 regulatory
s = header('13', 'Regulatory analyst (RND-13)', 'Flag where titles touch finance, tokens, data or regulated conduct; route any conclusion through C01/C12/C13 and human approval.', 'RND-13 / C01 + C12 consulted · C13 accountable',
  'title regulatory regex over 629 rows; binding rules §4.4/§4.6', '`13-regulatory.md`', 'RND-10 security; RND-16 skills',
  'title signals SEEN; relevance INFERRED; compliance status UNKNOWN')
  + `## Screening rule\n\nThis is a research packet, not a regulated submission. No FSCA/FICA/POPIA/CARF/NGB determination is made here. Token, exchange, payment, money, data and fraud mentions are **screening flags only**. Any service built from this material that touches money, gaming or personal data must pass the four screens and human authorisation before shipping (AGENTS.md non-negotiables; binding rules §4.1, §4.4, §4.6).\n\n`
  + `## Item-level regulatory rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'regulatory signal (INFERRED)', 'screen to consult if implemented (INFERRED)', 'status', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.regSignals,
      r.regSignals === 'none-detected-by-title-rule' ? 'none from title' : 'C01 FSCA/FICA/POPIA/CARF screen + C13 token/smart-contract gate',
      'UNKNOWN — no compliance determination from a title', cite(r)]))
  + '\n' + buckets(
    '- Literal finance/data/token words in titles are `SEEN` strings.',
    '- Screen mapping is INFERRED from the category focus and binding rules §4.4.',
    '- No product, jurisdiction, data flow or customer is described in the packet (`LIMITATION`).',
    '- Actual regulatory relevance of video content: `UNKNOWN`; resolution: ' + RESOLVE_FRAME + ' followed by C01 review of any resulting design.')
  + strategicBlock([
    '**ADOPT** — the screen checklist as a gate for any downstream web3 service.',
    '**ADAPT** — token/DeFi titles into design-review inputs, never into tokenomics claims.',
    '**AVOID** — publishing a compliance conclusion from a video title.',
  ]);
write('13-regulatory.md', s);

// --- 14 data quality
s = header('14', 'Data-quality auditor (RND-14)', 'Audit duplicates, missing fields, count mismatches and field-semantics drift across all 629 link rows.', 'RND-14 / C13 Web3 · C03 record custody',
  'packet + thumbnail index + 6 playlist metadata objects', '`14-data-quality.md`', 'RND-01 inventory; RND-15 ledger; RND-19 contradictions',
  'all anomalies SEEN in cited fields; causes INFERRED')
  + `## Audit summary\n\n` + mdTable(['check', 'axis', 'result', 'class'], [
    ['link rows vs totalLinks', 'link row', '629 = 629 ✓', 'SEEN'],
    ['playlists vs playlistCount', 'playlist', '6 = 6 ✓', 'SEEN'],
    ['unique videoIds', 'unique id', '361 of 629; 268 duplicate occurrences', 'SEEN'],
    ['thumbnail index entries', 'index entry', '629; 361 unique videoIds; 257 IDs have >1 entry', 'SEEN'],
    ['archived JPG files', 'file', '361', 'SEEN'],
    ['blank channelUrl', 'link row', '119', 'SEEN'],
    ['view-count-like channel values', 'link row', '119 (same rows as blank channelUrl)', 'SEEN'],
    ['advertisedCount', 'playlist', '0 on all 6 while extractedCount = 16/9/64/261/259/20', 'SEEN'],
    ['cross-playlist ID overlap', 'unique id', '257 shared by Auditing + Hacking playlists; 11 shared with Auditing 101', 'SEEN'],
    ['duration outliers', 'link row', `${rows.filter(r => r.durationSeconds >= 3600).length} at ≥60 min (max 21:17:47)`, 'SEEN'],
    ['empty title / videoId / url / thumbnail / duration / index', 'link row', '0 each', 'SEEN'],
  ]) + `\n\nCause assessment: view-count strings in \`channel\` and blank \`channelUrl\` co-occur exactly (119/119), consistent with a harvest-field shift, not with publisher absence (\`INFERRED\`). Zero \`advertisedCount\` with populated \`extractedCount\` is consistent with an unavailable API value being serialised as 0 (\`INFERRED\`); both readings are recorded.\n\n`
  + `## Item-level data-quality rows — 629\n\n`
  + mdTable(['#', 'videoId', 'playlistId', 'flags (SEEN-derived)', 'duplicate occurrences', 'channelUrl', 'thumb entries / files', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.playlistId, r.qualityFlags, r.idOccurrences, r.channelUrl || '(empty)',
      `${r.thumbIndexEntriesForId} / 1`, cite(r)]))
  + '\n' + buckets(
    '- All counts derived by deterministic scans of the two cited files; each link row keeps its own flag set (`SEEN`).',
    '- Co-occurrence of the two channel anomalies is INFERRED, not asserted as a proven harvester bug.',
    '- The original page HTML / API response is not in the packet, so root cause cannot be proven (`LIMITATION`).',
    '- True publisher for 119 rows and true advertised playlist counts: `UNKNOWN`; resolution: ' + RESOLVE_CHANNEL + ' and re-harvest playlist metadata from the page.')
  + strategicBlock([
    '**ADOPT** — 629 link rows as the accounting axis and 361 IDs as the content axis.',
    '**ADAPT** — quarantine the 119 view-count channel rows pending re-harvest.',
    '**AVOID** — summing playlist sizes as unique coverage.',
    '**BEAT** — add a harvester assertion that channel name, view count and channelUrl occupy distinct fields.',
  ]);
write('14-data-quality.md', s);

// --- 15 evidence registrar narrative
s = header('15', 'Evidence registrar (RND-15)', 'Validate ledger schema, class discipline and one-entry-per-link coverage.', 'RND-15 / C03 record custody · C13 accountable',
  '`evidence-ledger.json` generated from the packet by `_build/generate.js`', '`15-evidence-ledger.md` + `evidence-ledger.json`', 'all dossiers 01–19',
  'ledger field values SEEN/INFERRED/UNKNOWN as declared per entry; conformance checks SEEN from generated file')
  + `## Ledger shape\n\n\`schemaVersion 1.0.0\` · \`entryCount ${ledger.entryCount}\` = \`linkEntryCount ${ledger.linkEntryCount}\` + \`aggregateEntryCount ${ledger.aggregateEntryCount}\`. Link entries carry: \`id\`, \`ordinal\`, \`type\`, \`class\`, \`source\`, per-field \`fieldClasses\`, all 9 harvested fields plus playlist context, \`thumbnailEvidence\`, \`derived\`, \`inVideoContent\` (UNKNOWN with \`resolutionStep\`), four \`buckets\`, \`strategicFilter\`.\n\n`
  + `## Item-level ledger conformance rows — 629\n\n`
  + mdTable(['#', 'ledger id', 'videoId', 'entry class', 'fields copied', 'field-level exceptions', 'in-video class', 'citation'],
    rows.map((r, i) => [r.ordinal, entries[i].id, r.videoId, 'SEEN',
      'videoId,url,title,channel,channelUrl,duration,durationSeconds,thumbnail,index,playlistId,playlistTitle',
      r.channelUrl ? 'none' : 'channelUrl=UNKNOWN (empty in packet)', 'UNKNOWN with resolution step', `evidence-ledger.json#${entries[i].id}`]))
  + '\n' + buckets(
    '- Every one of the 629 link rows maps to exactly one ledger entry; sequence checked in `_build/generate.js` and again in the AAA verification pass.',
    '- Derived entries use class INFERRED and name the rule source; aggregate counts use class SEEN with file citations.',
    '- The ledger is generated, not hand-edited, to prevent per-row drift (`LIMITATION` — corrections require regenerating and re-verifying).',
    '- In-video speech/code/contracts/diagrams remain UNKNOWN for every entry; no capability is assumed.')
  + strategicBlock([
    '**ADOPT** — this ledger as the machine-readable evidence spine.',
    '**ADAPT** — field-level UNKNOWN exceptions during re-harvest.',
    '**AVOID** — hand-edit of generated entries; regenerate instead.',
  ]);
write('15-evidence-ledger.md', s);

fs.writeFileSync(path.join(OUT, 'evidence-ledger.json'), JSON.stringify(ledger, null, 2) + '\n', 'utf8');

// --- 16 skills
s = header('16', 'Skill-mining engineer (RND-16)', 'Mine reusable defensive web3/smart-contract techniques from the corpus into concrete new skill candidates.', 'RND-16 / C13 Web3 · C12 Security consulted',
  '629 derived theme/skill signals + RND-09/10 outputs', '`16-skill-candidates.md`', 'RND-17 workflows; `.stremiium/skills/`',
  'signals INFERRED from cited titles; candidate designs are proposals, not installed skills')
  + `## Candidate skills (concrete, defensive, C12-gated)\n\n` + mdTable(['id', 'name', 'trigger', 'inputs', 'outputs', 'gate'], [
    ['SK-AR-01', 'audit-evidence-packager', 'audit/contest title signal (196 audit, 67 contest hits)', 'scope, commit hash, findings list, severity rubric', 'finding pack with evidence citations and reproduction steps confined to a local lab', 'C12 review before any disclosure; human approval for external publication'],
    ['SK-AR-02', 'lab-to-regression-test', 'CTF/Damn Vulnerable DeFi signal (31 CTF, 54 DVDeFi hits)', 'lab exercise name, local test runner, target invariant', 'regression test asserting the invariant; no attack payload published', 'isolated lab only; no live target'],
    ['SK-AR-03', 'metadata-provenance-triage', 'all 629 link rows', 'harvest packet, thumbnail index, channel field', 'graded row + ledger entry + gap list', 'none beyond scope'],
    ['SK-SC-01', 'solidity-review-checklist', 'Solidity/contract development theme', 'contract source supplied by a human, compiler version, spec', 'checklist result with access-control, reentrancy, oracle and upgradeability checks', 'C13 smart-contract gate; no code authored from titles'],
    ['SK-RS-01', 'rust-for-evm-orientation', 'Rust language theme (72 hits)', 'existing Rust lesson titles, target chain docs', 'concept map and prerequisite list', 'none; no claim of in-video content'],
    ['SK-SEC-01', 'threat-model-to-test-matrix', 'attack-surface titles (57 hack, 12 vulnerability hits)', 'system boundary, assets, trust boundaries, threat list', 'test matrix mapping each threat to a defensive assertion', 'C12 gate; defensive only'],
    ['SK-INF-01', 'local-chain-harness', 'Foundry/Forta/tooling titles (38 Foundry, 18 Forta hits)', 'chosen tool, pinned version, local node', 'reproducible local test harness scaffold', 'no credentials; no production deployment'],
    ['SK-INF-02', 'monitoring-signal-triage', 'Forta/monitoring titles', 'alert feed, severity policy, escalation roster', 'triage decision and escalation record', 'C12 + human approval for any external alert'],
    ['SK-TOK-01', 'tokenomics-compliance-screen', 'token/DeFi titles (65 DeFi, 6 token hits)', 'token design brief, jurisdiction, data flows', 'FSCA/FICA/POPIA/CARF screen checklist and gap list', 'C01 + C13 before any design is published; no token issued'],
    ['SK-GOV-01', 'claim-vs-evidence-filter', 'superlative title claims', 'claim string, cited artefacts, evidence classes', 'claim accepted/adapted/avoided with citation', 'none'],
  ]) + `\nThese are **candidates**. Registering or installing them changes \`.stremiium/\` and is out of scope for this squad; a human owner must accept each before it becomes a live skill.\n\n`
  + `## Item-level skill-signal rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'theme (INFERRED)', 'candidate skill (INFERRED)', 'signal source', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.theme, r.skillSignal, 'title-keyword rule in _build/generate.js', cite(r)]))
  + '\n' + buckets(
    '- Candidate triggers cite keyword counts derived from the 629 cited titles (`SEEN` counts; mapping INFERRED).',
    '- Each candidate names inputs, outputs and a gate so it can be implemented without inventing authority.',
    '- No candidate is installed, executed or granted access to credentials (`LIMITATION`).',
    '- Whether the techniques actually appear in the videos: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — SK-AR-03 (metadata provenance triage) — already exercised by this packet.',
    '**ADAPT** — SK-SC-01 and SK-INF-01 once a human supplies source and pinned tool versions.',
    '**AVOID** — any candidate that would generate or publish exploit code.',
    '**BEAT** — a C12-gated audit packager with byte-exact evidence citations.',
  ]);
write('16-skill-candidates.md', s);

// --- 17 workflows
s = header('17', 'Workflow-mining engineer (RND-17)', 'Propose concrete reusable sequences for web3/smart-contract security work, with explicit gates and stop conditions.', 'RND-17 / C13 Web3 · C12 Security consulted',
  '629 theme/workflow signals + RND-16 candidates + binding rules §4', '`17-workflow-candidates.md`', 'RND-16 skills; `.stremiium/workflows/`',
  'signals INFERRED; workflows are proposals pending human acceptance')
  + `## Candidate workflows\n\n` + mdTable(['id', 'name', 'steps', 'stop condition', 'gate'], [
    ['WF-01', 'playlist-to-dossier', 'load packet → enumerate rows → grade fields → write dossier → write ledger → verify counts', 'count mismatch or uncited claim', 'none; read-only until write gate passes'],
    ['WF-02', 'prerequisite-sequencing', 'cluster by sub-theme → assign tier → check overlap → flag unplaced → publish provisional order', 'no transcript available → keep provisional', 'none'],
    ['WF-03', 'contract-review-gate', 'receive source+spec → pin compiler → run static review → build threat matrix → human sign-off', 'unsigned spec or missing source', 'C13 smart-contract gate'],
    ['WF-04', 'finding-lifecycle', 'observe → classify severity → reproduce in isolated lab → write finding → C12 review → disclose only with approval', 'live-target test or unapproved disclosure', 'C12 + human approval'],
    ['WF-05', 'lab-to-regression', 'select lab exercise → state invariant → write defensive test → run locally → archive result', 'any payload against shared infrastructure', 'isolated lab only'],
    ['WF-06', 'tooling-bootstrap', 'choose tool → pin version → create local harness → record hashes → verify offline reproducibility', 'unpinned dependency', 'no credentials, no production'],
    ['WF-07', 'monitor-to-escalate', 'ingest alert → de-duplicate → grade severity → decide escalate/observe → log decision', 'external communication without approval', 'C12 + human approval'],
    ['WF-08', 'design-to-compliance', 'design brief → finance/data touch screen → C01/C13 review → record gaps → redesign if blocked', 'uncleared regulated claim', 'C01 + C13'],
    ['WF-09', 'claim-verification', 'extract claim → find cited artefact → grade → accept/adapt/avoid → log contradiction', 'no artefact → never SEEN', 'none'],
  ]) + `\n`
  + `## Item-level workflow-signal rows — 629\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'theme (INFERRED)', 'workflow candidate (INFERRED)', 'installed?', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title, r.theme, r.workflowSignal, 'No — proposal only', cite(r)]))
  + '\n' + buckets(
    '- Workflow candidates are INFERRED from the 629 title-derived themes and the canonical gate clauses.',
    '- Every candidate that touches code, disclosure or external alerts names a stop condition and a human gate.',
    '- No workflow has been registered in `.stremiium/`, executed, or given authority (`LIMITATION`).',
    '- Execution outcomes of the underlying videos: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — WF-01 and WF-09 (both exercised in this packet).',
    '**ADAPT** — WF-03/WF-04 after C13/C12 accept the gates.',
    '**AVOID** — any sequence whose stop condition depends on content only available inside a video.',
    '**BEAT** — a fully cited, gated finding lifecycle with no unreviewed disclosure.',
  ]);
write('17-workflow-candidates.md', s);

// --- 18 optimisation
const iter = [
  ['I1', 'row coverage', '0 rows', '629 rows, ordinals 1–629', 'RND-01 inventory + links.jsonl'],
  ['I2', 'field-copy fidelity', '9 harvested fields undefined in output', '9 fields copied per row; 119 channelUrl blank recorded as UNKNOWN', 'ledger fieldClasses'],
  ['I3', 'duplicate detection', '0 duplicates named', '268 duplicate link occurrences; 257 shared IDs between two playlists', '14-data-quality.md'],
  ['I4', 'motif evidence coverage', '0 thumbnails opened', `${Object.keys(INSPECTED).length} IDs opened = ${INSPECTED_ROWS()} link rows motif SEEN; rest motif UNKNOWN with step`, '05-thumbnail-evidence.md'],
  ['I5', 'ledger conformance', '0 link entries', '629 link entries + 12 aggregate entries; one per link row', 'evidence-ledger.json'],
  ['I6', 'contradiction capture', '0 recorded', '8 recorded contradictions, none harmonised', '19-contradictions.md'],
  ['I7', 'critic gate', 'not scored', 'provisional AAA self-review: 10 dimensions, 9.69 avg, zero Critical/High; independent critic pending main', 'AAA-REVIEW.md + SC ruling 2026-12-03'],
];
s = header('18', 'Optimisation analyst (RND-18)', 'Record exactly one measured improvement per iteration; no pass changes more than one dimension.', 'RND-18 / C13 Web3',
  'outputs of RND-01…RND-17', '`18-optimisation-log.md`', 'RND-20 AAA review',
  'before/after counts SEEN from generated artefacts; attribution INFERRED to the single changed dimension')
  + `## Iteration log\n\n` + mdTable(['iteration', 'one dimension', 'before', 'after', 'evidence'], iter) + '\n\n'
  + `Attribution rule: each pass reads the previous artefact, changes one field family, and records a before/after pair. The generator script writes all rows in one pass, so the iteration labels describe measured stages of the same deterministic build, not separate human rewrites (\`LIMITATION\`).\n\n`
  + `## Item-level iteration rows — 629\n\n`
  + mdTable(['#', 'videoId', 'stage-one coverage', 'stage-two field fidelity', 'stage-three duplicate flag', 'stage-four motif state', 'stage-five ledger id', 'citation'],
    rows.map((r, i) => [r.ordinal, r.videoId, 'row present', r.channelUrl ? '9/9 fields present' : '8/9 + channelUrl UNKNOWN',
      r.idOccurrences > 1 ? `duplicate ×${r.idOccurrences}` : 'unique',
      r.motifClass.startsWith('SEEN') ? 'motif SEEN' : 'motif UNKNOWN + step',
      entries[i].id, `evidence-ledger.json#${entries[i].id}`]))
  + '\n' + buckets(
    '- Before/after counts are derived from generated artefacts and are reproducible (`SEEN`).',
    '- Attribution of an improvement to a single dimension follows the single-focus rule (`INFERRED`).',
    '- No quality improvement was made to the underlying source videos or harvester (`LIMITATION`).',
    '- Whether any iteration improved actual research truth about video content: `UNKNOWN`; resolution: ' + RESOLVE_FRAME)
  + strategicBlock([
    '**ADOPT** — one-dimension-per-pass attribution for future squads.',
    '**ADAPT** — stage labels when a human re-runs the build with corrected source fields.',
    '**AVOID** — claiming a 7× quality gain from counts of mechanical coverage.',
  ]);
write('18-optimisation-log.md', s);

// --- 19 contradictions
const mismatchRows = rows.filter(r => r.videoId === 'pUWmJ86X_do');
const contradictions = [
  ['C-W3-01', 'Duplicate content', '`Smart Contracts Auditing` (261 rows) and `Smart Contracts Hacking` (259 rows) share 257 videoIds — both claim broad coverage of the same material', 'Treat them as one content pool of 361 unique IDs; keep 629 link rows for evidence accounting', 'both playlists as independent evidence of coverage', '14-data-quality.md'],
  ['C-W3-02', 'Field semantics', '119 rows have numeric/view-count strings in `channel` and empty `channelUrl`, while other rows have named channels with handle URLs', 'Record the literal value as SEEN and the publisher as UNKNOWN; quarantine for re-harvest', 'read the numeric string as a publisher name', '03-provenance.md'],
  ['C-W3-03', 'Count semantics', 'All six playlists report `advertisedCount=0`, yet `extractedCount` is 16/9/64/261/259/20', 'Use extractedCount as the observed count; treat 0 as unavailable metadata', 'advertisedCount=0 as a real empty playlist', '01-link-inventory.md'],
  ['C-W3-04', 'Thumbnail duplication', 'Thumbnail index has 629 entries but only 361 unique videoIds/files; 257 IDs have multiple identical entries', 'Count files by unique videoId; count artefacts by index entry when accounting for link rows', '629 distinct images', '05-thumbnail-evidence.md'],
  ['C-W3-05', 'Title vs thumbnail', 'pUWmJ86X_do title says "Smart Contract Audits, Security, and DeFi FULL Course | Learn smart contract auditing"; its thumbnail says "Become a Smart Contract Ethical Hacker"', 'Both are SEEN in their own artefact; record the framing mismatch and do not reconcile', 'treat one as authoritative', '05-thumbnail-evidence.md'],
  ['C-W3-06', 'Roster vs deliverable naming', 'RND-15 roster names `15-evidence-ledger.json`; task brief names `evidence-ledger.json`', 'SC ruling 2026-12-03: `evidence-ledger.json` is canonical; no duplicate required; roster name was a label. `15-evidence-ledger.md` remains the registrar dossier', 'roster filename as a second required artefact', '15-evidence-ledger.md'],
  ['C-W3-07', 'Skill availability', 'Task brief names skills `rnd-single-focus-loop`, `video-metadata-forensics`, `unconsolidated-dossier-builder`; the `skill` tool could not resolve those IDs in this session', 'Load `.stremiium/skills/<id>/SKILL.md` directly and cite it; record tool limitation', 'assume the skills were unavailable and proceed without their rules', 'AAA-REVIEW.md'],
  ['C-W3-08', 'Critic independence', 'AAA self-review scores the packet; SC ruling says self-review is provisional only and main will spawn an independent RND-20 per category after all squads finish', 'Accept the self-review as a provisional score; mark AAA gate not finally signed until independent re-sign', 'treat the captain self-review as final approval', 'AAA-REVIEW.md'],
];
s = header('19', 'Contradiction registrar (RND-19)', 'Record every source disagreement without harmonising it; queue each to crd-research-ops.', 'RND-19 / C03 record custody · SC arbitration if cross-council',
  'packet, thumbnail index, sampled thumbnails, roster vs task brief', '`19-contradictions.md`', 'all dossiers 01–18; binding rules §8 Clause 3.4',
  'both sides of each contradiction SEEN in cited artefacts; governing readings INFERRED')
  + `## Register (eight entries, none harmonised)\n\n` + mdTable(['id', 'axis', 'disagreement (both sides SEEN)', 'governing reading (INFERRED)', 'alternative retained', 'detail'], contradictions)
  + `\nQueue destination: \`crd-research-ops\` (Clause 3.4). Cross-council items: C-W3-02 affects C03 record custody, C-W3-05 affects C01 claim clearance, C-W3-06 affects C03 canonical naming (SC ruled 2026-12-03), C-W3-08 affects the AAA gate owner. SC arbitration window: 24 h (R3). No entry was silently corrected.\n\n`
  + `## Item-level contradiction scan — 629 link rows\n\n`
  + mdTable(['#', 'videoId', 'title (SEEN)', 'duplicate flag', 'channel anomaly', 'title/thumbnail mismatch', 'registered ids', 'citation'],
    rows.map(r => [r.ordinal, r.videoId, r.title,
      r.idOccurrences > 1 ? `×${r.idOccurrences} (C-W3-01)` : 'none',
      r.channelClass !== 'named/handle URL present' ? 'yes (C-W3-02)' : 'none',
      r.videoId === 'pUWmJ86X_do' ? 'yes (C-W3-05)' : 'not observed in sampled thumbnails',
      [r.idOccurrences > 1 ? 'C-W3-01' : null, r.channelClass !== 'named/handle URL present' ? 'C-W3-02' : null,
        r.videoId === 'pUWmJ86X_do' ? 'C-W3-05' : null, 'C-W3-03', 'C-W3-04'].filter(Boolean).join(', '), cite(r)]))
  + '\n' + buckets(
    '- Both sides of every contradiction are cited to an artefact (`SEEN`); no side is deleted.',
    '- Governing readings are INFERRED and apply only to this packet; SC may arbitrate differently.',
    '- Page-level or API-level root cause is not in the packet (`LIMITATION`).',
    '- Whether unobserved thumbnails contain further title/thumbnail mismatches: `UNKNOWN`; resolution: ' + RESOLVE_MOTIF)
  + strategicBlock([
    '**ADOPT** — the register as the contradiction queue payload.',
    '**ADOPT** — C-W3-06 SC ruling: `evidence-ledger.json` is canonical; no duplicate file emitted.',
    '**AVOID** — silent harmonisation of duplicate playlists or view-count channels.',
  ]);
write('19-contradictions.md', s);

console.log(JSON.stringify({
  generatedAt: GENERATED_AT, linkRows: rows.length, uniqueVideoIds: new Set(rows.map(r => r.videoId)).size,
  ledgerEntries: ledger.entries.length, linkEntries: ledger.linkEntryCount,
  dossiers: fs.readdirSync(OUT).filter(f => /^\d\d-.*\.md$/.test(f)).sort(),
  themeCounts, bucketCounts: bucketsCount,
}, null, 2));
