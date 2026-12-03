# RND-12 — Cost & Resource Analyst (one duration-cost unit at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Quantify viewing effort, series size and resource density from duration fields. |
| Inputs | `links[i].durationSeconds`, `playlists[j].videos.length` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `12-cost.md`, cost ledger claims. |
| Owning council | RND-12 cost & resource → research-ops. |
| Evidence class | SEEN (durations/counts), INFERRED (effort totals). |
| Cross-reference | RND-04 pacing, RND-07 sequence, RND-18 optimisation. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — duration cost of one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Cost = durationSeconds when >0; sentinel rows excluded from sums and flagged. Cumulative sums INFERRED..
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
- 9 sentinel rows contribute 0 s by encoding, not by measurement; totals exclude them (LIMITATION).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Production cost, travel cost and fund economics are UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Cost rows — 114 links

| # | videoId | durationSeconds | seconds (cost unit) | minutes | cumulative s (INFERRED) | playlist size | citation |
|---|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[0].durationSeconds |
| 2 | -hJj5NpWUXQ | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[1].durationSeconds |
| 3 | m28RAgUySGQ | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[2].durationSeconds |
| 4 | ywOr4OYqXOs | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[3].durationSeconds |
| 5 | opEy6iN9kqc | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[4].durationSeconds |
| 6 | yQtUyBrRBx4 | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[5].durationSeconds |
| 7 | rs1md3e4aYU | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[6].durationSeconds |
| 8 | -oW4M3vpuRM | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[7].durationSeconds |
| 9 | mxVWyzzMOXM | 0 | sentinel (excluded from interpretation) | n/a | 0 | 9 | docs/research/playlists/venture-capital.json#links[8].durationSeconds |
| 10 | -HOKObVbKcQ | 3110 | 3110 | 51.83 | 3110 | 9 | docs/research/playlists/venture-capital.json#links[9].durationSeconds |
| 11 | ih7FXVFvlRM | 3440 | 3440 | 57.33 | 6550 | 9 | docs/research/playlists/venture-capital.json#links[10].durationSeconds |
| 12 | epwmaMeHLpg | 3721 | 3721 | 62.02 | 10271 | 9 | docs/research/playlists/venture-capital.json#links[11].durationSeconds |
| 13 | vHM9uYjUCzc | 3497 | 3497 | 58.28 | 13768 | 9 | docs/research/playlists/venture-capital.json#links[12].durationSeconds |
| 14 | cUmafE1lZgQ | 2672 | 2672 | 44.53 | 16440 | 9 | docs/research/playlists/venture-capital.json#links[13].durationSeconds |
| 15 | 1CeBW1pFDns | 4033 | 4033 | 67.22 | 20473 | 9 | docs/research/playlists/venture-capital.json#links[14].durationSeconds |
| 16 | BXToy8J7Bgk | 4628 | 4628 | 77.13 | 25101 | 9 | docs/research/playlists/venture-capital.json#links[15].durationSeconds |
| 17 | t0S55wvPJ9Y | 3384 | 3384 | 56.40 | 28485 | 9 | docs/research/playlists/venture-capital.json#links[16].durationSeconds |
| 18 | llnb30QEw_c | 3233 | 3233 | 53.88 | 31718 | 9 | docs/research/playlists/venture-capital.json#links[17].durationSeconds |
| 19 | Ym4bCmbQrFk | 737 | 737 | 12.28 | 32455 | 15 | docs/research/playlists/venture-capital.json#links[18].durationSeconds |
| 20 | nNWbtNfFV8A | 850 | 850 | 14.17 | 33305 | 15 | docs/research/playlists/venture-capital.json#links[19].durationSeconds |
| 21 | ToDsGHOke10 | 390 | 390 | 6.50 | 33695 | 15 | docs/research/playlists/venture-capital.json#links[20].durationSeconds |
| 22 | fIq7VtnNNQc | 603 | 603 | 10.05 | 34298 | 15 | docs/research/playlists/venture-capital.json#links[21].durationSeconds |
| 23 | j7tzgH5ushk | 733 | 733 | 12.22 | 35031 | 15 | docs/research/playlists/venture-capital.json#links[22].durationSeconds |
| 24 | -jIn0PyR1R0 | 778 | 778 | 12.97 | 35809 | 15 | docs/research/playlists/venture-capital.json#links[23].durationSeconds |
| 25 | mZnfLhpaYzU | 363 | 363 | 6.05 | 36172 | 15 | docs/research/playlists/venture-capital.json#links[24].durationSeconds |
| 26 | C8EIhZXHyTk | 815 | 815 | 13.58 | 36987 | 15 | docs/research/playlists/venture-capital.json#links[25].durationSeconds |
| 27 | iSzye4uiMrc | 570 | 570 | 9.50 | 37557 | 15 | docs/research/playlists/venture-capital.json#links[26].durationSeconds |
| 28 | T9fsEoXgJks | 1164 | 1164 | 19.40 | 38721 | 15 | docs/research/playlists/venture-capital.json#links[27].durationSeconds |
| 29 | RbR0RA7ur3w | 725 | 725 | 12.08 | 39446 | 15 | docs/research/playlists/venture-capital.json#links[28].durationSeconds |
| 30 | Rwb1GRLM23g | 301 | 301 | 5.02 | 39747 | 15 | docs/research/playlists/venture-capital.json#links[29].durationSeconds |
| 31 | 3vP80NDP7N0 | 72 | 72 | 1.20 | 39819 | 15 | docs/research/playlists/venture-capital.json#links[30].durationSeconds |
| 32 | KlawGCDqTWw | 795 | 795 | 13.25 | 40614 | 15 | docs/research/playlists/venture-capital.json#links[31].durationSeconds |
| 33 | IvSQreKGeAM | 467 | 467 | 7.78 | 41081 | 15 | docs/research/playlists/venture-capital.json#links[32].durationSeconds |
| 34 | Q1AoNzosCzU | 66 | 66 | 1.10 | 41147 | 21 | docs/research/playlists/venture-capital.json#links[33].durationSeconds |
| 35 | jcjUS-D62Ls | 364 | 364 | 6.07 | 41511 | 21 | docs/research/playlists/venture-capital.json#links[34].durationSeconds |
| 36 | h3haxLH9zxk | 592 | 592 | 9.87 | 42103 | 21 | docs/research/playlists/venture-capital.json#links[35].durationSeconds |
| 37 | SJFATi91ig8 | 223 | 223 | 3.72 | 42326 | 21 | docs/research/playlists/venture-capital.json#links[36].durationSeconds |
| 38 | Sgn5GPFF3m0 | 392 | 392 | 6.53 | 42718 | 21 | docs/research/playlists/venture-capital.json#links[37].durationSeconds |
| 39 | HrmunEW16Lc | 314 | 314 | 5.23 | 43032 | 21 | docs/research/playlists/venture-capital.json#links[38].durationSeconds |
| 40 | B8KG9tW6Nsk | 229 | 229 | 3.82 | 43261 | 21 | docs/research/playlists/venture-capital.json#links[39].durationSeconds |
| 41 | 5hPPFnKONh8 | 715 | 715 | 11.92 | 43976 | 21 | docs/research/playlists/venture-capital.json#links[40].durationSeconds |
| 42 | QNoBOU82J3w | 698 | 698 | 11.63 | 44674 | 21 | docs/research/playlists/venture-capital.json#links[41].durationSeconds |
| 43 | 5vaXt-Awuq4 | 167 | 167 | 2.78 | 44841 | 21 | docs/research/playlists/venture-capital.json#links[42].durationSeconds |
| 44 | 6r3RpEFWvYc | 776 | 776 | 12.93 | 45617 | 21 | docs/research/playlists/venture-capital.json#links[43].durationSeconds |
| 45 | T34T1sdZ7mk | 228 | 228 | 3.80 | 45845 | 21 | docs/research/playlists/venture-capital.json#links[44].durationSeconds |
| 46 | g0zHq5VkvRI | 377 | 377 | 6.28 | 46222 | 21 | docs/research/playlists/venture-capital.json#links[45].durationSeconds |
| 47 | fwe1rmtorAA | 256 | 256 | 4.27 | 46478 | 21 | docs/research/playlists/venture-capital.json#links[46].durationSeconds |
| 48 | YB1yMHediro | 251 | 251 | 4.18 | 46729 | 21 | docs/research/playlists/venture-capital.json#links[47].durationSeconds |
| 49 | 2gyS7M5Pkx0 | 825 | 825 | 13.75 | 47554 | 21 | docs/research/playlists/venture-capital.json#links[48].durationSeconds |
| 50 | u3Ng1tLxleo | 715 | 715 | 11.92 | 48269 | 21 | docs/research/playlists/venture-capital.json#links[49].durationSeconds |
| 51 | 3Z3yk7b0TeM | 595 | 595 | 9.92 | 48864 | 21 | docs/research/playlists/venture-capital.json#links[50].durationSeconds |
| 52 | XJh5FN5P9IE | 21 | 21 | 0.35 | 48885 | 21 | docs/research/playlists/venture-capital.json#links[51].durationSeconds |
| 53 | QPrDufeDAKE | 59 | 59 | 0.98 | 48944 | 21 | docs/research/playlists/venture-capital.json#links[52].durationSeconds |
| 54 | pvtn1cZ_OoE | 59 | 59 | 0.98 | 49003 | 21 | docs/research/playlists/venture-capital.json#links[53].durationSeconds |
| 55 | G8JWbcPb0p8 | 381 | 381 | 6.35 | 49384 | 12 | docs/research/playlists/venture-capital.json#links[54].durationSeconds |
| 56 | TBv8_pakhrE | 4378 | 4378 | 72.97 | 53762 | 12 | docs/research/playlists/venture-capital.json#links[55].durationSeconds |
| 57 | TOVr_FD7RaQ | 1912 | 1912 | 31.87 | 55674 | 12 | docs/research/playlists/venture-capital.json#links[56].durationSeconds |
| 58 | IGXEg6XX6-0 | 3472 | 3472 | 57.87 | 59146 | 12 | docs/research/playlists/venture-capital.json#links[57].durationSeconds |
| 59 | vj3tzGnH2CY | 1820 | 1820 | 30.33 | 60966 | 12 | docs/research/playlists/venture-capital.json#links[58].durationSeconds |
| 60 | VYvbbtv55UA | 52 | 52 | 0.87 | 61018 | 12 | docs/research/playlists/venture-capital.json#links[59].durationSeconds |
| 61 | DQ1xc3AP9xg | 3919 | 3919 | 65.32 | 64937 | 12 | docs/research/playlists/venture-capital.json#links[60].durationSeconds |
| 62 | 5hVYNB2aGo4 | 153 | 153 | 2.55 | 65090 | 12 | docs/research/playlists/venture-capital.json#links[61].durationSeconds |
| 63 | J-xOQq4Zlh4 | 725 | 725 | 12.08 | 65815 | 12 | docs/research/playlists/venture-capital.json#links[62].durationSeconds |
| 64 | I5pBRHaQA_0 | 3976 | 3976 | 66.27 | 69791 | 12 | docs/research/playlists/venture-capital.json#links[63].durationSeconds |
| 65 | h-wyODf9nUc | 193 | 193 | 3.22 | 69984 | 12 | docs/research/playlists/venture-capital.json#links[64].durationSeconds |
| 66 | HZvEZpaKQWk | 177 | 177 | 2.95 | 70161 | 12 | docs/research/playlists/venture-capital.json#links[65].durationSeconds |
| 67 | dYeyltWDlnA | 30516 | 30516 | 508.60 | 100677 | 48 | docs/research/playlists/venture-capital.json#links[66].durationSeconds |
| 68 | ESSQ7fiySNA | 82 | 82 | 1.37 | 100759 | 48 | docs/research/playlists/venture-capital.json#links[67].durationSeconds |
| 69 | 1qnfRArKk_c | 322 | 322 | 5.37 | 101081 | 48 | docs/research/playlists/venture-capital.json#links[68].durationSeconds |
| 70 | 0Urk71kEB38 | 1002 | 1002 | 16.70 | 102083 | 48 | docs/research/playlists/venture-capital.json#links[69].durationSeconds |
| 71 | _8JpYiHGDF8 | 255 | 255 | 4.25 | 102338 | 48 | docs/research/playlists/venture-capital.json#links[70].durationSeconds |
| 72 | ggVtQiKENIA | 777 | 777 | 12.95 | 103115 | 48 | docs/research/playlists/venture-capital.json#links[71].durationSeconds |
| 73 | l6ukPJTsz78 | 378 | 378 | 6.30 | 103493 | 48 | docs/research/playlists/venture-capital.json#links[72].durationSeconds |
| 74 | 9JzD3RglsI8 | 936 | 936 | 15.60 | 104429 | 48 | docs/research/playlists/venture-capital.json#links[73].durationSeconds |
| 75 | zaSUT8hqruU | 308 | 308 | 5.13 | 104737 | 48 | docs/research/playlists/venture-capital.json#links[74].durationSeconds |
| 76 | zQF-LkpT-b8 | 952 | 952 | 15.87 | 105689 | 48 | docs/research/playlists/venture-capital.json#links[75].durationSeconds |
| 77 | jLTNwp_oIy4 | 552 | 552 | 9.20 | 106241 | 48 | docs/research/playlists/venture-capital.json#links[76].durationSeconds |
| 78 | vgsZ2L8G4pk | 323 | 323 | 5.38 | 106564 | 48 | docs/research/playlists/venture-capital.json#links[77].durationSeconds |
| 79 | _UDCDmmfDVo | 337 | 337 | 5.62 | 106901 | 48 | docs/research/playlists/venture-capital.json#links[78].durationSeconds |
| 80 | xWHn_9hSpro | 541 | 541 | 9.02 | 107442 | 48 | docs/research/playlists/venture-capital.json#links[79].durationSeconds |
| 81 | VPSsS4A5WIQ | 239 | 239 | 3.98 | 107681 | 48 | docs/research/playlists/venture-capital.json#links[80].durationSeconds |
| 82 | uCOshmEOq5U | 664 | 664 | 11.07 | 108345 | 48 | docs/research/playlists/venture-capital.json#links[81].durationSeconds |
| 83 | AkX-ESN7Gdw | 955 | 955 | 15.92 | 109300 | 48 | docs/research/playlists/venture-capital.json#links[82].durationSeconds |
| 84 | qimLJ0KkWts | 491 | 491 | 8.18 | 109791 | 48 | docs/research/playlists/venture-capital.json#links[83].durationSeconds |
| 85 | 8tlhMzMQymM | 555 | 555 | 9.25 | 110346 | 48 | docs/research/playlists/venture-capital.json#links[84].durationSeconds |
| 86 | hPs7Ag3L1MY | 1488 | 1488 | 24.80 | 111834 | 48 | docs/research/playlists/venture-capital.json#links[85].durationSeconds |
| 87 | wvvzuQUVek0 | 302 | 302 | 5.03 | 112136 | 48 | docs/research/playlists/venture-capital.json#links[86].durationSeconds |
| 88 | r0nXFoVrG6c | 644 | 644 | 10.73 | 112780 | 48 | docs/research/playlists/venture-capital.json#links[87].durationSeconds |
| 89 | TpvqwYx4apw | 964 | 964 | 16.07 | 113744 | 48 | docs/research/playlists/venture-capital.json#links[88].durationSeconds |
| 90 | t7-yHpJM1z8 | 914 | 914 | 15.23 | 114658 | 48 | docs/research/playlists/venture-capital.json#links[89].durationSeconds |
| 91 | dQvRKQzXg8M | 213 | 213 | 3.55 | 114871 | 48 | docs/research/playlists/venture-capital.json#links[90].durationSeconds |
| 92 | 7YzWt-VRs7g | 517 | 517 | 8.62 | 115388 | 48 | docs/research/playlists/venture-capital.json#links[91].durationSeconds |
| 93 | IYQeqSJ-nt0 | 1719 | 1719 | 28.65 | 117107 | 48 | docs/research/playlists/venture-capital.json#links[92].durationSeconds |
| 94 | ItEP-QMC3d0 | 835 | 835 | 13.92 | 117942 | 48 | docs/research/playlists/venture-capital.json#links[93].durationSeconds |
| 95 | LuC-uc1xcHg | 930 | 930 | 15.50 | 118872 | 48 | docs/research/playlists/venture-capital.json#links[94].durationSeconds |
| 96 | BJc4CIyGD5I | 306 | 306 | 5.10 | 119178 | 48 | docs/research/playlists/venture-capital.json#links[95].durationSeconds |
| 97 | Q-L8nSUZalQ | 349 | 349 | 5.82 | 119527 | 48 | docs/research/playlists/venture-capital.json#links[96].durationSeconds |
| 98 | cmq79Kfw1Tc | 1465 | 1465 | 24.42 | 120992 | 48 | docs/research/playlists/venture-capital.json#links[97].durationSeconds |
| 99 | NTmKTiYMHCs | 939 | 939 | 15.65 | 121931 | 48 | docs/research/playlists/venture-capital.json#links[98].durationSeconds |
| 100 | 7ehk_cFEnTg | 821 | 821 | 13.68 | 122752 | 48 | docs/research/playlists/venture-capital.json#links[99].durationSeconds |
| 101 | cNh5PhSabvI | 1299 | 1299 | 21.65 | 124051 | 48 | docs/research/playlists/venture-capital.json#links[100].durationSeconds |
| 102 | 4O2nWZDxrUE | 250 | 250 | 4.17 | 124301 | 48 | docs/research/playlists/venture-capital.json#links[101].durationSeconds |
| 103 | PWvc2eoE9G0 | 261 | 261 | 4.35 | 124562 | 48 | docs/research/playlists/venture-capital.json#links[102].durationSeconds |
| 104 | lZGGDNhcGwQ | 351 | 351 | 5.85 | 124913 | 48 | docs/research/playlists/venture-capital.json#links[103].durationSeconds |
| 105 | GHLDlBonw-w | 642 | 642 | 10.70 | 125555 | 48 | docs/research/playlists/venture-capital.json#links[104].durationSeconds |
| 106 | Xgxbp9Pk6Lg | 964 | 964 | 16.07 | 126519 | 48 | docs/research/playlists/venture-capital.json#links[105].durationSeconds |
| 107 | 91oxM4iZVlA | 1037 | 1037 | 17.28 | 127556 | 48 | docs/research/playlists/venture-capital.json#links[106].durationSeconds |
| 108 | npR-iF2ING4 | 2506 | 2506 | 41.77 | 130062 | 48 | docs/research/playlists/venture-capital.json#links[107].durationSeconds |
| 109 | 2IxeJbQ8c6g | 295 | 295 | 4.92 | 130357 | 48 | docs/research/playlists/venture-capital.json#links[108].durationSeconds |
| 110 | 1T9G1hz3q_M | 1402 | 1402 | 23.37 | 131759 | 48 | docs/research/playlists/venture-capital.json#links[109].durationSeconds |
| 111 | MrisUWUCCwY | 1049 | 1049 | 17.48 | 132808 | 48 | docs/research/playlists/venture-capital.json#links[110].durationSeconds |
| 112 | LfUqkrnxmOc | 625 | 625 | 10.42 | 133433 | 48 | docs/research/playlists/venture-capital.json#links[111].durationSeconds |
| 113 | 8lrESYTwkYc | 960 | 960 | 16.00 | 134393 | 48 | docs/research/playlists/venture-capital.json#links[112].durationSeconds |
| 114 | eyBjuPe3Ouc | 6366 | 6366 | 106.10 | 140759 | 48 | docs/research/playlists/venture-capital.json#links[113].durationSeconds |

### Playlist effort totals (axis = sum of durationSeconds)

| playlistId | links | sum seconds | sum hours | sentinel rows |
|---|---|---|---|---|
| PLCADCB4565CFACEBF | 9 | 0 | 0.00 | 9 |
| PLD4B36B6CAFD3E907 | 9 | 31718 | 8.81 | 0 |
| PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 15 | 9363 | 2.60 | 0 |
| PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 21 | 7922 | 2.20 | 0 |
| PLGM8lvS6OQe0 | 12 | 21158 | 5.88 | 0 |
| PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 48 | 70598 | 19.61 | 0 |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Total measured runtime 140759 s ≈ 39.10 h for 105 links. | ADOPT | SEEN durations; INFERRED sum. |
| dYeyltWDlnA alone = 30516 s (8:28:36). | BEAT | SEEN — replace one monolith with indexed micro-lessons. |
| 9 unpriced Khan Academy rows. | AVOID | LIMITATION — no cost estimate until duration resolved. |

## Analysis

- Mean measured duration = 1340.6 s (INFERRED, axis = 105 non-sentinel links).
- Largest playlist by runtime is PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF (48 links) (SEEN/INFERRED).
- Series size is a metadata count, not a measure of curricular completeness (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
