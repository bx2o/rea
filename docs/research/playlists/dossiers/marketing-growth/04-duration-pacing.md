# 04 — Duration & Pacing (RND-04)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** duration, durationSeconds and cohort distribution

## Six-field record

| Field | Value |
|---|---|
| Purpose | Measure the time cost of each link using only numeric fields present in the packet. |
| Inputs | links[].duration, durationSeconds |
| Outputs | 110 duration rows and six buckets |
| Owning council | C04 Strategy-Growth (pacing); C10 (cost axis) |
| Evidence class | SEEN where numeric; UNKNOWN for 11 rows |
| Cross-reference | 01-link-inventory.md, 12-cost.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — duration, durationSeconds and cohort distribution.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only duration, durationSeconds and cohort distribution fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- 99 rows carry a parseable duration string and non-zero durationSeconds [SEEN: links[i].durationSeconds].
- 11 StoryChief rows carry "—" and 0 [SEEN]; total known runtime is the sum of the other 99 values.
- Extremes: 96 s (SGZr1da5tH8) and 84,486 s (qnBhOVH1QQ8) [SEEN].

### Recovered Graph (Synthesised)

- Six buckets emerge: UNKNOWN, Micro <5m, Short 5-15m, Medium 15-45m, Long 45-120m, Marathon >120m [INFERRED].
- Simplilearn clusters in Marathon; Instagram-growth clusters in Medium; Fightclub funnel videos cluster in Micro/Short [INFERRED].

### Limitations

- durationSeconds 0 is missing data, not a zero-length video.
- No chapter markers, speech rate or on-screen pacing can be derived from metadata.

### Unknowns

- Duration for 11 StoryChief rows: UNKNOWN. Resolution: authenticated player fetch.

## Item-level table — 110 rows, one row per link

