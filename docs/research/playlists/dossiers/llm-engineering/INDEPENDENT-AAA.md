# INDEPENDENT-AAA — RND-20 re-sign (llm-engineering)

**Reviewer:** RND-20 independent critic (group A), spawned by `main`; **not** the category captain. This file is the only artefact written by this reviewer.
**Date:** 2026-12-03 · **Programme:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering`
**Scope:** independent re-sign/lowering of the provisional `AAA-REVIEW.md`. No dossier, ledger, packet, generator or `_generated/` fragment was edited; no commit, push or branch change; no external or regulated action.
**Evidence convention:** `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation.

## 1. Six-field record

| Field | Value |
|---|---|
| Purpose | Independently verify the 19-dossier set against the repo AAA bar (every dimension ≥9, zero Critical/High, byte-exact facts) and re-sign or lower the provisional scorecard. |
| Inputs | `01-link-inventory.md`, `15-evidence-ledger.md`, `16-skill-candidates.md`, `17-workflow-candidates.md`, `19-contradictions.md`, `evidence-ledger.json`, `links.jsonl`, `AAA-REVIEW.md`, canonical `llm-engineering.json`, thumbnail index and on-disk images. |
| Outputs | This file only. |
| Owning council | RND-20 critic → C11/C12/C01 gates, research-ops evidence council. |
| Evidence class | SEEN for measured counts, packet fields and directly opened images; INFERRED for score interpretation and title-derived labels; LIMITATION for the verified capability boundary; UNKNOWN for video-internal content. |
| Cross-reference | `RND-SPECIALIST-ROSTER.md`, `README.md`, SC rulings `0176630b` / `14929875` / `99cf801a`. |

## 2. Evidence checks actually run (read-only)

1. **Packet census:** `totalLinks=127`, `links.length=127`, unique `videoId=109` (18 cross-listed), 6 playlists (37/9/18/38/17/8). Missing required-field count = **0 for all eight fields**.
2. **links.jsonl:** 127 rows, 127 parsed, 127 unique-ID placements (109 unique IDs) matching the packet. Field-wise comparison of all ten harvested fields against `links[i]`: **1,270 cells, 0 differences** — the strongest byte-exact result among the four categories.
3. **Ledger integrity:** 520 claims (508 link claims, 12 aggregates); classes SEEN 273 / INFERRED 3 / LIMITATION 3 / UNKNOWN 241; 0 invalid classes; **0 SEEN without citation**; **0 UNKNOWN/LIMITATION without a resolution step**. No in-video claim graded SEEN.
4. **20-entry evidence sample** (evenly spread indices 0…519): `-M` metadata SEEN with packet citation, `-TH` file-existence SEEN with file citation, `-MOTIF` SEEN only for opened images or UNKNOWN with inspection step, `-VID` UNKNOWN with authenticated-caption step, aggregate `A-12` LIMITATION with a named step. All consistent.
5. **Visual observation vs classification (SC ruling `99cf801a`):** the 7 motif SEEN claims that contain in-video-looking vocabulary (`L002-MOTIF`, `L027-MOTIF`, `L031-MOTIF`, `L038-MOTIF`, `L047-MOTIF`, `L065-MOTIF`, `L103-MOTIF`) were inspected. I independently opened `JNnUGln7C58.jpg` (plain blue studio, presenter in red polo, no text overlay), `Ub3GoFaUcds.jpg` (split red Stanford panel "Lecture 1 / Transformers / End-to-end walkthrough / CME 295", presenter in red polo) and `-DGMjrOiyO8.jpg` (NPTEL dark-blue/red "Introduction to LARGE LANGUAGE MODELS … ENROL NOW! … Visit nptel.ac.in", two presenters, crest). All descriptions match the cited images. `L027` and `L038` correctly share the one cross-listed poster. These are **visual observations**, not in-video claims; classification labels remain INFERRED.
6. **Fabrication / safety scan (all 20 `.md` files):** 0 transcript/code/diagram assertions, 0 fenced code blocks, 0 affirmative external or regulated actions. Skills/workflows are candidates, unregistered; `WF-LLME-03` exits at a LIMITATION and requires credential authorisation plus a secret scan before any re-grade.
7. **Contradictions:** `19-contradictions.md` registers `CRD-LLME-01…12` (12), each with two citations, axis, status, owner and unapplied resolution step; 0 harmonisations. `CRD-LLME-10` explicitly separates file-existence SEEN from image-content SEEN/UNKNOWN; `CRD-LLME-09` records the SC ledger-filename ruling without emitting an alias.
8. **Artefact byte-check:** 127 thumbnail index entries, 109 files on disk, all **109 RIFF/WEBP** under `.jpg` names. Dossiers say "JPEG" (finding F-01).
9. **Roster alias:** no `15-evidence-ledger.json` duplicate, per SC ruling `0176630b` — correct.

