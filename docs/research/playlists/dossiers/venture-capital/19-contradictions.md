# RND-19 — Contradiction Register (recorded, never harmonised)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record source disagreements and scope tensions without silently resolving them. |
| Inputs | `venture-capital.json`, `thumbnail-index.json`, skill definitions, AGENTS.md gates. |
| Outputs | `19-contradictions.md`. |
| Owning council | RND-19 contradiction registrar → SC arbitration (R3) / crd-research-ops. |
| Evidence class | SEEN for both sides of each contradiction; LIMITATION where a boundary is procedural. |
| Cross-reference | RND-14 data quality, RND-13 regulatory, RND-20 critic. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — one disagreement between two cited sources..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Record both sides verbatim with citations; assign status; queue to crd-research-ops; never overwrite a source..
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
- 12 contradictions recorded; none harmonised or deleted (SEEN).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Which side is "correct" in reality is UNKNOWN for most entries. Resolution step: authenticated re-harvest / content extraction as named per row.

### Contradiction register

| ID | axis | source A (verbatim / cited) | source B (verbatim / cited) | class | status | resolution step (not applied) |
|---|---|---|---|---|---|---|
| VC-C01 | playlist-level count | `playlists[j].advertisedCount = 0` for all 6 | `extractedCount` = 9/9/15/21/12/48 and `videos.length` matches | SEEN | open — queued to crd-research-ops | Re-harvest advertised totals from an authenticated playlist page; do not overwrite either value. |
| VC-C02 | duration encoding | 9 Khan Academy rows have `duration = "—"` | same rows have `durationSeconds = 0` | SEEN | open — queued to crd-research-ops | Obtain measured durations; keep sentinel values until then. |
| VC-C03 | channel ownership | all 6 `playlists[j].channel` are empty strings | every `links[i].channel` is non-empty | SEEN | open — queued to crd-research-ops | Re-harvest playlist owner; cite both levels separately. |
| VC-C04 | ordering axis | `links` global order 1…114 | each playlist restarts `index` at 1 | SEEN | open — recorded, not harmonised | Label axis explicitly in every table (global # vs playlist index). |
| VC-C05 | thumbnail URL form | 9 Khan Academy thumbnails are plain `hqdefault.jpg` | 105 thumbnails carry signed `?sqp=…&rs=…` parameters | SEEN | open — recorded, not harmonised | Normalise joins on videoId; preserve verbatim URLs. |
| VC-C06 | category scope | `#focus` = fundraising, diligence, term sheets, portfolio construction, LP economics | 48-link Magnas Media playlist is pitch-deck/sales presentation craft; 12-link J Curve playlist is interview content | SEEN | open — queued to crd-research-ops | Escalate scope question to SC (R3) within 24 h; no silent scope narrowing. |
| VC-C07 | playlist title vs content | playlist titled "Venture Capital and Capital Markets" | contains Chapter 7 Bankruptcy Liquidation and Chapter 11 Bankruptcy Restructuring | SEEN | open — recorded, not harmonised | Tag as adjacent capital-markets fundamentals; keep title unchanged. |
| VC-C08 | claim framing | `"The Next BILLION Dollar Business to Start with ChatGPT"` | category focus is venture capital / startup funding | SEEN | open — queued to crd-research-ops | Treat as peripheral AI-opportunity signal; verify content before any reuse. |
| VC-C09 | duration format | most durations are `m:ss` | one is `8:28:36` (h:mm:ss) and several are `1:02:01`-style | SEEN | open — recorded, not harmonised | Parse by colon count; `durationSeconds` is the comparable field. |
| VC-C10 | thematic duplication | QPrDufeDAKE "How you handle a no…" | pvtn1cZ_OoE "Investor Said No? Here's How to Keep That Door Open" | SEEN | open — recorded, not harmonised | Distinct IDs; flag as overlapping themes, never deduplicate silently. |
| VC-C11 | chronology coverage | 9 Khan Academy links carry `publishedAt` 2009-01-29…2009-02-04 | 105 links have no `publishedAt` | SEEN | open — queued to crd-research-ops | Re-harvest dates; chronology conclusions limited to dated subset. |
| VC-C12 | method boundary | skill `rnd-single-focus-loop` expects one row per link and graded evidence | no captions/frames obtainable; in-video content cannot be SEEN | SEEN + LIMITATION | open — resolved procedurally by UNKNOWN + resolutionStep | Do not convert UNKNOWN to INFERRED; keep boundary visible until extraction available. |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Count/field contradictions (VC-C01…C05, C09, C11). | AVOID | SEEN — do not rely on the disputed field for planning. |
| Scope contradictions (VC-C06…C08, C10). | ADAPT | SEEN — escalate to SC R3; keep both descriptions visible. |
| Method boundary (VC-C12). | ADOPT | SEEN + LIMITATION — UNKNOWN with resolution step is the correct handling. |

## Analysis

- Cross-council scope conflicts (VC-C06) are queued for R3 arbitration inside 24 h per AGENTS.md (SEEN rule; no arbitration performed here).
- No source value was edited, overwritten or merged (SEEN by construction).
- All 12 records carry a named resolution step that has not been applied (SEEN).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