| # | videoId | duration | durationSeconds | bucket | verification | ledger |
|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-001 |
| 2 | _JcYeN0dgt0 | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-002 |
| 3 | F-bexPxacnc | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-003 |
| 4 | EgcMpCMYAcg | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-004 |
| 5 | MQxsOUXrMm0 | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-005 |
| 6 | _Sp_iRIK_Io | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-006 |
| 7 | kaoAxf_ctTw | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-007 |
| 8 | A9ol2cgke64 | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-008 |
| 9 | e7GTK3oU3tI | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-009 |
| 10 | 8Ea4j7PqW2s | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-010 |
| 11 | hq5-HV0vZ5M | — | 0 | UNKNOWN | UNKNOWN — resolution: authenticated player fetch | MG-011 |
| 12 | qqwPF5c6QPQ | 15:54 | 954 | Medium 15-45m | SEEN numeric duration | MG-012 |
| 13 | y7wm7GaThpk | 8:32 | 512 | Short 5-15m | SEEN numeric duration | MG-013 |
| 14 | 4hWKC0k7v2k | 10:15 | 615 | Short 5-15m | SEEN numeric duration | MG-014 |
| 15 | CiOjmMKtDuA | 7:20 | 440 | Short 5-15m | SEEN numeric duration | MG-015 |
| 16 | 2yJtm16KOF8 | 3:07 | 187 | Micro <5m | SEEN numeric duration | MG-016 |
| 17 | 6Zr08bDfdDE | 4:12 | 252 | Micro <5m | SEEN numeric duration | MG-017 |
| 18 | bbN6_k8SJOE | 2:43 | 163 | Micro <5m | SEEN numeric duration | MG-018 |
| 19 | -flpdJkQDe8 | 2:36 | 156 | Micro <5m | SEEN numeric duration | MG-019 |
| 20 | a7udH3zk2yc | 37:57 | 2277 | Medium 15-45m | SEEN numeric duration | MG-020 |
| 21 | y-vZssVN6F8 | 40:26 | 2426 | Medium 15-45m | SEEN numeric duration | MG-021 |
| 22 | M3LDp1KjCto | 6:08 | 368 | Short 5-15m | SEEN numeric duration | MG-022 |
| 23 | -ge8FP8fgiU | 2:22 | 142 | Micro <5m | SEEN numeric duration | MG-023 |
| 24 | KoAG0aHxiE0 | 2:34 | 154 | Micro <5m | SEEN numeric duration | MG-024 |
| 25 | kVC9ukHpa7A | 6:57 | 417 | Short 5-15m | SEEN numeric duration | MG-025 |
| 26 | B277La5WTdI | 4:42 | 282 | Micro <5m | SEEN numeric duration | MG-026 |
| 27 | ziPtzH-5-vw | 3:55 | 235 | Micro <5m | SEEN numeric duration | MG-027 |
| 28 | jgJXyEy1RHQ | 5:08 | 308 | Short 5-15m | SEEN numeric duration | MG-028 |
| 29 | xnUrwCL_v3o | 5:18 | 318 | Short 5-15m | SEEN numeric duration | MG-029 |
| 30 | NFvxRYOZaQI | 6:35 | 395 | Short 5-15m | SEEN numeric duration | MG-030 |
| 31 | Ss640ZCVXNk | 15:06 | 906 | Medium 15-45m | SEEN numeric duration | MG-031 |
| 32 | YfkIQ40SMpQ | 2:41 | 161 | Micro <5m | SEEN numeric duration | MG-032 |
| 33 | Zfnnu3pPgGY | 5:22 | 322 | Short 5-15m | SEEN numeric duration | MG-033 |
| 34 | 0UURl21dwAs | 9:37 | 577 | Short 5-15m | SEEN numeric duration | MG-034 |
| 35 | XmAIS4I6q1Y | 28:38 | 1718 | Medium 15-45m | SEEN numeric duration | MG-035 |
| 36 | -qSQHU7pwSk | 14:36 | 876 | Short 5-15m | SEEN numeric duration | MG-036 |
| 37 | H1kXVVKw0Jc | 23:00 | 1380 | Medium 15-45m | SEEN numeric duration | MG-037 |
| 38 | xVjucfwS93s | 25:16 | 1516 | Medium 15-45m | SEEN numeric duration | MG-038 |
| 39 | bXEtQgNcZB0 | 18:00 | 1080 | Medium 15-45m | SEEN numeric duration | MG-039 |
| 40 | CfvL_Wrouj0 | 28:27 | 1707 | Medium 15-45m | SEEN numeric duration | MG-040 |
| 41 | Rd0e8XRQezE | 12:10 | 730 | Short 5-15m | SEEN numeric duration | MG-041 |
| 42 | PUyIBwEXDZA | 10:45 | 645 | Short 5-15m | SEEN numeric duration | MG-042 |
| 43 | DaOr3GYlFHs | 28:40 | 1720 | Medium 15-45m | SEEN numeric duration | MG-043 |
| 44 | YFYldYpwAPY | 19:43 | 1183 | Medium 15-45m | SEEN numeric duration | MG-044 |
| 45 | 4fPlIDEmQfE | 9:41 | 581 | Short 5-15m | SEEN numeric duration | MG-045 |
| 46 | XWaEkxyhU0w | 19:44 | 1184 | Medium 15-45m | SEEN numeric duration | MG-046 |
| 47 | ONKvSSRYggo | 17:08 | 1028 | Medium 15-45m | SEEN numeric duration | MG-047 |
| 48 | T_xGal71aws | 12:22 | 742 | Short 5-15m | SEEN numeric duration | MG-048 |
| 49 | KEimFcoRLeE | 13:40 | 820 | Short 5-15m | SEEN numeric duration | MG-049 |
| 50 | _2xtMmlaLW0 | 20:15 | 1215 | Medium 15-45m | SEEN numeric duration | MG-050 |
| 51 | QSNU1_71nLo | 11:36 | 696 | Short 5-15m | SEEN numeric duration | MG-051 |
| 52 | 03BNd8ygnq8 | 20:46 | 1246 | Medium 15-45m | SEEN numeric duration | MG-052 |
| 53 | vKPeVDiEkhQ | 23:08 | 1388 | Medium 15-45m | SEEN numeric duration | MG-053 |
| 54 | N5dFu0wKqEs | 30:52 | 1852 | Medium 15-45m | SEEN numeric duration | MG-054 |
| 55 | NBEQl-4euUo | 14:40 | 880 | Short 5-15m | SEEN numeric duration | MG-055 |
| 56 | Ddn_xrtCxEE | 16:02 | 962 | Medium 15-45m | SEEN numeric duration | MG-056 |
| 57 | hoVC2W0p0Zg | 2:37:12 | 9432 | Marathon >120m | SEEN numeric duration | MG-057 |
| 58 | b9yqzV4YOoI | 27:17 | 1637 | Medium 15-45m | SEEN numeric duration | MG-058 |
| 59 | Ebai7KoxndQ | 24:15 | 1455 | Medium 15-45m | SEEN numeric duration | MG-059 |
| 60 | Iyku0LS8m4w | 27:54 | 1674 | Medium 15-45m | SEEN numeric duration | MG-060 |
| 61 | xVe8t33lEjc | 13:15 | 795 | Short 5-15m | SEEN numeric duration | MG-061 |
| 62 | uhbeDrdmCoI | 20:32 | 1232 | Medium 15-45m | SEEN numeric duration | MG-062 |
| 63 | -wXGAL67yL8 | 26:33 | 1593 | Medium 15-45m | SEEN numeric duration | MG-063 |
| 64 | vuaxy1NLAQ8 | 18:35 | 1115 | Medium 15-45m | SEEN numeric duration | MG-064 |
| 65 | VwlrLFQwaNc | 18:05 | 1085 | Medium 15-45m | SEEN numeric duration | MG-065 |
| 66 | 1fexs1c2BcY | 24:14 | 1454 | Medium 15-45m | SEEN numeric duration | MG-066 |
| 67 | DqouVa368SI | 18:42 | 1122 | Medium 15-45m | SEEN numeric duration | MG-067 |
| 68 | 82TZs0_ofGA | 16:58 | 1018 | Medium 15-45m | SEEN numeric duration | MG-068 |
| 69 | _usX3A8zFJE | 19:40 | 1180 | Medium 15-45m | SEEN numeric duration | MG-069 |
| 70 | WwSyTBjQos8 | 17:05 | 1025 | Medium 15-45m | SEEN numeric duration | MG-070 |
| 71 | 5SrHR3bZRIc | 15:56 | 956 | Medium 15-45m | SEEN numeric duration | MG-071 |
| 72 | MaobG2FlARU | 26:03 | 1563 | Medium 15-45m | SEEN numeric duration | MG-072 |
| 73 | MbHHTI0MDqk | 10:56 | 656 | Short 5-15m | SEEN numeric duration | MG-073 |
| 74 | g0ltgWeVQmE | 14:18 | 858 | Short 5-15m | SEEN numeric duration | MG-074 |
| 75 | Xz9K8itXDJU | 9:58 | 598 | Short 5-15m | SEEN numeric duration | MG-075 |
| 76 | lEXW6o8m21M | 22:10 | 1330 | Medium 15-45m | SEEN numeric duration | MG-076 |
| 77 | DLezXjpQosA | 3:00:06 | 10806 | Marathon >120m | SEEN numeric duration | MG-077 |
| 78 | acvfHzIs8lM | 19:25 | 1165 | Medium 15-45m | SEEN numeric duration | MG-078 |
| 79 | qnBhOVH1QQ8 | 23:28:06 | 84486 | Marathon >120m | SEEN numeric duration | MG-079 |
| 80 | 5altc8xTzBg | 5:01:37 | 18097 | Marathon >120m | SEEN numeric duration | MG-080 |
| 81 | HJIwjXf9YFs | 6:28:52 | 23332 | Marathon >120m | SEEN numeric duration | MG-081 |
| 82 | Vrh-ZgbWdhc | 10:54 | 654 | Short 5-15m | SEEN numeric duration | MG-082 |
| 83 | yPzHibZF1Yk | 8:59 | 539 | Short 5-15m | SEEN numeric duration | MG-083 |
| 84 | 1p2XsiocYcM | 14:53 | 893 | Short 5-15m | SEEN numeric duration | MG-084 |
| 85 | mHWL_Vt0tEo | 9:03:57 | 32637 | Marathon >120m | SEEN numeric duration | MG-085 |
| 86 | zswJO8jxyuw | 5:10:32 | 18632 | Marathon >120m | SEEN numeric duration | MG-086 |
| 87 | j7gXepN1nJI | 10:12:22 | 36742 | Marathon >120m | SEEN numeric duration | MG-087 |
| 88 | 6L3X-9RW3MM | 8:58:12 | 32292 | Marathon >120m | SEEN numeric duration | MG-088 |
| 89 | Ci_qMjf8JRg | 1:04:52 | 3892 | Long 45-120m | SEEN numeric duration | MG-089 |
| 90 | bixR-KIJKYM | 5:25 | 325 | Short 5-15m | SEEN numeric duration | MG-090 |
| 91 | gNBXwFsNm-8 | 6:58:53 | 25133 | Marathon >120m | SEEN numeric duration | MG-091 |
| 92 | fsDwHJa_xcE | 10:56:40 | 39400 | Marathon >120m | SEEN numeric duration | MG-092 |
| 93 | nU-IIXBWlS4 | 10:50:20 | 39020 | Marathon >120m | SEEN numeric duration | MG-093 |
| 94 | zieh2hr1toQ | 25:34 | 1534 | Medium 15-45m | SEEN numeric duration | MG-094 |
| 95 | 44trTB16YV4 | 2:37:29 | 9449 | Marathon >120m | SEEN numeric duration | MG-095 |
| 96 | RkiX6zcjJBk | 1:02:37 | 3757 | Long 45-120m | SEEN numeric duration | MG-096 |
| 97 | mHnN_dhCVt4 | 51:47 | 3107 | Long 45-120m | SEEN numeric duration | MG-097 |
| 98 | YkDXgJLpLVI | 1:02:05 | 3725 | Long 45-120m | SEEN numeric duration | MG-098 |
| 99 | 4PMlwLmSKNU | 36:35 | 2195 | Medium 15-45m | SEEN numeric duration | MG-099 |
| 100 | KEirK5QWgrA | 50:13 | 3013 | Long 45-120m | SEEN numeric duration | MG-100 |
| 101 | mMvoA1k_qHA | 1:01:19 | 3679 | Long 45-120m | SEEN numeric duration | MG-101 |
| 102 | RRPuWPtT7YY | 44:47 | 2687 | Medium 15-45m | SEEN numeric duration | MG-102 |
| 103 | Qs0_Qu22v4M | 2:31:22 | 9082 | Marathon >120m | SEEN numeric duration | MG-103 |
| 104 | SGZr1da5tH8 | 1:36 | 96 | Micro <5m | SEEN numeric duration | MG-104 |
| 105 | 5qEbCaEWju0 | 38:42 | 2322 | Medium 15-45m | SEEN numeric duration | MG-105 |
| 106 | 6McePZz4XZM | 59:37 | 3577 | Long 45-120m | SEEN numeric duration | MG-106 |
| 107 | LRM2wZ3BLG0 | 12:15 | 735 | Short 5-15m | SEEN numeric duration | MG-107 |
| 108 | z3CEHPsxkwQ | 6:48 | 408 | Short 5-15m | SEEN numeric duration | MG-108 |
| 109 | qbH8jH1gg-g | 12:31 | 751 | Short 5-15m | SEEN numeric duration | MG-109 |
| 110 | OJ7D66gUACU | 1:39:20 | 5960 | Long 45-120m | SEEN numeric duration | MG-110 |

## Analysis

Known durations span from 96 seconds to 84,486 seconds (23 h 28 m 06 s). The distribution is bimodal: short single-topic videos (2–30 minutes) dominate the growth and Instagram cohorts, while full-course videos in the Simplilearn playlist run for hours. StoryChief is the only cohort with no duration at all; those 11 rows remain UNKNOWN and are excluded from every numeric aggregate rather than being assigned a bucket. The 2027-in-24-hours title is 32 minutes short of 24 hours, a recorded contradiction (CRD-MG-009). Pacing advice derived from these numbers is necessarily coarse: it measures watch-time cost, not information density.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the numeric buckets for known rows. ADAPT short-video claims after transcript verification. AVOID treating 0 seconds as real duration. BEAT the source by resolving the 11 missing durations.

## Closing report

Done: 110 duration rows, six buckets. Not done: chapter-level pacing and speech-rate analysis. Open gates: none for internal use; C01 if published. Next action: fetch the 11 StoryChief durations.
