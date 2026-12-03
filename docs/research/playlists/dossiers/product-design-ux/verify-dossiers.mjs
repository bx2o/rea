#!/usr/bin/env node
/** Independent mechanical gate for the product-design-ux RnD dossier packet. */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const OUT = path.dirname(fileURLToPath(import.meta.url));
const PACKET = path.resolve(OUT, '../..');
const packet = JSON.parse(fs.readFileSync(path.join(PACKET, 'product-design-ux.json'), 'utf8'));
const tindex = JSON.parse(fs.readFileSync(path.join(PACKET, 'thumbnails/product-design-ux/thumbnail-index.json'), 'utf8'));
const motifs = JSON.parse(fs.readFileSync(path.join(OUT, 'thumbnail-motifs.json'), 'utf8'));
const ledger = JSON.parse(fs.readFileSync(path.join(OUT, 'evidence-ledger.json'), 'utf8'));
const links = packet.links;
const ids = links.map((l) => l.videoId);
const checks = [];
const check = (name, fn) => {
  try { fn(); checks.push({ name, status: 'PASS' }); }
  catch (e) { checks.push({ name, status: 'FAIL', detail: e.message }); }
};
const read = (f) => fs.readFileSync(path.join(OUT, f), 'utf8');

const DOSSIERS = [
  '01-link-inventory.md', '02-title-semantics.md', '03-provenance.md', '04-duration-pacing.md',
  '05-thumbnail-evidence.md', '06-taxonomy.md', '07-sequence.md', '08-reconstruction.md',
  '09-artifact-hunt.md', '10-security.md', '11-infrastructure.md', '12-cost.md',
  '13-regulatory.md', '14-data-quality.md', '15-evidence-registrar.md', '16-skill-candidates.md',
  '17-workflow-candidates.md', '18-optimisation-log.md', '19-contradictions.md',
];

