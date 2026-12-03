# 12 — Cost & Resource Analyst (RND-12)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** duration cost, series size and effort proxies

## Six-field record

| Field | Value |
|---|---|
| Purpose | Quantify watch-time cost with explicit UNKNOWN handling. |
| Inputs | durationSeconds + playlist extractedCount |
| Outputs | 110 cost rows |
| Owning council | C10 Finance-IR (cost axis) / C04 |
| Evidence class | SEEN numeric; UNKNOWN for 11 |
| Cross-reference | 04-duration-pacing.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — duration cost, series size and effort proxies.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only duration cost, series size and effort proxies fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- 99 numeric durationSeconds values are summed at the playlist level [SEEN].
- Playlist sizes are 11, 10, 13, 16, 28 and 32 links [SEEN].
- Longest single item is 84,486 s (23 h 28 m 06 s) [SEEN].

### Recovered Graph (Synthesised)

- Known watch-time cost is dominated by the Simplilearn full-course cluster [INFERRED].
- Short single-topic videos offer the lowest cost per named tactic [INFERRED].

### Limitations

- No monetary budget, ad spend or licence cost is present in the packet.
- 11 durations missing means total corpus watch time is a lower bound, not a complete total.

### Unknowns

- Monetary cost of any campaign described in-video: UNKNOWN. Resolution: transcript extraction + finance source.
- Total corpus runtime: UNKNOWN until the 11 missing durations are resolved.

## Item-level table — 110 rows, one row per link