## 3. Independent 10-dimension scorecard

| # | Dimension | Score | Basis |
|---|---|---|---|
| 1 | Coverage completeness | 9.8 | 127/127 link rows across 14 item tables and 07; links.jsonl 127; ledger 127/127 covered. |
| 2 | Field fidelity / byte-exact facts | 9.6 | 1,270/1,270 JSONL cells match the packet; opened-image descriptions verified. Deduction: "JPEG" over 109 WEBP files (F-01). |
| 3 | Evidence-class discipline | 9.8 | 0 in-video SEEN; 241 UNKNOWN with steps; observations SEEN from cited images, labels INFERRED. |
| 4 | Citation integrity | 9.7 | 0 SEEN without citation, 0 UNKNOWN without step; file existence separated from image content. |
| 5 | Six-field records / step logs | 9.5 | 19/19 dossiers carry six fields and an 8-step log. |
| 6 | Four evidentiary buckets | 9.4 | All four in 19/19; buckets are compact in the synthesis registers. |
| 7 | Strategic filter / mining concreteness | 9.4 | 9 skills, 8 workflows with gates, first tests and acceptance criteria; candidates only. |
| 8 | Contradiction register | 9.5 | 12 dual-cited rows, none harmonised; axis artifacts labelled by axis. |
| 9 | Gate / safe-handling / no external action | 9.6 | C01 HELD, C11 HELD, C12 HELD; no credential use, submission or comms; no fabricated transcript. |
| 10 | Reproducibility / automation | 9.3 | Deterministic generator; 100 unique posters remain unopened (disclosed Medium, SC-authorised optional pass); no monetary cost model. |

**Independent mean: 9.56 / 10** (provisional 9.45). **Minimum dimension: 9.3. Critical: 0. High: 0.**

## 4. Findings by severity (exact paths)

| Severity | ID | Finding | Path | Disposition |
|---|---|---|---|---|
| Low | F-01 | Dossiers call archived files "JPEG" but 109/109 are RIFF/WEBP under `.jpg`; SC ruling `14929875` required recording this mismatch, and no `WEBP` token appears in any dossier. | `dossiers/llm-engineering/01-link-inventory.md:31`; `05-thumbnail-evidence.md:10,18,21,31`; `08-reconstruction.md`; `09-artifact-hunt.md`; `16-skill-candidates.md`; `17-workflow-candidates.md`; `19-contradictions.md`; `AAA-REVIEW.md:31` | Record as data-quality contradiction; do not rename. Non-blocking. |
| Medium (disclosed) | F-02 | Only 9 of 109 unique posters were opened; 114 link rows have UNKNOWN motif. | `llm-engineering/AAA-REVIEW.md:52` (M2); `15-evidence-ledger.md:52` | Optional SC-authorised `read` pass; motif stays UNKNOWN until then. Already disclosed by the squad. |
| Low | F-03 | No monetary cost model; only axis-labelled watch-time totals. | `AAA-REVIEW.md:58` (L4); `12-cost.md` | Requires C11-approved rates; not an evidence defect. |
| Low | F-04 | Provisional scorecard was a captain self-review (its own disclosure, line 3). | `AAA-REVIEW.md:3,54,76` | Resolved by this independent review; no score risk. |

**No Critical or High finding.** No fabricated transcript/code/image, no harmonised contradiction, no external or regulated action observed.

## 5. Verdict

**RE-SIGNED.** The provisional 9.45/10 is supported; this independent assessment scores **9.56/10** (minimum 9.3, zero Critical/High), so no downward adjustment is warranted. Findings F-01…F-04 are disclosed residuals, not gate failures. All ten dimensions clear the ≥9 bar and the packet remains UnConsolidated; promotion to `Done/` stays a human decision. No dossier was edited by this reviewer.
