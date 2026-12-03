---
title: Playlist Research Workflow (SpaceX-style RnD)
document_type: workflow
version: '1.0'
status: active
owner: SC-MASTER-001
generated: 2026-12-03
---

# Playlist Research Workflow

## Trigger
A YouTube playlist, playlist set, or research category must be decomposed into item-level evidence and full UnConsolidated dossiers.

## Pipeline (no step skipped)

1. **DISCOVER** — `scripts/discover-playlists.mjs "<query>"`; walk `lockupViewModel.contentId` (legacy `playlistRenderer` is absent from current responses). Record candidates with titles and counts.
2. **EXTRACT** — `scripts/extract-playlist.mjs <id> --max 2800`; follow continuation tokens; write one JSON packet per playlist/category.
3. **VALIDATE** — `scripts/validate-extractor.mjs <id…>`; compare advertised `numVideosText` with extracted count; record `delta` and `complete`.
4. **ARCHIVE VISUALS** — `scripts/archive-thumbnails.mjs <packet.json>`; download every thumbnail; record HTTP status, bytes, file path.
5. **BOUNDARY CHECK** — apply `capability-boundary-recorder`: probe captions/frames; grade in-video content UNKNOWN with a named resolution step.
6. **SPAWN RND SQUADS** — 20 specialists (see `docs/research/playlists/RND-SPECIALIST-ROSTER.md`), one focus each, disjoint output files, board question rights.
7. **GENERATE ITEM RECORDS** — deterministic Node generator writes one row per link into all 19 dossiers, `links.jsonl` and `evidence-ledger.json`.
8. **ROLE ANALYSIS** — each specialist authors its dossier section with six-field records, step log, four buckets and a strategic filter.
9. **MINE CAPABILITIES** — `16-skill-candidates.md` / `17-workflow-candidates.md` propose concrete new skills/workflows; candidates are not installed until reviewed.
10. **AAA GATE** — provisional self-review, then an **independent RND-20 critic** spawned by main re-scores 10 dimensions (≥9 each), checks zero Critical/High, verifies counts and evidence classes, and RE-SIGNS or LOWERS `AAA-REVIEW.md`.
11. **REGISTER** — main installs only the cross-category candidates that pass the critic; record them in `.stremiium/skills/`.
12. **CLOSE** — move completed packets to `Done/` when required, update indexes, commit and push to `main`.

## Hard rules
- No summary replaces an item-level row.
- No artefact, no SEEN; no invented transcript, code or image content.
- Contradictions are queued to `crd-research-ops`, never harmonised.
- Human authorisation still governs external communications, regulated submissions and credentials.

**End of workflow.**
