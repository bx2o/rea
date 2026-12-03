# RND-15 — Evidence Ledger Registrar (one claim at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Validate ledger schema, evidence-class discipline and one-row-per-link coverage. |
| Inputs | `evidence-ledger.json` (machine-readable), generated from `docs/research/playlists/venture-capital.json`. |
| Outputs | `evidence-ledger.json`, `15-evidence-ledger.json` (identical bytes), `15-evidence-ledger.md`. |
| Owning council | RND-15 evidence registrar → evidence council. |
| Evidence class | SEEN (schema counts and copied fields), INFERRED (derived claims), LIMITATION/UNKNOWN (boundaries). |
| Cross-reference | RND-01 inventory, RND-14 quality, RND-20 critic. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — claim entries for one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Every claim carries id, subjectType, videoId/position, field, class, source, citation and verification; resolutionStep required for UNKNOWN/LIMITATION..
7. `RECORD` — append one row per link to this dossier and one or more entries to `evidence-ledger.json`.
8. `VERIFY` — re-read `links[i]` and check the row byte-for-byte; zero mismatches on shared fields (SEEN).
9. `IMPROVE` — change exactly one dimension (see `18-optimisation-log.md`) and log before/after.
10. `ITERATE` — advance to the next link; iteration counter increments 1…114.

## Four evidentiary buckets

### Evidence (Seen)

- 114 link objects in `docs/research/playlists/venture-capital.json#links[0..113]` (SEEN).
- 6 playlist objects in `docs/research/playlists/venture-capital.json#playlists[0..5]` (SEEN).
- 114 archived JPEGs in `docs/research/playlists/thumbnails/venture-capital/` with HTTP 200 and byte sizes in `docs/research/playlists/thumbnails/venture-capital/thumbnail-index.json#entries[0..113]` (SEEN).

### Recovered Graph (Synthesised)

- Flattened playlist membership: each link carries `sourcePlaylistId` and `index` (SEEN → INFERRED mapping).
- Deterministic derived tags from `title`/`durationSeconds` only; rules named in this file (INFERRED).

### Limitations

- In-video speech, on-screen code, diagrams, frames and any transcript are UNKNOWN: caption endpoint returned HTTP 200 / 0 bytes and yt-dlp + ffmpeg are absent.
- No target APK/ASAR artefact and no installed REA engine; artefact-derived claims are out of scope (LIMITATION).
- `15-evidence-ledger.json` is a byte-identical copy of `evidence-ledger.json` so both roster and task paths are satisfied (SEEN).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Ledger claims do not establish truth of external content; they establish provenance of this research (LIMITATION).

### Ledger summary (axis = claim entries)

| metric | value | class |
|---|---|---|
| links | 114 | SEEN |
| claims | 1719 | SEEN |
| SEEN claims | 1261 | SEEN |
| INFERRED claims | 333 | SEEN |
| LIMITATION claims | 11 | SEEN |
| UNKNOWN claims | 114 | SEEN |
| links with at least one claim | 114 | SEEN |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| 114/114 links represented by claim IDs. | ADOPT | SEEN — `linkIndex` covers every videoId. |
| SEEN/INFERRED/LIMITATION/UNKNOWN separation. | ADOPT | SEEN — four-class discipline enforced by generator. |
| In-video claims. | AVOID | UNKNOWN — no claim of observed content exists in the ledger. |

## Analysis

- All UNKNOWN claims carry a `resolutionStep` (SEEN by construction).
- No claim cites a transcript, caption text or frame (SEEN by construction).
- JSON parses cleanly with `JSON.parse` (SEEN, verified by generator write).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
