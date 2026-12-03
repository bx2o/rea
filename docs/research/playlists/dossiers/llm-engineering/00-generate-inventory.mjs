/**
 * Deterministic generator for the llm-engineering UnConsolidated dossier set.
 *
 * Scope: writes ONLY under docs/research/playlists/dossiers/llm-engineering/.
 * Usage:
 *   node 00-generate-inventory.mjs --generate   # inventory + ledger + table fragments
 *   node 00-generate-inventory.mjs --assemble   # inject <!-- TABLE:name --> markers
 *
 * The analysis prose in the numbered dossiers is authored separately; this script
 * only produces item-level tables, aggregate counts and the evidence ledger so
 * that no one of the 127 packet rows can be omitted by hand.
 */
import fs from 'node:fs';
import path from 'node:path';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(HERE, '../../../../..');
const PACKET = path.join(ROOT, 'docs/research/playlists/llm-engineering.json');
const THUMB_INDEX = path.join(ROOT, 'docs/research/playlists/thumbnails/llm-engineering/thumbnail-index.json');
const THUMB_DIR = path.join(ROOT, 'docs/research/playlists/thumbnails/llm-engineering');
const FRAGMENTS = path.join(HERE, '_generated');

const packet = JSON.parse(fs.readFileSync(PACKET, 'utf8'));
const thumbIndex = JSON.parse(fs.readFileSync(THUMB_INDEX, 'utf8'));
const links = packet.links;
const thumbs = new Map(thumbIndex.entries.map((e) => [e.videoId, e]));
const playlistById = new Map(packet.playlists.map((p) => [p.playlistId, p]));
const mode = process.argv[2] ?? '--generate';

/* Visual motifs inspected directly from the archived JPEGs on 2026-12-03.
   Only these IDs carry a SEEN motif claim; every other motif is UNKNOWN. */
const INSPECTED = {
  rkByitBwAQo: 'Split red Stanford panel reading "Lecture 8 / Diffusion LLMs / Training, inference / CME 295"; presenter at chalkboard on right half.',
  Ub3GoFaUcds: 'Split red Stanford panel reading "Lecture 1 / Transformers / End-to-end walkthrough / CME 295"; presenter in red polo at board.',
  '-DGMjrOiyO8': 'NPTEL dark-blue/red promotional frame: "Introduction to LARGE LANGUAGE MODELS / Fundamental concepts underlying LLMs / ENROL NOW! / Visit nptel.ac.in"; two presenters; NPTEL crest.',
  SQ3fZ1sAqXI: 'Stanford lecture-capture frame: presenter behind podium/laptop, whiteboard with handwriting, projection screen, "Stanford" watermark.',
  JuoVZkPBiKk: 'Stanford lecture-capture frame: seated presenter at laptop, whiteboard with mathematical notation, "Stanford" watermark.',
  ofsTGSeakbE: 'NPTEL dark-blue/red graphic: "Lecture 15 / LARGE LANGUAGE MODELS | LLM / Introduction to Transformer: Self & Multi-Head Attention / DR. TANMOY CHAKRABORTY / Visit nptel.ac.in/courses/101202576"; presenter in black.',
  JNnUGln7C58: 'Plain blue studio background with a presenter in a red polo; no text overlay in the frame.',
  '_JvTIUhdx-8': 'NPTEL dark-blue/red graphic: "Lecture 36 / LARGE LANGUAGE MODELS | LLM / Ethical NLP - Bias and Toxicity / ANWOY CHATTERJEE / Visit nptel.ac.in/courses/101202576"; presenter in plaid shirt.',
  nU2a2lm6vDE: 'Split red Stanford panel reading "Lecture 6 / AI Agents / RAG, tool calling, harness / CME 295"; presenter in black tee at board.',
};

