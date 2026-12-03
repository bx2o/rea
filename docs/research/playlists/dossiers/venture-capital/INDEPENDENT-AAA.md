# INDEPENDENT-AAA — RND-20 re-sign (venture-capital)

**Reviewer:** RND-20 independent critic (group A), spawned by `main` after the ten squads finished — **not** the category captain. This file is the only artefact written by this reviewer.
**Date:** 2026-12-03 · **Programme:** SC-REA-NEOBANK-5.0 · **Category:** `venture-capital`
**Scope:** independent re-sign/lowering of the provisional `AAA-REVIEW.md`. No dossier, ledger, packet or generator was edited; no commit, push or branch change; no external or regulated action.
**Evidence convention:** `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation. Counts below are `SEEN` from the named files or from the read-only Node checks listed in §2.

## 1. Six-field record

| Field | Value |
|---|---|
| Purpose | Independently verify the provisional AAA scorecard and re-sign or lower it against the repo bar (every dimension ≥9, zero Critical/High, byte-exact facts). |
| Inputs | `01-link-inventory.md`, `15-evidence-ledger.md`, `16-skill-candidates.md`, `17-workflow-candidates.md`, `19-contradictions.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `links.jsonl`, `AAA-REVIEW.md`, canonical `docs/research/playlists/venture-capital.json`, thumbnail index and on-disk files. |
| Outputs | This file only. |
| Owning council | RND-20 critic → research-ops / evidence council. |
| Evidence class | SEEN for measured counts, file reads and command output; INFERRED for score interpretation; LIMITATION for verified capability boundary; UNKNOWN for video-internal content. |
| Cross-reference | `RND-SPECIALIST-ROSTER.md`, `README.md`, SC rulings `0176630b` / `14929875` on the shared board. |

## 2. Evidence checks actually run (read-only)

1. **Packet census (Node, `JSON.parse`):** `totalLinks=114`, `links.length=114`, unique `videoId=114`, `playlists.length=6`. Missing-field count across the eight required fields (`videoId,title,channel,duration,url,thumbnail,index,sourcePlaylistId`) = **0 for every field**.
2. **links.jsonl:** 114 rows, 114 parsed, 0 malformed, 114 unique IDs, identical ID set to the packet. Field-wise comparison of `links.jsonl` vs `links[i]`: 1,140 cells checked; 9 differences, all `channelUrl: null` in the JSONL where the packet field is absent — a serialisation choice, not a fabricated value. **LOW**, not a data loss.
3. **Ledger integrity (flattened 1,719 claims):** invalid classes **0**; `SEEN` without citation **0**; `UNKNOWN`/`LIMITATION` without a resolution step **0** (each of the 114 UNKNOWN and 11 LIMITATION claims carries a dedicated `resolutionStep` string, e.g. `CLM-00012`, `CLM-00014`). Class histogram matches the ledger header exactly: SEEN 1261 / INFERRED 333 / LIMITATION 11 / UNKNOWN 114.
4. **20-entry evidence sample** (evenly spread indices 0…1718): every sampled claim had a valid class and a citation; no sampled in-video claim was graded SEEN. Two regex "in-video" hits (`CLM-01022`, `CLM-01127`) were title strings copied verbatim from the packet ("…Framework…" matched the token `frame`) — **false positives**, correctly graded SEEN.
5. **In-video discipline:** 0 non-title/non-motif in-video claims graded SEEN. All 114 in-video rows are UNKNOWN with the authenticated-caption/yt-dlp resolution step.
6. **Fabrication / safety scan (all 20 `.md` files):** 0 transcript/speech/code/diagram assertions; 0 fenced code blocks; 0 affirmative external or regulated actions (no "submitted to regulator", "filed", "emailed", "posted", "deployed to production"). Skills/workflows are candidates with human gates.
7. **Contradictions:** `19-contradictions.md` carries `VC-C01…VC-C12` (12), each with two cited readings, a status and a named, unapplied resolution step. No harmonisation: the 8 occurrences of "harmonis*" are 7 explicit negations plus the header phrase "never harmonised". `VC-C06` (category scope) is explicitly queued to R3, not resolved here.
8. **Artefact check:** 114 thumbnail files exist; magic-byte read shows **105 WEBP / 9 JPEG** under `.jpg` names.
9. **Alias check:** `evidence-ledger.json` and `15-evidence-ledger.json` are byte-identical (MD5 `ab0c91df3a10bdbc48d38acb75044f72`). The alias is harmless but was retained against SC ruling `0176630b`.

