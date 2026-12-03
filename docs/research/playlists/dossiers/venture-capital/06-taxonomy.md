# RND-06 — Category Taxonomy (one sub-theme at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Assign category fit, sub-theme and overlap from title text only. |
| Inputs | `links[i].title`, category focus in `docs/research/playlists/venture-capital.json#focus`. |
| Outputs | `06-taxonomy.md`, taxonomy ledger claims. |
| Owning council | RND-06 taxonomy → research-ops. |
| Evidence class | SEEN (title/focus), INFERRED (sub-theme and fit). |
| Cross-reference | RND-02 semantics, RND-07 sequence, RND-19 contradictions. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — category fit and sub-theme for one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Apply RULES in declared priority order; `primary` = first match, `tags` = all matches. INFERRED..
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
- Category focus string is `"fundraising, diligence, term sheets, portfolio construction, LP economics"` (SEEN) while several playlists cover pitch-deck craft and interviews (SEEN); the overlap is recorded, not harmonised (VC-C06).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- True topical coverage inside each video is UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Taxonomy rows — 114 links

| # | videoId | primary sub-theme | all matching tags | fit to category focus | overlap | class | citation |
|---|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | capital-markets-basics | capital-markets-basics;stage-fundraising | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[0].title |
| 2 | -hJj5NpWUXQ | capital-markets-basics | capital-markets-basics;stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[1].title |
| 3 | m28RAgUySGQ | capital-markets-basics | capital-markets-basics;stage-fundraising | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[2].title |
| 4 | ywOr4OYqXOs | capital-markets-basics | capital-markets-basics;exit-liquidity | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[3].title |
| 5 | opEy6iN9kqc | capital-markets-basics | capital-markets-basics;exit-liquidity | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[4].title |
| 6 | yQtUyBrRBx4 | capital-markets-basics | capital-markets-basics | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[5].title |
| 7 | rs1md3e4aYU | capital-markets-basics | capital-markets-basics | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[6].title |
| 8 | -oW4M3vpuRM | capital-markets-basics | capital-markets-basics;bankruptcy-failure | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[7].title |
| 9 | mxVWyzzMOXM | capital-markets-basics | capital-markets-basics;bankruptcy-failure | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[8].title |
| 10 | -HOKObVbKcQ | growth-gtm | growth-gtm | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[9].title |
| 11 | ih7FXVFvlRM | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[10].title |
| 12 | epwmaMeHLpg | team-governance | team-governance | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[11].title |
| 13 | vHM9uYjUCzc | other-unclassified | (none) | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[12].title |
| 14 | cUmafE1lZgQ | other-unclassified | (none) | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[13].title |
| 15 | 1CeBW1pFDns | exit-liquidity | exit-liquidity;growth-gtm | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[14].title |
| 16 | BXToy8J7Bgk | vc-economics | vc-economics | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[15].title |
| 17 | t0S55wvPJ9Y | vc-economics | vc-economics | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[16].title |
| 18 | llnb30QEw_c | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[17].title |
| 19 | Ym4bCmbQrFk | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[18].title |
| 20 | nNWbtNfFV8A | diligence-market | diligence-market;pitch-deck-craft;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[19].title |
| 21 | ToDsGHOke10 | bankruptcy-failure | bankruptcy-failure;stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[20].title |
| 22 | fIq7VtnNNQc | diligence-market | diligence-market;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[21].title |
| 23 | j7tzgH5ushk | diligence-market | diligence-market;stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[22].title |
| 24 | -jIn0PyR1R0 | instrument-valuation | instrument-valuation;stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[23].title |
| 25 | mZnfLhpaYzU | team-governance | team-governance;vc-economics | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[24].title |
| 26 | C8EIhZXHyTk | vc-economics | vc-economics | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[25].title |
| 27 | iSzye4uiMrc | vc-economics | vc-economics | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[26].title |
| 28 | T9fsEoXgJks | diligence-market | diligence-market;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[27].title |
| 29 | RbR0RA7ur3w | bankruptcy-failure | bankruptcy-failure;team-governance | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[28].title |
| 30 | Rwb1GRLM23g | bankruptcy-failure | bankruptcy-failure;team-governance | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[29].title |
| 31 | 3vP80NDP7N0 | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[30].title |
| 32 | KlawGCDqTWw | ai-opportunity | ai-opportunity | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[31].title |
| 33 | IvSQreKGeAM | vc-economics | vc-economics | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[32].title |
| 34 | Q1AoNzosCzU | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[33].title |
| 35 | jcjUS-D62Ls | other-unclassified | (none) | peripheral | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[34].title |
| 36 | h3haxLH9zxk | stage-fundraising | stage-fundraising | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[35].title |
| 37 | SJFATi91ig8 | growth-gtm | growth-gtm | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[36].title |
| 38 | Sgn5GPFF3m0 | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[37].title |
| 39 | HrmunEW16Lc | stage-fundraising | stage-fundraising | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[38].title |
| 40 | B8KG9tW6Nsk | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[39].title |
| 41 | 5hPPFnKONh8 | stage-fundraising | stage-fundraising | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[40].title |
| 42 | QNoBOU82J3w | instrument-valuation | instrument-valuation | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[41].title |
| 43 | 5vaXt-Awuq4 | instrument-valuation | instrument-valuation | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[42].title |
| 44 | 6r3RpEFWvYc | instrument-valuation | instrument-valuation | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[43].title |
| 45 | T34T1sdZ7mk | instrument-valuation | instrument-valuation | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[44].title |
| 46 | g0zHq5VkvRI | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[45].title |
| 47 | fwe1rmtorAA | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[46].title |
| 48 | YB1yMHediro | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[47].title |
| 49 | 2gyS7M5Pkx0 | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[48].title |
| 50 | u3Ng1tLxleo | instrument-valuation | instrument-valuation;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[49].title |
| 51 | 3Z3yk7b0TeM | instrument-valuation | instrument-valuation | core | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[50].title |
| 52 | XJh5FN5P9IE | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[51].title |
| 53 | QPrDufeDAKE | stage-fundraising | stage-fundraising;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[52].title |
| 54 | pvtn1cZ_OoE | stage-fundraising | stage-fundraising;team-governance;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[53].title |
| 55 | G8JWbcPb0p8 | bankruptcy-failure | bankruptcy-failure;podcast-interview | peripheral | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[54].title |
| 56 | TBv8_pakhrE | team-governance | team-governance | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[55].title |
| 57 | TOVr_FD7RaQ | diligence-market | diligence-market;stage-fundraising;team-governance;podcast-interview;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[56].title |
| 58 | IGXEg6XX6-0 | stage-fundraising | stage-fundraising;podcast-interview;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[57].title |
| 59 | vj3tzGnH2CY | ai-opportunity | ai-opportunity;podcast-interview | peripheral | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[58].title |
| 60 | VYvbbtv55UA | stage-fundraising | stage-fundraising;team-governance;podcast-interview;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[59].title |
| 61 | DQ1xc3AP9xg | exit-liquidity | exit-liquidity;podcast-interview;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[60].title |
| 62 | 5hVYNB2aGo4 | pitch-deck-craft | pitch-deck-craft;vc-economics | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[61].title |
| 63 | J-xOQq4Zlh4 | stage-fundraising | stage-fundraising;podcast-interview | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[62].title |
| 64 | I5pBRHaQA_0 | bankruptcy-failure | bankruptcy-failure;stage-fundraising;podcast-interview;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[63].title |
| 65 | h-wyODf9nUc | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[64].title |
| 66 | HZvEZpaKQWk | stage-fundraising | stage-fundraising;team-governance;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[65].title |
| 67 | dYeyltWDlnA | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[66].title |
| 68 | ESSQ7fiySNA | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[67].title |
| 69 | 1qnfRArKk_c | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[68].title |
| 70 | 0Urk71kEB38 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[69].title |
| 71 | _8JpYiHGDF8 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[70].title |
| 72 | ggVtQiKENIA | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[71].title |
| 73 | l6ukPJTsz78 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[72].title |
| 74 | 9JzD3RglsI8 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[73].title |
| 75 | zaSUT8hqruU | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[74].title |
| 76 | zQF-LkpT-b8 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[75].title |
| 77 | jLTNwp_oIy4 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[76].title |
| 78 | vgsZ2L8G4pk | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[77].title |
| 79 | _UDCDmmfDVo | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[78].title |
| 80 | xWHn_9hSpro | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[79].title |
| 81 | VPSsS4A5WIQ | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[80].title |
| 82 | uCOshmEOq5U | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[81].title |
| 83 | AkX-ESN7Gdw | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[82].title |
| 84 | qimLJ0KkWts | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[83].title |
| 85 | 8tlhMzMQymM | diligence-market | diligence-market;pitch-deck-craft | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[84].title |
| 86 | hPs7Ag3L1MY | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[85].title |
| 87 | wvvzuQUVek0 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[86].title |
| 88 | r0nXFoVrG6c | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[87].title |
| 89 | TpvqwYx4apw | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[88].title |
| 90 | t7-yHpJM1z8 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[89].title |
| 91 | dQvRKQzXg8M | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[90].title |
| 92 | 7YzWt-VRs7g | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[91].title |
| 93 | IYQeqSJ-nt0 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[92].title |
| 94 | ItEP-QMC3d0 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[93].title |
| 95 | LuC-uc1xcHg | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | core | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[94].title |
| 96 | BJc4CIyGD5I | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[95].title |
| 97 | Q-L8nSUZalQ | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[96].title |
| 98 | cmq79Kfw1Tc | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[97].title |
| 99 | NTmKTiYMHCs | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[98].title |
| 100 | 7ehk_cFEnTg | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[99].title |
| 101 | cNh5PhSabvI | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[100].title |
| 102 | 4O2nWZDxrUE | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[101].title |
| 103 | PWvc2eoE9G0 | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[102].title |
| 104 | lZGGDNhcGwQ | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[103].title |
| 105 | GHLDlBonw-w | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[104].title |
| 106 | Xgxbp9Pk6Lg | growth-gtm | growth-gtm;pitch-deck-craft | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[105].title |
| 107 | 91oxM4iZVlA | growth-gtm | growth-gtm | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[106].title |
| 108 | npR-iF2ING4 | growth-gtm | growth-gtm;pitch-deck-craft | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[107].title |
| 109 | 2IxeJbQ8c6g | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[108].title |
| 110 | 1T9G1hz3q_M | pitch-deck-craft | pitch-deck-craft;team-governance | adjacent | multi-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[109].title |
| 111 | MrisUWUCCwY | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[110].title |
| 112 | LfUqkrnxmOc | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[111].title |
| 113 | 8lrESYTwkYc | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[112].title |
| 114 | eyBjuPe3Ouc | pitch-deck-craft | pitch-deck-craft | adjacent | single-tag | SEEN title / INFERRED tag | docs/research/playlists/venture-capital.json#links[113].title |