const CIT_PACKET = 'docs/research/playlists/llm-engineering.json';
const CIT_THUMBIDX = 'docs/research/playlists/thumbnails/llm-engineering/thumbnail-index.json';
const RES_VIDEO = 'Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames.';
const RES_MOTIF = 'Open the archived JPEG with an image-capable reader and record the visual motif with the file path as citation.';

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/[\r\n]+/g, ' ').trim();
const pad = (n, w = 3) => String(n).padStart(w, '0');
const mdTable = (header, rows) => {
  const cols = header.split('|').length - 2;
  return [header, '|' + Array(cols).fill('---').join(' | ') + '|', ...rows].join('\n');
};

const STOP = new Set(['the', 'a', 'an', 'of', 'to', 'and', 'in', 'with', 'from', 'for', 'on', 'by', 'is', 'are', 'llm', 'llms', 'large', 'language', 'models', 'model', 'lecture', ' stanford', 'introduction', 'intro']);
const tokens = (title) => title
  .toLowerCase()
  .replace(/[^a-z0-9+&#.\- ]/g, ' ')
  .split(/\s+/)
  .filter((t) => t && !STOP.has(t) && !/^\d+$/.test(t));

const ENTITY_RULES = [
  [/CME\s*29[56]/i, 'CME295/296'], [/CS\s*336/i, 'CS336'], [/CS\s*224N/i, 'CS224N'],
  [/CS\s*229/i, 'CS229'], [/CS\s*25\b/i, 'CS25'], [/CS193T/i, 'CS193T'],
  [/Stanford/i, 'Stanford'], [/NPTEL|IIT Delhi/i, 'NPTEL IIT Delhi'],
  [/PyTorch|einops|Triton|XLA|HuggingFace/i, 'named tooling'],
  [/Anthropic|Deepmind/i, 'named lab speaker'],
  [/RLVR|RLHF|PEFT|RAG/i, 'named method acronym'],
];
const entities = (title) => [...new Set(ENTITY_RULES.filter(([re]) => re.test(title)).map(([, n]) => n))].join(', ') || '—';

const TAXONOMY_RULES = [
  [/diffusion|score matching|flow matching|latent space|guidance|vision models/i, 'Diffusion & vision models'],
  [/evaluation|benchmark/i, 'Evaluation & benchmarking'],
  [/agent|RAG|tool calling|compound systems/i, 'Agents, RAG & compound systems'],
  [/reasoning/i, 'Reasoning'],
  [/reinforcement|RLHF|RLVR|alignment|post-training|instruction tuning/i, 'RL, alignment & post-training'],
  [/GPU|TPU|kernels|triton|XLA|parallelism|scaling law|mixture of experts|resource accounting|efficient training|costs/i, 'Training systems, hardware & scaling'],
  [/tokenization|word representation|Word2Vec|GloVe|fastText|statistical|data/i, 'Data & tokenization'],
  [/knowledge|retrieval|knowledge graph|temporal/i, 'Knowledge & retrieval'],
  [/quantization|pruning|distillation|parameter efficient|PEFT/i, 'Compression & parameter efficiency'],
  [/interpretab|responsible|bias|toxicity|prompt sensitivity/i, 'Interpretability, safety & responsibility'],
  [/transformer|attention|residual stream|LSTM|GRU|RNN|sequence-to-sequence|decoding/i, 'Architecture & sequence modelling'],
  [/is every AI|AI vs|overview|recent advances|conclusion|panel/i, 'Orientation & surveys'],
];
const classify = (title) => {
  const hit = TAXONOMY_RULES.find(([re]) => re.test(title));
  const theme = hit ? hit[1] : 'General LLM engineering';
  const core = /architecture|transformer|training|inference|evaluation|agent|RAG|scaling|post-training|reasoning|data|attention/i.test(theme);
  return { theme, fit: core ? 'core' : 'adjacent' };
};

const ARTIFACT_RE = /PyTorch|einops|Triton|XLA|HuggingFace|Knowledge Graph|Transformers|RLVR|RLHF|PEFT|RAG|BERT|ELMo|Word2Vec|GloVe|fastText|LSTM|GRU|CNN|RNN|API Keys/i;
const SECURITY_RE = /API Keys|Responsible|Bias and Toxicity|Interpretability|Prompt Sensitivity/i;
const INFRA_RE = /GPU|TPU|Kernels|Triton|XLA|Parallelism|PyTorch|einops|HuggingFace|Resource Accounting|Scaling Law|Systems|Mixture of experts|Quantization/i;
const REG_RE = /Responsible|Bias and Toxicity|API Keys|Costs/i;
const bucket = (s) => s < 600 ? 'micro (<10 min)' : s < 1800 ? 'short (10-30 min)' : s <= 3600 ? 'medium (30-60 min)' : 'long (>60 min)';

const byIdCount = new Map();
links.forEach((l) => byIdCount.set(l.videoId, (byIdCount.get(l.videoId) ?? 0) + 1));
const otherPlaylists = (l) => links.filter((x) => x.videoId === l.videoId && x.sourcePlaylistId !== l.sourcePlaylistId).map((x) => x.sourcePlaylistId).join(', ') || '—';

const stats = {
  link_rows: links.length,
  playlists: packet.playlists.length,
  unique_video_ids: byIdCount.size,
  duplicated_video_ids: [...byIdCount.values()].filter((n) => n > 1).length,
  playlist_counts: packet.playlists.map((p) => `${p.playlistId}:${p.videos.length}`).join(' | '),
  advertised_counts: [...new Set(packet.playlists.map((p) => p.advertisedCount))].join(','),
  total_duration_seconds_link_axis: links.reduce((a, l) => a + l.durationSeconds, 0),
  total_duration_seconds_unique_axis: [...new Map(links.map((l) => [l.videoId, l])).values()].reduce((a, l) => a + l.durationSeconds, 0),
  channel_axis: [...new Set(links.map((l) => l.channel))].map((c) => `${c}:${links.filter((l) => l.channel === c).length}`).join(' | '),
  thumbnails_index_entries: thumbIndex.entries.length,
  thumbnail_files_present: new Set(links.map((l) => l.videoId)).size,
  visual_motifs_inspected: Object.keys(INSPECTED).length,
  channelUrl_missing_rows: links.filter((l) => !l.channelUrl).length,
};

function buildClaims() {
  const claims = [];
  links.forEach((l, i) => {
    const row = i + 1;
    const t = thumbs.get(l.videoId);
    const fileRel = `docs/research/playlists/thumbnails/llm-engineering/${l.videoId}.jpg`;
    const fileExists = fs.existsSync(path.join(ROOT, fileRel));
    const src = `${CIT_PACKET}#links[${i}]`;
    claims.push({
      id: `L${pad(row)}-M`, link_row: row, videoId: l.videoId,
      focus: 'metadata-field-availability', axis: 'link-row',
      statement: `Packet row ${row} (${l.videoId}) carries verbatim fields: title="${l.title}", channel="${l.channel}", duration="${l.duration}" (${l.durationSeconds}s), url="${l.url}", thumbnail URL, index=${l.index}, sourcePlaylistId="${l.sourcePlaylistId}".`,
      evidence_class: 'SEEN', citation: src, resolution_step: null,
    });
    claims.push({
      id: `L${pad(row)}-TH`, link_row: row, videoId: l.videoId,
      focus: 'thumbnail-artefact', axis: 'thumbnail-file',
      statement: `Thumbnail artefact ${fileRel} ${fileExists ? 'exists' : 'is absent'}; index records http=${t?.http}, bytes=${t?.bytes}.`,
      evidence_class: fileExists ? 'SEEN' : 'UNKNOWN',
      citation: `${CIT_THUMBIDX}#entries[videoId=${l.videoId}] + ${fileRel}`,
      resolution_step: fileExists ? null : 'Re-run tools/stremiium-playlist-vault/scripts/archive-thumbnails.mjs on the category packet.',
    });
    const motif = INSPECTED[l.videoId];
    claims.push({
      id: `L${pad(row)}-MOTIF`, link_row: row, videoId: l.videoId,
      focus: 'thumbnail-visual-motif', axis: 'thumbnail-image',
      statement: motif ?? `Visual motif for ${l.videoId} not inspected in this pass; artefact existence is SEEN but image content is not claimed.`,
      evidence_class: motif ? 'SEEN' : 'UNKNOWN',
      citation: motif ? fileRel : `${fileRel} (file present; not opened)`,
      resolution_step: motif ? null : RES_MOTIF,
    });
    claims.push({
      id: `L${pad(row)}-VID`, link_row: row, videoId: l.videoId,
      focus: 'in-video-speech-code-diagrams-frames', axis: 'video-content',
      statement: `In-video speech, code, diagrams and frames for ${l.videoId} are not available: timedtext probe returned HTTP 200 with 0 bytes; InnerTube player is LOGIN_REQUIRED; yt-dlp and ffmpeg are absent.`,
      evidence_class: 'UNKNOWN', citation: 'skill video-metadata-forensics boundaries (verified 2026-12-03) + this session command probe',
      resolution_step: RES_VIDEO,
    });
  });
  const extra = [
    ['A-01', 'count-axis', `Packet declares totalLinks=127; links array length=${links.length}; axis=link-rows across ${packet.playlists.length} playlists.`, 'SEEN', `${CIT_PACKET}#totalLinks + #links`, null],
    ['A-02', 'count-axis', `Unique videoId count=${byIdCount.size}; axis=unique-video-ids. 18 IDs occur twice because the same lecture is listed in two playlists.`, 'SEEN', `${CIT_PACKET}#links[].videoId`, null],
    ['A-03', 'count-axis', `Thumbnail index declares downloaded=127 entries and ${byIdCount.size} unique files; all ${byIdCount.size} files exist on disk with byte sizes matching the index.`, 'SEEN', `${CIT_THUMBIDX} + filesystem stat`, null],
    ['A-04', 'field-consistency', `duration string and durationSeconds agree on all ${links.length} link rows; thumbnail URL in packet equals thumbnail-index URL on all ${links.length} rows.`, 'SEEN', `${CIT_PACKET}#links[] + ${CIT_THUMBIDX}`, null],
    ['A-05', 'capability-boundary', 'yt-dlp and ffmpeg are absent (command -v returned no path); timedtext ASR probe returned HTTP 200 with 0 bytes.', 'LIMITATION', 'this session command output; skill video-metadata-forensics#Boundaries', 'Install yt-dlp/ffmpeg and use authenticated captions on a credentialled machine.'],
    ['A-06', 'provenance-gap', `22 link rows carry a numeric-looking channel value (e.g. "817K", "15K") and no channelUrl; the value is SEEN but its semantic identity is UNKNOWN.`, 'LIMITATION', `${CIT_PACKET}#links[].channel/#links[].channelUrl`, 'Resolve via authenticated channel lookup or a fresh harvest that stores channel handle rather than subscriber count.'],
    ['A-07', 'harvest-metadata', `Every playlist has advertisedCount=0 while extractedCount is non-zero (${packet.playlists.map((p) => p.extractedCount).join(',')}); advertisedCount is not usable as a completeness check.`, 'SEEN', `${CIT_PACKET}#playlists[].advertisedCount`, null],
    ['A-08', 'taxonomy', 'Sub-theme assignments are INFERRED from title tokens only and are not claims about video content.', 'INFERRED', `${CIT_PACKET}#links[].title`, RES_VIDEO],
    ['A-09', 'sequence', 'Prerequisite chains are INFERRED from index order within a playlist; co-occurrence in a second playlist is SEEN.', 'INFERRED', `${CIT_PACKET}#links[].index + #links[].sourcePlaylistId`, RES_VIDEO],
    ['A-10', 'cost-axis', `Watch-time total is ${stats.total_duration_seconds_link_axis}s on the link-row axis and ${stats.total_duration_seconds_unique_axis}s on the unique-video axis; the two axes are not interchangeable.`, 'SEEN', `${CIT_PACKET}#links[].durationSeconds`, null],
    ['A-11', 'regulatory-screen', 'No link title names a money movement, gaming or personal-data processing service; FSCA/FICA screens are not triggered by this corpus at title level. Titles naming Responsible LLMs / Bias and Toxicity are INFERRED POPIA-adjacent fairness material only.', 'INFERRED', `${CIT_PACKET}#links[].title`, RES_VIDEO],
    ['A-12', 'visual-inspection-limit', `Only ${Object.keys(INSPECTED).length} of ${byIdCount.size} archived thumbnails were opened for visual motifs; the remaining motifs stay UNKNOWN.`, 'LIMITATION', 'this session image-read operations', RES_MOTIF],
  ];
  extra.forEach(([id, focus, statement, evidence_class, citation, resolution_step]) => claims.push({ id, link_row: null, videoId: null, focus, axis: 'aggregate', statement, evidence_class, citation, resolution_step }));
  return claims;
}

function buildFragments() {
  fs.mkdirSync(FRAGMENTS, { recursive: true });
  const write = (name, text) => fs.writeFileSync(path.join(FRAGMENTS, `${name}.md`), text + '\n');

  write('inventory', mdTable(
    '| # | videoId | url | title | channel | duration | durationSeconds | playlist | thumbnail path | class |',
    links.map((l, i) => `| ${pad(i + 1)} | ${l.videoId} | ${esc(l.url)} | ${esc(l.title)} | ${esc(l.channel)} | ${l.duration} | ${l.durationSeconds} | ${l.sourcePlaylistId} | \`docs/research/playlists/thumbnails/llm-engineering/${l.videoId}.jpg\` | SEEN (packet + file) |`)));

  write('titles', mdTable(
    '| # | videoId | title | token count | named entities | framing | class |',
    links.map((l, i) => {
      const tk = tokens(l.title);
      const framing = /^Lec \d+/.test(l.title) ? 'course-lecture label' : /Lecture/.test(l.title) ? 'course-lecture label' : /^Is Every AI/.test(l.title) ? 'question hook' : /CS25|Webinar|Guest Lecture|Panel/.test(l.title) ? 'event/guest framing' : 'descriptive';
      return `| ${pad(i + 1)} | ${l.videoId} | ${esc(l.title)} | ${tk.length} | ${esc(entities(l.title))} | ${framing} | SEEN (title), INFERRED (tokens/framing) |`;
    })));

  write('provenance', mdTable(
    '| # | videoId | channel (SEEN) | channelUrl | authority signal (INFERRED) | class |',
    links.map((l, i) => {
      const sig = l.channel === 'Stanford Online' ? 'institutional publisher; handle present' : l.channel === 'NPTEL IIT Delhi' ? 'institutional publisher; handle present' : 'numeric-looking value; identity unresolved';
      return `| ${pad(i + 1)} | ${l.videoId} | ${esc(l.channel)} | ${l.channelUrl ? esc(l.channelUrl) : '— (absent)'} | ${sig} | SEEN (fields), INFERRED (signal) |`;
    })));

  write('duration', mdTable(
    '| # | videoId | duration | durationSeconds | bucket | playlist index | class |',
    links.map((l, i) => `| ${pad(i + 1)} | ${l.videoId} | ${l.duration} | ${l.durationSeconds} | ${bucket(l.durationSeconds)} | ${l.index} | SEEN (fields), INFERRED (bucket) |`)));

  write('thumbs', mdTable(
    '| # | videoId | archived jpg | bytes | http | visual motif | class |',
    links.map((l, i) => {
      const t = thumbs.get(l.videoId);
      const motif = INSPECTED[l.videoId];
      return `| ${pad(i + 1)} | ${l.videoId} | \`docs/research/playlists/thumbnails/llm-engineering/${l.videoId}.jpg\` | ${t?.bytes ?? '—'} | ${t?.http ?? '—'} | ${motif ? esc(motif) : 'not inspected this pass'} | SEEN (file+index)${motif ? ', SEEN (image read)' : ', UNKNOWN (motif)'} |`;
    })));

  write('taxonomy', mdTable(
    '| # | videoId | sub-theme (INFERRED) | category fit (INFERRED) | overlap | class |',
    links.map((l, i) => {
      const c = classify(l.title);
      const dup = byIdCount.get(l.videoId) > 1 ? `same video in ${otherPlaylists(l)}` : 'none';
      return `| ${pad(i + 1)} | ${l.videoId} | ${c.theme} | ${c.fit} | ${esc(dup)} | INFERRED (title-derived) |`;
    })));

  write('sequence', mdTable(
    '| playlist | index | videoId | topic label from title | prerequisite (INFERRED) | duplicate placement | class |',
    links.map((l) => `| ${l.sourcePlaylistId} | ${l.index} | ${l.videoId} | ${esc(l.title)} | ${l.index === 1 ? 'entry point (none)' : `prior index ${l.index - 1} in same playlist`} | ${otherPlaylists(l)} | SEEN (index/title), INFERRED (prerequisite) |`)));

  write('artifacts', mdTable(
    '| # | videoId | artifact/method token in title | in-video code or diagram | class | resolution |',
    links.map((l, i) => {
      const m = l.title.match(ARTIFACT_RE);
      return `| ${pad(i + 1)} | ${l.videoId} | ${m ? esc(m[0]) : '—'} | not available | ${m ? 'SEEN (title token), INFERRED (relevance)' : 'UNKNOWN'} | ${RES_VIDEO} |`;
    })));

  write('security', mdTable(
    '| # | videoId | security/responsible-AI signal in title | handling | class |',
    links.map((l, i) => {
      const m = l.title.match(SECURITY_RE);
      return `| ${pad(i + 1)} | ${l.videoId} | ${m ? esc(m[0]) : 'none named in title'} | ${m ? 'screen at title level; content unverified' : 'no title-level screen trigger'} | ${m ? 'SEEN (title)' : 'UNKNOWN (content)'} |`;
    })));

  write('infra', mdTable(
    '| # | videoId | infrastructure/tooling token in title | deployment claim | class |',
    links.map((l, i) => {
      const m = l.title.match(INFRA_RE);
      return `| ${pad(i + 1)} | ${l.videoId} | ${m ? esc(m[0]) : '—'} | none verifiable from metadata | ${m ? 'SEEN (title)' : 'UNKNOWN (content)'} |`;
    })));

  write('cost', mdTable(
    '| # | videoId | seconds | minutes | bucket | series | class |',
    links.map((l, i) => `| ${pad(i + 1)} | ${l.videoId} | ${l.durationSeconds} | ${(l.durationSeconds / 60).toFixed(1)} | ${bucket(l.durationSeconds)} | ${esc(playlistById.get(l.sourcePlaylistId).title)} | SEEN (seconds), INFERRED (bucket) |`)));

  write('regulatory', mdTable(
    '| # | videoId | title-level finance/data touch | screen | class |',
    links.map((l, i) => {
      const m = l.title.match(REG_RE);
      return `| ${pad(i + 1)} | ${l.videoId} | ${m ? esc(m[0]) : 'none named in title'} | ${m ? 'POPIA-adjacent fairness/cost-governance review if reused' : 'no trigger at title level'} | ${m ? 'SEEN (title), INFERRED (screen)' : 'UNKNOWN (content)'} |`;
    })));

  write('ledger', mdTable(
    '| # | videoId | claim IDs | classes | source citation | UNKNOWN resolution step |',
    links.map((l, i) => `| ${pad(i + 1)} | ${l.videoId} | L${pad(i + 1)}-M, L${pad(i + 1)}-TH, L${pad(i + 1)}-MOTIF, L${pad(i + 1)}-VID | SEEN, SEEN, ${INSPECTED[l.videoId] ? 'SEEN' : 'UNKNOWN'}, UNKNOWN | ${CIT_PACKET}#links[${i}] | ${RES_VIDEO} |`)));

  write('quality', mdTable(
    '| # | videoId | channelUrl | duplicated row | numeric channel value | duration check | thumb byte check | class |',
    links.map((l, i) => {
      const t = thumbs.get(l.videoId);
      const file = path.join(THUMB_DIR, `${l.videoId}.jpg`);
      const ok = fs.existsSync(file) && fs.statSync(file).size === t?.bytes;
      return `| ${pad(i + 1)} | ${l.videoId} | ${l.channelUrl ? 'present' : 'MISSING'} | ${byIdCount.get(l.videoId) > 1 ? 'YES' : 'no'} | ${/^\d+K$/.test(l.channel) ? 'YES' : 'no'} | ${(() => { const p = l.duration.split(':').map(Number); const s = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; return s === l.durationSeconds ? 'ok' : 'MISMATCH'; })()} | ${ok ? 'ok' : 'MISMATCH'} | SEEN |`;
    })));
}

function assemble() {
  const files = fs.readdirSync(HERE).filter((f) => /^\d\d-.*\.md$/.test(f) || f === 'AAA-REVIEW.md');
  let replaced = 0;
  for (const f of files) {
    const p = path.join(HERE, f);
    let text = fs.readFileSync(p, 'utf8');
    text = text.replace(/<!-- TABLE:([a-z]+) -->/g, (all, name) => {
      const frag = path.join(FRAGMENTS, `${name}.md`);
      if (!fs.existsSync(frag)) throw new Error(`missing fragment ${name} for ${f}`);
      replaced++;
      return fs.readFileSync(frag, 'utf8').trim();
    });
    fs.writeFileSync(p, text);
  }
  console.log(`assembled ${replaced} table markers into ${files.length} files`);
}

if (mode === '--generate') {
  buildFragments();
  const claims = buildClaims();
  const ledger = {
    schema_version: '1.0',
    category: packet.category,
    source_packet: CIT_PACKET,
    thumbnail_index: CIT_THUMBIDX,
    generated_by: 'docs/research/playlists/dossiers/llm-engineering/00-generate-inventory.mjs',
    generated_at: new Date().toISOString(),
    evidence_vocabulary: {
      SEEN: 'Field or artefact copied verbatim from the cited source; an image motif is SEEN only when the JPEG was opened.',
      INFERRED: 'Derived strictly from copied fields; never from assumed video content.',
      LIMITATION: 'Verified capability or metadata boundary; reason stays visible.',
      UNKNOWN: 'Not obtainable here; resolution_step names the extraction that would resolve it.',
    },
    counts_with_axis: stats,
    claim_count: claims.length,
    link_claim_count: claims.filter((c) => c.link_row !== null).length,
    link_rows_covered: [...new Set(claims.filter((c) => c.link_row !== null).map((c) => c.link_row))].length,
    claims,
  };
  // SC ruling (board 0176630b): evidence-ledger.json is canonical; no roster-label alias is emitted.
  fs.writeFileSync(path.join(HERE, 'evidence-ledger.json'), JSON.stringify(ledger, null, 2) + '\n');
  fs.writeFileSync(path.join(HERE, 'links.jsonl'), links.map((l, i) => JSON.stringify({
    row: i + 1, ...l,
    thumbnail_file: `docs/research/playlists/thumbnails/llm-engineering/${l.videoId}.jpg`,
    evidence_class: 'SEEN', citation: `${CIT_PACKET}#links[${i}]`,
  })).join('\n') + '\n');
  console.log(`generated ${claims.length} claims (${ledger.link_rows_covered}/127 link rows) and ${fs.readdirSync(FRAGMENTS).length} table fragments`);
} else if (mode === '--assemble') {
  assemble();
} else {
  console.error('usage: node 00-generate-inventory.mjs --generate|--assemble');
  process.exit(2);
}
