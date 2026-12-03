# RND-20 — AAA Review (venture-capital dossier set)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Reviewer:** squad captain acting as RND-20 reviewer (self-review — independence limitation disclosed in R-01) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every score cites a measured check or a named file.
**Canonical status:** Derived UnConsolidated review artefact. Source of truth remains `docs/research/playlists/venture-capital.json`.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Score the 19-dossier venture-capital set on 10 dimensions; enforce minimum 9.0 and zero Critical/High; record honest residuals. |
| Inputs | `01-link-inventory.md`…`19-contradictions.md`, `evidence-ledger.json`, `links.jsonl`, `_generate.js`, source packet and thumbnail index. |
| Outputs | `AAA-REVIEW.md` only. This reviewer did not edit any dossier or ledger. |
| Owning council | RND-20 critic → research-ops / evidence council. |
| Evidence class | SEEN for measured counts and command output; INFERRED for score interpretation; LIMITATION for boundaries; UNKNOWN for unreviewed in-video content. |
| Cross-reference | `RND-SPECIALIST-ROSTER.md`, `unconsolidated-dossier-builder/SKILL.md`, `rnd-single-focus-loop/SKILL.md`, `video-metadata-forensics/SKILL.md`, `18-optimisation-log.md`. |

## Independence disclosure (material)

An independent RND-20 subagent was requested but could not be spawned: `subagent depth limit reached (1)` — this session is itself a child and cannot create nested subagents. The review below is therefore a **measured captain self-review**, not an independent critic pass. This is recorded as residual **R-01 (Medium)** and is the reason no dimension is scored 10.0. The board was notified (`INFO` to `main`, 2026-12-03).

## Numbered process log

1. `LOAD` — `node docs/research/playlists/dossiers/venture-capital/_generate.js` → 19 dossiers, 1719 ledger claims, 114 links (SEEN).
2. `VERIFY` — `node --check _generate.js` → no syntax errors (SEEN).
3. `MEASURE` — counted data rows in all 19 dossiers: 01–14 have 114 rows each; 18 has 9; 15–17 and 19 have role-appropriate registries (SEEN).
4. `MEASURE` — escape-aware parse of `01-link-inventory.md`: 114 rows × 11 copied fields = **1254/1254 cells byte-exact** against `links[0..113]` (SEEN).
5. `MEASURE` — ledger validation: 114 `linkIndex` entries, every link ≥10 claim IDs, 0 invalid classes, 0 missing citations, 0 missing verifications, 0 UNKNOWN claims without `resolutionStep` (SEEN).
6. `MEASURE` — structural check: 19/19 dossiers contain six-field record, exactly 10 numbered process steps, all four evidentiary buckets, a strategic-filter table and a closing report (SEEN).
7. `MEASURE` — 39 strategic-filter finding rows across the 19 dossiers; 12 recorded contradictions `VC-C01…VC-C12` (SEEN).
8. `MEASURE` — boundary probe re-run: `curl … timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr` → HTTP 200 / 0 bytes; `command -v yt-dlp ffmpeg` → MISSING (SEEN/LIMITATION).
9. `MEASURE` — determinism: two consecutive generator runs produced identical MD5s (`01-link-inventory.md` = `242166939443c23fac069cf7273c57c5`, `evidence-ledger.json` = `ab0c91df3a10bdbc48d38acb75044f72`) (SEEN).
10. `SCORE` — 10 dimensions scored below; gate applied (min 9.0, zero Critical/High) (INFERRED from SEEN measurements).

## Four evidentiary buckets

### Evidence (Seen)

- 114/114 item-level rows in `01-link-inventory.md`; 114 `links.jsonl` lines; 114 `linkIndex` entries.
- 1254/1254 byte-exact copied field cells against the source packet.
- 1719 ledger claims: SEEN 1261 · INFERRED 333 · LIMITATION 11 · UNKNOWN 114.
- 19/19 dossiers with all required structural sections; 114/114 archived thumbnail files indexed with HTTP 200.
- Caption endpoint HTTP 200 / 0 bytes; `yt-dlp` and `ffmpeg` absent.

### Recovered Graph (Synthesised)

- Deterministic sub-theme tags, duration buckets, authority tiers and provisional strategic filters derived only from copied fields (INFERRED).
- Score interpretation (INFERRED from measured SEEN checks); no score is itself a source claim.

### Limitations

- Self-review instead of independent critic (R-01).
- In-video content unavailable: captions empty, no frame extractor; no transcript claim anywhere (LIMITATION).
- Thumbnail visual motifs not opened; only file/http/bytes are SEEN (LIMITATION).

### Unknowns

