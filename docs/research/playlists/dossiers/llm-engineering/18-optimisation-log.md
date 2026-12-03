# 18 — Optimisation Analyst (RND-18)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record one measured improvement per iteration, with before/after values and the single dimension changed. |
| Inputs | Generator output and command logs from this run; counts from 01–16; SC ruling board `0176630b`. |
| Outputs | This dossier: 9 measured iterations (OPT-01…OPT-09) and 3 untested hypotheses (OPT-H1…H3). |
| Owning council | C11 Dev Engineering with `crd-workflow-orchestrator`; C04 for research reproducibility. |
| Evidence class | SEEN (command outputs/before-after counts), INFERRED (hypotheses), UNKNOWN (future yield). |
| Cross-reference | `00-generate-inventory.mjs`; `01-link-inventory.md`; `05-thumbnail-evidence.md`; `16-skill-candidates.md`; `AAA-REVIEW.md`. |

## Process log (single focus: one improvement per pass)

1. **DECLARE_FOCUS** — variable: one correctness or discipline dimension per iteration.
2. **LOAD_ITEM** — one failing or weak output from the previous pass.
3. **EXTRACT** — captured exact before value from command output.
4. **GRADE** — before/after values SEEN; hypotheses INFERRED; future yield UNKNOWN.
5. **RECORD** — one OPT row per change; nothing is claimed as a video-content improvement.
6. **VERIFY** — re-ran the relevant command and compared values.
7. **IMPROVE** — changed exactly one dimension per iteration; no source data modified.
8. **ITERATE** — 9 executed iterations; 3 hypotheses queued, not executed.

## Evidence (Seen)

| ID | Dimension changed | Before (SEEN) | After (SEEN) | Evidence / command |
|---|---|---|---|---|
| OPT-01 | Markdown separator generation | `TypeError: header.map is not a function`; 0 fragments | 13 fragments generated; 127-row tables emitted | `node 00-generate-inventory.mjs --generate` outputs |
| OPT-02 | Workspace root path | `ROOT` resolved to `/workspace/app/docs` (thumbnail stat would miss) | `ROOT` resolved to `/workspace/app`; 109/109 files stat'd, 0 byte mismatches | Node `path.resolve` + stat check |
| OPT-03 | Inspected-motif key | `_JvTIUhdx_8` would not match videoId `_JvTIUhdx-8` | 9/9 opened posters map to 13 SEEN motif claim rows | generator key fix + ledger check |
| OPT-04 | Duration axis labelling | one unlabelled total risked comparing 583,298 with 470,123 s | two labelled totals + 113,175 s duplicate gap explained | `04`, `12` count output |
| OPT-05 | Thumbnail evidence class | file presence was initially treated as visual evidence | existence SEEN (127/127), motif SEEN for 13 link rows / 9 unique IDs, UNKNOWN for 114 rows | `05` + ledger `L###-TH`/`-MOTIF` |
| OPT-06 | Artifact-token contamination | 35 `Transformers` hits counted as potential code artifacts | labelled as course-series tokens; PyTorch-family 4 rows, Triton 2 rows | `09` token counts |
| OPT-07 | Title framing granularity | all 118 lecture-like titles in one class | 118 course-lecture / 1 question hook / 3 event-guest / 5 descriptive | `02` framing counts |
| OPT-08 | Ledger naming compliance | duplicate `15-evidence-ledger.json` emitted | alias removed; canonical `evidence-ledger.json` retained; 520 claims unchanged | SC ruling board `0176630b`; directory listing |
| OPT-09 | RND-01 output contract | no `links.jsonl` | 127 JSONL rows, one per link, with citation and thumbnail path | generator `--generate` output |

## Recovered Graph (Synthesised)

- `INFERRED`: each improvement was attributable to a single change; none was a side effect of another iteration except OPT-02→OPT-03 (both generator corrections, measured separately).
- `INFERRED`: the most valuable discipline gain was OPT-05, because it prevents an entire class of false SEEN claims.
- `INFERRED`: OPT-04 and OPT-09 are reusable across all ten programme categories.

## Limitations

- Improvements are measured against this run only; no cross-category A/B test was performed (`LIMITATION`, source: this packet).
- The three hypotheses below are INFERRED and must not be reported as results.
- No video-content improvement is claimed: the corpus was not changed.

## Unknowns

- Accuracy gain from OPT-06 on other categories — `UNKNOWN`. Resolution step: rerun token rules on a second packet and compare false-positive counts.
- Whether 9 poster samples are representative of 109 — `UNKNOWN`. Resolution step: inspect all 109 with `read` (authorised by SC, board `14929875`) and classify templates.
- Whether removing the roster alias affects any downstream consumer — `UNKNOWN`. Resolution step: ask consumers to reference canonical `evidence-ledger.json`; main has already ruled canonical.

## Strategic filter

- **ADOPT** — OPT-04, OPT-05, OPT-08, OPT-09 as mandatory checks in every category packet.
- **ADAPT** — OPT-01/OPT-02/OPT-03 as generator self-test items before any dossier write.
- **AVOID** — reporting hypotheses OPT-H1…H3 as measured outcomes.
- **BEAT** — add an assertion suite that fails the generator when row counts, motif classes or axis labels drift.

## Untested hypotheses (INFERRED — not results)

- **OPT-H1:** inspecting all 109 posters would raise SEEN motif coverage from 9/109 to ~109/109; measure by file-citation count.
- **OPT-H2:** authenticated captions would convert a substantial share of 241 UNKNOWN claims to SEEN; measure by class histogram after enrichment.
- **OPT-H3:** a handle-format assertion at harvest would eliminate the 22 numeric-channel rows; measure by `channelUrl` presence after re-harvest.

## Closing report

- **Done:** 9 measured single-dimension improvements; 3 labelled hypotheses.
- **Evidence classes:** SEEN (before/after outputs), INFERRED (hypotheses), UNKNOWN (future yields), LIMITATION (packet-only scope).
- **Files touched:** this dossier.
- **Not done and why:** no cross-category test; no enrichment hardware.
- **Open gates:** assertion-suite gate; independent AAA gate.
- **Next action:** RND-19 records the contradictions that these iterations did not resolve.
