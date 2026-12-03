# fintech-banking RnD dossier set

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** category captain (C16 Banking-Fintech + C01 Legal gate) · **Date:** 2026-12-03
**Status:** UnConsolidated RnD packet — 19 specialist dossiers, 141 item-level rows per dossier, 2826 ledger entries.

| Artefact | Purpose |
|---|---|
| [01-link-inventory.md](01-link-inventory.md) | Link inventory engineer — videoId, canonical URL, playlist position and membership |
| [02-title-semantics.md](02-title-semantics.md) | Title semantics analyst — title tokens, claims, named entities and framing |
| [03-provenance.md](03-provenance.md) | Channel & provenance analyst — channel string, channelUrl presence and authority signals |
| [04-duration-pacing.md](04-duration-pacing.md) | Duration & pacing analyst — duration, durationSeconds and cohort distribution |
| [05-thumbnail-evidence.md](05-thumbnail-evidence.md) | Thumbnail evidence engineer — thumbnail URL and archived image artefact |
| [06-taxonomy.md](06-taxonomy.md) | Category taxonomist — category fit, sub-theme and overlap |
| [07-sequence.md](07-sequence.md) | Curriculum sequencer — lecture order, prerequisite chain and gaps |
| [08-reconstruction.md](08-reconstruction.md) | Reconstruction engineer — what can and cannot be reconstructed from metadata |
| [09-artifact-hunt.md](09-artifact-hunt.md) | Code/artifact hunter — code, repos, diagrams and graphs named in titles/thumbnails |
| [10-security.md](10-security.md) | Security analyst — security-relevant claims and safe handling |
| [11-infrastructure.md](11-infrastructure.md) | Infrastructure analyst — infra/tooling signals and deployment topics |
| [12-cost.md](12-cost.md) | Cost & resource analyst — effort, duration cost and series size |
| [13-regulatory.md](13-regulatory.md) | Regulatory analyst — FSCA / FICA / POPIA / CARF relevance where finance or data is touched |
| [14-data-quality.md](14-data-quality.md) | Data-quality auditor — duplicates, missing fields, count mismatches |
| [15-evidence-ledger.md](15-evidence-ledger.md) | Evidence registrar — ledger schema validity and class discipline |
| [16-skill-candidates.md](16-skill-candidates.md) | Skill-mining engineer — reusable techniques converted into concrete skill candidates |
| [17-workflow-candidates.md](17-workflow-candidates.md) | Workflow-mining engineer — reusable sequences converted into concrete workflow candidates |
| [18-optimisation-log.md](18-optimisation-log.md) | Optimisation analyst — one measured improvement per iteration |
| [19-contradictions.md](19-contradictions.md) | Contradiction registrar — conflicts between sources, recorded never harmonised |
| [evidence-ledger.json](evidence-ledger.json) | Canonical machine-readable evidence index (SC ruling 2026-12-03: roster `15-evidence-ledger.json` was a label, not a second artefact). |
| [AAA-REVIEW.md](AAA-REVIEW.md) | RND-20 critic gate: 10-dimension scorecard, ≥9.0, zero Critical/High. |
| [links.jsonl](links.jsonl) | 141 one-line records with all harvested fields, archive fields and derivations. |
| [generate-dossiers.mjs](generate-dossiers.mjs) | Deterministic generator; re-run to regenerate the whole set. |
| [_aaa-evidence-pack.json](_aaa-evidence-pack.json) | Measured facts for the AAA critic pass. |

**Evidence rule:** SEEN only from the packet/archive/direct image reads; INFERRED only from copied title/duration fields; in-video content UNKNOWN with a named extraction step. Contradictions are recorded, never harmonised.
