# RND-17 — Workflow-Mining Engineer (reusable sequences)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Propose reusable sequences combining the roster roles into operational workflows. |
| Inputs | RND-01…RND-15 outputs, three loaded skills, AGENTS.md gates. |
| Outputs | `17-workflow-candidates.md`, workflow ledger claims. |
| Owning council | RND-17 workflow mining → operations council. |
| Evidence class | SEEN (observed steps in this run), INFERRED (proposed generalisation). |
| Cross-reference | RND-16 skills, RND-18 optimisation, RND-20 critic. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — one repeatable step sequence → one workflow candidate..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — A workflow is recorded only when each step maps to an observed action or a named gate..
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
- Workflows are proposals; no automation beyond this generator was executed (LIMITATION).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Runtime behaviour of proposed workflows is UNKNOWN. Resolution step: execute in a supervised pilot.

### Workflow candidate register

| ID | name | steps | inputs | outputs | owner | evidence class | filter | basis |
|---|---|---|---|---|---|---|---|---|
| WF-01 | metadata-to-dossier-pipeline | load packet → enumerate 114 links → join thumbnails → derive tags → emit 19 dossiers + ledger → validate counts | venture-capital.json | full dossier set | RND-01/14/15 | SEEN | ADOPT | This run: 114 rows, 0 field diffs. |
| WF-02 | caption-acquisition-escalation | detect UNKNOWN → probe timedtext → check yt-dlp/ffmpeg → if blocked, escalate to authenticated machine | videoId list | transcript or documented LIMITATION | RND-08 | SEEN boundary | ADOPT | HTTP 200/0 bytes; tools MISSING. |
| WF-03 | thumbnail-forensic-ingestion | read thumbnail-index → verify file existence → cite bytes → open image only when visual claim needed | 114 JPEGs | SEEN file evidence; UNKNOWN motif unless opened | RND-05 | SEEN | ADOPT | thumbnail-index 114/114. |
| WF-04 | single-focus-iteration-loop | DECLARE_FOCUS → LOAD_ITEM → EXTRACT → GRADE → RECORD → VERIFY → IMPROVE → ITERATE | one link | one row + one ledger claim group | all RND | SEEN | ADOPT | rnd-single-focus-loop skill. |
| WF-05 | contradiction-triage | detect source disagreement → record VC-Cxx → never harmonise → queue to crd-research-ops → R3 arbitration if cross-council | two cited sources | open contradiction record | RND-19 | SEEN | ADOPT | 12 recorded contradictions. |
| WF-06 | regulatory-gate-before-publish | classify topic → map FSCA/FICA/POPIA/CARF → human authorisation → publish or hold | proposed output | screen record + decision | RND-13 | INFERRED | ADOPT | AGENTS.md gates; no screens executed here. |
| WF-07 | curriculum-gap-closure | map playlist order → detect focus/term-sheet/LP gaps → commission missing lessons → re-sequence | 07-sequence.md | gap list + new lesson plan | RND-07 | INFERRED | ADAPT | No LP economics title match. |
| WF-08 | aaa-critic-loop | generate dossier → independent critic scores 10 dimensions → fix Critical/High → re-score → release at >=9.0 | dossier set | AAA-REVIEW.md | RND-20 | SEEN after critic | ADOPT | This dossier set; critic pass recorded in AAA-REVIEW.md. |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| WF-01/02/04/05/06/08. | ADOPT | SEEN — steps observed in this run or mandated by AGENTS.md. |
| WF-03 visual clustering extension. | ADAPT | UNKNOWN motif — needs cited image inspection. |
| WF-07 gap closure. | ADAPT | INFERRED — gaps are title-level findings. |

## Analysis

- 8 workflow candidates, each with named owner and evidence class.
- Human authorisation remains mandatory for irreversible, regulated, external, financial, deployment, destructive or credential-using steps (AGENTS.md).
- No workflow executes external communication or credential use in this dossier set.

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
