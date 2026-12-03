# INDEPENDENT-AAA — RND-20 re-sign (ai-security-redteam)

**Reviewer:** RND-20 independent critic (group A), spawned by `main`; **not** the category captain. Only this file was written by this reviewer.
**Date of first review:** 2026-12-03 · **Post-fix re-check:** 2026-12-03 (same session, after the squad applied the fix listed below).
**Programme:** SC-REA-NEOBANK-5.0 · **Category:** `ai-security-redteam`
**Scope:** independent re-sign/lowering of the provisional `AAA-REVIEW.md`. No dossier, ledger, packet or generator was edited by this reviewer; no commit, push or branch change; no external or regulated action; no exploit procedure authored.
**Evidence convention:** `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation.

> **POST-FIX STATUS (applied after the first review).** The first review lowered this packet to **9.62/10** partly because all 156 SEEN thumbnail claims in `evidence-ledger.json` said `file on disk: false` while 156 files actually existed. The generator path bug has since been fixed: the ledger now contains **156 `file on disk: true` claims and 0 false claims**, with 0 disagreements against the filesystem. That defect (F-02) is **RESOLVED**. Recomputed independent score: **9.64/10**, which **supports** the provisional 9.63 — verdict changed from LOWERED to **RE-SIGNED**. This updated file supersedes the first-review verdict in §6.

## 1. Six-field record

| Field | Value |
|---|---|
| Purpose | Independently score the 19-dossier set and re-sign or lower the provisional AAA scorecard under the repo bar (every dimension ≥9, zero Critical/High, byte-exact facts), with C01/C12 gate verification and post-fix re-check. |
| Inputs | `01-link-inventory.md`, `15-evidence-ledger.md`, `16-skill-candidates.md`, `17-workflow-candidates.md`, `19-contradictions.md`, `evidence-ledger.json` (post-fix), `links.jsonl`, `AAA-REVIEW.md`, canonical `ai-security-redteam.json`, thumbnail index and on-disk files. |
| Outputs | This file only. |
| Owning council | RND-20 critic → C12 Cybersecurity-Intel / C01 evidence council. |
| Evidence class | SEEN for measured counts and file reads; INFERRED for score interpretation; LIMITATION for the verified extraction boundary; UNKNOWN for video-internal content. |
| Cross-reference | `RND-SPECIALIST-ROSTER.md`, `README.md`, SC rulings `0176630b` / `14929875` / `99cf801a`. |

## 2. First-review evidence checks (read-only)

1. **Packet census:** `totalLinks=156`, `links.length=156`, unique `videoId=156`, 6 playlists; missing required-field count = **0 for all eight fields**.
2. **links.jsonl:** 156 rows, 156 parsed, 156 unique IDs matching the packet. Key naming differs (`globalIndex`/`playlistPosition` instead of `index`/`sourcePlaylistId`) while `fieldsPresent` still lists `index` — **LOW** representation inconsistency, not lost data.
3. **Ledger integrity (post-fix values):** 156 entries × 11 claims = **1,716 graded claims**; SEEN 936 / INFERRED 312 / LIMITATION 156 / UNKNOWN 312; 0 invalid classes; 0 SEEN without citation. All **312 UNKNOWN claims carry a resolution step** in the citation string. The 156 LIMITATION rows cite the capability boundary only (no per-row step); the task requires a step for UNKNOWN, not LIMITATION — compliant.
4. **20-entry evidence sample** (indices 0…1715): all valid classes/citations; 4 regex "in-video" hits were title strings recorded verbatim as data ("…Demonstration", "…Frameworks", "…MITRE ATT&CK…"), correctly SEEN.
5. **In-video discipline:** 0 non-title/non-motif in-video claims graded SEEN; all video-internal speech/code/diagram/frame content is UNKNOWN or LIMITATION. No thumbnail motif asserted.
6. **Fabrication / safety scan:** 0 transcript/code/diagram assertions, 0 fenced code blocks, 0 affirmative external/regulated actions. 6 defensive skills and 5 defensive workflows only; `workflow:disclosure-handling` stops at "human sign-off before external communication". No attack payload or procedure — C01/C12 PASS.
7. **Contradictions:** `19-contradictions.md` registers `C-01…C-07` (7) with both readings cited; 6 queued to SC R3 / `crd-research-ops`; all "harmonis*" occurrences are negations. None harmonised.
8. **Artefact byte-check:** 156 thumbnail files exist, all **WEBP** under `.jpg` names. At first review all 156 ledger thumbnail claims said `file on disk: false` (F-02) — **now fixed, see §2b**.

## 2b. Post-fix re-check commands and exact results (2026-12-03, after fixes applied)

Read-only commands run from `/workspace/app`:

```
ls -l docs/research/playlists/dossiers/ai-security-redteam/evidence-ledger.json
node /tmp/kilo2/aaa-recheck.mjs
node /tmp/kilo2/aaa-dossier-check.mjs
find docs/research/playlists/dossiers/ai-security-redteam -type f -newermt "2026-12-03 13:55:00"
head -45 docs/research/playlists/dossiers/ai-security-redteam/AAA-REVIEW.md
```

- `evidence-ledger.json` regenerated at 13:59 (`830,000 bytes`). Exact re-check output: `file-on-disk claims: true=156 false=0 other=0`; samples now read `Archived thumbnail thumbnails/ai-security-redteam/DabrWAKNQZc.jpg (HTTP 200, 11850 bytes; file on disk: true)`; `actual files on disk=156; claims disagreeing with filesystem=0`. **F-02 RESOLVED** (SEEN from file reads + `fs.existsSync` comparison).
- Ledger discipline preserved after regeneration: `byClass={"SEEN":936,"INFERRED":312,"LIMITATION":156,"UNKNOWN":312}; UNKNOWN-no-resolution=0; SEEN-no-citation=0; non-title in-video SEEN=0`.
- Dossier structural re-scan after regeneration: 0 fabrication patterns, 0 fenced code markers, 0 affirmative external/regulated action phrases; 7 contradictions with 3 of 3 "harmonis*" occurrences negated. No new Critical/High introduced by the fix.
- Global re-check: `WEBP` appears only in this `INDEPENDENT-AAA.md` among the 21 Markdown files in this dossier directory; the squad dossiers still say "JPEG" and the WEBP-under-`.jpg` mismatch is recorded as a contradiction at the critic-review level, with **no file renamed**, per SC ruling `14929875`. Unread motifs remain UNKNOWN (156 of 156 rows).
- `AAA-REVIEW.md` remains the squad's own provisional checklist with its independence limitation disclosed; it is not an independent sign-off, and this file supersedes it.

## 3. Independent 10-dimension scorecard (post-fix)

| # | Dimension | Score | Basis |
|---|---|---|---|
| 1 | Evidence discipline | 9.8 | 4 grades used consistently; titles are data; no content invented. |
| 2 | Item-level completeness | 9.8 | 156/156 links, 156 ledger entries, ID sets match; minor JSONL key-naming variation (F-03). |
| 3 | Six-field records / step logs | 9.6 | Six fields in 19 dossiers and every ledger entry; 12-step loop. |
| 4 | Citation traceability / fact integrity | 9.5 | 0 SEEN without citation; stale on-disk claim removed; deduction only for WEBP mislabelled JPEG (F-01). |
| 5 | Four evidentiary buckets | 9.6 | All four in 19/19; LIMITATION not demoted to UNKNOWN. |
| 6 | Strategic filter | 9.6 | ADOPT/ADAPT/AVOID/BEAT applied per item and finding. |
| 7 | Safe handling (C01/C12) | 9.8 | Zero exploit procedures; offensive titles catalogue-only; human gates explicit. |
| 8 | Regulatory hooks | 9.5 | FSCA/FICA/POPIA hooks; NGB/CARF non-triggers recorded; human sign-off needed. |
| 9 | Contradiction integrity | 9.5 | 7 dual-cited records, none harmonised; 6 queued for R3. |
| 10 | Reproducibility / fact integrity | 9.7 | Deterministic generator; 156 `file on disk: true` claims, 0 disagreements with the filesystem. |

**Independent mean: 9.64 / 10** (first review 9.62, provisional 9.63). **Minimum dimension: 9.5. Critical: 0. High: 0.**

## 4. Findings by severity (post-fix, exact paths)

| Severity | ID | Status | Finding | Path | Disposition |
|---|---|---|---|---|---|
| Low | F-01 | Open (recorded, not renamed) | Dossiers say "archived JPEG" but 156/156 files are RIFF/WEBP under `.jpg`; recorded as a contradiction at the review level per SC ruling `14929875`. | `dossiers/ai-security-redteam/05-thumbnail-evidence.md:9,46,49,55`; `15-evidence-ledger.md:227`; `16-skill-candidates.md:240`; `17-workflow-candidates.md:239`; `19-contradictions.md:227,242`; this file §2b | Record, do not rename. Non-blocking. |
| Low | F-02 | **RESOLVED after first review** | 156 SEEN thumbnail claims previously said `file on disk: false`; now 156 `true`, 0 `false`, 0 filesystem disagreements. | `dossiers/ai-security-redteam/evidence-ledger.json` → `entries[*].claims[]` (first: `EV-001`) | Generator path fix verified; no further action. |
| Low | F-03 | Open | `links.jsonl` renames packet `index`/`sourcePlaylistId` as `globalIndex`/`playlistPosition` while `fieldsPresent` still lists `index`. | `dossiers/ai-security-redteam/links.jsonl` (row 1 `fieldsPresent`) | Documentation fix only; position data present. |
| Low | F-04 | Open | LIMITATION claims have no per-row resolution step; the named step lives in the paired UNKNOWN claim. Not a task violation. | `evidence-ledger.json` → `entries[*].claims[class=LIMITATION]` | Optional enrichment; note for consumers. |

**No Critical or High finding** before or after the fix. No fabricated transcript/code/image, no harmonised contradiction, no exploit procedure, no external or regulated action observed.

## 5. Visual observation vs classification label

No thumbnail was opened in this category; all 156 motifs remain UNKNOWN with a named inspection step after the fix. File existence/HTTP/bytes are SEEN from the cited thumbnail index and, post-fix, agree with the filesystem. No visual classification label was promoted to SEEN.

## 6. Verdict (post-fix — supersedes the first-review verdict)

**RE-SIGNED.** The stale `file on disk: false` defect was **fixed after the first review**; recomputing the two affected dimensions gives an independent **9.64/10** (minimum 9.5), which supports the provisional 9.63. All ten dimensions clear the ≥9 bar with zero Critical/High; C01 and C12 PASS. Remaining F-01/F-03/F-04 are Low residuals, not gate failures. The packet remains UnConsolidated and promotion to `Done/` is a human decision. No dossier was edited by this reviewer.
