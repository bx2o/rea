# RND-14 — Data-Quality Auditor (one field check at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Audit duplicates, missing fields, sentinel values and count agreement. |
| Inputs | `links`, `playlists`, `docs/research/playlists/thumbnails/venture-capital/thumbnail-index.json`. |
| Outputs | `14-data-quality.md`, quality ledger claims. |
| Owning council | RND-14 data quality → research-ops / evidence council. |
| Evidence class | SEEN (computed checks), INFERRED (severity). |
| Cross-reference | RND-01 inventory, RND-19 contradictions, RND-15 ledger. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — field completeness of one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Checks: unique videoId; non-empty required fields; durationSeconds > 0; thumbnail archive present; playlist cross-match. Results SEEN via scripted compare..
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
- `advertisedCount = 0` on all 6 playlists while extractedCount is nonzero (SEEN; VC-C01).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Field correctness against the live YouTube service is UNKNOWN. Resolution step: authenticated oEmbed/Data API re-harvest.

### Quality rows — 114 links

| # | videoId | duplicate ID? | missing fields | sentinel fields | thumb indexed? | playlist cross-match | quality verdict | citation |
|---|---|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[0].videoId |
| 2 | -hJj5NpWUXQ | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[1].videoId |
| 3 | m28RAgUySGQ | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[2].videoId |
| 4 | ywOr4OYqXOs | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[3].videoId |
| 5 | opEy6iN9kqc | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[4].videoId |
| 6 | yQtUyBrRBx4 | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[5].videoId |
| 7 | rs1md3e4aYU | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[6].videoId |
| 8 | -oW4M3vpuRM | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[7].videoId |
| 9 | mxVWyzzMOXM | no | channelUrl | duration="—",durationSeconds=0 | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[8].videoId |
| 10 | -HOKObVbKcQ | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[9].videoId |
| 11 | ih7FXVFvlRM | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[10].videoId |
| 12 | epwmaMeHLpg | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[11].videoId |
| 13 | vHM9uYjUCzc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[12].videoId |
| 14 | cUmafE1lZgQ | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[13].videoId |
| 15 | 1CeBW1pFDns | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[14].videoId |
| 16 | BXToy8J7Bgk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[15].videoId |
| 17 | t0S55wvPJ9Y | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[16].videoId |
| 18 | llnb30QEw_c | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[17].videoId |
| 19 | Ym4bCmbQrFk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[18].videoId |
| 20 | nNWbtNfFV8A | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[19].videoId |
| 21 | ToDsGHOke10 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[20].videoId |
| 22 | fIq7VtnNNQc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[21].videoId |
| 23 | j7tzgH5ushk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[22].videoId |
| 24 | -jIn0PyR1R0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[23].videoId |
| 25 | mZnfLhpaYzU | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[24].videoId |
| 26 | C8EIhZXHyTk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[25].videoId |
| 27 | iSzye4uiMrc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[26].videoId |
| 28 | T9fsEoXgJks | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[27].videoId |
| 29 | RbR0RA7ur3w | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[28].videoId |
| 30 | Rwb1GRLM23g | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[29].videoId |
| 31 | 3vP80NDP7N0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[30].videoId |
| 32 | KlawGCDqTWw | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[31].videoId |
| 33 | IvSQreKGeAM | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[32].videoId |
| 34 | Q1AoNzosCzU | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[33].videoId |
| 35 | jcjUS-D62Ls | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[34].videoId |
| 36 | h3haxLH9zxk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[35].videoId |
| 37 | SJFATi91ig8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[36].videoId |
| 38 | Sgn5GPFF3m0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[37].videoId |
| 39 | HrmunEW16Lc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[38].videoId |
| 40 | B8KG9tW6Nsk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[39].videoId |
| 41 | 5hPPFnKONh8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[40].videoId |
| 42 | QNoBOU82J3w | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[41].videoId |
| 43 | 5vaXt-Awuq4 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[42].videoId |
| 44 | 6r3RpEFWvYc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[43].videoId |
| 45 | T34T1sdZ7mk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[44].videoId |
| 46 | g0zHq5VkvRI | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[45].videoId |
| 47 | fwe1rmtorAA | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[46].videoId |
| 48 | YB1yMHediro | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[47].videoId |
| 49 | 2gyS7M5Pkx0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[48].videoId |
| 50 | u3Ng1tLxleo | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[49].videoId |
| 51 | 3Z3yk7b0TeM | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[50].videoId |
| 52 | XJh5FN5P9IE | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[51].videoId |
| 53 | QPrDufeDAKE | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[52].videoId |
| 54 | pvtn1cZ_OoE | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[53].videoId |
| 55 | G8JWbcPb0p8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[54].videoId |
| 56 | TBv8_pakhrE | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[55].videoId |
| 57 | TOVr_FD7RaQ | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[56].videoId |
| 58 | IGXEg6XX6-0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[57].videoId |
| 59 | vj3tzGnH2CY | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[58].videoId |
| 60 | VYvbbtv55UA | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[59].videoId |
| 61 | DQ1xc3AP9xg | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[60].videoId |
| 62 | 5hVYNB2aGo4 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[61].videoId |
| 63 | J-xOQq4Zlh4 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[62].videoId |
| 64 | I5pBRHaQA_0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[63].videoId |
| 65 | h-wyODf9nUc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[64].videoId |
| 66 | HZvEZpaKQWk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[65].videoId |
| 67 | dYeyltWDlnA | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[66].videoId |
| 68 | ESSQ7fiySNA | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[67].videoId |
| 69 | 1qnfRArKk_c | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[68].videoId |
| 70 | 0Urk71kEB38 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[69].videoId |
| 71 | _8JpYiHGDF8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[70].videoId |
| 72 | ggVtQiKENIA | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[71].videoId |
| 73 | l6ukPJTsz78 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[72].videoId |
| 74 | 9JzD3RglsI8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[73].videoId |
| 75 | zaSUT8hqruU | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[74].videoId |
| 76 | zQF-LkpT-b8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[75].videoId |
| 77 | jLTNwp_oIy4 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[76].videoId |
| 78 | vgsZ2L8G4pk | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[77].videoId |
| 79 | _UDCDmmfDVo | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[78].videoId |
| 80 | xWHn_9hSpro | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[79].videoId |
| 81 | VPSsS4A5WIQ | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[80].videoId |
| 82 | uCOshmEOq5U | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[81].videoId |
| 83 | AkX-ESN7Gdw | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[82].videoId |
| 84 | qimLJ0KkWts | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[83].videoId |
| 85 | 8tlhMzMQymM | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[84].videoId |
| 86 | hPs7Ag3L1MY | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[85].videoId |
| 87 | wvvzuQUVek0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[86].videoId |
| 88 | r0nXFoVrG6c | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[87].videoId |
| 89 | TpvqwYx4apw | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[88].videoId |
| 90 | t7-yHpJM1z8 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[89].videoId |
| 91 | dQvRKQzXg8M | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[90].videoId |
| 92 | 7YzWt-VRs7g | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[91].videoId |
| 93 | IYQeqSJ-nt0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[92].videoId |
| 94 | ItEP-QMC3d0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[93].videoId |
| 95 | LuC-uc1xcHg | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[94].videoId |
| 96 | BJc4CIyGD5I | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[95].videoId |
| 97 | Q-L8nSUZalQ | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[96].videoId |
| 98 | cmq79Kfw1Tc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[97].videoId |
| 99 | NTmKTiYMHCs | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[98].videoId |
| 100 | 7ehk_cFEnTg | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[99].videoId |
| 101 | cNh5PhSabvI | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[100].videoId |
| 102 | 4O2nWZDxrUE | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[101].videoId |
| 103 | PWvc2eoE9G0 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[102].videoId |
| 104 | lZGGDNhcGwQ | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[103].videoId |
| 105 | GHLDlBonw-w | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[104].videoId |
| 106 | Xgxbp9Pk6Lg | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[105].videoId |
| 107 | 91oxM4iZVlA | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[106].videoId |
| 108 | npR-iF2ING4 | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[107].videoId |
| 109 | 2IxeJbQ8c6g | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[108].videoId |
| 110 | 1T9G1hz3q_M | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[109].videoId |
| 111 | MrisUWUCCwY | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[110].videoId |
| 112 | LfUqkrnxmOc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[111].videoId |
| 113 | 8lrESYTwkYc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[112].videoId |
| 114 | eyBjuPe3Ouc | no | publishedAt | none | yes | match (0 field diffs) | flags present — not corrected | docs/research/playlists/venture-capital.json#links[113].videoId |

### Corpus-level checks

| check | result | evidence class |
|---|---|---|
| links.length | 114 | SEEN |
| unique videoIds | 114 | SEEN |
| sum of playlist video counts | 114 | SEEN |
| links↔playlists field diffs (title/channel/duration/durationSeconds/url/thumbnail/index) | 0 | SEEN |
| thumbnail-index entries | 114 | SEEN |
| archived JPEG files present | 114 | SEEN |
| advertisedCount total | 0 | SEEN |
| missing publishedAt | 105 | SEEN |
| missing channelUrl | 9 | SEEN |
| sentinel duration | 9 | SEEN |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| 114 unique IDs and 0 field diffs. | ADOPT | SEEN — corpus identity is reliable. |
| advertisedCount = 0 and sentinel durations. | AVOID | SEEN — do not use these fields for planning without correction. |
| Missing publishedAt on 105 rows. | ADAPT | SEEN — chronology analysis limited to 9 dated rows. |

## Analysis

- No duplicate videoId was found (SEEN).
- Thematic near-duplicates are not ID duplicates: QPrDufeDAKE and pvtn1cZ_OoE both cover investor rejection (SEEN titles; VC-C10).
- All anomalies are recorded, not silently fixed (operating law 5/7).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
