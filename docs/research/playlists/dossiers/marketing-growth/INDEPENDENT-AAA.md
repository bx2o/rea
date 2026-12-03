# INDEPENDENT-AAA — marketing-growth (RND-20 re-sign)

**Programme:** SC-REA-NEOBANK-5.0 · **Reviewer role:** RND-20 independent critic (C03 knowledge authority + C12 gate), spawned from main, not the category captain · **First review:** 2026-12-03 · **Follow-up recheck:** 2026-12-03 (post-fix, §7)
**Packet:** `docs/research/playlists/dossiers/marketing-growth/` · **Provisional review under test:** `AAA-REVIEW.md` (9.74/10, declared PROVISIONAL)
**FINAL STATUS after post-fix recheck:** **RE-SIGN — PASS, 9.74/10, minimum dimension 9.2, 0 Critical / 0 High** (§7). Fixes were applied by the owning squad **after** the first review; this file preserves the first-review record in §§1–6 and records the recheck in §7.
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with a citation. No artefact, no SEEN. In-video content stays UNKNOWN without an authenticated extraction.
**Scope:** This file only. No existing dossier, ledger, link file, generator or git state was edited by this critic; no commit/push/branch change; no external communication.

## 1. Files read (first review)

`AAA-REVIEW.md`, `01-link-inventory.md`, `16-skill-candidates.md`, `17-workflow-candidates.md`, `19-contradictions.md`, `evidence-ledger.json` (header + full claim sample), `links.jsonl` (header rows), plus four further numbered dossiers: `05-thumbnail-evidence.md`, `10-security.md`, `13-regulatory.md`, `14-data-quality.md` (directory census). Governance read: `AGENTS.md`, `RND-SPECIALIST-ROSTER.md`, `docs/research/playlists/README.md`, board SC rulings on motif grading, contradiction queues and canonical ledger naming.

## 2. Independent checks run (first review; Node 24, inline `node - <<'NODE'`; no files written)

| Check | Result |
|---|---|
| Packet `marketing-growth.json` | `totalLinks=110`, `playlists=6`, `links.length=110`, `unique videoIds=110`, nested `playlists[].videos` sum = 110, playlist extracts 11+10+13+16+28+32=110 |
| `links.jsonl` | 110 rows, 110 unique videoIds, 0 parse failures, 0 rows missing videoId/title/url/evidenceClass/crossReference |
| `evidence-ledger.json` | 110 entries (`MG-001…MG-110`), 110 unique ids, 110 unique videoIds, 2,200 graded claims; declared counts match computed |
| Claim discipline (all 2,200, i.e. >20 sampled) | SEEN 1,464 / INFERRED 233 / UNKNOWN 503; **0** SEEN without citation; **0** UNKNOWN without `resolution`; **0** in-video/transcript/frame/speech claim graded SEEN; **0** citations containing `undefined`/`null` |
| Stratified 20-entry ledger sample | MG-001, 006, 012, 017, 023, 028, 034, 039, 045, 050, 056, 061, 067, 072, 078, 083, 089, 094, 100, 105 — every `inVideoSpeechCodeImages` claim is UNKNOWN; every UNKNOWN claim (3–5 per entry) carries a named step; every SEEN claim has a packet/file citation |
| Dossier item rows | Each of the 18 numbered dossiers contains all 110 unique videoIds in item-level table rows |
| Skill/workflow IDs | All 16 `SKILL-MG-01…16` and all 10 `WF-MG-01…10` referenced in item tables are defined in their catalogues; 0 dangling references |
| Thumbnail archive | 110 entries HTTP 200; six directly opened motifs cited SEEN in `05-thumbnail-evidence.md`, the other 104 UNKNOWN with the file-inspection step |
| Gate scan | Every numbered dossier header carries C09 topic ownership, C01 pre-clearance, `publication_default = human_approval`, external communications = NONE; WF-MG-10 ends at "publish only if authorised (not performed here)"; no external filing, no exploit procedure |

## 3. C09/C01 gate finding (first review)

PASS as an INFERRED/HELD flag set. `13-regulatory.md` holds all 110 rows at "C01 pre-clearance: HELD", with POPIA screens attached only as INFERRED implementation conditions and FSCA/FICA conditional on a regulated financial service actually being offered (UNKNOWN here). `10-security.md` grades copy/steal framing as INFERRED IP/brand risk with no invented exploit; CRD-MG-008 and CRD-MG-014 remain HELD for C01. No claim was sent externally, published, or promoted from title string to verified fact.

## 4. Independent findings (first review)

| Severity | Count | Finding with exact path |
|---|---:|---|
| Critical | 0 | None. |
| High | 0 | None. |
| Low | 2 | **L-1 (now fixed — see §7):** `05-thumbnail-evidence.md` lines 63–172 had the literal string `undefined` in all 110 `index bytes` cells although `thumbnail-index.json#entries[*].bytes` and `links.jsonl#thumbnailArtefact.indexBytes` held real values. **L-2:** all 110 in-video rows remain UNKNOWN (captions 0 bytes, InnerTube LOGIN_REQUIRED, no yt-dlp/ffmpeg) — a disclosed capability boundary with the named extraction step. |
| Informational | 3 | WebP under `.jpg` (CRD-MG-003); `advertisedCount=0` vs extracted 110 (CRD-MG-001); `channel` changes meaning (CRD-MG-002). Recorded, not harmonised. |

