# 17 — Workflow-Mining Engineer (RND-17)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated. **All workflows below are CANDIDATES; none registered** (SC ruling, board `14929875`).

## Six-field record

| Field | Value |
|---|---|
| Purpose | Convert repeated multi-step sequences in this investigation into concrete candidate workflows with named gates and owners. |
| Inputs | 01–16 dossiers; generator and verification commands; SC governance rules R1–R4; verified capability boundaries. |
| Outputs | Eight candidate workflows (WF-LLME-01…08) with steps, gates, outputs and first-run acceptance. |
| Owning council | C04 via `crd-research-ops` for authoring; C11/C12/C01/C15 as named gate owners; registration decision reserved to main. |
| Evidence class | SEEN (commands/counts/artefacts from this run), INFERRED (workflow generalisation), UNKNOWN (future yield). |
| Cross-reference | `16-skill-candidates.md`; `18-optimisation-log.md`; `19-contradictions.md`; `AAA-REVIEW.md`. |

## Process log (single focus: repeatable sequence)

1. **DECLARE_FOCUS** — variable: a sequence of ≥4 steps repeated across roles. Dimension improved: adding explicit gates and owners to each sequence.
2. **LOAD_ITEM** — one role dossier at a time.
3. **EXTRACT** — copied the process-log command chain (`--generate` → read → check → `--assemble`).
4. **GRADE** — sequence execution SEEN; generalisation INFERRED; future yield UNKNOWN.
5. **RECORD** — eight workflow candidates below.
6. **VERIFY** — every workflow cites at least one SEEN artefact from this packet; none assumes captions are available.
7. **IMPROVE** — inserted a fail-closed capability gate into every workflow that touches video content.
8. **ITERATE** — 16 role passes; 8 workflows retained.

## Evidence (Seen)

- Generator commands executed: `node 00-generate-inventory.mjs --generate` → `generated 520 claims (127/127 link rows) and 13 table fragments`; `--assemble` available for marker injection.
- Verification commands: Node row-by-row videoId comparison → `id mismatches: 0`; timedtext probe → HTTP 200 / 0 bytes; `command -v yt-dlp|ffmpeg` → absent.
- 9 JPEG reads recorded in `05-thumbnail-evidence.md`; 11 table fragments generated; 19 numbered dossiers plus canonical ledger and AAA.
- Counts: 127 link rows, 109 unique IDs, 18 duplicate pairs, 520 claims.

## Recovered Graph (Synthesised)

- `INFERRED`: a reusable packet→dossier pipeline can be expressed as eight workflows with a single deterministic generator at the centre.
- `INFERRED`: every workflow must end with a contradiction-register write, because the operating law forbids harmonisation.
- `INFERRED`: the enrichment workflow is the only one that can convert UNKNOWN content claims to SEEN, and only after human-authorised credentials are available.

## Limitations

- Workflows are proposals; no orchestrator execution or registration was performed.
- Duration and cost figures in acceptance criteria are specific to this packet and must be recomputed for other categories.
- No workflow may skip R1–R4 routing or a mandatory gate.

## Unknowns

- Runtime of each workflow on other categories — `UNKNOWN`. Resolution step: dry-run on a second packet with `--generate` and compare counts.
- Whether an independent RND-20 critic will accept these as concrete enough — `UNKNOWN`. Resolution step: submit this dossier to the critic re-sign wave ordered by main.
- Whether credentialled enrichment is authorised for this programme — `UNKNOWN`. Resolution step: human authorisation request; no credential use in this sandbox.

## Strategic filter

- **ADOPT** — WF-01, WF-02, WF-04, WF-06 (already executed in substance this run).
- **ADAPT** — WF-03, WF-05, WF-08 to each category's council ownership.
- **AVOID** — running WF-03 without a fail-closed gate; running any workflow that emits SEEN from an unopened artefact.
- **BEAT** — wire the eight workflows into a single `--all` orchestrator only after independent AAA re-sign.

## Candidate workflows

### WF-LLME-01 `packet-to-dossier`
- **Inputs:** category JSON + three skills (`rnd-single-focus-loop`, `video-metadata-forensics`, `unconsolidated-dossier-builder`).
- **Steps:** 1 load packet → 2 count axes → 3 generate tables/ledger → 4 read sampled posters → 5 hand-write role analysis → 6 inject table markers (`--assemble`) → 7 verify counts → 8 write AAA.
- **Gates:** count equality (127) and zero unmatched table markers. **Outputs:** 19 dossiers + ledger + AAA.
- **Owner/evidence:** C04 / SEEN counts, INFERRED generalisation. **First-run acceptance:** 127/127 rows in every item table, 0 omitted links.