check('19 dossiers present', () => {
  assert.equal(DOSSIERS.length, 19);
  for (const f of DOSSIERS) assert.ok(fs.existsSync(path.join(OUT, f)), `missing ${f}`);
});
check('canonical ledger + aux artefacts present; roster alias absent per SC ruling', () => {
  for (const f of ['evidence-ledger.json', 'links.jsonl', 'thumbnail-motifs.json', 'generate-dossiers.mjs', 'verification-summary.json']) {
    assert.ok(fs.existsSync(path.join(OUT, f)), `missing ${f}`);
  }
  assert.equal(fs.existsSync(path.join(OUT, '15-evidence-ledger.json')), false, 'non-canonical alias must be absent');
});
check('packet census 100 unique links / 6 playlists / 100 archived thumbnails', () => {
  assert.equal(links.length, 100);
  assert.equal(new Set(ids).size, 100);
  assert.equal(packet.playlists.length, 6);
  assert.equal(tindex.downloaded, 100);
  assert.equal(tindex.entries.length, 100);
});
check('every dossier has exactly 100 item-level rows covering all 100 videoIds', () => {
  for (const f of DOSSIERS) {
    const txt = read(f);
    const section = txt.split('## Item-level records')[1];
    assert.ok(section, `${f}: item section absent`);
    const body = section.split('## Strategic filter')[0];
    const rows = body.split('\n').filter((l) => /^\| \d+ \|/.test(l));
    assert.equal(rows.length, 100, `${f}: ${rows.length} item rows`);
    for (const id of ids) {
      const hits = rows.filter((r) => r.includes(`| ${id} |`)).length;
      assert.equal(hits, 1, `${f}: videoId ${id} has ${hits} rows`);
    }
  }
});
check('all dossiers carry six-field record, 8-step log, four buckets, strategic filter, contradiction register, closing report', () => {
  for (const f of DOSSIERS) {
    const txt = read(f);
    for (const marker of ['## Six-field record', '## Step log (single-focus loop)', '### Evidence (Seen)', '### Recovered Graph (Synthesised)', '### Limitations', '### Unknowns', '## Strategic filter', '## Contradiction register', '## Closing report']) {
      assert.ok(txt.includes(marker), `${f}: missing ${marker}`);
    }
    for (const field of ['| Purpose |', '| Inputs |', '| Outputs |', '| Owning council |', '| Evidence class |', '| Cross-reference |']) {
      assert.ok(txt.includes(field), `${f}: missing six-field row ${field}`);
    }
    for (let i = 1; i <= 8; i++) assert.ok(txt.includes(`| ${i} | `), `${f}: missing step ${i}`);
  }
});
check('ledger schema fields, classes and confidence values valid', () => {
  const classes = new Set(['SEEN', 'INFERRED', 'LIMITATION', 'UNKNOWN']);
  const conf = new Set(['high', 'medium', 'low']);
  for (const e of ledger.entries) {
    for (const k of ['id', 'claim', 'evidence_class', 'source_type', 'source_ref', 'confidence', 'verified_at']) {
      assert.ok(Object.hasOwn(e, k) && String(e[k]).length > 0, `${e.id}: missing ${k}`);
    }
    assert.ok(classes.has(e.evidence_class), `${e.id}: bad class ${e.evidence_class}`);
    assert.ok(conf.has(e.confidence), `${e.id}: bad confidence`);
    assert.equal(e.program, 'SC-REA-NEOBANK-5.0');
    assert.equal(e.verified_at, '2026-12-03');
    if (e.evidence_class === 'UNKNOWN') assert.ok(e.resolution_step && e.resolution_step.length > 20, `${e.id}: UNKNOWN without resolution step`);
  }
});
check('every link has 22 ledger entries and unique entry ids', () => {
  assert.equal(ledger.entries.length, 2208);
  assert.equal(new Set(ledger.entries.map((e) => e.id)).size, 2208);
  const by = new Map();
  for (const e of ledger.entries) if (e.videoId) by.set(e.videoId, (by.get(e.videoId) || 0) + 1);
  assert.equal(by.size, 100);
  for (const id of ids) assert.equal(by.get(id), 22, `${id}: ${by.get(id)} entries`);
});
check('links.jsonl has 100 verbatim packet rows with evidence anchors', () => {
  const lines = read('links.jsonl').trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(lines.length, 100);
  lines.forEach((row, i) => {
    const src = links[i];
    for (const k of ['videoId', 'title', 'channel', 'channelUrl', 'duration', 'durationSeconds', 'url', 'thumbnail', 'index', 'sourcePlaylistId']) {
      assert.deepEqual(row[k], src[k], `row ${i}: ${k} changed`);
    }
    assert.ok(row.thumbnail_file.endsWith('.jpg'));
    assert.ok(row.citation.includes(src.videoId));
  });
});
check('motif map and archived image files cover all 100 links', () => {
  assert.equal(Object.keys(motifs.motifs).length, 100);
  assert.ok(tindex.entries.every((e) => fs.existsSync(path.join(PACKET, 'thumbnails/product-design-ux', `${e.videoId}.jpg`))));
  for (const id of ids) assert.ok(motifs.motifs[id], `no motif for ${id}`);
});
check('WCAG AAA 7:1 is not claimed anywhere; in-video content stays UNKNOWN', () => {
  for (const f of [...DOSSIERS, 'AAA-REVIEW.md']) {
    const p = path.join(OUT, f);
    if (!fs.existsSync(p)) continue;
    const txt = fs.readFileSync(p, 'utf8');
    assert.doesNotMatch(txt, /meets WCAG AAA|WCAG AAA conformant|AAA 7:1 (verified|achieved|met)/i, `${f}: AAA claim detected`);
  }
  const t5 = read('05-thumbnail-evidence.md');
  const t13 = read('13-regulatory.md');
  assert.ok(t5.includes('WCAG AAA 7:1 is NOT claimed'));
  assert.ok(t13.includes('WCAG AAA 7:1 is NOT claimed'));
  const videoEntries = ledger.entries.filter((e) => e.dimension === 'unknown-in-video');
  assert.equal(videoEntries.length, 100);
  assert.ok(videoEntries.every((e) => e.evidence_class === 'UNKNOWN' && e.resolution_step));
});
check('16/17 propose item-level skill and workflow candidates for all 100 links', () => {
  for (const [f, needle] of [['16-skill-candidates.md', 'skill-'], ['17-workflow-candidates.md', 'wf-']]) {
    const rows = read(f).split('## Item-level records')[1].split('## Strategic filter')[0].split('\n').filter((l) => /^\| \d+ \|/.test(l));
    assert.equal(rows.length, 100);
    for (const r of rows) assert.ok(r.includes(needle), `${f}: row without candidate: ${r.slice(0, 80)}`);
  }
});
check('19-contradictions.md registers 11 contradiction classes', () => {
  const txt = read('19-contradictions.md');
  for (let i = 1; i <= 11; i++) assert.ok(txt.includes(`CRD-${String(i).padStart(2, '0')}`), `CRD-${i} absent`);
  assert.ok(txt.includes('never harmonised'));
});
check('total item-level rows = 1900 (19 dossiers x 100)', () => {
  const total = DOSSIERS.reduce((a, f) => a + read(f).split('## Item-level records')[1].split('## Strategic filter')[0].split('\n').filter((l) => /^\| \d+ \|/.test(l)).length, 0);
  assert.equal(total, 1900);
});

const pass = checks.filter((c) => c.status === 'PASS').length;
const fail = checks.length - pass;
console.log(`VERIFY product-design-ux: ${pass} PASS / ${fail} FAIL (${checks.length} gates)`);
for (const c of checks) console.log(`${c.status} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
process.exit(fail ? 1 : 0);