| # | videoId | durationSeconds | minutes | bucket | effort note | ledger |
|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-001 |
| 2 | _JcYeN0dgt0 | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-002 |
| 3 | F-bexPxacnc | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-003 |
| 4 | EgcMpCMYAcg | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-004 |
| 5 | MQxsOUXrMm0 | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-005 |
| 6 | _Sp_iRIK_Io | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-006 |
| 7 | kaoAxf_ctTw | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-007 |
| 8 | A9ol2cgke64 | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-008 |
| 9 | e7GTK3oU3tI | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-009 |
| 10 | 8Ea4j7PqW2s | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-010 |
| 11 | hq5-HV0vZ5M | 0 | 0.0 | UNKNOWN | series size 11; effort = watch time only | MG-011 |
| 12 | qqwPF5c6QPQ | 954 | 15.9 | Medium 15-45m | series size 10; effort = watch time only | MG-012 |
| 13 | y7wm7GaThpk | 512 | 8.5 | Short 5-15m | series size 10; effort = watch time only | MG-013 |
| 14 | 4hWKC0k7v2k | 615 | 10.3 | Short 5-15m | series size 10; effort = watch time only | MG-014 |
| 15 | CiOjmMKtDuA | 440 | 7.3 | Short 5-15m | series size 10; effort = watch time only | MG-015 |
| 16 | 2yJtm16KOF8 | 187 | 3.1 | Micro <5m | series size 10; effort = watch time only | MG-016 |
| 17 | 6Zr08bDfdDE | 252 | 4.2 | Micro <5m | series size 10; effort = watch time only | MG-017 |
| 18 | bbN6_k8SJOE | 163 | 2.7 | Micro <5m | series size 10; effort = watch time only | MG-018 |
| 19 | -flpdJkQDe8 | 156 | 2.6 | Micro <5m | series size 10; effort = watch time only | MG-019 |
| 20 | a7udH3zk2yc | 2277 | 38.0 | Medium 15-45m | series size 10; effort = watch time only | MG-020 |
| 21 | y-vZssVN6F8 | 2426 | 40.4 | Medium 15-45m | series size 10; effort = watch time only | MG-021 |
| 22 | M3LDp1KjCto | 368 | 6.1 | Short 5-15m | series size 13; effort = watch time only | MG-022 |
| 23 | -ge8FP8fgiU | 142 | 2.4 | Micro <5m | series size 13; effort = watch time only | MG-023 |
| 24 | KoAG0aHxiE0 | 154 | 2.6 | Micro <5m | series size 13; effort = watch time only | MG-024 |
| 25 | kVC9ukHpa7A | 417 | 7.0 | Short 5-15m | series size 13; effort = watch time only | MG-025 |
| 26 | B277La5WTdI | 282 | 4.7 | Micro <5m | series size 13; effort = watch time only | MG-026 |
| 27 | ziPtzH-5-vw | 235 | 3.9 | Micro <5m | series size 13; effort = watch time only | MG-027 |
| 28 | jgJXyEy1RHQ | 308 | 5.1 | Short 5-15m | series size 13; effort = watch time only | MG-028 |
| 29 | xnUrwCL_v3o | 318 | 5.3 | Short 5-15m | series size 13; effort = watch time only | MG-029 |
| 30 | NFvxRYOZaQI | 395 | 6.6 | Short 5-15m | series size 13; effort = watch time only | MG-030 |
| 31 | Ss640ZCVXNk | 906 | 15.1 | Medium 15-45m | series size 13; effort = watch time only | MG-031 |
| 32 | YfkIQ40SMpQ | 161 | 2.7 | Micro <5m | series size 13; effort = watch time only | MG-032 |
| 33 | Zfnnu3pPgGY | 322 | 5.4 | Short 5-15m | series size 13; effort = watch time only | MG-033 |
| 34 | 0UURl21dwAs | 577 | 9.6 | Short 5-15m | series size 13; effort = watch time only | MG-034 |
| 35 | XmAIS4I6q1Y | 1718 | 28.6 | Medium 15-45m | series size 16; effort = watch time only | MG-035 |
| 36 | -qSQHU7pwSk | 876 | 14.6 | Short 5-15m | series size 16; effort = watch time only | MG-036 |
| 37 | H1kXVVKw0Jc | 1380 | 23.0 | Medium 15-45m | series size 16; effort = watch time only | MG-037 |
| 38 | xVjucfwS93s | 1516 | 25.3 | Medium 15-45m | series size 16; effort = watch time only | MG-038 |
| 39 | bXEtQgNcZB0 | 1080 | 18.0 | Medium 15-45m | series size 16; effort = watch time only | MG-039 |
| 40 | CfvL_Wrouj0 | 1707 | 28.4 | Medium 15-45m | series size 16; effort = watch time only | MG-040 |
| 41 | Rd0e8XRQezE | 730 | 12.2 | Short 5-15m | series size 16; effort = watch time only | MG-041 |
| 42 | PUyIBwEXDZA | 645 | 10.8 | Short 5-15m | series size 16; effort = watch time only | MG-042 |
| 43 | DaOr3GYlFHs | 1720 | 28.7 | Medium 15-45m | series size 16; effort = watch time only | MG-043 |
| 44 | YFYldYpwAPY | 1183 | 19.7 | Medium 15-45m | series size 16; effort = watch time only | MG-044 |
| 45 | 4fPlIDEmQfE | 581 | 9.7 | Short 5-15m | series size 16; effort = watch time only | MG-045 |
| 46 | XWaEkxyhU0w | 1184 | 19.7 | Medium 15-45m | series size 16; effort = watch time only | MG-046 |
| 47 | ONKvSSRYggo | 1028 | 17.1 | Medium 15-45m | series size 16; effort = watch time only | MG-047 |
| 48 | T_xGal71aws | 742 | 12.4 | Short 5-15m | series size 16; effort = watch time only | MG-048 |
| 49 | KEimFcoRLeE | 820 | 13.7 | Short 5-15m | series size 16; effort = watch time only | MG-049 |
| 50 | _2xtMmlaLW0 | 1215 | 20.3 | Medium 15-45m | series size 16; effort = watch time only | MG-050 |
| 51 | QSNU1_71nLo | 696 | 11.6 | Short 5-15m | series size 28; effort = watch time only | MG-051 |
| 52 | 03BNd8ygnq8 | 1246 | 20.8 | Medium 15-45m | series size 28; effort = watch time only | MG-052 |
| 53 | vKPeVDiEkhQ | 1388 | 23.1 | Medium 15-45m | series size 28; effort = watch time only | MG-053 |
| 54 | N5dFu0wKqEs | 1852 | 30.9 | Medium 15-45m | series size 28; effort = watch time only | MG-054 |
| 55 | NBEQl-4euUo | 880 | 14.7 | Short 5-15m | series size 28; effort = watch time only | MG-055 |
| 56 | Ddn_xrtCxEE | 962 | 16.0 | Medium 15-45m | series size 28; effort = watch time only | MG-056 |
| 57 | hoVC2W0p0Zg | 9432 | 157.2 | Marathon >120m | series size 28; effort = watch time only | MG-057 |
| 58 | b9yqzV4YOoI | 1637 | 27.3 | Medium 15-45m | series size 28; effort = watch time only | MG-058 |
| 59 | Ebai7KoxndQ | 1455 | 24.3 | Medium 15-45m | series size 28; effort = watch time only | MG-059 |
| 60 | Iyku0LS8m4w | 1674 | 27.9 | Medium 15-45m | series size 28; effort = watch time only | MG-060 |
| 61 | xVe8t33lEjc | 795 | 13.3 | Short 5-15m | series size 28; effort = watch time only | MG-061 |
| 62 | uhbeDrdmCoI | 1232 | 20.5 | Medium 15-45m | series size 28; effort = watch time only | MG-062 |
| 63 | -wXGAL67yL8 | 1593 | 26.6 | Medium 15-45m | series size 28; effort = watch time only | MG-063 |
| 64 | vuaxy1NLAQ8 | 1115 | 18.6 | Medium 15-45m | series size 28; effort = watch time only | MG-064 |
| 65 | VwlrLFQwaNc | 1085 | 18.1 | Medium 15-45m | series size 28; effort = watch time only | MG-065 |
| 66 | 1fexs1c2BcY | 1454 | 24.2 | Medium 15-45m | series size 28; effort = watch time only | MG-066 |
| 67 | DqouVa368SI | 1122 | 18.7 | Medium 15-45m | series size 28; effort = watch time only | MG-067 |
| 68 | 82TZs0_ofGA | 1018 | 17.0 | Medium 15-45m | series size 28; effort = watch time only | MG-068 |
| 69 | _usX3A8zFJE | 1180 | 19.7 | Medium 15-45m | series size 28; effort = watch time only | MG-069 |
| 70 | WwSyTBjQos8 | 1025 | 17.1 | Medium 15-45m | series size 28; effort = watch time only | MG-070 |
| 71 | 5SrHR3bZRIc | 956 | 15.9 | Medium 15-45m | series size 28; effort = watch time only | MG-071 |
| 72 | MaobG2FlARU | 1563 | 26.1 | Medium 15-45m | series size 28; effort = watch time only | MG-072 |
| 73 | MbHHTI0MDqk | 656 | 10.9 | Short 5-15m | series size 28; effort = watch time only | MG-073 |
| 74 | g0ltgWeVQmE | 858 | 14.3 | Short 5-15m | series size 28; effort = watch time only | MG-074 |
| 75 | Xz9K8itXDJU | 598 | 10.0 | Short 5-15m | series size 28; effort = watch time only | MG-075 |
| 76 | lEXW6o8m21M | 1330 | 22.2 | Medium 15-45m | series size 28; effort = watch time only | MG-076 |
| 77 | DLezXjpQosA | 10806 | 180.1 | Marathon >120m | series size 28; effort = watch time only | MG-077 |
| 78 | acvfHzIs8lM | 1165 | 19.4 | Medium 15-45m | series size 28; effort = watch time only | MG-078 |
| 79 | qnBhOVH1QQ8 | 84486 | 1408.1 | Marathon >120m | series size 32; effort = watch time only | MG-079 |
| 80 | 5altc8xTzBg | 18097 | 301.6 | Marathon >120m | series size 32; effort = watch time only | MG-080 |
| 81 | HJIwjXf9YFs | 23332 | 388.9 | Marathon >120m | series size 32; effort = watch time only | MG-081 |
| 82 | Vrh-ZgbWdhc | 654 | 10.9 | Short 5-15m | series size 32; effort = watch time only | MG-082 |
| 83 | yPzHibZF1Yk | 539 | 9.0 | Short 5-15m | series size 32; effort = watch time only | MG-083 |
| 84 | 1p2XsiocYcM | 893 | 14.9 | Short 5-15m | series size 32; effort = watch time only | MG-084 |
| 85 | mHWL_Vt0tEo | 32637 | 544.0 | Marathon >120m | series size 32; effort = watch time only | MG-085 |
| 86 | zswJO8jxyuw | 18632 | 310.5 | Marathon >120m | series size 32; effort = watch time only | MG-086 |
| 87 | j7gXepN1nJI | 36742 | 612.4 | Marathon >120m | series size 32; effort = watch time only | MG-087 |
| 88 | 6L3X-9RW3MM | 32292 | 538.2 | Marathon >120m | series size 32; effort = watch time only | MG-088 |
| 89 | Ci_qMjf8JRg | 3892 | 64.9 | Long 45-120m | series size 32; effort = watch time only | MG-089 |
| 90 | bixR-KIJKYM | 325 | 5.4 | Short 5-15m | series size 32; effort = watch time only | MG-090 |
| 91 | gNBXwFsNm-8 | 25133 | 418.9 | Marathon >120m | series size 32; effort = watch time only | MG-091 |
| 92 | fsDwHJa_xcE | 39400 | 656.7 | Marathon >120m | series size 32; effort = watch time only | MG-092 |
| 93 | nU-IIXBWlS4 | 39020 | 650.3 | Marathon >120m | series size 32; effort = watch time only | MG-093 |
| 94 | zieh2hr1toQ | 1534 | 25.6 | Medium 15-45m | series size 32; effort = watch time only | MG-094 |
| 95 | 44trTB16YV4 | 9449 | 157.5 | Marathon >120m | series size 32; effort = watch time only | MG-095 |
| 96 | RkiX6zcjJBk | 3757 | 62.6 | Long 45-120m | series size 32; effort = watch time only | MG-096 |
| 97 | mHnN_dhCVt4 | 3107 | 51.8 | Long 45-120m | series size 32; effort = watch time only | MG-097 |
| 98 | YkDXgJLpLVI | 3725 | 62.1 | Long 45-120m | series size 32; effort = watch time only | MG-098 |
| 99 | 4PMlwLmSKNU | 2195 | 36.6 | Medium 15-45m | series size 32; effort = watch time only | MG-099 |
| 100 | KEirK5QWgrA | 3013 | 50.2 | Long 45-120m | series size 32; effort = watch time only | MG-100 |
| 101 | mMvoA1k_qHA | 3679 | 61.3 | Long 45-120m | series size 32; effort = watch time only | MG-101 |
| 102 | RRPuWPtT7YY | 2687 | 44.8 | Medium 15-45m | series size 32; effort = watch time only | MG-102 |
| 103 | Qs0_Qu22v4M | 9082 | 151.4 | Marathon >120m | series size 32; effort = watch time only | MG-103 |
| 104 | SGZr1da5tH8 | 96 | 1.6 | Micro <5m | series size 32; effort = watch time only | MG-104 |
| 105 | 5qEbCaEWju0 | 2322 | 38.7 | Medium 15-45m | series size 32; effort = watch time only | MG-105 |
| 106 | 6McePZz4XZM | 3577 | 59.6 | Long 45-120m | series size 32; effort = watch time only | MG-106 |
| 107 | LRM2wZ3BLG0 | 735 | 12.3 | Short 5-15m | series size 32; effort = watch time only | MG-107 |
| 108 | z3CEHPsxkwQ | 408 | 6.8 | Short 5-15m | series size 32; effort = watch time only | MG-108 |
| 109 | qbH8jH1gg-g | 751 | 12.5 | Short 5-15m | series size 32; effort = watch time only | MG-109 |
| 110 | OJ7D66gUACU | 5960 | 99.3 | Long 45-120m | series size 32; effort = watch time only | MG-110 |

## Analysis

Cost is measured only as time and series size, because no money figures are present as fields. The known runtime is a lower bound: 11 StoryChief rows contribute zero to the sum only because their durations are UNKNOWN. The Simplilearn playlist alone contains several multi-hour courses, including a 23 h 28 m item and a 10 h 56 m item, so any "learn this in a weekend" plan is not supportable from the metadata. The Instagram cohort is much cheaper per item (mostly 10–30 minutes) but contains 28 items, so the series cost is still substantial. The strategic use of this analysis is to prioritise short, high-signal videos for internal research and reserve full courses for explicit, scheduled deep-dive work.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT short videos for quick internal briefs. ADAPT long courses into scheduled cohorts. AVOID budget claims from titles such as "$20+ Million". BEAT with a per-tactic cost ledger once transcripts arrive.

## Closing report

Done: 110 cost rows. Not done: monetary cost and spend figures. Open gates: C10 for any budget claim. Next action: resolve the 11 missing durations to complete the runtime total.