- Content of all 114 videos. Resolution step: authenticated caption/frame extraction with `yt-dlp` and credentials, then re-grade.
- Truth of title-level claims (e.g. "90% of LATAM founders", "REAL Traction Metrics"). Resolution step: same, plus source verification.

## Scorecard (10 dimensions)

| # | Dimension | Score | Evidence / one-sentence basis | Finding severity |
|---|---|---|---|---|
| 1 | Coverage completeness | 9.8 | 114/114 links have an item row and ≥10 ledger claims; 0 omissions (SEEN). Deduction only for self-review of coverage (R-01). | None |
| 2 | Field fidelity vs source packet | 9.9 | Escape-aware comparison: 1254/1254 copied cells match `links[i]` exactly; 0 field diffs vs `playlists[j]` (SEEN). | None |
| 3 | Evidence-class discipline | 9.7 | 0 invalid classes; four classes used consistently; LIMITATION not demoted to UNKNOWN; 1 point withheld for 11 LIMITATION claims bundled at corpus level (R-06). | Low |
| 4 | Citation traceability | 9.6 | Every claim has `source` + `citation` + `verification` (0 missing); deduction for thumbnail byte counts cited from the index, not re-downloaded this session (R-04). | Low |
| 5 | Process-log granularity | 9.5 | 19/19 dossiers carry exactly 10 numbered steps with tool/command and output; deduction because steps are partly templated per role (R-05). | Low |
| 6 | Four evidentiary buckets | 9.6 | All four headings present in 19/19 dossiers with role-specific content; deduction because UNKNOWN buckets repeat the same resolution step (R-02). | Low |
| 7 | Strategic filter per finding | 9.4 | 39 findings carry ADOPT/ADAPT/AVOID/BEAT with rationale and class; deduction because filters are provisional title-level INFERRED judgments (R-03). | Low |
| 8 | Contradiction register fidelity | 9.5 | 12 records `VC-C01…VC-C12`, both sides cited, never harmonised; deduction because no R3 arbitration was performed here (R-07). | Low |
| 9 | UNKNOWN handling / fail-closed | 9.8 | 114 in-video UNKNOWN claims, all with resolution steps; 0 fabricated transcript/frame claims; boundary re-verified by command. | None |
| 10 | Reproducibility and machine-readability | 9.9 | `_generate.js` is deterministic (identical MD5 on rerun); `evidence-ledger.json` parses and `15-evidence-ledger.json` is byte-identical. | None |

**Average: 9.67 / 10** (sum 96.7 ÷ 10). **Gate: PASS** (≥ 9.0).
**Critical findings: 0. High findings: 0.**

## Residual register (honest, not demoted)

| ID | Severity | Residual | Why it remains | Resolution step |
|---|---|---|---|---|
| R-01 | Medium | No independent RND-20 critic | Nested subagent blocked by depth limit; this is a self-review | Run an independent critic from `main` against the dossier directory |
| R-02 | Medium | In-video content UNKNOWN for all 114 links | `timedtext` 200/0 bytes; `yt-dlp`/`ffmpeg` absent | Authenticated caption/frame extraction, then re-grade and re-run generator |
| R-03 | Low | Sub-themes and filters are title-level INFERRED | No transcript or frame to verify delivered content | Same extraction step; compare claims against titles |
| R-04 | Low | Thumbnail bytes not re-downloaded in this pass | Archive index and 114 files were verified, not re-fetched | Re-download and hash if byte-level freshness is required |
| R-05 | Low | Process steps partly templated | Generator assembles a common verified baseline per role | Add role-unique command traces in a future pass |
| R-06 | Low | 11 corpus-level LIMITATION claims | Environment boundary reported once per capability, not per link | Expand per-link where downstream consumers require it |
| R-07 | Low | `VC-C06` scope conflict not arbitrated | R3 arbitration is a human/SC action, outside this squad's authority | SC arbitration inside 24 h; queue remains in `crd-research-ops` |

## Closing report

- **Done:** 19 dossiers, `evidence-ledger.json`, byte-identical `15-evidence-ledger.json`, `links.jsonl`, reproducible generator, this review.
- **Evidence classes:** SEEN (harvest fields, archive files, command output), INFERRED (named derivation rules and scores), LIMITATION (verified boundaries), UNKNOWN (in-video content with resolution steps).
- **Files touched:** only `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push, branch change, credential use, external communication or regulated submission.
- **Not done:** independent critic pass (R-01), transcript/frame extraction (R-02), visual motif inspection (R-04), arbitration (R-07).
- **Open gates:** FSCA/FICA/POPIA/CARF screens flagged in `13-regulatory.md` for any future money/data-facing reuse; human authorisation required before any such step.
- **Next action:** obtain authenticated captions/frames, resolve the 9 sentinel durations and 105 missing dates, then re-run `_generate.js` and commission an independent RND-20 critic pass from `main`.
