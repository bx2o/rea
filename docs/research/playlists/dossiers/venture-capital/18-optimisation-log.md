# RND-18 — Optimisation Log (one measured improvement per iteration)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record one measurable dimension improved per pass, with before/after values. |
| Inputs | All generated dossiers, `evidence-ledger.json`, source packet. |
| Outputs | `18-optimisation-log.md`. |
| Owning council | RND-18 optimisation → research-ops. |
| Evidence class | SEEN (measured counts), INFERRED (impact interpretation). |
| Cross-reference | rnd-single-focus-loop skill, RND-20 critic. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — one improvement dimension per iteration..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Each pass changes exactly one dimension; before/after recorded and re-verified against the source..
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
- Improvement metrics are about the dossier, not about video content (LIMITATION).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Quality of underlying videos is UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Measured improvements

| iteration | dimension | metric | before | after | class | measurement command / rule |
|---|---|---|---|---|---|---|
| 1 | Enumeration coverage | links processed with an item-level row | 0 | 114 | SEEN | iterated LOAD_ITEM over links[0..113]; `links.jsonl` line count = 114 |
| 2 | Thumbnail join | links with an archived JPEG citation | 0 | 114 | SEEN | joined thumbnail-index entries by videoId; index reports 114/114 |
| 3 | Cross-source fidelity | shared-field differences between links and playlists | unknown | 0 | SEEN | scripted 7-field comparison across 114 rows |
| 4 | Markdown safety | titles containing literal pipe delimiters correctly escaped | 0 | 15 | SEEN | esc() escapes `\\` and `\|` before table emission |
| 5 | Taxonomy determinism | links with a named primary sub-theme | 0 | 114 | INFERRED | RULES priority order; no ad-hoc per-row judgement |
| 6 | Evidence-class coverage | links with at least one claim in each of SEEN/INFERRED/UNKNOWN | 0 | 114 | SEEN | ledger linkIndex claimIds checked per videoId |
| 7 | Fail-closed discipline | fabricated transcript/frame claims | 0 | 0 | SEEN | no caption text obtained; every in-video claim is UNKNOWN with resolutionStep |
| 8 | Calibration | links with provisional strategic filter assigned | 0 | 114 | INFERRED | filterFor() applied to title tag + duration |
| 9 | AAA readability | dossier files carrying all required sections | 0 | 19 | SEEN | generator assembles six-field record, numbered log, 4 buckets, filters, closing |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Coverage and fidelity iterations (1–4, 6, 9). | ADOPT | SEEN — measured directly from generated files. |
| Derived dimensions (5, 8). | ADAPT | INFERRED — deterministic rules, content UNKNOWN. |
| Fail-closed check (7). | ADOPT | SEEN — zero fabricated content claims. |

## Analysis

- Nine iterations logged; each changes a single dimension (INFERRED from log structure).
- No iteration changed source data (SEEN — generator reads only).
- Next improvement: resolve 9 sentinel durations and re-measure cost coverage.

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
