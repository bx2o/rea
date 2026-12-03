# 16 — Skill-Mining Engineer (RND-16)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated. **All items below are CANDIDATES only — no `.stremiium/skills/` registration was performed** (SC ruling, board `14929875`).

## Six-field record

| Field | Value |
|---|---|
| Purpose | Turn repeated techniques used in this corpus investigation into concrete, testable new skill proposals. |
| Inputs | All 01–15 dossiers; `evidence-ledger.json` (520 claims); 127-row tables; 9 SEEN poster motifs; verified capability boundaries. |
| Outputs | Nine candidate skill specifications below, each with first test and acceptance criterion. |
| Owning council | C04 Strategy-Growth via `crd-research-ops` for authoring; C11/C12/C01 as named co-owners per candidate; registration decision reserved to main after independent AAA. |
| Evidence class | SEEN (counts, titles, files, probes), INFERRED (reusable technique generalisation), UNKNOWN (future accuracy until tested). |
| Cross-reference | `01-link-inventory.md`, `05-thumbnail-evidence.md`, `07-sequence.md`, `12-cost.md`, `13-regulatory.md`, `17-workflow-candidates.md`, `18-optimisation-log.md`. |

## Process log (single focus: reusable technique)

1. **DECLARE_FOCUS** — variable: technique repeated across ≥2 dossier roles. Dimension improved: converting narrative method into a testable skill contract.
2. **LOAD_ITEM** — reviewed one role dossier at a time (01→15).
3. **EXTRACT** — listed the command/rule/decision that produced each repeatable result.
4. **GRADE** — technique existence in this run SEEN; generalisation INFERRED; future accuracy UNKNOWN.
5. **RECORD** — nine candidate specifications below.
6. **VERIFY** — each candidate cites at least one SEEN count or file from this packet; no candidate claims video content.
7. **IMPROVE** — dropped a proposed "transcript-summary skill" because it would require unavailable captions (`LIMITATION`).
8. **ITERATE** — 15 role passes; 9 candidates retained.

## Evidence (Seen)

- 127 link rows / 109 unique video IDs / 18 cross-listed IDs (`01`, `14`).
- 9 of 109 unique posters opened; 3 identified visual templates (`05`).
- 127/127 titles classified by deterministic first-match rules; 16 fallback rows (`06`).
- 0/127 duration mismatches, 0/127 byte mismatches, 22/127 missing `channelUrl` (`14`).
- 520 ledger claims, 508 link claims, classes SEEN 273 / UNKNOWN 241 / LIMITATION 3 / INFERRED 3.
- Capability probes: `yt-dlp ABSENT`, `ffmpeg ABSENT`, timedtext HTTP 200 / 0 bytes (`08`).

## Recovered Graph (Synthesised)

- `INFERRED`: the techniques that survived three or more role passes are generalisable to the other nine playlist categories in the programme.
- `INFERRED`: each candidate should be registered only after an independent AAA re-sign and a first-test result on a second category.
- `INFERRED`: no candidate may silently upgrade UNKNOWN video content to SEEN.

## Limitations

- Generalisation beyond `llm-engineering` is INFERRED, not demonstrated; category-specific vocabularies differ.
- Candidate acceptance thresholds are proposals, not approved policy.
- No new skill file was written outside this dossier.

## Unknowns

- Accuracy of `thumbnail-template-classifier` on the 100 unopened posters — `UNKNOWN`. Resolution step: open all 109 JPEGs and compare labels with the classifier; record agreement.
- Yield of `caption-frame-enrichment-gate` on credentialled hardware — `UNKNOWN`. Resolution step: run on a machine with `yt-dlp`, `ffmpeg` and authorised credentials.
- Whether registered skills would change evidence-class discipline — `UNKNOWN`. Resolution step: re-run `evidence-class-discipline-checker` after registration.

## Strategic filter

- **ADOPT** — `playlist-crosslist-deduper`, `evidence-class-discipline-checker`, `watch-budget-planner` (proven in this run, deterministic).
- **ADAPT** — `title-topic-router`, `prerequisite-chain-builder`, `series-drift-diff` to each category's vocabulary before registration.
- **AVOID** — `caption-frame-enrichment-gate` ever emitting transcript text without an authenticated source; `thumbnail-template-classifier` claiming in-video content.
- **BEAT** — register candidates only after a cross-category A/B test shows fewer UNKNOWN claims without more SEEN overreach.

## Candidate specifications

### SKILL-CAND-01 `playlist-crosslist-deduper`
- **Purpose:** convert a link-row packet into a canonical video table plus a placement table.
- **Inputs:** category JSON (`links[]`, `playlists[]`). **Outputs:** `videoId`-keyed table (109 rows) + placement table (127 rows) + duplicate pair list (18).
- **Owning council:** C04 via `crd-research-ops`. **Evidence class:** SEEN (source fields), INFERRED (dedupe decision). **Cross-reference:** `01`, `14`.
- **Steps:** group by `videoId`; assert identical `title`/`durationSeconds` per group; emit `canonical_videos` and `placements`; fail if any group differs.
- **First test / acceptance:** this packet → 109 canonical + 127 placements + 18 pairs, 0 field conflicts.