### Primary sub-theme distribution (axis = link count)

| primary sub-theme | links | share |
|---|---|---|
| capital-markets-basics | 9 | 7.9% |
| growth-gtm | 5 | 4.4% |
| stage-fundraising | 20 | 17.5% |
| team-governance | 3 | 2.6% |
| other-unclassified | 3 | 2.6% |
| exit-liquidity | 2 | 1.8% |
| vc-economics | 5 | 4.4% |
| diligence-market | 6 | 5.3% |
| bankruptcy-failure | 5 | 4.4% |
| instrument-valuation | 7 | 6.1% |
| ai-opportunity | 2 | 1.8% |
| pitch-deck-craft | 47 | 41.2% |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Core fundraising/instrument/diligence/exit tag set. | ADOPT | INFERRED from SEEN titles; aligns with `#focus`. |
| Pitch-deck craft block (Magnas Media, 48 links). | ADAPT | INFERRED — adjacent skill, reusable presentation patterns. |
| Off-focus items (bankruptcy chapters, ChatGPT opportunity, bankruptcy/IPO fundamentals). | AVOID | INFERRED — peripheral to fundraising focus; recorded, not deleted. |

## Analysis

- Primary-tag counts are deterministic under the declared RULES order (INFERRED).
- Two bankruptcy chapter videos sit inside a playlist titled "Venture Capital and Capital Markets" (SEEN; VC-C07).
- `"The Next BILLION Dollar Business to Start with ChatGPT"` is tagged ai-opportunity, not fundraising (SEEN title / INFERRED tag; VC-C08).
- Category fit is a title-level judgement; content UNKNOWN (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