## 3. Independent 10-dimension scorecard

| # | Dimension | Score | Basis |
|---|---|---|---|
| 1 | Coverage completeness | 9.8 | 114/114 links, links.jsonl and ledger ID sets match the packet; 0 omissions. |
| 2 | Field fidelity / byte-exact facts | 9.6 | Packet fields 0 missing; 1,140 JSONL cells, 9 benign `null` serialisations. Deduction: dossiers call archived files "JPEG" while 105/114 are WEBP (finding F-01). |
| 3 | Evidence-class discipline | 9.8 | 0 invalid classes; 0 in-video SEEN; all 114 UNKNOWN carry `resolutionStep`. |
| 4 | Citation traceability | 9.6 | 0 SEEN without citation; deduction for the mislabelled thumbnail format and byte counts cited from the index rather than re-downloaded. |
| 5 | Six-field records / step logs | 9.5 | 19/19 dossiers carry the six fields and 10 numbered steps; steps are partly templated. |
| 6 | Four evidentiary buckets | 9.6 | All four present in 19/19; UNKNOWN buckets repeat one resolution step. |
| 7 | Strategic filter / mining concreteness | 9.4 | 10 skills, 8 workflows, all candidates with gates; filters are title-level INFERRED. |
| 8 | Contradiction register fidelity | 9.5 | 12 dual-cited records, none harmonised; VC-C06 awaits R3 arbitration. |
| 9 | Gate / safe-handling / no external action | 9.7 | FSCA/FICA/POPIA/CARF flagged only; human authorisation named; no external act. |
| 10 | Reproducibility / machine-readability | 9.6 | Deterministic generator; alias byte-identical but retained against SC ruling (F-02). |

**Independent mean: 9.61 / 10** (provisional 9.67). **Minimum dimension: 9.4. Critical: 0. High: 0.**

## 4. Findings by severity (exact paths)

| Severity | ID | Finding | Path | Disposition |
|---|---|---|---|---|
| Low | F-01 | "archived JPEGs" is not byte-exact: 105/114 files are RIFF/WEBP under `.jpg` names; SC ruling `14929875` required recording this as a data-quality contradiction, but no `WEBP` token appears in any VC dossier. | `dossiers/venture-capital/01-link-inventory.md:38,200`; `05-thumbnail-evidence.md:38`; `15-evidence-ledger.md:38`; `16-skill-candidates.md:38`; `17-workflow-candidates.md:38`; `19-contradictions.md:38` | Record, do not rename. Non-blocking. |
| Low | F-02 | Duplicate ledger alias retained after SC ruling `0176630b` said a duplicate is not required (it is byte-identical, so no factual error). | `dossiers/venture-capital/15-evidence-ledger.json`; `AAA-REVIEW.md:75,94` | Optional cleanup by main; no score risk. |
| Low | F-03 | 9 JSONL rows serialise an absent `channelUrl` as `null`. | `dossiers/venture-capital/links.jsonl` | Benign representation; keep verbatim. |

**No Critical or High finding.** No fabricated transcript/code/image, no harmonised contradiction, no external or regulated action was observed.

## 5. Visual observation vs classification label

No thumbnail was opened in this category, so no motif is graded SEEN. File existence, HTTP status and byte counts are SEEN from the cited index; visual motif is UNKNOWN with a named inspection step. There is no classification label promoted to SEEN.

## 6. Verdict

**LOWERED** — provisional 9.67 is reduced to **9.61/10** on findings F-01…F-03. The packet still clears the AAA bar (all ten dimensions ≥9, zero Critical/High). This review supersedes the captain self-review recorded in `AAA-REVIEW.md`. Promotion to `Done/` remains a human decision; no dossier was edited by this reviewer.