### SKILL-CAND-02 `thumbnail-template-classifier`
- **Purpose:** label archived posters by visual template with confidence, never inferring video content.
- **Inputs:** `thumbnail-index.json` + JPEG directory. **Outputs:** `videoId → template, confidence, citation`.
- **Owning council:** C04 + C12 (image provenance). **Evidence class:** SEEN (opened images only), UNKNOWN (unopened). **Cross-reference:** `05`, `09`.
- **Steps:** read each JPEG; match Stanford split-panel / NPTEL graphic / lecture-capture / studio-plain; store motif text and file path; leave UNKNOWN when unopened.
- **First test / acceptance:** 109/109 labelled with file citation; current state 13 SEEN motif rows / 9 unique IDs and 114 UNKNOWN rows; sample of 10 re-checked by eye with ≥9 agreement.

### SKILL-CAND-03 `title-topic-router`
- **Purpose:** deterministic first-match sub-theme routing of title strings.
- **Inputs:** 127 titles + rule list from `00-generate-inventory.mjs`. **Outputs:** theme, fit, fallback flag.
- **Owning council:** C04 + C15. **Evidence class:** SEEN (title), INFERRED (theme). **Cross-reference:** `02`, `06`.
- **First test / acceptance:** 127/127 routed, 16 fallbacks reported, sum of theme counts = row count.

### SKILL-CAND-04 `prerequisite-chain-builder`
- **Purpose:** emit index-ordered chains per playlist and exclude discovery-feed playlists from prerequisite logic.
- **Inputs:** `sourcePlaylistId`, `index`, `title`. **Outputs:** edge list labelled `SEEN (index)` / `INFERRED (topic order)`.
- **Owning council:** C15 via `crd-workflow-orchestrator`. **Evidence class:** SEEN (indices), INFERRED (edges). **Cross-reference:** `07`.
- **First test / acceptance:** contiguous indices per playlist; hub playlist flagged non-canonical; 36 cross-placements preserved separately.

### SKILL-CAND-05 `evidence-class-discipline-checker`
- **Purpose:** machine-check that every SEEN claim has a file/field citation and every UNKNOWN has a resolution step.
- **Inputs:** `evidence-ledger.json`. **Outputs:** defect list + class histogram.
- **Owning council:** C11 via `crd-data-governance`. **Evidence class:** SEEN (ledger content). **Cross-reference:** all dossiers; `AAA-REVIEW.md`.
- **First test / acceptance:** 520/520 claims checked; 0 SEEN without citation; 0 UNKNOWN without resolution step.

### SKILL-CAND-06 `caption-frame-enrichment-gate`
- **Purpose:** fail-closed capability probe before any transcript/frame claim; emit LIMITATION when tools or credentials are absent.
- **Inputs:** `command -v yt-dlp`, `command -v ffmpeg`, timedtext probe, credential presence flag. **Outputs:** PASS/LIMITATION decision + named resolution step.
- **Owning council:** C12 + C11. **Evidence class:** LIMITATION (verified probes), UNKNOWN (content). **Cross-reference:** `08`, `10`.
- **First test / acceptance:** this sandbox → LIMITATION, 0 fabricated transcript lines, 127 UNKNOWN content claims retained.

### SKILL-CAND-07 `series-drift-diff`
- **Purpose:** compare consecutive editions of a course series at title level (e.g. CS336 2025 vs 2026, CME295 2025 vs 2026).
- **Inputs:** two playlist slices with lecture titles. **Outputs:** added / renamed / removed topic rows with citations.
- **Owning council:** C04. **Evidence class:** SEEN (titles), INFERRED (drift interpretation). **Cross-reference:** `07`, `11`, `19`.
- **First test / acceptance:** CS336 2025 17 lectures vs 2026 17 lectures + guest → list of renames (Parallelism 1/2 → Parallelism ×2; Scaling laws 1/2 → Scaling Laws ×2) with IDs.

### SKILL-CAND-08 `watch-budget-planner`
- **Purpose:** produce axis-labelled watch-time budgets for review planning.
- **Inputs:** `durationSeconds` + `videoId` + playlist. **Outputs:** link-axis total 583,298 s; unique-axis 470,123 s; per-series totals; 4 buckets.
- **Owning council:** C11 with `crd-resource-cost-governor`. **Evidence class:** SEEN (seconds), INFERRED (totals). **Cross-reference:** `04`, `12`.
- **First test / acceptance:** both totals reproduced exactly; no unlabelled total emitted.

### SKILL-CAND-09 `regulatory-touch-screener`
- **Purpose:** title-level FSCA/FICA/POPIA/CARF trigger screen with C01-routable flags.
- **Inputs:** 127 titles + inspected poster text. **Outputs:** 127 rows; triggers: `Costs` (1), `Responsible` (1); flags only, no submission.
- **Owning council:** C01 with `crd-compliance-ops`. **Evidence class:** SEEN (tokens), INFERRED (screen relevance), UNKNOWN (content). **Cross-reference:** `10`, `13`.
- **First test / acceptance:** 127/127 screened; 0 regulated submissions; 0 PII processed; flags stay OPEN with named step.

## Closing report

- **Done:** nine candidate skills with owners, evidence classes, first tests and acceptance criteria.
- **Evidence classes:** SEEN (counts/files), INFERRED (generalisation), UNKNOWN (future accuracy), LIMITATION (capability boundary).
- **Files touched:** this dossier only; no skill registered outside scope.
- **Not done and why:** registration and cross-category validation reserved to main after independent AAA.
- **Open gates:** independent AAA gate; registration approval gate.
- **Next action:** RND-17 sequences these candidates into workflows; RND-20 re-signs the scorecard.