### WF-LLME-02 `thumbnail-motif-audit`
- **Inputs:** thumbnail index + JPEG directory.
- **Steps:** 1 list unique IDs (109) → 2 open each JPEG with image-capable reader → 3 quote legible text only → 4 grade motif SEEN with file citation → 5 mark unopened motifs UNKNOWN with resolution step → 6 write results to `05` and ledger.
- **Gates:** no motif SEEN without an opened file. **Outputs:** motif table + `L###-MOTIF` updates.
- **Owner/evidence:** C04+C12 / SEEN images, UNKNOWN unopened. **First-run acceptance:** 109/109 unique posters (127 link rows) with explicit class; current state 13 SEEN motif rows / 9 unique IDs and 114 UNKNOWN rows.

### WF-LLME-03 `authenticated-enrichment`
- **Inputs:** videoId list + authorised credentials + `yt-dlp`/`ffmpeg`.
- **Steps:** 1 capability probe → 2 if absent emit LIMITATION and stop → 3 fetch captions → 4 extract frames → 5 OCR slides → 6 secret-scan text → 7 re-grade `L###-VID` claims → 8 queue contradiction diffs.
- **Gates:** credential authorisation; secret scan; no fabricated transcript. **Outputs:** SEEN transcript/frame claims or explicit LIMITATION.
- **Owner/evidence:** C12+C11 / LIMITATION now, UNKNOWN content. **First-run acceptance:** 0 fabricated lines; every regraded claim cites a transcript/frame artefact.

### WF-LLME-04 `cross-list-reconciliation`
- **Inputs:** `links[]`, `playlists[]`.
- **Steps:** 1 group by videoId → 2 verify identical metadata per group → 3 build canonical table (109) → 4 build placement table (127) → 5 flag 18 pairs → 6 publish both axes with labels.
- **Gates:** 0 divergent fields per group. **Outputs:** canonical + placement tables.
- **Owner/evidence:** C04+C11 / SEEN. **First-run acceptance:** 109 + 127 + 18 counts reproduced.

### WF-LLME-05 `curriculum-packaging`
- **Inputs:** canonical table + focused playlist IDs + prerequisite edges.
- **Steps:** 1 exclude hub playlist from sequencing → 2 order by index per focused playlist → 3 attach title-derived prerequisite edges → 4 mark 36 cross-placements → 5 list title-level gaps → 6 emit `prerequisite.json`.
- **Gates:** hub index never used as prerequisite; edges labelled SEEN/INFERRED. **Outputs:** three course paths + gap list.
- **Owner/evidence:** C15 / SEEN indices, INFERRED edges. **First-run acceptance:** contiguous indices per playlist; 0 hub-derived prerequisite edges.

### WF-LLME-06 `year-over-year-syllabus-diff`
- **Inputs:** CS336 2025/2026 and CME295 2025/2026 slices.
- **Steps:** 1 align by lecture number → 2 compare title strings → 3 list renamed/added/removed topics → 4 cite both videoIds → 5 queue differences to contradiction register without choosing a winner.
- **Gates:** no harmonisation of edition differences. **Outputs:** drift table.
- **Owner/evidence:** C04 / SEEN titles, INFERRED drift. **First-run acceptance:** renames such as `Parallelism 1` → `Parallelism` captured with IDs.

### WF-LLME-07 `fairness-and-cost-pre-reuse-screen`
- **Inputs:** 127 titles + 9 poster motifs + any future enriched text.
- **Steps:** 1 run `regulatory-touch-screener` → 2 run `watch-budget-planner` → 3 flag two title-level hits → 4 route flags to C01/C11 → 5 hold any reuse until sign-off → 6 record gate outcome.
- **Gates:** C01 pre-clearance; human authorisation for external action; no regulated submission. **Outputs:** flag register + budget.
- **Owner/evidence:** C01+C11 / SEEN tokens, INFERRED relevance. **First-run acceptance:** 127 screened, 2 flags OPEN, 0 submissions.

### WF-LLME-08 `contradiction-arbitration`
- **Inputs:** contradiction rows from all 19 dossiers.
- **Steps:** 1 record both readings with citations → 2 assign axis/scope → 3 queue to `crd-research-ops` → 4 escalate cross-council conflicts to SC within 24 h (R3) → 5 store outcome beside, not over, the original reading.
- **Gates:** no silent harmonisation; coordinator intercept allowed (R4). **Outputs:** contradiction register + queue entries.
- **Owner/evidence:** C04 via `crd-research-ops` / SEEN source pairs. **First-run acceptance:** every contradiction has two citations, a status and a named resolution step.

## Closing report

- **Done:** eight candidate workflows with gates, owners and first-run acceptance criteria.
- **Evidence classes:** SEEN (commands/counts), INFERRED (workflow design), UNKNOWN (future yield).
- **Files touched:** this dossier only; no workflow registered.
- **Not done and why:** orchestration and registration reserved to main after independent AAA.
- **Open gates:** independent AAA; credential authorisation for WF-03; C01/C11 sign-off for WF-07.
- **Next action:** RND-18 logs measured improvements; RND-19 finalises the contradiction register.
