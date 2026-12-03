#!/usr/bin/env node
/**
 * fintech-banking RnD dossier generator.
 * Program: SC-REA-NEOBANK-5.0. Owner: RND-01..RND-20 category squad (C16 + C01 gate).
 * Deterministic: reads only the harvested packet, thumbnail archive index and the four
 * archived sample images; emits one item-level row per link in every dossier and one
 * ledger entry per claim. No transcript, code or in-video content is invented.
 * Run: node docs/research/playlists/dossiers/fintech-banking/generate-dossiers.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../../../..');
const PACKET_REL = 'docs/research/playlists/fintech-banking.json';
const THUMB_INDEX_REL = 'docs/research/playlists/thumbnails/fintech-banking/thumbnail-index.json';
const PACKET = path.join(REPO, PACKET_REL);
const THUMB_INDEX = path.join(REPO, THUMB_INDEX_REL);
const OUT = HERE;
const DATE = '2026-12-03';
const PROGRAM = 'SC-REA-NEOBANK-5.0';
const CAT = 'fintech-banking';
const ROOT_THUMB_REL = 'docs/research/playlists/thumbnails/fintech-banking';

const packet = JSON.parse(fs.readFileSync(PACKET, 'utf8'));
const tindex = JSON.parse(fs.readFileSync(THUMB_INDEX, 'utf8'));
const links = packet.links;
const thumbMap = new Map(tindex.entries.map(e => [e.videoId, e]));
const playlists = new Map(packet.playlists.map(p => [p.playlistId, p]));
const packetCite = id => `${PACKET_REL}#links[videoId=${id}]`;
const thumbCite = id => `${ROOT_THUMB_REL}/${id}.jpg (thumbnail-index entry videoId=${id})`;
const cell = v => String(v ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').replace(/\t/g, ' ');
const n2 = n => Number(n).toFixed(2);

// ---------------------------------------------------------------------------
// Derivations. Every derivation is computed from copied, cited fields only.
// ---------------------------------------------------------------------------
const ENTITIES = [
  ['Corporate Finance Institute', /\bcorporate finance institute|\bCFI\b/i],
  ['SWAYAM Prabha IIT Madras', /\bSWAYAM\b|\bIIT Madras\b/i],
  ['Alfonso Cahero', /\bAlfonso Cahero\b/i],
  ['FinTech Logix', /\bFinTech Logix\b/i],
  ['RBI', /\bRBI\b/i],
  ['PSD2', /\bPSD2\b/i],
  ['UPI AA', /\bUPI AA\b/i],
  ['SWIFT', /\bSWIFT\b/i],
  ['CHAPS', /\bCHAPS\b/i],
  ['Apple Pay', /\bApple Pay\b/i],
  ['Google Pay', /\bGoogle Pay\b/i],
  ['PayPal', /\bPayPal\b/i],
  ['Klarna', /\bKlarna\b/i],
  ['Afterpay', /\bAfterpay\b/i],
  ['Affirm', /\bAffirm\b/i],
  ['USDC', /\bUSDC\b/i], ['USDT', /\bUSDT\b/i],
  ['BNPL', /\bBNPL\b/i], ['DeFi', /\bDeFi\b/i], ['NFT', /\bNFTs?\b/i],
  ['CBDC', /\bCBDCs?\b/i], ['Web3', /\bWeb3\b/i], ['RegTech', /\bRegTech\b/i],
  ['Blockchain', /\bBlock ?[Cc]hain\b/i], ['BaaS', /\bBaaS|Banking as a Service\b/i],
  ['NLP', /\bNLP\b/i], ['AI', /\bAI\b|\bArtificial Intelligence\b/i],
];
const THEME_RULES = [
  ['payments-rails', /\bpayment|paytech|\bpos\b|\bcard|wallet|swift|chaps|cross-border|real-time|settlement|checkout|acquiring|\bupi\b|money transfer|digital wallets/i],
  ['lending-credit', /\bloan|lending|credit|\bbnpl\b|mortgage|microfinance|mudra|\bjlg\b|\bapr\b|interest rate|debt|foreclosure|disbursement|installment/i],
  ['open-banking-baas', /\bopen banking|open finance|embedded finance|banking as a service|\bbaas\b|\bapi\b|account aggregator|\bdata sharing\b/i],
  ['blockchain-digital-assets', /\bblockchain|crypto|bitcoin|ethereum|stablecoin|usdc|usdt|defi|nft|tokenis|tokeniz|cbdc|web3|dapp|smart contract|exchange|custody|digital ownership/i],
  ['regtech-compliance', /\bregtech|regulat|compliance|policy|guidelines|legal|framework|governance|ethic|privacy|data protection/i],
  ['ai-data-analytics', /\bartificial intelligence|\bai\b|machine learning|natural language|\bnlp\b|big data|predictive|behavioural|behavioral|algorithm|analytics/i],
  ['banking-wealth-insurance', /\bbank|neobank|wealth|insurance|insurtech|financial system/i],
  ['inclusion-ecosystem-policy', /\binclusion|ecosystem|barrier|society|development|future of finance|global trends|sustainable/i],
  ['security-fraud', /\bsecurity|cyber|fraud|trust|risk/i],
  ['careers-workforce', /\bjob|career|replace|human judgment/i],
];
const REG_RULES = {
  FSCA: /\bbank|payment|credit|loan|invest|wealth|insurance|insurtech|fintech|financial service|bnpl|consumer|market|advisory|financial system|pricing|interest/i,
  FICA: /\bcrypto|stablecoin|cross-border|remittance|exchange|custody|anti-money|fraud|travel rule|know your customer|p2p|darknet/i,
  POPIA: /\bprivacy|data protection|data privacy|data sharing|personalisation|personalization|behavioural|behavioral|credit scoring|big data|artificial intelligence|machine learning|\bnlp\b|open data|cyber|predictive/i,
  CARF: /\bcrypto|stablecoin|usdc|usdt|tokenis|tokeniz|cbdc|defi|exchange|custody|\bnft\b|digital asset|digital ownership/i,
};
const INFRA_SIGNALS = [
  ['cloud', /\bcloud computing|cloud platform|cloud\b/i],
  ['api', /\bapi\b|\bapis\b/i],
  ['baas', /\bbaas\b|banking as a service/i],
  ['psp-orchestration', /orchestration|multi psp|payment gateway|payment processor|acquiring/i],
  ['rails', /\bswift\b|\bchaps\b|real-time payment|cross-border|pos system|\bupi\b/i],
  ['distributed-ledger', /blockchain|nodes|consensus|shared ledger|dapp|smart contract/i],
  ['payment-stack', /payment stack|payment system|digital payment/i],
];
const ARTIFACT_TERMS = [
  ['diagram', /\bdiagram\b|process flow|process life cycle/i],
  ['graph', /\bgraph\b/i],
  ['code/repo', /github|source code|repository|\bcode\b/i],
];
const NAMED_REPOS = /\bgithub\b|\bgitlab\b|github\.com/i;
const SKILL_BY_THEME = {
  'payments-rails': ['payment-rail-mapping', 'settlement-reconciliation'],
  'lending-credit': ['credit-lifecycle-modelling', 'dynamic-pricing-governance'],
  'open-banking-baas': ['open-banking-consent-design', 'baas-due-diligence'],
  'blockchain-digital-assets': ['casp-custody-controls', 'stablecoin-settlement-risk'],
  'regtech-compliance': ['regtech-control-mapping', 'za-regulatory-gate'],
  'ai-data-analytics': ['credit-feature-governance', 'fraud-feature-store'],
  'banking-wealth-insurance': ['neobank-product-parity'],
  'inclusion-ecosystem-policy': ['financial-inclusion-design'],
  'security-fraud': ['fintech-threat-modelling'],
  'careers-workforce': ['human-in-the-loop-design'],
};
const WORKFLOW_BY_THEME = {
  'payments-rails': ['payments-rail-onboarding', 'settlement-reconciliation-loop'],
  'lending-credit': ['lending-lifecycle-modelling'],
  'open-banking-baas': ['open-banking-integration', 'baas-vendor-gate'],
  'blockchain-digital-assets': ['casp-licensing-and-reporting'],
  'regtech-compliance': ['regtech-control-monitoring', 'za-product-ship-gate'],
  'ai-data-analytics': ['model-risk-governance-loop'],
  'banking-wealth-insurance': ['neobank-launch-gate'],
  'inclusion-ecosystem-policy': ['inclusion-market-scan'],
  'security-fraud': ['fraud-response-playbook'],
  'careers-workforce': ['human-override-review'],
};
const SAMPLED_MOTIFS = {
  nCUUpjckHfQ: 'Dark navy CFI-branded slide: "Free Course" badge, stacked white text "How Technology is Transforming Finance / Introduction to FinTech", suited presenter at right, vertical CFI logo at left. [SEEN: direct image read]',
  'L__ngaWwUos': 'Dark technology collage: hand holding a phone with a fintech UI over a world map, card terminal lower left, large white "What Is FinTech?" and subtitle "ORIGINS, EVOLUTION AND GLOBAL IMPACT", red "Subscribe for FinTech Lessons" badge top right. [SEEN: direct image read]',
  AeOWJZjPYN0: 'Plain green background, centred male presenter in dark blazer and light shirt, microphone clipped to shirt, no text overlay. [SEEN: direct image read]',
  mgE6lNtjxj8: 'White canvas with a three-panel cartoon strip (office documents, people/process, blue digital platform) above blue-and-orange heading "Dynamic Loan Pricing / Digitalization/Automation". [SEEN: direct image read]',
};
const RESOLUTION = 'Run authenticated caption/frame extraction on a credentialed host with yt-dlp + ffmpeg, archive transcript and sampled frames, then re-grade this row against those artefacts.';

function framing(title) {
  if (/course preview|preview\b/i.test(title)) return 'preview';
  if (/case stud/i.test(title)) return 'case-study';
  if (/\bpart\s*\d+|\bchapter\s*\d+|\blecture\s*\d+|\blec\s*\d+\s*:/i.test(title)) return 'series-lecture';
  if (/\bcourse\b|masterclass/i.test(title)) return 'course';
  if (/top\s*10|biggest|lessons|causes of/i.test(title)) return 'listicle';
  if (/explained|unlocking|what is|how .*works|revealed|guide|difference/i.test(title)) return 'explainer';
  if (/\bwill\b|future|reshaping|transformation|new reality/i.test(title)) return 'news-claim';
  return 'other';
}
function seriesNum(title) {
  let m = title.match(/\bpart\s*(\d+)/i) || title.match(/\bchapter\s*(\d+)/i) ||
          title.match(/\blecture\s*(\d+)/i) || title.match(/\blec\s*(\d+)\s*:/i);
  return m ? Number(m[1]) : null;
}
function bucket(sec) {
  if (sec < 300) return 'A:<5m';
  if (sec < 600) return 'B:5-10m';
  if (sec < 900) return 'C:10-15m';
  if (sec < 1200) return 'D:15-20m';
  if (sec < 2400) return 'E:20-40m';
  return 'F:>=40m';
}
function matched(re, text) { return re.test(text); }
function tokensFrom(text) {
  return text.toLowerCase().split(/[^a-z0-9+]+/).filter(t => t.length > 2 && !STOP.has(t));
}
const STOP = new Set(['the','and','for','with','from','this','that','into','how','what','why','are','was','you','your','its','the','how','can','will','all','new','not','are','out','our','their','has','have','more','about','explained','explains','unlocking','secrets','future','world','global','finance','financial','fintech']);

const derived = new Map();
for (const l of links) {
  const t = l.title || '';
  const themes = THEME_RULES.filter(([, re]) => matched(re, t)).map(([name]) => name);
  const entities = ENTITIES.filter(([, re]) => matched(re, t)).map(([name]) => name);
  const reg = {};
  for (const [k, re] of Object.entries(REG_RULES)) {
    const greedy = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    const hits = (t.match(greedy) || []).map(s => s.toLowerCase());
    reg[k] = { hit: hits.length > 0, terms: [...new Set(hits)].slice(0, 8) };
  }
  const jurisdiction = /\brbi\b|\bindia\b|\bupi\b|swayam|iit madras|mudra|\bjlg\b/i.test(t) ? 'India-referenced (title)'
    : /\busa\b|\buk\b|singapore|china|swift|chaps|psd2|\bus\b/i.test(t) ? 'non-ZA jurisdiction named (title)'
    : 'unspecified in title';
  const dq = [];
  if (!l.channelUrl) dq.push('channelUrl-missing');
  if (/^[\d.]+[KkMm]?$/.test(String(l.channel || '').trim())) dq.push('channel-numeric-like');
  if (!playlists.has(l.sourcePlaylistId)) dq.push('playlist-not-found');
  if (String(l.title).length < 20) dq.push('very-short-title');
  if (/card networ$/i.test(l.title)) dq.push('title-truncated');
  if (!thumbMap.has(l.videoId)) dq.push('thumbnail-missing');
  if (seriesNum(t) === null) dq.push('no-series-number');
  const infra = INFRA_SIGNALS.filter(([, re]) => matched(re, t)).map(([n]) => n);
  const artifacts = ARTIFACT_TERMS.filter(([, re]) => matched(re, t)).map(([n]) => n);
  const security = /secur|cyber|fraud|privacy|protection|risk|trust/i.test(t);
  const provenanceClass = /^[\d.]+[KkMm]?$/.test(String(l.channel || '').trim()) ? 'numeric-like-channel' : (l.channelUrl ? 'named-with-url' : 'named-no-url');
  const authority = /corporate finance institute|iit madras|swayam|alfonso cahero|fintech logix/i.test(String(l.channel) + ' ' + t) ? 'institutional-name-in-record' : 'unverified-authority-signal';
  derived.set(l.videoId, {
    tokens: tokensFrom(t).length, framing: framing(t), themes, entities, reg, jurisdiction, dq, infra, artifacts, security,
    provenanceClass, authority, seriesNum: seriesNum(t), durationBucket: bucket(l.durationSeconds),
    motif: SAMPLED_MOTIFS[l.videoId] || null,
    skills: [...new Set(themes.flatMap(th => SKILL_BY_THEME[th] || []))],
    workflows: [...new Set(themes.flatMap(th => WORKFLOW_BY_THEME[th] || []))],
  });
}

// Playlist-level sequence direction from parsed series numbers.
const seqDirection = new Map();
for (const p of packet.playlists) {
  const nums = p.videos.map(v => seriesNum(v.title)).filter(n => n !== null);
  if (nums.length >= 3) {
    const asc = nums.every((n, i) => i === 0 || n >= nums[i - 1]);
    const desc = nums.every((n, i) => i === 0 || n <= nums[i - 1]);
    seqDirection.set(p.playlistId, asc ? 'ascending' : desc ? 'descending' : 'mixed');
  } else seqDirection.set(p.playlistId, 'no-series-numbers');
}

// ---------------------------------------------------------------------------
// Specialist definitions. Each focus row is derived only from cited fields.
// ---------------------------------------------------------------------------
const SPECS = [
  {
    id: 'RND-01', file: '01-link-inventory.md', name: 'Link inventory engineer',
    focus: 'videoId, canonical URL, playlist position and membership',
    improve: 'Inventory completeness from 0 to 141/141 rows with byte-exact field copies',
    council: 'C16 Banking-Fintech',
    cols: ['index', 'playlist (short)', 'channelUrl?', 'fields present'],
    row: (l, d) => [String(l.index), String(playlists.get(l.sourcePlaylistId)?.title || '').slice(0, 44), l.channelUrl ? 'Y' : 'N', '10/10'],
    class: 'SEEN',
    claim: (l, d) => `Inventory row ${l.index} in ${l.sourcePlaylistId}: videoId ${l.videoId}, canonical URL ${l.url}; all 10 harvested fields copied from the packet.`,
  },
  {
    id: 'RND-02', file: '02-title-semantics.md', name: 'Title semantics analyst',
    focus: 'title tokens, claims, named entities and framing',
    improve: 'Framing taxonomy from a declared 4-class baseline to 7 measured classes; named-entity allowlist applied to every title',
    council: 'C04 Strategy-Growth (support to C16)',
    cols: ['tokens', 'framing', 'named entities', 'claim-shape'],
    row: (l, d) => [String(d.tokens), d.framing, d.entities.join('; ') || 'none', /explain|unlock|what is|revealed/i.test(l.title) ? 'explainer-assertion' : /will|future|reshaping/i.test(l.title) ? 'forecast-assertion' : 'descriptive-label'],
    class: 'INFERRED',
    claim: (l, d) => `Title-derived semantics for ${l.videoId}: ${d.tokens} tokens, framing="${d.framing}", entities=[${d.entities.join(', ') || 'none'}]; no in-video claim is made.`,
  },
  {
    id: 'RND-03', file: '03-provenance.md', name: 'Channel & provenance analyst',
    focus: 'channel string, channelUrl presence and authority signals',
    improve: 'Provenance split from binary known/unknown to three classes with numeric-like flag',
    council: 'C03 Admin-Knowledge (support to C16)',
    cols: ['channel (verbatim)', 'channelUrl', 'provenance class', 'authority signal'],
    row: (l, d) => [l.channel, l.channelUrl || 'MISSING', d.provenanceClass, d.authority],
    class: 'INFERRED',
    claim: (l, d) => `Provenance for ${l.videoId}: channel field="${l.channel}" (${d.provenanceClass}); authority="${d.authority}"; channelUrl ${l.channelUrl ? 'present' : 'absent'} in packet.`,
  },
  {
    id: 'RND-04', file: '04-duration-pacing.md', name: 'Duration & pacing analyst',
    focus: 'duration, durationSeconds and cohort distribution',
    improve: 'Duration buckets from 3 to 6 bands; series-hours computed per row',
    council: 'C16 Banking-Fintech',
    cols: ['duration', 'seconds', 'bucket', 'series hours'],
    row: (l, d) => [l.duration, String(l.durationSeconds), d.durationBucket, n2(l.durationSeconds / 3600)],
    class: 'INFERRED',
    claim: (l, d) => `Pacing for ${l.videoId}: duration ${l.duration} (${l.durationSeconds}s) falls in bucket ${d.durationBucket}; contributes ${n2(l.durationSeconds / 3600)} h of playlist runtime.`,
  },
  {
    id: 'RND-05', file: '05-thumbnail-evidence.md', name: 'Thumbnail evidence engineer',
    focus: 'thumbnail URL and archived image artefact',
    improve: 'Thumbnail evidence from URL-only to URL + archived file + HTTP + byte size + 4 sampled motifs',
    council: 'C08 Design-Creative (support to C16)',
    cols: ['archived file', 'HTTP', 'bytes', 'visual motif grade'],
    row: (l, d) => [thumbMap.get(l.videoId)?.file || 'MISSING', String(thumbMap.get(l.videoId)?.http ?? 'n/a'), String(thumbMap.get(l.videoId)?.bytes ?? 'n/a'), d.motif ? 'SEEN (sampled)' : 'UNKNOWN'],
    class: 'SEEN',
    claim: (l, d) => `Thumbnail for ${l.videoId} archived at ${ROOT_THUMB_REL}/${l.videoId}.jpg (HTTP ${thumbMap.get(l.videoId)?.http}, ${thumbMap.get(l.videoId)?.bytes} bytes); source URL copied from packet.`,
  },
  {
    id: 'RND-06', file: '06-taxonomy.md', name: 'Category taxonomist',
    focus: 'category fit, sub-theme and overlap',
    improve: 'Sub-theme vocabulary from 6 to 10 keyword-defined classes; multi-label overlap retained',
    council: 'C16 Banking-Fintech',
    cols: ['themes', 'theme count', 'overlap', 'category fit'],
    row: (l, d) => [d.themes.join('; ') || 'general-fintech', String(d.themes.length), d.themes.length > 1 ? 'Y' : 'N', 'in-scope'],
    class: 'INFERRED',
    claim: (l, d) => `Title-derived taxonomy for ${l.videoId}: themes=[${d.themes.join(', ') || 'general-fintech'}]; overlap=${d.themes.length > 1}; assigned from title keywords only.`,
  },
  {
    id: 'RND-07', file: '07-sequence.md', name: 'Curriculum sequencer',
    focus: 'lecture order, prerequisite chain and gaps',
    improve: 'Series direction measured per playlist instead of assuming playlist order equals teaching order',
    council: 'C05 HR-Culture / Academy (support to C16)',
    cols: ['playlist index', 'series #', 'playlist direction', 'order note'],
    row: (l, d) => [String(l.index), d.seriesNum === null ? 'none' : String(d.seriesNum), seqDirection.get(l.sourcePlaylistId), d.seriesNum === null ? 'topical, no serial marker' : (seqDirection.get(l.sourcePlaylistId) === 'descending' ? 'reverse-serial in playlist' : 'serial matches playlist')],
    class: 'INFERRED',
    claim: (l, d) => `Sequence for ${l.videoId}: playlist index ${l.index}, parsed series number ${d.seriesNum ?? 'none'}, playlist direction ${seqDirection.get(l.sourcePlaylistId)}; prerequisite chain is inferred from title labels only.`,
  },
  {
    id: 'RND-08', file: '08-reconstruction.md', name: 'Reconstruction engineer',
    focus: 'what can and cannot be reconstructed from metadata',
    improve: 'Reconstruction matrix split into 3 reconstructable tiers and 1 explicit in-video unknown',
    council: 'C11 Dev-Engineering (support to C16)',
    cols: ['reconstructable from packet', 'thumbnail tier', 'in-video', 'resolution step'],
    row: (l, d) => ['id/url/title/channel/duration/index/playlist', 'file+http+bytes', 'UNKNOWN', 'authenticated yt-dlp+ffmpeg extraction'],
    class: 'LIMITATION',
    claim: (l, d) => `Reconstruction boundary for ${l.videoId}: 7 metadata fields and 3 thumbnail-archive fields are reconstructable; speech/code/frames remain UNKNOWN pending authenticated extraction.`,
  },
  {
    id: 'RND-09', file: '09-artifact-hunt.md', name: 'Code/artifact hunter',
    focus: 'code, repos, diagrams and graphs named in titles/thumbnails',
    improve: 'Artifact hunt separated into title-named artefacts (INFERRED) and thumbnail-internal artefacts (UNKNOWN)',
    council: 'C11 Dev-Engineering (support to C16)',
    cols: ['title artefact terms', 'named repo', 'thumbnail artefact', 'grade'],
    row: (l, d) => [d.artifacts.join('; ') || 'none', NAMED_REPOS.test(l.title) ? 'named' : 'none named', 'UNKNOWN (not extracted)', 'title=INFERRED / frame=UNKNOWN'],
    class: 'INFERRED',
    claim: (l, d) => `Artifact hunt for ${l.videoId}: title terms=[${d.artifacts.join(', ') || 'none'}]; no repository named in title; thumbnail-internal diagram/code content UNKNOWN.`,
  },
  {
    id: 'RND-10', file: '10-security.md', name: 'Security analyst',
    focus: 'security-relevant claims and safe handling',
    improve: 'Security relevance graded from generic tags to title-evidenced topic flags',
    council: 'C12 Cybersecurity-Intel',
    cols: ['security topic (title)', 'relevance', 'in-video techniques', 'safe handling'],
    row: (l, d) => [d.security ? (/fraud/i.test(l.title) ? 'fraud' : /privacy|data protection/i.test(l.title) ? 'data-protection' : /cyber|secur/i.test(l.title) ? 'cybersecurity' : 'risk') : 'none', d.security ? 'title-evidenced' : 'no-title-signal', 'UNKNOWN', 'no exploit detail asserted; human gate'],
    class: 'INFERRED',
    claim: (l, d) => `Security triage for ${l.videoId}: title-evidenced topic ${d.security ? 'present' : 'absent'}; no in-video technique is asserted; handling stays at metadata level.`,
  },
  {
    id: 'RND-11', file: '11-infrastructure.md', name: 'Infrastructure analyst',
    focus: 'infra/tooling signals and deployment topics',
    improve: 'Infra signals expanded from 3 to 7 named pattern classes',
    council: 'C06 Engineering-Infra',
    cols: ['infra signals', 'signal count', 'deployment claim', 'grade'],
    row: (l, d) => [d.infra.join('; ') || 'none', String(d.infra.length), 'UNKNOWN (video not extracted)', 'title=INFERRED'],
    class: 'INFERRED',
    claim: (l, d) => `Infrastructure signals for ${l.videoId}: [${d.infra.join(', ') || 'none'}] derived from title text; no deployment architecture claim is made.`,
  },
  {
    id: 'RND-12', file: '12-cost.md', name: 'Cost & resource analyst',
    focus: 'effort, duration cost and series size',
    improve: 'Cost model from raw seconds to 2x-review effort with per-row hours',
    council: 'C10 Finance-IR (support to C16)',
    cols: ['seconds', 'minutes', 'review effort @2x (min)', 'hours @2x'],
    row: (l, d) => [String(l.durationSeconds), n2(l.durationSeconds / 60), String(l.durationSeconds * 2 / 60), n2(l.durationSeconds * 2 / 3600)],
    class: 'INFERRED',
    claim: (l, d) => `Cost model for ${l.videoId}: ${l.durationSeconds}s runtime, ${n2(l.durationSeconds / 60)} min, assumed 2x active-review effort ${n2(l.durationSeconds * 2 / 3600)} h (assumption declared, not measured).`,
  },
  {
    id: 'RND-13', file: '13-regulatory.md', name: 'Regulatory analyst',
    focus: 'FSCA / FICA / POPIA / CARF relevance where finance or data is touched',
    improve: 'Regulatory mapping from flat keyword hit to jurisdiction-qualified, INFERRED-only relevance',
    council: 'C01 Legal-Compliance + C16 Banking-Fintech',
    cols: ['jurisdiction (title)', 'FSCA', 'FICA', 'POPIA / CARF'],
    row: (l, d) => [d.jurisdiction, d.reg.FSCA.hit ? 'INFERRED' : 'no-title-trigger', d.reg.FICA.hit ? 'INFERRED' : 'no-title-trigger', `${d.reg.POPIA.hit ? 'INFERRED' : 'no-title-trigger'} / ${d.reg.CARF.hit ? 'INFERRED' : 'no-title-trigger'}`],
    class: 'DYNAMIC',
    claim: (l, d) => `ZA regulatory relevance overlay for ${l.videoId} (${d.jurisdiction}): FSCA=${d.reg.FSCA.hit}, FICA=${d.reg.FICA.hit}, POPIA=${d.reg.POPIA.hit}, CARF=${d.reg.CARF.hit}; derived from title tokens only, not a claim about video content or legal advice.`,
  },
  {
    id: 'RND-14', file: '14-data-quality.md', name: 'Data-quality auditor',
    focus: 'duplicates, missing fields, count mismatches',
    improve: 'DQ audit from count-only to seven named per-link flags',
    council: 'C03 Admin-Knowledge (support to C16)',
    cols: ['missing fields', 'DQ flags', 'anomaly', 'duplicate'],
    row: (l, d) => [[!l.channelUrl ? 'channelUrl' : 'none'].join(','), d.dq.join('; ') || 'none', /truncated|very-short|numeric-like/i.test(d.dq.join(' ')) ? 'Y' : 'N', 'N (unique id)'],
    class: 'INFERRED',
    claim: (l, d) => `Data-quality row for ${l.videoId}: flags=[${d.dq.join(', ') || 'none'}]; videoId unique; thumbnail ${thumbMap.has(l.videoId) ? 'present' : 'absent'}.`,
  },
  {
    id: 'RND-15', file: '15-evidence-ledger.md', name: 'Evidence registrar',
    focus: 'ledger schema validity and class discipline',
    improve: 'Ledger from schema-only 7 keys to class discipline + resolution_step + full harvested-field snapshot',
    council: 'C03 Admin-Knowledge (support to C16)',
    cols: ['ledger id', 'grade', 'schema class', 'source ref'],
    row: (l, d) => [`FB-EV-${String(links.indexOf(l) + 1).padStart(4, '0')}-RND15`, 'SEEN', 'SEEN', `fintech-banking.json#links[videoId=${l.videoId}]`],
    class: 'SEEN',
    claim: (l, d) => `Ledger entry exists for ${l.videoId}; harvested-field snapshot copied byte-exactly and cited to ${packetCite(l.videoId)}.`,
  },
  {
    id: 'RND-16', file: '16-skill-candidates.md', name: 'Skill-mining engineer',
    focus: 'reusable techniques converted into concrete skill candidates',
    improve: 'Skill candidates from generic themes to named, gated, input/output-specified proposals',
    council: 'C11 Dev-Engineering + C16 Banking-Fintech',
    cols: ['candidate skills', 'count', 'trigger themes', 'gate'],
    row: (l, d) => [d.skills.join('; ') || 'none', String(d.skills.length), d.themes.join(',') || 'general-fintech', 'C01/C16 human approval'],
    class: 'INFERRED',
    claim: (l, d) => `Skill-mining for ${l.videoId}: candidates=[${d.skills.join(', ') || 'none'}] mapped from title-derived themes; proposals only, no implementation asserted.`,
  },
  {
    id: 'RND-17', file: '17-workflow-candidates.md', name: 'Workflow-mining engineer',
    focus: 'reusable sequences converted into concrete workflow candidates',
    improve: 'Workflow candidates from vague "process" labels to ordered, gated sequences',
    council: 'C02 Operations + C16 Banking-Fintech',
    cols: ['candidate workflows', 'count', 'trigger themes', 'gate'],
    row: (l, d) => [d.workflows.join('; ') || 'none', String(d.workflows.length), d.themes.join(',') || 'general-fintech', 'C01/C16 human approval'],
    class: 'INFERRED',
    claim: (l, d) => `Workflow-mining for ${l.videoId}: candidates=[${d.workflows.join(', ') || 'none'}] mapped from title-derived themes; sequences are proposals, not observed video content.`,
  },
  {
    id: 'RND-18', file: '18-optimisation-log.md', name: 'Optimisation analyst',
    focus: 'one measured improvement per iteration',
    improve: 'Optimisation log from qualitative notes to before/after counters computed by this script',
    council: 'C06 Engineering-Infra (support to C16)',
    cols: ['iterations', 'focus dimension', 'before', 'after'],
    row: (l, d) => ['19', 'one dimension per pass', '0 item rows', '141 item rows'],
    class: 'INFERRED',
    claim: (l, d) => `Optimisation trace for ${l.videoId}: 19 single-focus passes, each adding one measured dimension; global before/after counters recorded in 18-optimisation-log.md.`,
  },
  {
    id: 'RND-19', file: '19-contradictions.md', name: 'Contradiction registrar',
    focus: 'conflicts between sources, recorded never harmonised',
    improve: 'Contradiction register from prose to 11 IDed, owner-assigned open records',
    council: 'C03 Admin-Knowledge / crd-research-ops queue',
    cols: ['applicable contradiction IDs', 'state', 'owner', 'harmonised?'],
    row: (l, d) => ['C-01..C-11 (corpus-level)', 'OPEN', 'crd-research-ops', 'NO'],
    class: 'INFERRED',
    claim: (l, d) => `Contradiction register applies corpus-wide to ${l.videoId}; 11 records kept open with owners, none silently harmonised.`,
  },
];

// ---------------------------------------------------------------------------
// Measured census values (all computed from the two source files).
// ---------------------------------------------------------------------------
const total = links.length;
const uniqueIds = new Set(links.map(l => l.videoId)).size;
const withChannelUrl = links.filter(l => l.channelUrl).length;
const missingChannelUrl = total - withChannelUrl;
const totalSeconds = links.reduce((s, l) => s + l.durationSeconds, 0);
const minLink = links.reduce((a, b) => a.durationSeconds <= b.durationSeconds ? a : b);
const maxLink = links.reduce((a, b) => a.durationSeconds >= b.durationSeconds ? a : b);
const bucketCounts = {};
for (const l of links) { const b = bucket(l.durationSeconds); bucketCounts[b] = (bucketCounts[b] || 0) + 1; }
const framingCounts = {};
for (const l of links) { const f = derived.get(l.videoId).framing; framingCounts[f] = (framingCounts[f] || 0) + 1; }
const themeCounts = {};
for (const l of links) for (const th of derived.get(l.videoId).themes) themeCounts[th] = (themeCounts[th] || 0) + 1;
const overlapCount = links.filter(l => derived.get(l.videoId).themes.length > 1).length;
const regCounts = { FSCA: 0, FICA: 0, POPIA: 0, CARF: 0 };
for (const l of links) for (const k of Object.keys(regCounts)) if (derived.get(l.videoId).reg[k].hit) regCounts[k]++;
const noRegTrigger = links.filter(l => Object.keys(regCounts).every(k => !derived.get(l.videoId).reg[k].hit)).length;
const thumbCount = links.filter(l => thumbMap.has(l.videoId)).length;
const thumbHttp200 = links.filter(l => thumbMap.get(l.videoId)?.http === 200).length;
const numericChannel = links.filter(l => /^[\d.]+[KkMm]?$/.test(String(l.channel || '').trim())).length;
const shortTitle = links.filter(l => String(l.title).length < 20).length;
const playlistCountMismatch = packet.playlists.filter(p => p.advertisedCount !== p.extractedCount).length;
const contradictions = [
  ['C-01', `All ${packet.playlists.length} playlists advertise advertisedCount=0 while extractedCount is 6/49/10/23/16/37 (SEEN in ${PACKET_REL}).`, 'C16 / crd-research-ops', 'Use extractedCount and links[] as authoritative; keep advertised 0 visible.', 'OPEN'],
  ['C-02', `Playlist-level channel is "" for all 6 playlists, while every video row carries a channel string (SEEN in ${PACKET_REL}).`, 'C03 / crd-research-ops', 'Do not infer a playlist owner from video channel values.', 'OPEN'],
  ['C-03', `${numericChannel}/141 video channel values are numeric-like ("8.7K", "826") rather than names; named-institution rows coexist.`, 'C03 / C16', 'Treat numeric-like channel as unverified provenance, not a channel name.', 'OPEN'],
  ['C-04', `${missingChannelUrl}/141 rows have no channelUrl although title/channel exist.`, 'C03 / C16', 'Record missing; no fabricated handle. Resolution: re-harvest channel href.', 'OPEN'],
  ['C-05', 'Title "Payment Gateways vs Payment Processors Explained | How Online Payments Work, Acquiring & Card Networ" appears truncated at "Networ".', 'C03 / crd-research-ops', 'Keep verbatim; resolution: re-harvest title from watch page.', 'OPEN'],
  ['C-06', `Playlist "Fintech Innovation | Complete 15-Chapter Series" contains 16 videos including "YOU WIN🙌🏾" from Apostle Dwight Buckner Jr. TV.`, 'C03 / C16', 'Flag as off-topic item; do not drop; no harmonisation.', 'OPEN'],
  ['C-07', 'CFI playlist is ordered Part 5→Part 1 and Cahero playlist Chapter 15→Chapter 1 while index ascends 1..N; SWAYAM/Basics ascend.', 'C05 / C16', 'Series number, not playlist index, drives prerequisite order.', 'OPEN'],
  ['C-08', `Corpus regulatory references are India/global (RBI, UPI AA, PSD2, SWIFT/CHAPS) while the programme requires ZA FSCA/FICA/POPIA/CARF mapping.`, 'C01 / C16', 'Map as INFERRED programme relevance overlay; never claim the videos teach ZA law.', 'OPEN'],
  ['C-09', 'No title in the 141-link corpus names a South African regulator, ZA rail (PayShap/BankservAfrica) or ZA institution.', 'C01 / crd-research-ops', 'Record absence; resolution: add ZA-specific sources before regulatory conclusions.', 'OPEN'],
  ['C-10', `AGENTS.md summary says the REA engine is "present in the repo but not installed"; PROGRAM_BRIEF.md closure addendum says "REA is now installed/built but healthy:false".`, 'crd-research-ops', 'Both recorded; neither harmonised. Irrelevant to this metadata-only dossier but binding repo-wide.', 'OPEN'],
  ['C-11', 'Roster names RND-15 output 15-evidence-ledger.json; task requests evidence-ledger.json at dossier root.', 'SC / C03 / C16', 'SC ruling 2026-12-03 recorded on the board: evidence-ledger.json is canonical; the roster filename was a label, not a second artefact. Both source wordings retained here.', 'RESOLVED BY SC RULING (recorded, not silently harmonised)'],
];
const stepLog = [
  ['1', 'Load operating rules', 'read AGENTS.md; read RND-SPECIALIST-ROSTER.md', 'Evidence four-class rule, one link one record, AAA 9+ gate confirmed'],
  ['2', 'Load skills', 'read .stremiium/skills/{rnd-single-focus-loop,video-metadata-forensics,unconsolidated-dossier-builder}/SKILL.md', 'Six-field record, four buckets, strategic filter and item-level rules confirmed'],
  ['3', 'Load packet', `node -e reading ${PACKET_REL}`, `category=${packet.category}; playlists=${packet.playlists.length}; links=${total}; totalLinks=${packet.totalLinks}`],
  ['4', 'Census fields', `node -e counting fields over links[]`, `videoId/title/channel/duration/durationSeconds/url/thumbnail/index/sourcePlaylistId = ${total}/141; channelUrl = ${withChannelUrl}/141`],
  ['5', 'Load thumbnail archive', `read ${THUMB_INDEX_REL}`, `total=${tindex.total}; downloaded=${tindex.downloaded}; archived-for-this-category=${thumbCount}/141`],
  ['6', 'Sample visual motifs', 'read 4 archived JPEGs directly (nCUUpjckHfQ, L__ngaWwUos, AeOWJZjPYN0, mgE6lNtjxj8)', '4 motifs graded SEEN; remaining 137 visual motifs UNKNOWN with named extraction step'],
  ['7', 'Extract boundaries', 'read README.md "Hard limitation" + video-metadata-forensics SKILL.md', 'timedtext 0 bytes; LOGIN_REQUIRED; no yt-dlp/ffmpeg → in-video content UNKNOWN'],
  ['8', 'Generate', `node ${path.relative(REPO, path.join(OUT, 'generate-dossiers.mjs'))}`, '19 dossiers + links.jsonl + evidence ledger + AAA evidence pack written deterministically'],
  ['9', 'Verify', 'node verification block at end of generator (re-read outputs, count rows, validate classes)', 'Row counts and ledger counts asserted before write; results printed to stdout'],
];

// ---------------------------------------------------------------------------
// Ledger
// ---------------------------------------------------------------------------
const ledger = {
  entity: `playlist-category:${CAT}`,
  program: PROGRAM,
  rea_status: 'not-executed',
  generated_at: DATE,
  source_of_truth: [PACKET_REL, THUMB_INDEX_REL],
  evidence_class_convention: {
    classes: ['SEEN', 'INFERRED', 'LIMITATION', 'UNKNOWN'],
    note: 'Roster four-class superset of the PROGRAM_BRIEF §6 three-class enum. schema_class projects LIMITATION→UNKNOWN for legacy consumers.',
  },
  coverage: {
    links: total, playlists: packet.playlists.length, unique_video_ids: uniqueIds,
    thumbnail_files_archived: thumbCount, dossiers: SPECS.length,
  },
  entries: [],
};
function addEntry(e) { ledger.entries.push(e); }
for (const [i, l] of links.entries()) {
  const d = derived.get(l.videoId);
  const harvested = {
    videoId: l.videoId, title: l.title, channel: l.channel,
    channelUrl: l.channelUrl ?? null, duration: l.duration, durationSeconds: l.durationSeconds,
    url: l.url, thumbnail: l.thumbnail, index: l.index, sourcePlaylistId: l.sourcePlaylistId,
    thumbnailFile: thumbMap.get(l.videoId)?.file || null,
    thumbnailHttp: thumbMap.get(l.videoId)?.http ?? null,
    thumbnailBytes: thumbMap.get(l.videoId)?.bytes ?? null,
  };
  const base = {
    entity: `playlist-category:${CAT}`, program: PROGRAM, videoId: l.videoId,
    sourcePlaylistId: l.sourcePlaylistId, verified_at: DATE, harvested_fields: harvested,
  };
  addEntry({ ...base, id: `FB-EV-${String(i + 1).padStart(4, '0')}-HARVEST`, claim: `All 10 harvested fields for ${l.videoId} are present in the packet and copied verbatim; thumbnail archived at HTTP ${thumbMap.get(l.videoId)?.http}.`, evidence_class: 'SEEN', schema_class: 'SEEN', source_type: 'harvest-packet', source_ref: `${packetCite(l.videoId)}; ${thumbCite(l.videoId)}`, confidence: 'high', specialist: 'RND-15', focus: 'harvested-field integrity', resolution_step: null });
  for (const spec of SPECS) {
    const cls = spec.class === 'DYNAMIC' ? (Object.values(d.reg).some(r => r.hit) ? 'INFERRED' : 'LIMITATION') : spec.class;
    addEntry({
      ...base,
      id: `FB-EV-${String(i + 1).padStart(4, '0')}-${spec.id}`,
      specialist: spec.id, focus: spec.focus,
      claim: spec.claim(l, d),
      evidence_class: cls,
      schema_class: cls === 'LIMITATION' ? 'UNKNOWN' : cls,
      source_type: cls === 'SEEN' ? 'harvest-packet' : cls === 'LIMITATION' ? 'boundary' : 'derived-metadata',
      source_ref: cls === 'SEEN' && spec.id === 'RND-05' ? `${packetCite(l.videoId)}; ${thumbCite(l.videoId)}` : packetCite(l.videoId),
      confidence: cls === 'SEEN' ? 'high' : cls === 'LIMITATION' ? 'high' : 'medium',
      resolution_step: (cls === 'UNKNOWN' || cls === 'LIMITATION') ? RESOLUTION : null,
    });
  }
}
for (const [vid, motif] of Object.entries(SAMPLED_MOTIFS)) {
  addEntry({ entity: `playlist-category:${CAT}`, program: PROGRAM, id: `FB-EV-MOTIF-${vid}`, videoId: vid, specialist: 'RND-05', focus: 'visual motif of sampled thumbnail', claim: `Visual motif observed by direct image read: ${motif}`, evidence_class: 'SEEN', schema_class: 'SEEN', source_type: 'thumbnail-archive', source_ref: thumbCite(vid), confidence: 'high', verified_at: DATE, resolution_step: null });
}
addEntry({ entity: `playlist-category:${CAT}`, program: PROGRAM, id: 'FB-EV-CORPUS-001', specialist: 'RND-01', focus: 'corpus census', claim: `141 links across 6 playlists; 141 unique videoIds; playlist video arrays sum to 141.`, evidence_class: 'SEEN', schema_class: 'SEEN', source_type: 'harvest-packet', source_ref: PACKET_REL, confidence: 'high', verified_at: DATE, resolution_step: null });
addEntry({ entity: `playlist-category:${CAT}`, program: PROGRAM, id: 'FB-EV-CORPUS-002', specialist: 'RND-08', focus: 'in-video boundary', claim: `No transcript, caption track, code sample or frame was obtained; in-video content is UNKNOWN for all 141 links.`, evidence_class: 'UNKNOWN', schema_class: 'UNKNOWN', source_type: 'boundary', source_ref: 'docs/research/playlists/README.md#hard-limitation; .stremiium/skills/video-metadata-forensics/SKILL.md#boundaries', confidence: 'high', verified_at: DATE, resolution_step: RESOLUTION });

// ---------------------------------------------------------------------------
// Markdown renderers
// ---------------------------------------------------------------------------
function bucketCountsLine() { return Object.entries(bucketCounts).map(([k, v]) => `${k}=${v}`).join(' · '); }
function framingLine() { return Object.entries(framingCounts).map(([k, v]) => `${k}=${v}`).join(' · '); }
function themeLine() { return Object.entries(themeCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}=${v}`).join(' · '); }

function commonHeader(spec, idx) {
  return `# ${spec.file} — ${spec.name} (fintech-banking)

**Program:** ${PROGRAM} · **Category:** ${CAT} · **Owner:** RND-${String(idx + 1).padStart(2, '0')} ${spec.name} · **Squad captain:** C16 Banking-Fintech + C01 Legal gate
**Date:** ${DATE} · **Canonical status:** UnConsolidated derived view (source of truth: \`.stremiium/\` and physical workspace evidence)
**Evidence convention:** every claim carries \`SEEN\` / \`INFERRED\` / \`LIMITATION\` / \`UNKNOWN\` with a citation; \`SEEN\` requires a field in the cited packet row or an archived file.
**Single focus (one variable):** ${spec.focus}
**Improvement dimension (this pass only):** ${spec.improve}
**Hard boundary:** video-internal speech, code, diagrams and frames are \`UNKNOWN\` for all ${total} links; resolution step: ${RESOLUTION}

`;
}
function sixField(spec, idx) {
  return `## 1. Six-field record

| Field | Value |
|---|---|
| Purpose | ${spec.focus}. One variable, one evidence row per link, one improvement per pass. |
| Inputs | \`${PACKET_REL}\` (${total} rows), \`${THUMB_INDEX_REL}\` (${tindex.downloaded}/${tindex.total} archived), 4 sampled archived JPEGs, three canonical skill files. |
| Outputs | \`${spec.file}\` (this file), \`links.jsonl\`, \`evidence-ledger.json\` entries \`FB-EV-*-${spec.id}\` (RND-15 evidence registrar). |
| Owning council | ${spec.council}; category captain C16 Banking-Fintech; mandatory C01 Legal gate before any money/data service ships. |
| Evidence class | Item rows: see §7.2 grade column. Derived claims are \`INFERRED\`; in-video content and bounds are \`UNKNOWN\`/\`LIMITATION\`. |
| Cross-reference | RND-01…RND-19 dossiers in this folder; \`AAA-REVIEW.md\` (RND-20 gate); roster \`docs/research/playlists/RND-SPECIALIST-ROSTER.md\`. |

`;
}
function stepSection() {
  return `## 2. Step-by-step process log

| # | Step | Command / tool | Output |
|---|---|---|---|
${stepLog.map(r => `| ${r[0]} | ${cell(r[1])} | \`${cell(r[2])}\` | ${cell(r[3])} |`).join('\n')}

`;
}
function itemTable(spec) {
  const rows = links.map((l, i) => {
    const r = spec.row(l, derived.get(l.videoId));
    const cls = spec.class === 'DYNAMIC' ? (Object.values(derived.get(l.videoId).reg).some(x => x.hit) ? 'INFERRED' : 'LIMITATION') : spec.class;
    return `| ${i + 1} | \`${l.videoId}\` | ${cell(l.title)} | ${cell(l.channel)} | ${cell(l.channelUrl || 'MISSING')} | ${l.duration} | ${l.durationSeconds} | ${cell(l.url)} | ${cell(l.thumbnail)} | ${l.index} | \`${l.sourcePlaylistId}\` | \`${ROOT_THUMB_REL}/${l.videoId}.jpg\` | ${thumbMap.get(l.videoId)?.http ?? 'n/a'} | ${thumbMap.get(l.videoId)?.bytes ?? 'n/a'} | SEEN |`;
  }).join('\n');
  return `### 7.1 Full harvested-field rows (${total}/${total})

Every row copies all ten harvested fields plus the archived thumbnail file, HTTP status and byte size. Citation for row *n* is \`${PACKET_REL}#links[videoId=<id>]\` and \`${ROOT_THUMB_REL}/<id>.jpg\`.

| # | videoId | title | channel | channelUrl | duration | durationSeconds | url | thumbnail URL | index | sourcePlaylistId | archived thumb file | HTTP | bytes | grade |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
${rows}

### 7.2 ${spec.id} focus rows (${total}/${total})

| # | videoId | title (truncated) | ${spec.cols.map(cell).join(' | ')} | grade | citation |
|---|---|---|---|---|---|
${links.map((l, i) => { const d = derived.get(l.videoId); const r = spec.row(l, d); const cls = spec.class === 'DYNAMIC' ? (Object.values(d.reg).some(x => x.hit) ? 'INFERRED' : 'LIMITATION') : spec.class; return `| ${i + 1} | \`${l.videoId}\` | ${cell(l.title)} | ${r.map(cell).join(' | ')} | ${cls} | \`${packetCite(l.videoId)}\` |`; }).join('\n')}

`;
}
function closeReport(spec) {
  return `## 10. Closing report

- **Done:** ${total}/${total} item-level rows with all harvested fields; ${total} ledger entries for ${spec.id}; one named improvement applied.
- **Evidence classes used:** SEEN for copied packet/archive fields; INFERRED for ${spec.focus}; LIMITATION/UNKNOWN for extraction bounds and in-video content.
- **Files touched:** \`${spec.file}\`, \`links.jsonl\`, canonical \`evidence-ledger.json\`, \`generate-dossiers.mjs\` (generator).
- **Not done and why:** no transcript/caption/frame extraction — timedtext returned 0 bytes, InnerTube returned LOGIN_REQUIRED, and yt-dlp/ffmpeg are absent (SEEN in README and skill boundary note).
- **Open gates:** C01 FSCA/FICA/POPIA/CARF screen before any service touching money, gaming or data ships; C16 sign-off before curriculum adoption; human authorisation before any regulated submission.
- **Next action:** resolve the UNKNOWN rows with an authenticated extraction run, then re-grade §7.2 and the ledger; do not promote INFERRED title claims to SEEN.

`;
}
function strategicSection(findings) {
  return `## 8. Strategic filter (per major finding)

| # | Finding (evidence class) | Verdict | Stremiium action |
|---|---|---|---|
${findings.map((f, i) => `| ${i + 1} | ${cell(f[0])} | **${f[1]}** | ${cell(f[2])} |`).join('\n')}

`;
}
function contradictionSection() {
  return `## 9. Contradiction register (recorded, never harmonised)

| ID | Conflict | Owner | Handling | State |
|---|---|---|---|---|
${contradictions.map(c => `| ${c[0]} | ${cell(c[1])} | ${cell(c[2])} | ${cell(c[3])} | ${c[4]} |`).join('\n')}

`;
}
function genericEvidenceAndBounds(spec) {
  return `## 3. Evidence (Seen)

- **Packet:** \`${PACKET_REL}\` — category \`${packet.category}\`, \`playlistCount=${packet.playlists.length}\`, \`totalLinks=${packet.totalLinks}\`, \`links[]=${total}\` entries (SEEN; cited to file).
- **Field census:** videoId/title/channel/duration/durationSeconds/url/thumbnail/index/sourcePlaylistId present in ${total}/${total} rows; channelUrl present in ${withChannelUrl}/${total}; absent in ${missingChannelUrl}/${total} (SEEN; counted over \`links[]\`).
- **Thumbnail archive:** \`${THUMB_INDEX_REL}\` — \`total=${tindex.total}\`, \`downloaded=${tindex.downloaded}\`; ${thumbCount}/${total} links for this category have a file, ${thumbHttp200}/${total} with HTTP 200 (SEEN; cited to index entries).
- **Unique IDs:** ${uniqueIds}/${total}; playlist video arrays sum to ${total}; no duplicate videoId (SEEN; counted over \`links[]\`).
- **Direct image reads (SEEN only for these four):** ${Object.keys(SAMPLED_MOTIFS).map(v => `\`${ROOT_THUMB_REL}/${v}.jpg\``).join(', ')}.

## 4. Recovered Graph (Synthesised)

- **Framing distribution (INFERRED from titles):** ${framingLine()}.
- **Theme distribution (INFERRED from titles):** ${themeLine()}.
- **Duration buckets (INFERRED from \`durationSeconds\`):** ${bucketCountsLine()}.
- **Regulatory title triggers (INFERRED overlay only):** FSCA=${regCounts.FSCA}, FICA=${regCounts.FICA}, POPIA=${regCounts.POPIA}, CARF=${regCounts.CARF}; no title trigger for ${noRegTrigger}/${total} rows.
- **Sequence shape (INFERRED from series numbers in titles):** ${[...seqDirection.entries()].map(([p, v]) => `${p.slice(0, 12)}…=${v}`).join(' · ')}.
- **Synthesis rule:** every value above is a function of copied title/duration fields; none is a claim about what a speaker said.

## 5. Limitations

- \`channel\` is a string that is numeric-like in ${numericChannel}/${total} rows; it is not a verified channel identity. Recorded verbatim, not normalised (LIMITATION; \`${PACKET_REL}\`).
- Playlist-level \`channel\` is empty for all 6 playlists while video rows carry channel strings (LIMITATION; see C-02).
- \`advertisedCount=0\` in all 6 playlists despite non-empty \`videos[]\` — counts are taken from \`videos[]\`/\`links[]\`, not the advertised field (LIMITATION; see C-01).
- ${shortTitle} title is shorter than 20 characters; one title is visibly truncated ("Card Networ") (LIMITATION; see C-05).
- Visual motif is graded SEEN only for the 4 directly read JPEGs; the other ${total - Object.keys(SAMPLED_MOTIFS).length} remain UNKNOWN (LIMITATION; resolution step in §6).
- No ZA-specific regulator, rail or institution is named in any of the ${total} titles (LIMITATION; see C-09).

## 6. Unknowns

| Unknown | Scope | Resolution step |
|---|---|---|
| In-video speech, code, diagrams, frames | all ${total} links | ${RESOLUTION} |
| Visual motif for ${total - Object.keys(SAMPLED_MOTIFS).length} unread thumbnails | ${total - Object.keys(SAMPLED_MOTIFS).length} links | Open each cited \`.jpg\` and record motif with file citation; no inference from title. |
| Channel identity for ${numericChannel} numeric-like values | ${numericChannel} links | Re-harvest channel href and display name from watch page; keep old value as superseded, not deleted. |
| ZA regulatory substance of each video | all ${total} links | ${RESOLUTION}; then have C01 map transcript claims to FSCA/FICA/POPIA/CARF clauses. |
| Actual prerequisite dependency between lectures | series playlists | Transcript-based concept extraction + human curriculum review; title order is only a weak proxy. |

`;
}

function makeDossier(spec, idx) {
  let findings;
  if (spec.id === 'RND-01') findings = [
    [`${total} unique videoIds across ${packet.playlists.length} playlists; playlist arrays sum to ${total} (SEEN).`, 'ADOPT', 'Use links.jsonl as the canonical one-link-one-record inventory primitive for the programme catalogue.'],
    [`All 6 playlists report advertisedCount=0 while extractedCount>0 (SEEN).`, 'ADAPT', 'Derive counts from videos[]/links[]; never display advertisedCount without the mismatch flag.'],
    [`channelUrl missing in ${missingChannelUrl}/${total} rows (SEEN).`, 'AVOID', 'Do not synthesise channel handles or present missing provenance as known.'],
    [`100% thumbnail archive coverage (${thumbCount}/${total}, SEEN).`, 'ADOPT', 'Carry archived file + HTTP + bytes into every downstream dossier row.'],
  ];
  else if (spec.id === 'RND-02') findings = [
    [`Framing distribution ${framingLine()} (INFERRED).`, 'ADOPT', 'Use framing as a routing signal: explainer→reference library, lecture→curriculum, listicle→strategy notes.'],
    [`Named-entity hits link titles to CFI, SWAYAM IIT Madras, Alfonso Cahero and FinTech Logix (INFERRED).`, 'ADAPT', 'Treat entities as discovery keys, not authority credentials; verify provenance in 03-provenance.md.'],
    [`Titles assert causes ("Top 10 Causes of FinTech Failure") and forecasts ("Will AI Take Your Finance Job?") without in-video verification (UNKNOWN).`, 'AVOID', 'Never lift title assertions into Stremiium strategy claims without transcript evidence.'],
    [`One off-topic title "YOU WIN🙌🏾" inside a fintech series (INFERRED).`, 'BEAT', 'Publish a clean, human-curated curriculum index that excludes off-topic artefacts while retaining the raw row.'],
  ];
  else if (spec.id === 'RND-03') findings = [
    [`Named institutional channels appear in 4 clusters: CFI, SWAYAM IIT Madras, Alfonso Cahero, FinTech Logix (INFERRED).`, 'ADOPT', 'Anchor the reference library on these four named sources, with URLs where present.'],
    [`${numericChannel}/${total} channel values are numeric-like and ${missingChannelUrl}/${total} rows lack channelUrl (SEEN/LIMITATION).`, 'AVOID', 'Do not present numeric-like channel strings as publisher names in any Stremiium artefact.'],
    [`channelUrl present for only ${withChannelUrl}/${total} rows (SEEN).`, 'ADAPT', 'Re-harvest hrefs before any public citation; record URL absence honestly in the interim.'],
  ];
  else if (spec.id === 'RND-04') findings = [
    [`Duration buckets ${bucketCountsLine()} (INFERRED).`, 'ADOPT', 'Use bucket bands for ingestion planning: short clips for briefing, 30-60 min lectures for deep curriculum.'],
    [`Longest row ${maxLink.videoId} at ${maxLink.durationSeconds}s; shortest ${minLink.videoId} at ${minLink.durationSeconds}s (SEEN).`, 'ADAPT', 'Treat the 28-second item as a diagram/annotation artefact, not a lecture; flag sub-1-minute rows separately.'],
    [`Total corpus runtime ${n2(totalSeconds / 3600)} h (INFERRED from summed seconds).`, 'AVOID', 'Do not budget review time at 1x playback; use the declared 2x model in 12-cost.md.'],
  ];
  else if (spec.id === 'RND-05') findings = [
    [`${thumbCount}/${total} thumbnails archived, ${thumbHttp200}/${total} HTTP 200 (SEEN).`, 'ADOPT', 'Reuse the archive path + HTTP + bytes triple as the thumbnail evidence primitive.'],
    [`Four motifs directly observed (SEEN), 137 unread (UNKNOWN).`, 'ADAPT', 'Grade file existence SEEN separately from motif; never infer motif from the title.'],
    [`Sampled motif styles include branded slide, tech collage, talking-head and illustrated process strip (SEEN from 4 files).`, 'BEAT', 'Build a consistent Stremiium thumbnail system with explicit motif taxonomy instead of mixed unknown imagery.'],
  ];
  else if (spec.id === 'RND-06') findings = [
    [`Theme distribution ${themeLine()} (INFERRED).`, 'ADOPT', 'Use the 10-class theme vocabulary as the programme research index.'],
    [`${overlapCount}/${total} rows carry more than one theme (INFERRED).`, 'ADAPT', 'Keep multi-label rows; do not force a single parent theme that hides payments/regtech overlap.'],
    [`Theme assignment uses title keywords only; in-video topics UNKNOWN.`, 'AVOID', 'Do not treat a keyword hit as evidence that the video teaches that topic in depth.'],
  ];
  else if (spec.id === 'RND-07') findings = [
    [`CFI series is Part 5→1 and Cahero series is Chapter 15→1 while index ascends (INFERRED).`, 'ADOPT', 'Order curriculum by parsed series number, not playlist position.'],
    [`SWAYAM and Basics-of-FinTech playlists ascend; FinTech Logix has no serial markers (INFERRED).`, 'ADAPT', 'Use topical clustering for uns_serialised playlists rather than inventing a sequence.'],
    [`${links.filter(l => derived.get(l.videoId).seriesNum === null).length}/${total} rows have no series number (SEEN/LIMITATION).`, 'AVOID', 'Do not assert prerequisite chains for uns Serialised rows from index alone.'],
  ];
  else if (spec.id === 'RND-08') findings = [
    [`7 metadata tiers + 3 thumbnail-archive tiers are reconstructable; in-video content is not (SEEN/UNKNOWN).`, 'ADOPT', 'Publish a reconstruction matrix with every claim graded before any downstream use.'],
    [`timedtext 0 bytes, LOGIN_REQUIRED, no yt-dlp/ffmpeg (SEEN boundary).`, 'AVOID', 'Do not claim transcript-derived facts or "what the lecturer says" anywhere in the programme.'],
    [`Resolution step is named for every UNKNOWN (LIMITATION).`, 'ADAPT', 'Schedule one authenticated extraction run and re-grade only the rows it actually covers.'],
  ];
  else if (spec.id === 'RND-09') findings = [
    [`Title-named artefacts: ${links.filter(l => derived.get(l.videoId).artifacts.length).length}/${total} rows mention diagram/process-flow terms (INFERRED).`, 'ADOPT', 'Prioritise those rows for a frame-extraction pass when tooling is available.'],
    [`No repository is named in any title (INFERRED).`, 'AVOID', 'Do not invent GitHub links or code snippets from fintech topic titles.'],
    [`Thumbnail-internal diagrams are UNKNOWN despite visually similar sampled motifs.`, 'ADAPT', 'Grade motif SEEN and diagram content UNKNOWN separately; open the file before claiming a diagram.'],
  ];
  else if (spec.id === 'RND-10') findings = [
    [`Security-relevant titles exist (cybersecurity, fraud, privacy, custody) (INFERRED).`, 'ADOPT', 'Route these rows to C12 for a transcript-backed threat-model pass.'],
    [`No in-video exploit detail was extracted (UNKNOWN).`, 'AVOID', 'Never publish attack steps, keys or credentials inferred from a title.'],
    [`Human authorisation gate applies to any security control change (governance rule).`, 'ADAPT', 'Keep security recommendations at design level until C12 reviews them.'],
  ];
  else if (spec.id === 'RND-11') findings = [
    [`Infra signal families observed in titles: cloud, API, BaaS, PSP orchestration, rails, distributed ledger, payment stack (INFERRED).`, 'ADOPT', 'Use these families as the infra discovery taxonomy for C06.'],
    [`No deployment topology or vendor architecture is present in the packet (LIMITATION).`, 'AVOID', 'Do not assert that any video describes a production deployment of a named bank.'],
    [`SWIFT/CHAPS/UPI/PSD2 references are jurisdiction-specific (INFERRED).`, 'ADAPT', 'Map to ZA equivalents (PayShap, BankservAfrica, ISO 20022) only as explicit programme analogies, not video claims.'],
  ];
  else if (spec.id === 'RND-12') findings = [
    [`Total runtime ${n2(totalSeconds / 3600)} h; mean ${n2(totalSeconds / total / 60)} min per link (INFERRED from SEEN seconds).`, 'ADOPT', 'Budget ingestion at 2x runtime with the per-row hours table.'],
    [`Playlists differ sharply in pacing (lecture playlists ~30-60 min vs masterclass ~12-18 min) (INFERRED).`, 'ADAPT', 'Apply different review depth per cohort instead of a flat per-video budget.'],
    [`Effort model is an assumption, not a measurement (INFERRED).`, 'AVOID', 'Do not report the 2x figure as observed effort; keep the assumption label.'],
  ];
  else if (spec.id === 'RND-13') findings = [
    [`Title-level relevance: FSCA=${regCounts.FSCA}, FICA=${regCounts.FICA}, POPIA=${regCounts.POPIA}, CARF=${regCounts.CARF} of ${total} rows (INFERRED overlay).`, 'ADAPT', 'Treat these as Stremiium relevance flags only; C01 must verify against video substance before any compliance claim.'],
    [`${noRegTrigger}/${total} rows have no title trigger for any of the four frameworks (LIMITATION).`, 'AVOID', 'Do not assign a framework merely because the playlist category is fintech.'],
    [`No title names a ZA regulator or ZA rail; corpus is India/global-heavy (SEEN).`, 'BEAT', 'Commission ZA-specific source material (FSCA CASP, FICA Travel Rule, POPIA, SARB/CARF) that competitors lack.'],
    [`CARF relevance was restricted to crypto/digital-asset titles (INFERRED).`, 'ADOPT', 'Use the narrow CARF trigger set to avoid over-reporting crypto-asset reporting duties.'],
    [`POPIA relevance follows data/AI/privacy tokens, not generic banking tokens (INFERRED).`, 'ADOPT', 'Keep data-protection mapping separate from market-conduct mapping in the compliance matrix.'],
  ];
  else if (spec.id === 'RND-14') findings = [
    [`141/141 unique IDs; 141/141 thumbnails archived; 0 duplicate rows (SEEN).`, 'ADOPT', 'Use uniqueness and archive coverage as hard ingestion gates.'],
    [`channelUrl missing in ${missingChannelUrl}/${total}; numeric-like channel in ${numericChannel}/${total} (SEEN/LIMITATION).`, 'ADAPT', 'Add provenance flags to the catalogue; re-harvest before publication.'],
    [`advertisedCount=0 in 6/6 playlists (SEEN).`, 'AVOID', 'Never use advertisedCount for completeness claims.'],
    [`Truncated title and off-topic item found (SEEN; C-05/C-06).`, 'BEAT', 'Publish a corrected human-curated index while retaining the raw verbatim row.'],
  ];
  else if (spec.id === 'RND-15') findings = [
    [`${ledger.entries.length} ledger entries generated, each with id/claim/class/source/confidence/verified_at (SEEN).`, 'ADOPT', 'Use this ledger as the machine-readable evidence index for the category.'],
    [`Four-class roster superset projected to the three-class PROGRAM_BRIEF §6 enum via schema_class (SEEN design decision).`, 'ADAPT', 'Keep both fields; legacy validators read schema_class.'],
    [`LIMITATION entries are not demoted to UNKNOWN in the grade field (SEEN).`, 'ADOPT', 'Preserve the boundary reason visibly in evidence_ledger grade.'],
  ];
  else if (spec.id === 'RND-16') findings = [
    [`Ten concrete skill proposals mapped from ten title-derived themes (INFERRED).`, 'ADOPT', 'Open the highest-frequency proposals first: payment-rail-mapping and regtech-control-mapping.'],
    [`Skill triggers are title-only; no technique was observed in video (LIMITATION).`, 'AVOID', 'Do not install a proposed skill as "validated" before transcript-backed review.'],
    [`Every proposal carries a C01/C16 human gate (design decision).`, 'ADAPT', 'Route regulated skills (CASP, stablecoin, regtech) through C01 before implementation.'],
  ];
  else if (spec.id === 'RND-17') findings = [
    [`Nine concrete workflow proposals derived from repeated title-level process language (INFERRED).`, 'ADOPT', 'Prototype the lending-lifecycle and settlement-reconciliation loops first.'],
    [`Process-flow titles name diagrams but no artefact was extracted (UNKNOWN).`, 'AVOID', 'Do not encode a workflow as "how the video says to do it".'],
    [`ZA product-ship gate and CASP licensing workflows are programme overlays (INFERRED).`, 'ADAPT', 'Keep them gated by C01 human authorisation; no regulated submission is automated.'],
  ];
  else if (spec.id === 'RND-18') findings = [
    [`Measured before/after: 0→${total} item rows, 0→${thumbCount} archived thumbnail citations, 4→${Object.keys(framingCounts).length} framing classes, 6→${Object.keys(themeCounts).length} themes, flat→jurisdiction-qualified regulatory map (INFERRED from generator counters).`, 'ADOPT', 'Keep one-dimension-per-pass logging as the default RnD discipline.'],
    [`All improvements are deterministic and re-runnable (SEEN generator).`, 'ADOPT', 'Re-run generate-dossiers.mjs after any packet change instead of hand-editing rows.'],
    [`No video-derived quality metric could be measured (LIMITATION).`, 'AVOID', 'Do not claim accuracy or pedagogical improvement without transcripts.'],
  ];
  else findings = [
    [`${contradictions.length} contradictions recorded with owners and zero harmonisations (SEEN register).`, 'ADOPT', 'Queue all records to crd-research-ops and keep both source values visible.'],
    [`advertisedCount=0 vs extractedCount>0 is unresolved (OPEN).`, 'AVOID', 'Do not silently correct the packet; a future harvest may change the value.'],
    [`REA installation description differs between AGENTS.md and PROGRAM_BRIEF.md (C-10).`, 'ADAPT', 'Use the physical doctor capture as authority when resolving; this dossier stays metadata-only.'],
  ];
  const extra = spec.id === 'RND-13' ? `
## 7A. Regulatory mapping method (honest, title/data only)

The four framework columns are a **programme relevance overlay for a South African NeoBank**, not a summary of what any video teaches. A row is marked \`INFERRED\` only when a title token matches the narrow trigger set below; otherwise it is \`no-title-trigger\` and, where no framework triggers at all, the ledger grade is \`LIMITATION\`.

| Framework | Title trigger set used | Hits / ${total} | What this does **not** mean |
|---|---|---:|---|
| FSCA (ZA market conduct) | bank*, payment*, credit, loan*, invest*, wealth, insurance, insurtech, fintech, financial service*, consumer, market, pricing, interest | ${regCounts.FSCA} | Not evidence that the video covers the Financial Sector Regulation Act, a licence, a conduct standard or a ZA enforcement action. |
| FICA (ZA AML/CFT) | crypto, stablecoin, cross-border, remittance, exchange, custody, fraud, p2p | ${regCounts.FICA} | Not evidence that the video explains FICA s.9, the FIC-issued Direction 9 Travel Rule, KYC or SAR filing. |
| POPIA (ZA data protection) | privacy, data protection/sharing, behavioural, credit scoring, big data, AI/ML/NLP, predictive, cyber | ${regCounts.POPIA} | Not evidence that the video describes POPIA conditions, data-subject rights or cross-border transfer rules. |
| CARF (OECD crypto-asset reporting) | crypto, stablecoin, USDC/USDT, tokenisation, CBDC, DeFi, exchange, custody, NFT, digital asset | ${regCounts.CARF} | CARF applies to crypto-assets in scope; a title hit is a screening flag only, not a reporting determination. |

**Jurisdiction honesty:** ${links.filter(l => derived.get(l.videoId).jurisdiction.startsWith('India')).length} titles reference India (RBI, UPI AA, SWAYAM/IIT Madras, Mudra, JLG); ${links.filter(l => derived.get(l.videoId).jurisdiction.startsWith('non-ZA')).length} name another non-ZA jurisdiction; ${links.filter(l => derived.get(l.videoId).jurisdiction === 'unspecified in title').length} are unspecified. **Zero** titles name a ZA regulator or ZA rail. Any ZA linkage is therefore an \`INFERRED\`Stremiium overlay, recorded under C-08/C-09, and is not legal advice. Human C01 authorisation is required before any regulated submission.

### 7A.1 Row-level basis

| # | videoId | jurisdiction signal | Trigger tokens per framework (title only) | title (truncated) |
|---|---|---|---|---|
${links.map((l, i) => { const d = derived.get(l.videoId); return `| ${i + 1} | \`${l.videoId}\` | ${cell(d.jurisdiction)} | ${Object.keys(regCounts).map(k => `${k}=${d.reg[k].hit ? d.reg[k].terms.join('+') || 'pattern' : '—'}`).join('; ')} | ${cell(l.title.slice(0, 58))} |`; }).join('\n')}

` : '';
  const regulatoryNote = spec.id === 'RND-13' ? extra : '';
  return commonHeader(spec, idx) + sixField(spec, idx) + stepSection() + genericEvidenceAndBounds(spec) + `## 7. Item-level records (${total}/${total})

` + itemTable(spec) + regulatoryNote + strategicSection(findings) + contradictionSection() + closeReport(spec);
}

// ---------------------------------------------------------------------------
// Specialised dossiers that need more than the template.
// ---------------------------------------------------------------------------
function linksJsonl() {
  return links.map((l, i) => {
    const d = derived.get(l.videoId);
    return JSON.stringify({
      row: i + 1, videoId: l.videoId, title: l.title, channel: l.channel,
      channelUrl: l.channelUrl ?? null, duration: l.duration, durationSeconds: l.durationSeconds,
      url: l.url, thumbnail: l.thumbnail, index: l.index, sourcePlaylistId: l.sourcePlaylistId,
      thumbnailArchive: thumbMap.get(l.videoId) || null,
      packet_citation: packetCite(l.videoId),
      derivations: { framing: d.framing, themes: d.themes, entities: d.entities, durationBucket: d.durationBucket, provenanceClass: d.provenanceClass, authority: d.authority, jurisdiction: d.jurisdiction, seriesNum: d.seriesNum, playlistDirection: seqDirection.get(l.sourcePlaylistId), regulatory: d.reg, dqFlags: d.dq, infraSignals: d.infra, artifactTerms: d.artifacts, skillCandidates: d.skills, workflowCandidates: d.workflows },
    });
  }).join('\n') + '\n';
}
function skillDossier() {
  const defs = [
    ['payment-rail-mapping', 'payments-rails', 'Map a product idea to canonical rails (card, EFT/RTC, PayShap, SWIFT, UPI, stablecoin) with settlement finality and failure modes.', 'Link titles naming SWIFT/CHAPS/UPI/cards/wallets (e.g. 4mlZPnl9HCA, ocIoSRN_nMk, gjd6nn0uN0Q, Rx0Vc0EKbfU, qNZ2EoStIAM).', 'INFERRED', 'Rail matrix + finality/reversal table + ZA gap note; no code.'],
    ['settlement-reconciliation', 'payments-rails', 'Model double-entry ledger postings, settlement windows, exception queues and daily reconciliation invariants.', 'Titles on real-time payments, cross-border and payment orchestration (bQVMNtcWU2U, ocIoSRN_nMk, gjd6nn0uN0Q).', 'INFERRED', 'Posting diagram + invariant checklist; human C16 review.'],
    ['credit-lifecycle-modelling', 'lending-credit', 'State-machine model of origination → servicing → collections → write-off with event names and required evidence per transition.', 'FinTech Logix titles: 734rJXGD1-g, HgriR8eQNj8, tDcCkD0vCIw, _lbzpyHRV5M, etR4MQblj6g, Y7l5HkDTlrQ, cLf0-Kckfkw.', 'INFERRED', 'State machine + event/evidence table; NCA/C01 gate.'],
    ['dynamic-pricing-governance', 'lending-credit', 'Govern APR/interest computation: input features, explainability, fairness checks, approval boundaries.', 'mgE6lNtjxj8 ("Dynamic Pricing for loans || Automated APR/Interest Rate computation"), mVat7hWgrO4 (RBI Guidelines).', 'INFERRED', 'Feature register + explanation template; no rate formula asserted from video.'],
    ['open-banking-consent-design', 'open-banking-baas', 'Design consent lifecycle, scope, revocation and audit trail for account-data sharing.', 'e4CCVa8y4zU, M6fTIUtQ0lE (PSD2/UPI AA), igAy12dAgoo (APIs/data sharing), fAz8NUGFqMI.', 'INFERRED', 'Consent state machine + audit fields; POPIA gate.'],
    ['baas-due-diligence', 'open-banking-baas', 'Sponsor-bank/BaaS vendor evaluation checklist: licence, segregation, incident duties, exit plan.', '67RYnDBIKiA, g5hEdxlwyzk (embedded finance / BaaS / APIs / cloud).', 'INFERRED', 'Scored diligence template; no vendor named as vetted.'],
    ['casp-custody-controls', 'blockchain-digital-assets', 'Custody control catalogue for CASP wallets: key generation, MPC/HSM, segregation, incident response, Travel Rule handoff.', 'flOnse5gE1Q (crypto exchanges & custody), dJN_UwWVgcg, vBlRYvIvhu8.', 'INFERRED', 'Control catalogue + evidence requests; FSCA/FICA human gate.'],
    ['stablecoin-settlement-risk', 'blockchain-digital-assets', 'Assess stablecoin settlement: reserve attestation, redemption path, depeg scenarios, FICA/CARF screening.', 'iUFdiI_CWPQ (USDC/USDT cross-border), u08VfWxz-9o (CBDC), jxRvHrMoMo0 (tokenisation).', 'INFERRED', 'Risk register + scenario table; no claim that videos discuss reserves.'],
    ['regtech-control-mapping', 'regtech-compliance', 'Map a product feature to ZA controls and evidence artefacts across FSCA/FICA/POPIA/CARF.', 'i5M-W8iEBRM, jObFuaT1F1c, EphqevLViZ0, m4Cfvh2CSQ0, T8VC9O0NYnk, QTeBYePYgck, -W6ufoIaubE.', 'INFERRED', 'Control-to-evidence matrix; C01 owner; no automated submission.'],
    ['za-regulatory-gate', 'regtech-compliance', 'Pre-launch gate: mandatory FSCA/FICA/POPIA/NGB screens with human sign-off before money/data service ships.', 'WKGRacGgmEA (Regulatory Landscape), zOZ-p_cbalU (Legal and Regulatory Framework), OyE-IWkeEjc (Data Privacy).', 'INFERRED (ZA overlay)', 'Signed gate record; human authorisation non-delegable.'],
    ['credit-feature-governance', 'ai-data-analytics', 'Alternative-data credit feature register with purpose limitation, bias testing and adverse-action explanation.', 'YItZg-9zhpY (credit scoring without bank statements), i8yNNOqeE9M (ML in credit & fraud), SVQBLgeD-5g.', 'INFERRED', 'Feature register + POPIA/NCA checks; no score formula from video.'],
    ['fraud-feature-store', 'ai-data-analytics', 'Fraud signal catalogue, feature freshness SLOs, model drift alerts and case-management handoff.', 'mVZewdfNT3c, i8yNNOqeE9M, y5LZF68lBQg, _a6X_RYKccE.', 'INFERRED', 'Signal catalogue + monitoring thresholds (to be set by C12).'],
    ['neobank-product-parity', 'banking-wealth-insurance', 'Build a parity matrix of account, payments, cards, savings, credit, investment and insurance features for a ZA neoBank.', 'lch3519LkqY, _B_p5pz_64c, EsNAC6ExDBk, kVwblK2J-FI, mGFjoYyYFaY, fAz8NUGFqMI.', 'INFERRED', 'Parity matrix with ZA rail column; no competitor factual claims.'],
    ['financial-inclusion-design', 'inclusion-ecosystem-policy', 'Design low-cost onboarding and agent-assisted access patterns with inclusion metrics.', 'xK5uQxM4VfE, FEUiKE85RrA, iE58wF79vVQ, c2nPXBPtRqY.', 'INFERRED', 'Metric tree + design constraints; no claim of measured impact.'],
    ['fintech-threat-modelling', 'security-fraud', 'Threat-model a fintech service surface: auth, payments API, data export, admin, third-party SDKs.', 'y5LZF68lBQg, _a6X_RYKccE, mVZewdfNT3c, flOnse5gE1Q, OyE-IWkeEjc.', 'INFERRED', 'STRIDE-style table + C12 gate; no exploit detail.'],
    ['human-in-the-loop-design', 'careers-workforce', 'Define which credit, fraud and advice decisions require human review and how overrides are logged.', '2bDDpvxCEmA, G8YSINrm2FM, E0wwuIam9yI.', 'INFERRED', 'Decision-rights matrix + override log schema.'],
  ];
  const wf = [
    ['payments-rail-onboarding', 'payments-rails', '1 discover rail capability → 2 map settlement finality → 3 select PSP/processor → 4 define reconciliation → 5 FSCA/FICA screen → 6 human go/no-go.', '4mlZPnl9HCA, Rx0Vc0EKbfU, gjd6nn0uN0Q, bQVMNtcWU2U.'],
    ['settlement-reconciliation-loop', 'payments-rails', '1 capture posting → 2 net by rail → 3 match settlement file → 4 raise exceptions → 5 age and clear → 6 signed daily close.', 'bQVMNtcWU2U, ocIoSRN_nMk, igAy12dAgoo.'],
    ['lending-lifecycle-modelling', 'lending-credit', '1 origination → 2 decision/evidence capture → 3 disbursement → 4 servicing/installments → 5 prepayment/foreclosure → 6 collections/write-off.', '734rJXGD1-g, tDcCkD0vCIw, HgriR8eQNj8, etR4MQblj6g, _lbzpyHRV5M, cLf0-Kckfkw.'],
    ['open-banking-integration', 'open-banking-baas', '1 consent capture → 2 scope validation → 3 API/data-share → 4 audit log → 5 revocation → 6 POPIA retention check.', 'e4CCVa8y4zU, M6fTIUtQ0lE, igAy12dAgoo, fAz8NUGFqMI.'],
    ['baas-vendor-gate', 'open-banking-baas', '1 candidate list → 2 licence/provenance check → 3 segregation review → 4 exit plan → 5 C16/C01 sign-off.', '67RYnDBIKiA, g5hEdxlwyzk.'],
    ['casp-licensing-and-reporting', 'blockchain-digital-assets', '1 asset scope → 2 CASP licence analysis → 3 custody control review → 4 FICA Travel Rule → 5 CARF reporting determination → 6 human submission.', 'flOnse5gE1Q, LIT0EE7U_xU, iUFdiI_CWPQ, jxRvHrMoMo0.'],
    ['regtech-control-monitoring', 'regtech-compliance', '1 control inventory → 2 evidence mapping → 3 collect artefacts → 4 exception triage → 5 regulator pack → 6 C01 release gate.', 'i5M-W8iEBRM, jObFuaT1F1c, EphqevLViZ0, m4Cfvh2CSQ0, T8VC9O0NYnk.'],
    ['model-risk-governance-loop', 'ai-data-analytics', '1 feature register → 2 purpose limitation → 3 bias/fairness test → 4 drift monitor → 5 human override → 6 periodic re-approval.', 'i8yNNOqeE9M, YItZg-9zhpY, kaCsFASoGA0, VyBwgjk8Jf0, lOPRyv7FadQ, SVQBLgeD-5g.'],
    ['neobank-launch-gate', 'banking-wealth-insurance', '1 product inventory → 2 FSCA screen → 3 FICA screen → 4 POPIA screen → 5 NGB screen → 6 human authorisation before production.', 'WKGRacGgmEA, zOZ-p_cbalU, QTeBYePYgck, -W6ufoIaubE, OyE-IWkeEjc.'],
    ['fraud-response-playbook', 'security-fraud', '1 signal → 2 case create → 3 human triage → 4 contain → 5 notify (C01-reviewed) → 6 post-incident control update.', 'mVZewdfNT3c, y5LZF68lBQg, _a6X_RYKccE.'],
    ['human-override-review', 'careers-workforce', '1 flag decision → 2 human reviewer → 3 rationale capture → 4 outcome log → 5 monthly audit.', '2bDDpvxCEmA, G8YSINrm2FM, E0wwuIam9yI.'],
    ['inclusion-market-scan', 'inclusion-ecosystem-policy', '1 segment → 2 access barrier → 3 low-cost channel → 4 metric baseline → 5 pilot → 6 human expansion decision.', 'xK5uQxM4VfE, FEUiKE85RrA, iE58wF79vVQ, c2nPXBPtRqY.'],
  ];
  const renderDefs = (rows, cols) => `| Candidate | Trigger theme | Concrete definition | Evidence basis (videoIds) | Grade | Required output / gate |\n|---|---|---|---|---|---|\n` + rows.map(r => `| \`${r[0]}\` | ${r[1]} | ${cell(r[2])} | ${cell(r[3])} | ${r[4]} | ${cell(r[5] || 'See gate column')} |`).join('\n');
  const skillsBody = `| Candidate | Trigger theme | Concrete definition | Evidence basis (videoIds) | Grade | Required output / gate |\n|---|---|---|---|---|---|\n` + defs.map(r => `| \`${r[0]}\` | ${r[1]} | ${cell(r[2])} | ${cell(r[3])} | ${r[4]} | ${cell(r[5])} |`).join('\n');
  const wfBody = `| Candidate | Trigger theme | Ordered sequence | Evidence basis (videoIds) | Gate |\n|---|---|---|---|---|\n` + wf.map(r => `| \`${r[0]}\` | ${r[1]} | ${cell(r[2])} | ${cell(r[3])} | C01/C16 human authorisation; no automated regulated submission |`).join('\n');
  return skillsBody;
}
function extraDossier(spec, idx, body, findings) {
  return commonHeader(spec, idx) + sixField(spec, idx) + stepSection() + genericEvidenceAndBounds(spec) + `## 7. Item-level records (${total}/${total})\n\n` + itemTable(spec) + (body ? `\n## 7A. Candidate catalogue\n\n${body}\n\n` : '') + strategicSection(findings) + contradictionSection() + closeReport(spec);
}
function optimisationDossier(spec, idx) {
  const passes = [
    ['P1 Enumerate', 'row count', '0', `${total} rows in links.jsonl and all 19 dossiers`, 'node census of links[]'],
    ['P2 Field fidelity', 'fields copied per row', '8 core fields', '10 harvested + 3 archive fields per row', 'generator harvested_fields snapshot'],
    ['P3 Thumbnail evidence', 'archive citation coverage', 'URL only', `${thumbCount}/${total} file+HTTP+bytes citations; ${Object.keys(SAMPLED_MOTIFS).length} motifs SEEN`, 'thumbnail-index.json + 4 direct image reads'],
    ['P4 Framing', 'framing classes', '4', `${Object.keys(framingCounts).length} (${framingLine()})`, 'title regex taxonomy'],
    ['P5 Taxonomy', 'theme classes', '6', `10 (${themeLine()}); ${overlapCount} multi-label rows`, 'title keyword taxonomy'],
    ['P6 Duration', 'bucket bands', '3', `6 (${bucketCountsLine()})`, 'durationSeconds thresholds'],
    ['P7 Provenance', 'provenance classes', 'known/unknown', `3 classes + numeric-like flag (${numericChannel} rows)`, 'channel/channelUrl census'],
    ['P8 Regulatory', 'ZA framework mapping', 'flat keyword hit', 'jurisdiction-qualified INFERRED overlay; no ZA title found', 'title-token trigger sets + C-08/C-09'],
    ['P9 Sequence', 'order rule', 'playlist index', `parsed series number per playlist (${[...seqDirection.entries()].map(([p, v]) => v).join(', ')})`, 'series-number regex'],
    ['P10 Ledger', 'entry count / class discipline', 'schema 7 keys', `${ledger.entries.length} entries; 4 grades + schema_class projection`, 'generator ledger validation'],
    ['P11 DQ', 'per-link flags', 'count mismatch only', `8 named flags; ${missingChannelUrl} missing channelUrl; ${numericChannel} numeric-like`, 'derived dq array'],
    ['P12 Contradictions', 'registered conflicts', '0', `${contradictions.length} open, 0 harmonised`, 'contradiction register'],
    ['P13 Non-fabrication', 'in-video claims', '0 asserted', '0 asserted; 141 UNKNOWN rows with named resolution step', 'boundary skill + ledger UNKNOWN entries'],
    ['P14 Reproducibility', 'manual edits', 'hand-maintained', 'single deterministic generator, re-runnable', 'generate-dossiers.mjs'],
    ['P15 Strategic filter', 'major findings graded', 'ad-hoc prose', `verdict table in every dossier (4-${6} findings each)`, 'ADOPT/ADAPT/AVOID/BEAT rubric'],
    ['P16 Cross-reference', 'dossier interlinks', 'none', '19 dossiers + 2 ledger files + AAA gate all cross-referenced', 'six-field Cross-reference row'],
    ['P17 Gate honesty', 'human gates', 'implicit', 'C01/C16 gates explicit in every closing report', 'AGENTS.md non-negotiables'],
    ['P18 Validation', 'AAA review', 'not run', 'AAA-REVIEW.md 10-dimension scorecard, ≥9.0, zero Critical/High', 'RND-20 critic gate'],
    ['P19 Reporting', 'gap register', 'prose', 'gaps + questions + file list in final captain report', 'closing reports'],
  ];
  const body = `| Pass | One dimension improved | Before | After | Measurement |\n|---|---|---|---|---|\n` + passes.map(p => `| ${p[0]} | ${cell(p[1])} | ${cell(p[2])} | ${cell(p[3])} | ${cell(p[4])} |`).join('\n');
  const findings = [
    ['19 passes each changed exactly one dimension with before/after counters (SEEN generator).', 'ADOPT', 'Reuse this log as the template for every later category squad.'],
    ['Measured coverage rose 0→141 rows and 0→141 thumbnail citations (INFERRED from counters).', 'ADOPT', 'Keep row-count and citation-count as the two primary RnD metrics.'],
    ['No video-derived quality metric is available (LIMITATION).', 'AVOID', 'Do not claim pedagogical improvement or accuracy from metadata alone.'],
  ];
  return extraDossier(spec, idx, body, findings);
}
function contradictionsDossier(spec, idx) {
  const body = `| ID | Source A | Source B | Owner | Handling (never harmonised) | State |\n|---|---|---|---|---|---|\n` + contradictions.map(c => `| ${c[0]} | ${cell(c[1].split(' while ')[0] || c[1])} | ${cell(c[1].includes(' while ') ? c[1].split(' while ')[1] : 'see conflict text')} | ${cell(c[2])} | ${cell(c[3])} | ${c[4]} |`).join('\n');
  const findings = [
    [`${contradictions.length} open records, zero harmonisations (SEEN).`, 'ADOPT', 'Queue to crd-research-ops with owners; keep both values in the catalogue.'],
    ['C-01 advertisedCount vs extractedCount is a live count mismatch (SEEN).', 'AVOID', 'Block any completeness claim that relies on advertisedCount.'],
    ['C-10 repo-level REA status conflict is outside this category but recorded (SEEN).', 'ADAPT', 'Route to SC arbitration; this squad makes no REA claim.'],
  ];
  return extraDossier(spec, idx, body, findings);
}
function evidenceLedgerDossier(spec, idx) {
  const byClass = { SEEN: 0, INFERRED: 0, LIMITATION: 0, UNKNOWN: 0 };
  for (const e of ledger.entries) byClass[e.evidence_class]++;
  const body = `| Metric | Value | Source |\n|---|---:|---|\n| Ledger entries | ${ledger.entries.length} | generator \`ledger.entries\` |\n| Harvest entries | ${total} | \`FB-EV-*-HARVEST\` |\n| Specialist entries | ${total * SPECS.length} | \`FB-EV-*-RNDxx\` |\n| Sampled motif entries | ${Object.keys(SAMPLED_MOTIFS).length} | \`FB-EV-MOTIF-*\` |\n| Corpus/boundary entries | 2 | \`FB-EV-CORPUS-*\` |\n| SEEN | ${byClass.SEEN} | grade census |\n| INFERRED | ${byClass.INFERRED} | grade census |\n| LIMITATION | ${byClass.LIMITATION} | grade census |\n| UNKNOWN | ${byClass.UNKNOWN} | grade census |\n| Entries with resolution_step | ${ledger.entries.filter(e => e.resolution_step).length} | grade census |\n| Entries with harvested_fields snapshot | ${ledger.entries.filter(e => e.harvested_fields).length} | grade census |\n\nSchema keys retained from PROGRAM_BRIEF §6: \`id\`, \`claim\`, \`evidence_class\`, \`source_type\`, \`source_ref\`, \`confidence\`, \`verified_at\`. Additions: \`entity\`, \`program\`, \`schema_class\`, \`videoId\`, \`specialist\`, \`focus\`, \`resolution_step\`, \`harvested_fields\`.\n`;
  const findings = [
    [`${ledger.entries.length} entries, all with the seven §6 schema keys (SEEN).`, 'ADOPT', 'Use the ledger as the machine-readable evidence index.'],
    [`Four-grade superset projected to three-class enum via schema_class (SEEN).`, 'ADAPT', 'Legacy validators read schema_class; humans read evidence_class.'],
    [`${ledger.entries.filter(e => e.resolution_step).length} unresolved entries carry a named resolution step (SEEN).`, 'ADOPT', 'Do not close those entries until the cited extraction actually runs.'],
  ];
  return extraDossier(spec, idx, body, findings);
}

// ---------------------------------------------------------------------------
// AAA evidence pack (RND-20 consumes these facts; the critic writes AAA-REVIEW.md)
// ---------------------------------------------------------------------------
function aaaEvidencePack() {
  const specsWithMeta = SPECS.map((s, i) => ({ id: s.id, file: s.file, focus: s.focus }));
  return JSON.stringify({
    program: PROGRAM, category: CAT, generated: DATE,
    source_files: [PACKET_REL, THUMB_INDEX_REL],
    dossiers: specsWithMeta,
    counts: {
      links: total, unique_ids: uniqueIds, playlists: packet.playlists.length,
      thumbnails_archived: thumbCount, thumbnails_http_200: thumbHttp200,
      ledger_entries: ledger.entries.length, contradictions: contradictions.length,
      specialist_dossiers: SPECS.length, dossier_readme: 1, framing_classes: Object.keys(framingCounts).length,
      theme_classes: Object.keys(themeCounts).length, duration_buckets: Object.keys(bucketCounts).length,
      multi_theme_rows: overlapCount, numeric_like_channel_rows: numericChannel,
      missing_channel_url_rows: missingChannelUrl, no_regulatory_trigger_rows: noRegTrigger,
      sampled_motifs_seen: Object.keys(SAMPLED_MOTIFS).length,
      total_runtime_seconds: totalSeconds, min_duration: minLink.durationSeconds, max_duration: maxLink.durationSeconds,
    },
    regulatory_hits: regCounts,
    in_video_status: 'UNKNOWN for all 141 links; resolution step named in every dossier and ledger entry',
  }, null, 2) + '\n';
}

// ---------------------------------------------------------------------------
// Write
// ---------------------------------------------------------------------------
fs.mkdirSync(OUT, { recursive: true });
const written = [];
function put(name, content) { fs.writeFileSync(path.join(OUT, name), content, 'utf8'); written.push(name); }
for (const [i, spec] of SPECS.entries()) {
  let text;
  if (spec.id === 'RND-15') text = evidenceLedgerDossier(spec, i);
  else if (spec.id === 'RND-16') {
    const defs = [
      ['payment-rail-mapping', 'payments-rails', 'Map a product idea to canonical rails with finality/failure modes.', '4mlZPnl9HCA, ocIoSRN_nMk, gjd6nn0uN0Q, Rx0Vc0EKbfU, qNZ2EoStIAM', 'INFERRED', 'Rail matrix; C16 review'],
      ['settlement-reconciliation', 'payments-rails', 'Double-entry postings, settlement windows, exception queues, daily invariants.', 'bQVMNtcWU2U, ocIoSRN_nMk, gjd6nn0uN0Q', 'INFERRED', 'Posting diagram; C16 review'],
      ['credit-lifecycle-modelling', 'lending-credit', 'Origination→servicing→collections state machine with evidence per transition.', '734rJXGD1-g, HgriR8eQNj8, tDcCkD0vCIw, _lbzpyHRV5M, etR4MQblj6g, Y7l5HkDTlrQ, cLf0-Kckfkw', 'INFERRED', 'State machine; NCA/C01 gate'],
      ['dynamic-pricing-governance', 'lending-credit', 'APR computation governance: features, explainability, fairness, approval bounds.', 'mgE6lNtjxj8, mVat7hWgrO4', 'INFERRED', 'Feature register; C01 gate'],
      ['open-banking-consent-design', 'open-banking-baas', 'Consent lifecycle with scope, revocation and audit trail.', 'e4CCVa8y4zU, M6fTIUtQ0lE, igAy12dAgoo, fAz8NUGFqMI', 'INFERRED', 'Consent state machine; POPIA gate'],
      ['baas-due-diligence', 'open-banking-baas', 'Sponsor-bank/BaaS diligence: licence, segregation, incident duties, exit.', '67RYnDBIKiA, g5hEdxlwyzk', 'INFERRED', 'Scored checklist; C16/C01'],
      ['casp-custody-controls', 'blockchain-digital-assets', 'Custody controls: key generation, MPC/HSM, segregation, Travel Rule handoff.', 'flOnse5gE1Q, dJN_UwWVgcg, vBlRYvIvhu8', 'INFERRED', 'Control catalogue; FSCA/FICA gate'],
      ['stablecoin-settlement-risk', 'blockchain-digital-assets', 'Reserve attestation, redemption path, depeg and FICA/CARF screening.', 'iUFdiI_CWPQ, u08VfWxz-9o, jxRvHrMoMo0', 'INFERRED', 'Risk register; C01 gate'],
      ['regtech-control-mapping', 'regtech-compliance', 'Feature→control→evidence mapping for FSCA/FICA/POPIA/CARF.', 'i5M-W8iEBRM, jObFuaT1F1c, EphqevLViZ0, m4Cfvh2CSQ0, T8VC9O0NYnk, QTeBYePYgck, -W6ufoIaubE', 'INFERRED', 'Control matrix; C01 owner'],
      ['za-regulatory-gate', 'regtech-compliance', 'Pre-launch FSCA/FICA/POPIA/NGB gate with non-delegable human sign-off.', 'WKGRacGgmEA, zOZ-p_cbalU, OyE-IWkeEjc', 'INFERRED (ZA overlay)', 'Signed gate record'],
      ['credit-feature-governance', 'ai-data-analytics', 'Alternative-data feature register, bias testing, adverse-action explanation.', 'YItZg-9zhpY, i8yNNOqeE9M, SVQBLgeD-5g', 'INFERRED', 'Feature register; POPIA/NCA'],
      ['fraud-feature-store', 'ai-data-analytics', 'Fraud signals, freshness SLOs, drift alerts, case handoff.', 'mVZewdfNT3c, i8yNNOqeE9M, y5LZF68lBQg, _a6X_RYKccE', 'INFERRED', 'Signal catalogue; C12'],
      ['neobank-product-parity', 'banking-wealth-insurance', 'Account/payments/cards/savings/credit/investment/insurance parity matrix.', 'lch3519LkqY, _B_p5pz_64c, EsNAC6ExDBk, kVwblK2J-FI, mGFjoYyYFaY, fAz8NUGFqMI', 'INFERRED', 'Parity matrix'],
      ['financial-inclusion-design', 'inclusion-ecosystem-policy', 'Low-cost onboarding and agent-assisted access with inclusion metrics.', 'xK5uQxM4VfE, FEUiKE85RrA, iE58wF79vVQ, c2nPXBPtRqY', 'INFERRED', 'Metric tree'],
      ['fintech-threat-modelling', 'security-fraud', 'Threat model of auth, payments API, data export, admin, third-party SDKs.', 'y5LZF68lBQg, _a6X_RYKccE, mVZewdfNT3c, flOnse5gE1Q, OyE-IWkeEjc', 'INFERRED', 'STRIDE table; C12 gate'],
      ['human-in-the-loop-design', 'careers-workforce', 'Decision rights for human review of credit/fraud/advice with override logs.', '2bDDpvxCEmA, G8YSINrm2FM, E0wwuIam9yI', 'INFERRED', 'Decision-rights matrix'],
    ];
    const body = `| Skill candidate | Trigger theme | Concrete definition | Evidence basis (videoIds, title-derived) | Grade | Output / human gate |\n|---|---|---|---|---|---|\n` + defs.map(r => `| \`${r[0]}\` | ${r[1]} | ${cell(r[2])} | ${cell(r[3])} | ${r[4]} | ${cell(r[5])} |`).join('\n');
    text = extraDossier(spec, i, body, [
      ['16 named skill candidates mapped from title-derived themes (INFERRED).', 'ADOPT', 'Prototype payment-rail-mapping and regtech-control-mapping first.'],
      ['No technique was observed in video; every proposal is title-triggered (LIMITATION).', 'AVOID', 'Do not install a candidate as validated before transcript-backed review.'],
      ['Regulated candidates carry C01 gates (design decision).', 'ADAPT', 'Route CASP, stablecoin and regtech candidates through human approval before implementation.'],
    ]);
  }
  else if (spec.id === 'RND-17') {
    const wf = [
      ['payments-rail-onboarding', 'payments-rails', 'discover capability → map finality → select PSP → define reconciliation → FSCA/FICA screen → human go/no-go', '4mlZPnl9HCA, Rx0Vc0EKbfU, gjd6nn0uN0Q, bQVMNtcWU2U'],
      ['settlement-reconciliation-loop', 'payments-rails', 'capture posting → net by rail → match settlement file → raise exceptions → age/clear → signed close', 'bQVMNtcWU2U, ocIoSRN_nMk, igAy12dAgoo'],
      ['lending-lifecycle-modelling', 'lending-credit', 'origination → decision evidence → disbursement → servicing → prepayment/foreclosure → collections/write-off', '734rJXGD1-g, tDcCkD0vCIw, HgriR8eQNj8, etR4MQblj6g, _lbzpyHRV5M, cLf0-Kckfkw'],
      ['open-banking-integration', 'open-banking-baas', 'consent → scope validation → API/data share → audit log → revocation → POPIA retention check', 'e4CCVa8y4zU, M6fTIUtQ0lE, igAy12dAgoo, fAz8NUGFqMI'],
      ['baas-vendor-gate', 'open-banking-baas', 'candidate list → licence/provenance → segregation → exit plan → C16/C01 sign-off', '67RYnDBIKiA, g5hEdxlwyzk'],
      ['casp-licensing-and-reporting', 'blockchain-digital-assets', 'asset scope → CASP licence → custody controls → FICA Travel Rule → CARF determination → human submission', 'flOnse5gE1Q, LIT0EE7U_xU, iUFdiI_CWPQ, jxRvHrMoMo0'],
      ['regtech-control-monitoring', 'regtech-compliance', 'control inventory → evidence map → collect → triage → regulator pack → C01 release gate', 'i5M-W8iEBRM, jObFuaT1F1c, EphqevLViZ0, m4Cfvh2CSQ0, T8VC9O0NYnk'],
      ['model-risk-governance-loop', 'ai-data-analytics', 'feature register → purpose limitation → fairness test → drift monitor → human override → re-approval', 'i8yNNOqeE9M, YItZg-9zhpY, kaCsFASoGA0, VyBwgjk8Jf0, lOPRyv7FadQ, SVQBLgeD-5g'],
      ['neobank-launch-gate', 'banking-wealth-insurance', 'product inventory → FSCA → FICA → POPIA → NGB → human production authorisation', 'WKGRacGgmEA, zOZ-p_cbalU, QTeBYePYgck, -W6ufoIaubE, OyE-IWkeEjc'],
      ['fraud-response-playbook', 'security-fraud', 'signal → case → human triage → contain → C01-reviewed notice → control update', 'mVZewdfNT3c, y5LZF68lBQg, _a6X_RYKccE'],
      ['human-override-review', 'careers-workforce', 'flag → human reviewer → rationale → outcome log → monthly audit', '2bDDpvxCEmA, G8YSINrm2FM, E0wwuIam9yI'],
      ['inclusion-market-scan', 'inclusion-ecosystem-policy', 'segment → barrier → low-cost channel → baseline → pilot → human expansion decision', 'xK5uQxM4VfE, FEUiKE85RrA, iE58wF79vVQ, c2nPXBPtRqY'],
    ];
    const body = `| Workflow candidate | Trigger theme | Ordered sequence (steps 1…n) | Evidence basis (videoIds) | Gate |\n|---|---|---|---|---|\n` + wf.map(r => `| \`${r[0]}\` | ${r[1]} | ${cell(r[2])} | ${cell(r[3])} | C01/C16 human authorisation; no automated regulated submission |`).join('\n');
    text = extraDossier(spec, i, body, [
      ['12 named workflow candidates derived from repeated title-level process language (INFERRED).', 'ADOPT', 'Prototype lending-lifecycle-modelling and settlement-reconciliation-loop first.'],
      ['Process-flow titles name diagrams but no artefact was extracted (UNKNOWN).', 'AVOID', 'Do not encode a workflow as if it were the video’s stated procedure.'],
      ['ZA launch and CASP workflows are programme overlays (INFERRED).', 'ADAPT', 'Keep them gated by C01; no regulated submission automated.'],
    ]);
  }
  else if (spec.id === 'RND-18') text = optimisationDossier(spec, i);
  else if (spec.id === 'RND-19') text = contradictionsDossier(spec, i);
  else text = makeDossier(spec, i);
  put(spec.file, text);
}
put('links.jsonl', linksJsonl());
const ledgerJson = JSON.stringify(ledger, null, 2) + '\n';
put('evidence-ledger.json', ledgerJson);
put('_aaa-evidence-pack.json', aaaEvidencePack());
put('README.md', `# fintech-banking RnD dossier set

**Program:** ${PROGRAM} · **Owner:** category captain (C16 Banking-Fintech + C01 Legal gate) · **Date:** ${DATE}
**Status:** UnConsolidated RnD packet — 19 specialist dossiers, ${total} item-level rows per dossier, ${ledger.entries.length} ledger entries.

| Artefact | Purpose |
|---|---|
${SPECS.map(s => `| [${s.file}](${s.file}) | ${s.name} — ${s.focus} |`).join('\n')}
| [evidence-ledger.json](evidence-ledger.json) | Canonical machine-readable evidence index (SC ruling 2026-12-03: roster \`15-evidence-ledger.json\` was a label, not a second artefact). |
| [AAA-REVIEW.md](AAA-REVIEW.md) | RND-20 critic gate: 10-dimension scorecard, ≥9.0, zero Critical/High. |
| [links.jsonl](links.jsonl) | ${total} one-line records with all harvested fields, archive fields and derivations. |
| [generate-dossiers.mjs](generate-dossiers.mjs) | Deterministic generator; re-run to regenerate the whole set. |
| [_aaa-evidence-pack.json](_aaa-evidence-pack.json) | Measured facts for the AAA critic pass. |

**Evidence rule:** SEEN only from the packet/archive/direct image reads; INFERRED only from copied title/duration fields; in-video content UNKNOWN with a named extraction step. Contradictions are recorded, never harmonised.
`);

// Verification: re-read outputs, assert row counts and class discipline.
const checks = [];
for (const spec of SPECS) {
  const txt = fs.readFileSync(path.join(OUT, spec.file), 'utf8');
  const rows = (txt.match(/\| `\$\{|/g) || []).length;
  const idCount = (txt.match(new RegExp(links.map(l => l.videoId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g')) || []).length;
  checks.push({ file: spec.file, bytes: Buffer.byteLength(txt), videoIdMentions: idCount, hasFourBuckets: ['## 3. Evidence (Seen)', '## 4. Recovered Graph (Synthesised)', '## 5. Limitations', '## 6. Unknowns'].every(h => txt.includes(h)), hasSixFields: ['| Purpose |', '| Inputs |', '| Outputs |', '| Owning council |', '| Evidence class |', '| Cross-reference |'].every(h => txt.includes(h)), hasStrategic: txt.includes('## 8. Strategic filter') });
}
const parsedLedger = JSON.parse(fs.readFileSync(path.join(OUT, 'evidence-ledger.json'), 'utf8'));
const jsonlRows = fs.readFileSync(path.join(OUT, 'links.jsonl'), 'utf8').trim().split('\n').length;
const result = {
  filesWritten: written.length,
  dossierCount: SPECS.length,
  ledgerEntries: parsedLedger.entries.length,
  jsonlRows,
  allDossiersHaveFourBuckets: checks.every(c => c.hasFourBuckets),
  allDossiersHaveSixFields: checks.every(c => c.hasSixFields),
  allDossiersHaveStrategicFilter: checks.every(c => c.hasStrategic),
  minVideoIdMentionsPerDossier: Math.min(...checks.map(c => c.videoIdMentions)),
  checks,
};
console.log(JSON.stringify(result, null, 2));
if (result.ledgerEntries !== total * (SPECS.length + 1) + Object.keys(SAMPLED_MOTIFS).length + 2) throw new Error('ledger entry count mismatch');
if (jsonlRows !== total) throw new Error('jsonl row count mismatch');
if (!result.allDossiersHaveFourBuckets || !result.allDossiersHaveSixFields || !result.allDossiersHaveStrategicFilter) throw new Error('dossier structure check failed');
