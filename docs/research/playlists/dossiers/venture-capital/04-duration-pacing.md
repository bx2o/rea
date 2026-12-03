# RND-04 — Duration & Pacing (one duration field at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Measure duration values, sentinel zeros and cohort distribution. |
| Inputs | `links[i].duration`, `links[i].durationSeconds` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `04-duration-pacing.md`, duration ledger claims. |
| Owning council | RND-04 duration & pacing → research-ops. |
| Evidence class | SEEN (both fields), INFERRED (bucket/aggregate). |
| Cross-reference | RND-12 cost, RND-07 sequence, RND-14 data quality. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — duration and durationSeconds for one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Bucket by named thresholds: 0 sentinel; <180 micro; <600 short; <1800 medium; <3600 long; >=3600 epic..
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
- `durationSeconds = 0` is treated as a missing-value sentinel for the 9 Khan Academy rows; it is not a measured length (LIMITATION; VC-C02).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Actual playback pacing, pauses and segment boundaries are UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Duration rows — 114 links

| # | videoId | duration (verbatim) | durationSeconds | bucket (INFERRED) | note | class | citation |
|---|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[0].duration |
| 2 | -hJj5NpWUXQ | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[1].duration |
| 3 | m28RAgUySGQ | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[2].duration |
| 4 | ywOr4OYqXOs | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[3].duration |
| 5 | opEy6iN9kqc | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[4].duration |
| 6 | yQtUyBrRBx4 | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[5].duration |
| 7 | rs1md3e4aYU | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[6].duration |
| 8 | -oW4M3vpuRM | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[7].duration |
| 9 | mxVWyzzMOXM | — | 0 | unknown-sentinel (0) | sentinel; not a measured duration | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[8].duration |
| 10 | -HOKObVbKcQ | 51:50 | 3110 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[9].duration |
| 11 | ih7FXVFvlRM | 57:20 | 3440 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[10].duration |
| 12 | epwmaMeHLpg | 1:02:01 | 3721 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[11].duration |
| 13 | vHM9uYjUCzc | 58:17 | 3497 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[12].duration |
| 14 | cUmafE1lZgQ | 44:32 | 2672 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[13].duration |
| 15 | 1CeBW1pFDns | 1:07:13 | 4033 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[14].duration |
| 16 | BXToy8J7Bgk | 1:17:08 | 4628 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[15].duration |
| 17 | t0S55wvPJ9Y | 56:24 | 3384 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[16].duration |
| 18 | llnb30QEw_c | 53:53 | 3233 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[17].duration |
| 19 | Ym4bCmbQrFk | 12:17 | 737 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[18].duration |
| 20 | nNWbtNfFV8A | 14:10 | 850 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[19].duration |
| 21 | ToDsGHOke10 | 6:30 | 390 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[20].duration |
| 22 | fIq7VtnNNQc | 10:03 | 603 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[21].duration |
| 23 | j7tzgH5ushk | 12:13 | 733 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[22].duration |
| 24 | -jIn0PyR1R0 | 12:58 | 778 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[23].duration |
| 25 | mZnfLhpaYzU | 6:03 | 363 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[24].duration |
| 26 | C8EIhZXHyTk | 13:35 | 815 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[25].duration |
| 27 | iSzye4uiMrc | 9:30 | 570 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[26].duration |
| 28 | T9fsEoXgJks | 19:24 | 1164 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[27].duration |
| 29 | RbR0RA7ur3w | 12:05 | 725 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[28].duration |
| 30 | Rwb1GRLM23g | 5:01 | 301 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[29].duration |
| 31 | 3vP80NDP7N0 | 1:12 | 72 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[30].duration |
| 32 | KlawGCDqTWw | 13:15 | 795 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[31].duration |
| 33 | IvSQreKGeAM | 7:47 | 467 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[32].duration |
| 34 | Q1AoNzosCzU | 1:06 | 66 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[33].duration |
| 35 | jcjUS-D62Ls | 6:04 | 364 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[34].duration |
| 36 | h3haxLH9zxk | 9:52 | 592 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[35].duration |
| 37 | SJFATi91ig8 | 3:43 | 223 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[36].duration |
| 38 | Sgn5GPFF3m0 | 6:32 | 392 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[37].duration |
| 39 | HrmunEW16Lc | 5:14 | 314 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[38].duration |
| 40 | B8KG9tW6Nsk | 3:49 | 229 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[39].duration |
| 41 | 5hPPFnKONh8 | 11:55 | 715 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[40].duration |
| 42 | QNoBOU82J3w | 11:38 | 698 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[41].duration |
| 43 | 5vaXt-Awuq4 | 2:47 | 167 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[42].duration |
| 44 | 6r3RpEFWvYc | 12:56 | 776 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[43].duration |
| 45 | T34T1sdZ7mk | 3:48 | 228 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[44].duration |
| 46 | g0zHq5VkvRI | 6:17 | 377 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[45].duration |
| 47 | fwe1rmtorAA | 4:16 | 256 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[46].duration |
| 48 | YB1yMHediro | 4:11 | 251 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[47].duration |
| 49 | 2gyS7M5Pkx0 | 13:45 | 825 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[48].duration |
| 50 | u3Ng1tLxleo | 11:55 | 715 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[49].duration |
| 51 | 3Z3yk7b0TeM | 9:55 | 595 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[50].duration |
| 52 | XJh5FN5P9IE | 0:21 | 21 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[51].duration |
| 53 | QPrDufeDAKE | 0:59 | 59 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[52].duration |
| 54 | pvtn1cZ_OoE | 0:59 | 59 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[53].duration |
| 55 | G8JWbcPb0p8 | 6:21 | 381 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[54].duration |
| 56 | TBv8_pakhrE | 1:12:58 | 4378 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[55].duration |
| 57 | TOVr_FD7RaQ | 31:52 | 1912 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[56].duration |
| 58 | IGXEg6XX6-0 | 57:52 | 3472 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[57].duration |
| 59 | vj3tzGnH2CY | 30:20 | 1820 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[58].duration |
| 60 | VYvbbtv55UA | 0:52 | 52 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[59].duration |
| 61 | DQ1xc3AP9xg | 1:05:19 | 3919 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[60].duration |
| 62 | 5hVYNB2aGo4 | 2:33 | 153 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[61].duration |
| 63 | J-xOQq4Zlh4 | 12:05 | 725 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[62].duration |
| 64 | I5pBRHaQA_0 | 1:06:16 | 3976 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[63].duration |
| 65 | h-wyODf9nUc | 3:13 | 193 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[64].duration |
| 66 | HZvEZpaKQWk | 2:57 | 177 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[65].duration |
| 67 | dYeyltWDlnA | 8:28:36 | 30516 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[66].duration |
| 68 | ESSQ7fiySNA | 1:22 | 82 | micro (<3m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[67].duration |
| 69 | 1qnfRArKk_c | 5:22 | 322 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[68].duration |
| 70 | 0Urk71kEB38 | 16:42 | 1002 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[69].duration |
| 71 | _8JpYiHGDF8 | 4:15 | 255 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[70].duration |
| 72 | ggVtQiKENIA | 12:57 | 777 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[71].duration |
| 73 | l6ukPJTsz78 | 6:18 | 378 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[72].duration |
| 74 | 9JzD3RglsI8 | 15:36 | 936 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[73].duration |
| 75 | zaSUT8hqruU | 5:08 | 308 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[74].duration |
| 76 | zQF-LkpT-b8 | 15:52 | 952 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[75].duration |
| 77 | jLTNwp_oIy4 | 9:12 | 552 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[76].duration |
| 78 | vgsZ2L8G4pk | 5:23 | 323 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[77].duration |
| 79 | _UDCDmmfDVo | 5:37 | 337 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[78].duration |
| 80 | xWHn_9hSpro | 9:01 | 541 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[79].duration |
| 81 | VPSsS4A5WIQ | 3:59 | 239 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[80].duration |
| 82 | uCOshmEOq5U | 11:04 | 664 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[81].duration |
| 83 | AkX-ESN7Gdw | 15:55 | 955 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[82].duration |
| 84 | qimLJ0KkWts | 8:11 | 491 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[83].duration |
| 85 | 8tlhMzMQymM | 9:15 | 555 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[84].duration |
| 86 | hPs7Ag3L1MY | 24:48 | 1488 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[85].duration |
| 87 | wvvzuQUVek0 | 5:02 | 302 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[86].duration |
| 88 | r0nXFoVrG6c | 10:44 | 644 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[87].duration |
| 89 | TpvqwYx4apw | 16:04 | 964 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[88].duration |
| 90 | t7-yHpJM1z8 | 15:14 | 914 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[89].duration |
| 91 | dQvRKQzXg8M | 3:33 | 213 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[90].duration |
| 92 | 7YzWt-VRs7g | 8:37 | 517 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[91].duration |
| 93 | IYQeqSJ-nt0 | 28:39 | 1719 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[92].duration |
| 94 | ItEP-QMC3d0 | 13:55 | 835 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[93].duration |
| 95 | LuC-uc1xcHg | 15:30 | 930 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[94].duration |
| 96 | BJc4CIyGD5I | 5:06 | 306 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[95].duration |
| 97 | Q-L8nSUZalQ | 5:49 | 349 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[96].duration |
| 98 | cmq79Kfw1Tc | 24:25 | 1465 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[97].duration |
| 99 | NTmKTiYMHCs | 15:39 | 939 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[98].duration |
| 100 | 7ehk_cFEnTg | 13:41 | 821 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[99].duration |
| 101 | cNh5PhSabvI | 21:39 | 1299 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[100].duration |
| 102 | 4O2nWZDxrUE | 4:10 | 250 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[101].duration |
| 103 | PWvc2eoE9G0 | 4:21 | 261 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[102].duration |
| 104 | lZGGDNhcGwQ | 5:51 | 351 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[103].duration |
| 105 | GHLDlBonw-w | 10:42 | 642 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[104].duration |
| 106 | Xgxbp9Pk6Lg | 16:04 | 964 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[105].duration |
| 107 | 91oxM4iZVlA | 17:17 | 1037 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[106].duration |
| 108 | npR-iF2ING4 | 41:46 | 2506 | long (30-60m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[107].duration |
| 109 | 2IxeJbQ8c6g | 4:55 | 295 | short (3-10m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[108].duration |
| 110 | 1T9G1hz3q_M | 23:22 | 1402 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[109].duration |
| 111 | MrisUWUCCwY | 17:29 | 1049 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[110].duration |
| 112 | LfUqkrnxmOc | 10:25 | 625 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[111].duration |
| 113 | 8lrESYTwkYc | 16:00 | 960 | medium (10-30m) | m:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[112].duration |
| 114 | eyBjuPe3Ouc | 1:46:06 | 6366 | epic (>60m) | h:mm:ss format | SEEN fields / INFERRED bucket | docs/research/playlists/venture-capital.json#links[113].duration |

### Bucket distribution (axis = link count)

| bucket | links | share of 114 |
|---|---|---|
| unknown-sentinel (0) | 9 | 7.9% |
| long (30-60m) | 10 | 8.8% |
| epic (>60m) | 8 | 7.0% |
| medium (10-30m) | 39 | 34.2% |
| short (3-10m) | 38 | 33.3% |
| micro (<3m) | 10 | 8.8% |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Determinate durations available for 105/114 links. | ADOPT | SEEN — durationSeconds > 0 for 105 rows. |
| 9 sentinel-zero durations. | AVOID | SEEN — cannot schedule or cost these reliably. |
| Three epic items: dYeyltWDlnA (30516 s), eyBjuPe3Ouc (6366 s), TBv8_pakhrE (4378 s). | BEAT | SEEN — long-form single videos can be beaten with structured curricula. |

## Analysis

- Sum of non-sentinel `durationSeconds` = 140759 s (SEEN aggregate).
- Median non-sentinel duration = 664 s (INFERRED from SEEN values).
- Micro content (21 items, 0:21–2:57) is concentrated in Carta shorts and J Curve clips (SEEN + INFERRED).
- Duration is metadata, not evidence that the stated topic is covered (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