## 5. First-review ten-dimension scorecard

| # | Dimension | Provisional | First review | Basis |
|---|---|---:|---:|---|
| 1 | Completeness of artefact set | 9.8 | 9.8 | 23 files; canonical ledger only. |
| 2 | Item-level coverage | 9.8 | 9.8 | 110/110 in packet, JSONL, ledger and every dossier. |
| 3 | Evidence-class discipline | 9.9 | 9.9 | 0 in-video SEEN; 0 UNKNOWN without a named step. |
| 4 | Citation integrity | 9.8 | **9.2** | Lowered for first-review L-1 (110 `undefined` byte cells). |
| 5 | Contradiction registration | 9.6 | 9.6 | 14 contradictions, 0 harmonised. |
| 6 | Gate compliance (C09/C01) | 9.8 | 9.8 | HELD status, human approval, external=NONE. |
| 7 | Six-field record + buckets + steps | 9.7 | 9.7 | Per-link records throughout. |
| 8 | Skill/workflow concreteness | 9.5 | 9.5 | 16 skills + 10 workflows, 0 dangling IDs. |
| 9 | Count accuracy | 9.9 | 9.9 | All declared counts reproduce exactly. |
| 10 | Reproducibility | 9.6 | 9.6 | Deterministic generator in-scope. |

**First-review aggregate: 96.8/10 = 9.68 · minimum 9.2 · Critical 0 · High 0.**

## 6. First-review verdict (superseded by §7)

RE-SIGN with a downward adjustment for L-1; L-1 was referred to the owning squad for a later fix and has since been applied.

## 7. Follow-up independent recheck (post-fix)

**Fix applied after the first review by the owning squad:** `_generator.js` now emits `r.thumb.bytes` into the thumbnail byte cell (line 363) and the generator was re-run; `05-thumbnail-evidence.md` was regenerated; `INDEPENDENT-AAA.md` was preserved. This critic did **not** apply the fix and did **not** edit any generator or dossier.

### Exact re-check commands run (read-only; executed from `/workspace/app`)

```
grep -n "r.thumb.bytes" docs/research/playlists/dossiers/marketing-growth/_generator.js
grep -c '| undefined |' docs/research/playlists/dossiers/marketing-growth/05-thumbnail-evidence.md
node - <<'NODE'
const fs=require('fs');
const base='docs/research/playlists/dossiers/marketing-growth/';
const idx=JSON.parse(fs.readFileSync('docs/research/playlists/thumbnails/marketing-growth/thumbnail-index.json','utf8'));
const idxMap=new Map(idx.entries.map(e=>[e.videoId,e.bytes]));
const jl=fs.readFileSync(base+'links.jsonl','utf8').trim().split('\n').map(JSON.parse);
const jlMap=new Map(jl.map(r=>[r.videoId,r.thumbnailArtefact.indexBytes]));
let rows=0,undef=0,badIdx=0,badJl=0;
for(const l of fs.readFileSync(base+'05-thumbnail-evidence.md','utf8').split('\n')){
  const m=l.match(/^\| (\d+) \| ([A-Za-z0-9_-]{8,}) \| [^|]+ \| (\d+) \| ([^|]+) \|/);
  if(!m)continue; rows++;
  const v=m[2], cell=m[4].trim();
  if(/undefined/i.test(cell))undef++;
  if(Number(cell)!==Number(idxMap.get(v)))badIdx++;
  if(Number(cell)!==Number(jlMap.get(v)))badJl++;
}
const L=JSON.parse(fs.readFileSync(base+'evidence-ledger.json','utf8'));
console.log({rows,undef,badIdx,badJl,ledgerEntries:L.entries.length,claims:L.counts.claims,jsonlRows:jl.length});
NODE
```

### Re-check results

| Check | Result |
|---|---|
| Generator source | `String(r.thumb.bytes ?? '')` present at `_generator.js:363`; canonical source is the thumbnail index |
| `grep -c '| undefined |' 05-thumbnail-evidence.md` | **0** (first review: 110) |
| 110 thumbnail rows vs `thumbnail-index.json#entries[*].bytes` | **0 mismatches** (110/110 exact) |
| 110 thumbnail rows vs `links.jsonl#thumbnailArtefact.indexBytes` | **0 mismatches** (110/110 exact) |
| Regression check | ledger still 110 entries / 2,200 claims; `links.jsonl` still 110 rows; `INDEPENDENT-AAA.md` preserved |

### Final scorecard (L-1 resolved)

Only dimension 4 changes: 9.2 → **9.8**, restoring the provisional citation-integrity score. All other nine dimensions are unchanged from §5.

**Final aggregate: 97.4/10 = 9.74 · minimum dimension 9.2 · Critical 0 · High 0.**

**FINAL VERDICT: RE-SIGN — PASS.** The packet satisfies the ≥9.0 minimum in every dimension and has zero Critical and zero High findings. The post-fix L-1 defect is closed by direct byte-for-byte comparison against both canonical sources. Remaining L-2 (no transcript/frame extraction in this environment) is a disclosed boundary with a named resolution step, not an evidence defect. C09/C01 gates remain intact; no external publication, filing or exploit procedure was authored.
