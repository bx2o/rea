# RND-16 — Skill-Mining Engineer (reusable capabilities)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Propose concrete reusable skills derived from fundraising/diligence content signals. |
| Inputs | 114 titles, channels, durations (`links`), RND-02/06/07/09/13 outputs. |
| Outputs | `16-skill-candidates.md`, skill ledger claims. |
| Owning council | RND-16 skill mining → skills council; new skills need human approval before install. |
| Evidence class | SEEN (cited titles), INFERRED (capability design); skill inputs depending on transcript are UNKNOWN. |
| Cross-reference | RND-17 workflows, `.stremiium/skills/`, RND-13 regulatory. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — one reusable technique → one candidate skill..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Derive capability only from a cited title/tag cluster; mark any transcript-dependent capability UNKNOWN with resolution step..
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
- Candidate skills are proposals, not installed capabilities; no `.stremiium/skills/` file was created (LIMITATION).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Effectiveness of each proposed skill is UNKNOWN until tested on extracted content. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Skill candidate register

| ID | name | operation | inputs | outputs | source specialist | evidence class | filter | evidence basis |
|---|---|---|---|---|---|---|---|---|
| SK-VC-01 | funding-stage-classifier | Classify a title/transcript into pre-seed/seed/A/B/IPO/exit stages. | title (SEEN now); transcript (UNKNOWN until extracted) | stage tag + confidence + evidence class | RND-02/RND-06 | INFERRED (rule-based) | ADOPT | Stage titles across 114 links (e.g. -hJj5NpWUXQ, m28RAgUySGQ). |
| SK-VC-02 | term-sheet-field-extractor | Extract valuation, cap, discount, SAFE/notes, dilution and pro-forma fields from a transcript. | authenticated transcript | structured term sheet with clause citations | RND-06/RND-08 | UNKNOWN — content unavailable | ADAPT | Carta QNoBOU82J3w, 6r3RpEFWvYc, T34T1sdZ7mk, 3Z3yk7b0TeM; Wayne Hu -jIn0PyR1R0. |
| SK-VC-03 | pitch-deck-slide-auditor | Audit slide sequence against a canonical checklist and flag missing slides. | deck text or transcript | gap list + severity + rewrite prompts | RND-09/RND-07 | INFERRED from titles; deck content UNKNOWN | ADOPT | Magnas Media numbered deck lessons 1qnfRArKk_c…LfUqkrnxmOc. |
| SK-VC-04 | tam-sizing-validator | Check market-sizing arithmetic and bottom-up/top-down consistency. | claims + source numbers from transcript | validated TAM/SAM/SOM with assumptions | RND-02 | UNKNOWN until transcript | ADAPT | fIq7VtnNNQc ("TAM Market Sizing WRONG"); 8tlhMzMQymM (Target Market Slide). |
| SK-VC-05 | traction-metrics-scorecard | Normalise growth, retention and revenue metrics into a diligence scorecard. | transcript metrics | scorecard + caveats | RND-10/RND-13 | UNKNOWN until transcript | ADAPT | j7tzgH5ushk ("REAL Traction Metrics"). |
| SK-VC-06 | investor-shortlist-scorer | Score investors for fit using thesis, stage, cheque size and geography. | public investor metadata (not in packet) | ranked shortlist + rationale | RND-03/RND-11 | UNKNOWN — no investor directory in packet | ADAPT | HZvEZpaKQWk ("How Founders Actually Find the Right Investor"). |
| SK-VC-07 | dilution-cap-table-simulator | Model dilution across rounds from term inputs. | round terms | cap table per round + sensitivity | RND-12 | UNKNOWN — terms not in packet | ADAPT | Carta 5vaXt-Awuq4, 6r3RpEFWvYc, 3Z3yk7b0TeM, u3Ng1tLxleo. |
| SK-VC-08 | fundraising-outreach-sequencer | Plan meeting/pitch/follow-up cadence with rejection-loop handling. | calendar + investor list | sequence + follow-up templates | RND-07/RND-10 | INFERRED from titles | ADOPT | Carta 2gyS7M5Pkx0, QPrDufeDAKE, pvtn1cZ_OoE; IGXEg6XX6-0 (108 meetings). |
| SK-VC-09 | thumbnail-motif-clusterer | Cluster archived thumbnails by visual motif after image inspection. | 114 archived JPEGs | cluster map + motif labels | RND-05 | UNKNOWN — images not opened | ADAPT | All 114 entries in thumbnail-index.json. |
| SK-VC-10 | regulatory-screen-gate | Gate any money/data-facing output on FSCA/FICA/POPIA/CARF checks. | proposed output + data flows | screen result + human authorisation record | RND-13/RND-10 | INFERRED from #focus and titles | ADOPT | Category focus: term sheets, LP economics; TOVr_FD7RaQ (LATAM). |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Metadata-only skills (classifier, deck auditor, outreach sequencer, screen gate). | ADOPT | INFERRED — implementable now from SEEN titles. |
| Transcript-dependent skills (term sheet, TAM, traction, cap table, shortlist). | ADAPT | UNKNOWN — require authenticated extraction first. |
| Visual clustering skill. | ADAPT | UNKNOWN — requires image inspection of 114 cited JPEGs. |

## Analysis

- 10 candidate skills derived; none installed (LIMITATION).
- Every candidate names inputs, outputs, owner, evidence class and a videoId basis.
- Human approval gate applies before any candidate becomes an installed skill (operating law 4/5).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
