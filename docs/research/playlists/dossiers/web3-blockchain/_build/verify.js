#!/usr/bin/env node
/* RND-20 AAA verification pass — read-only checks over the web3-blockchain dossier packet. */
'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.resolve(__dirname, '..');
const ROOT = path.resolve(__dirname, '../../../../../..');
const packet = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/research/playlists/web3-blockchain.json'), 'utf8'));
const ledger = JSON.parse(fs.readFileSync(path.join(OUT, 'evidence-ledger.json'), 'utf8'));
const files = fs.readdirSync(OUT).filter(f => /^\d\d-.*\.md$/.test(f)).sort();
const checks = [];
const check = (id, ok, detail) => checks.push({ id, pass: !!ok, detail });

check('C01', files.length === 19, `19 dossiers found: ${files.length}`);
const perFile = files.map(f => {
  const t = fs.readFileSync(path.join(OUT, f), 'utf8');
  return {
    file: f,
    ordinalRows: (t.match(/^\| [0-9]+ \|/gm) || []).length,
    sixField: /## Six-field record/.test(t) && ['Purpose', 'Inputs', 'Outputs', 'Owning council', 'Evidence class', 'Cross-reference'].every(k => t.includes('| ' + k + ' |')),
    stepLog: /## Step log \(single-focus loop\)/.test(t),
    buckets: ['### Evidence (Seen)', '### Recovered Graph (Synthesised)', '### Limitations', '### Unknowns'].every(h => t.includes(h)),
    strategic: /## Strategic filter/.test(t) && /(ADOPT|ADAPT|AVOID|BEAT)/.test(t),
    resolutionStep: /resolution step|resolutionStep/i.test(t),
  };
});
check('C02', perFile.every(x => x.ordinalRows === 629), `all dossiers have 629 ordinal rows: ${perFile.every(x => x.ordinalRows === 629)}`);
check('C03', perFile.every(x => x.sixField), `six-field record in all dossiers: ${perFile.every(x => x.sixField)}`);
check('C04', perFile.every(x => x.stepLog), `step log in all dossiers: ${perFile.every(x => x.stepLog)}`);
check('C05', perFile.every(x => x.buckets), `four buckets in all dossiers: ${perFile.every(x => x.buckets)}`);
check('C06', perFile.every(x => x.strategic), `strategic filter in all dossiers: ${perFile.every(x => x.strategic)}`);
check('C07', perFile.every(x => x.resolutionStep), `named resolution step present in all dossiers: ${perFile.every(x => x.resolutionStep)}`);

const linkEntries = ledger.entries.filter(e => e.type === 'link');
const aggEntries = ledger.entries.filter(e => e.type === 'aggregate');
check('C08', linkEntries.length === 629, `link entries: ${linkEntries.length}`);
check('C09', aggEntries.length === 12, `aggregate entries: ${aggEntries.length}`);
check('C10', ledger.entryCount === ledger.entries.length, `entryCount ${ledger.entryCount} == array ${ledger.entries.length}`);
check('C11', linkEntries.every((e, i) => e.ordinal === i + 1 && e.id === `W3B-E-${String(i + 1).padStart(4, '0')}`), 'ordinals and ids sequential 1..629');
const harvestedKeys = ['videoId', 'url', 'title', 'channel', 'duration', 'durationSeconds', 'thumbnail', 'index'];
const packetRows = packet.playlists.flatMap(pl => pl.videos.map(v => ({ ...v, playlistId: pl.playlistId })));
check('C12', linkEntries.every((e, i) => harvestedKeys.every(k => String(e.harvested[k]) === String(packetRows[i][k]))), 'all 8 mandatory harvested fields byte-equal to packet row');
check('C13', linkEntries.every((e, i) => (e.harvested.channelUrl || '') === (packetRows[i].channelUrl || '')), 'channelUrl copied verbatim including blanks');
check('C14', linkEntries.every(e => e.inVideoContent && Object.entries(e.inVideoContent).filter(([k]) => k !== 'resolutionStep').every(([, v]) => v === 'UNKNOWN') && /yt-dlp|credentials/.test(e.inVideoContent.resolutionStep)), 'in-video speech/code/contracts/diagrams/frames UNKNOWN with named step');
check('C15', linkEntries.every(e => ['evidence', 'recoveredGraph', 'limitations', 'unknowns'].every(k => Array.isArray(e.buckets[k]))), 'four buckets present in every ledger entry');
check('C16', linkEntries.every(e => /^(ADOPT|ADAPT|AVOID|BEAT)/.test(e.strategicFilter)), 'strategic filter value valid in every link entry');
const blankUrl = linkEntries.filter(e => !e.harvested.channelUrl && e.fieldClasses.channelUrl === 'UNKNOWN').length;
check('C17', blankUrl === 119, `119 blank channelUrls graded UNKNOWN per field: ${blankUrl}`);
const motifSeen = linkEntries.filter(e => e.thumbnailEvidence.visualMotifClass.startsWith('SEEN')).length;
check('C18', motifSeen === 35, `35 link rows (19 IDs) have SEEN visual motifs: ${motifSeen}`);
check('C19', linkEntries.every(e => e.thumbnailEvidence.http === 200 && typeof e.thumbnailEvidence.bytes === 'number' && /^docs\/research\/playlists\/thumbnails\/web3-blockchain\/.+\.jpg$/.test(e.thumbnailEvidence.resolvedFile) && fs.existsSync(path.join(ROOT, e.thumbnailEvidence.resolvedFile))), 'all thumbnail entries have http 200, byte size and archived file path');
const linksLines = fs.readFileSync(path.join(OUT, 'links.jsonl'), 'utf8').trim().split('\n');
check('C20', linksLines.length === 629 && linksLines.every(l => JSON.parse(l).evidenceClass === 'SEEN'), 'links.jsonl has 629 valid SEEN rows');

const allText = files.map(f => fs.readFileSync(path.join(OUT, f), 'utf8')).join('\n') + fs.readFileSync(path.join(OUT, 'evidence-ledger.json'), 'utf8');
check('C21', !/-----BEGIN [A-Z ]*PRIVATE KEY-----|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}/.test(allText), 'no private key / API key / OAuth token patterns in artefacts');
check('C22', !/```/.test(allText), 'no executable code blocks authored in dossiers or ledger');
check('C23', /crd-research-ops/.test(fs.readFileSync(path.join(OUT, '19-contradictions.md'), 'utf8')), 'contradictions queued to crd-research-ops');
check('C24', /red-team/i.test(fs.existsSync(path.join(OUT, 'AAA-REVIEW.md')) ? fs.readFileSync(path.join(OUT, 'AAA-REVIEW.md'), 'utf8') : ''), 'red-team position recorded in AAA-REVIEW.md');
check('C25', fs.existsSync(path.join(OUT, 'AAA-REVIEW.md')), 'AAA-REVIEW.md exists');

const failed = checks.filter(c => !c.pass);
console.log(JSON.stringify({
  passCount: checks.length - failed.length,
  totalChecks: checks.length,
  failed,
  perFile,
  axes: {
    linkRows: packetRows.length,
    uniqueVideoIds: new Set(packetRows.map(r => r.videoId)).size,
    ledgerLinkEntries: linkEntries.length,
    aggregateEntries: aggEntries.length,
    motifSeenLinkRows: motifSeen,
    blankChannelUrls: blankUrl,
  },
}, null, 2));
