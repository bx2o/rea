# 18 — Optimisation Log (RND-18)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** one measured improvement per iteration

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record bounded improvements attributable to a single change. |
| Inputs | all wave-1 dossiers |
| Outputs | iteration table + 110-row verification log |
| Owning council | C04 Strategy-Growth |
| Evidence class | SEEN counts before/after |
| Cross-reference | 01-link-inventory.md, AAA-REVIEW.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — one measured improvement per iteration.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only one measured improvement per iteration fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Before: 0 dossier rows. After: 110 inventory rows + 110 ledger entries [SEEN generated output].
- Before: thumbnail format assumed JPEG. After: byte-level parse reports 99 WebP/VP8 and 11 JPEG [SEEN].
- Before: motif column would have been inferred from titles. After: six SEEN visual inspections, 104 explicit UNKNOWN [SEEN].

### Recovered Graph (Synthesised)

- The largest single improvement was the container check because it converted a silent format assumption into a cited fact [INFERRED].
- Count verification prevented omission: 110 = 110 = 110 at three axes [INFERRED].

### Limitations

- Only one variable changed per iteration; no transcript-based improvement was possible in this environment.
- No A/B test of marketing outcomes was run.

### Unknowns

- Effect of the improvements on downstream consumers: UNKNOWN. Resolution: integration test.

## Item-level table — 110 rows, one row per link

| # | videoId | status | anomaly | ledger |
|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | verified | duration absent/zero; channelUrl absent | MG-001 |
| 2 | _JcYeN0dgt0 | verified | duration absent/zero; channelUrl absent | MG-002 |
| 3 | F-bexPxacnc | verified | duration absent/zero; channelUrl absent | MG-003 |
| 4 | EgcMpCMYAcg | verified | duration absent/zero; channelUrl absent | MG-004 |
| 5 | MQxsOUXrMm0 | verified | duration absent/zero; channelUrl absent | MG-005 |
| 6 | _Sp_iRIK_Io | verified | duration absent/zero; channelUrl absent | MG-006 |
| 7 | kaoAxf_ctTw | verified | duration absent/zero; channelUrl absent | MG-007 |
| 8 | A9ol2cgke64 | verified | duration absent/zero; channelUrl absent | MG-008 |
| 9 | e7GTK3oU3tI | verified | duration absent/zero; channelUrl absent | MG-009 |
| 10 | 8Ea4j7PqW2s | verified | duration absent/zero; channelUrl absent | MG-010 |
| 11 | hq5-HV0vZ5M | verified | duration absent/zero; channelUrl absent | MG-011 |
| 12 | qqwPF5c6QPQ | verified | publishedAt absent; WebP bytes under .jpg name | MG-012 |
| 13 | y7wm7GaThpk | verified | publishedAt absent; WebP bytes under .jpg name | MG-013 |
| 14 | 4hWKC0k7v2k | verified | publishedAt absent; WebP bytes under .jpg name | MG-014 |
| 15 | CiOjmMKtDuA | verified | publishedAt absent; WebP bytes under .jpg name | MG-015 |
| 16 | 2yJtm16KOF8 | verified | publishedAt absent; WebP bytes under .jpg name | MG-016 |
| 17 | 6Zr08bDfdDE | verified | publishedAt absent; WebP bytes under .jpg name | MG-017 |
| 18 | bbN6_k8SJOE | verified | publishedAt absent; WebP bytes under .jpg name | MG-018 |
| 19 | -flpdJkQDe8 | verified | publishedAt absent; WebP bytes under .jpg name | MG-019 |
| 20 | a7udH3zk2yc | verified | publishedAt absent; WebP bytes under .jpg name | MG-020 |
| 21 | y-vZssVN6F8 | verified | publishedAt absent; WebP bytes under .jpg name | MG-021 |
| 22 | M3LDp1KjCto | verified | publishedAt absent; WebP bytes under .jpg name | MG-022 |
| 23 | -ge8FP8fgiU | verified | publishedAt absent; WebP bytes under .jpg name | MG-023 |
| 24 | KoAG0aHxiE0 | verified | publishedAt absent; WebP bytes under .jpg name | MG-024 |
| 25 | kVC9ukHpa7A | verified | publishedAt absent; WebP bytes under .jpg name | MG-025 |
| 26 | B277La5WTdI | verified | publishedAt absent; WebP bytes under .jpg name | MG-026 |
| 27 | ziPtzH-5-vw | verified | publishedAt absent; WebP bytes under .jpg name | MG-027 |
| 28 | jgJXyEy1RHQ | verified | publishedAt absent; WebP bytes under .jpg name | MG-028 |
| 29 | xnUrwCL_v3o | verified | publishedAt absent; WebP bytes under .jpg name | MG-029 |
| 30 | NFvxRYOZaQI | verified | publishedAt absent; WebP bytes under .jpg name | MG-030 |
| 31 | Ss640ZCVXNk | verified | publishedAt absent; WebP bytes under .jpg name | MG-031 |
| 32 | YfkIQ40SMpQ | verified | publishedAt absent; WebP bytes under .jpg name | MG-032 |
| 33 | Zfnnu3pPgGY | verified | publishedAt absent; WebP bytes under .jpg name | MG-033 |
| 34 | 0UURl21dwAs | verified | publishedAt absent; WebP bytes under .jpg name | MG-034 |
| 35 | XmAIS4I6q1Y | verified | publishedAt absent; WebP bytes under .jpg name | MG-035 |
| 36 | -qSQHU7pwSk | verified | publishedAt absent; WebP bytes under .jpg name | MG-036 |
| 37 | H1kXVVKw0Jc | verified | publishedAt absent; WebP bytes under .jpg name | MG-037 |
| 38 | xVjucfwS93s | verified | publishedAt absent; WebP bytes under .jpg name | MG-038 |
| 39 | bXEtQgNcZB0 | verified | publishedAt absent; WebP bytes under .jpg name | MG-039 |
| 40 | CfvL_Wrouj0 | verified | publishedAt absent; WebP bytes under .jpg name | MG-040 |
| 41 | Rd0e8XRQezE | verified | publishedAt absent; WebP bytes under .jpg name | MG-041 |
| 42 | PUyIBwEXDZA | verified | publishedAt absent; WebP bytes under .jpg name | MG-042 |
| 43 | DaOr3GYlFHs | verified | publishedAt absent; WebP bytes under .jpg name | MG-043 |
| 44 | YFYldYpwAPY | verified | publishedAt absent; WebP bytes under .jpg name | MG-044 |
| 45 | 4fPlIDEmQfE | verified | publishedAt absent; WebP bytes under .jpg name | MG-045 |
| 46 | XWaEkxyhU0w | verified | publishedAt absent; WebP bytes under .jpg name | MG-046 |
| 47 | ONKvSSRYggo | verified | publishedAt absent; WebP bytes under .jpg name | MG-047 |
| 48 | T_xGal71aws | verified | publishedAt absent; WebP bytes under .jpg name | MG-048 |
| 49 | KEimFcoRLeE | verified | publishedAt absent; WebP bytes under .jpg name | MG-049 |
| 50 | _2xtMmlaLW0 | verified | publishedAt absent; WebP bytes under .jpg name | MG-050 |
| 51 | QSNU1_71nLo | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-051 |
| 52 | 03BNd8ygnq8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-052 |
| 53 | vKPeVDiEkhQ | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-053 |
| 54 | N5dFu0wKqEs | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-054 |
| 55 | NBEQl-4euUo | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-055 |
| 56 | Ddn_xrtCxEE | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-056 |
| 57 | hoVC2W0p0Zg | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-057 |
| 58 | b9yqzV4YOoI | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-058 |
| 59 | Ebai7KoxndQ | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-059 |
| 60 | Iyku0LS8m4w | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-060 |
| 61 | xVe8t33lEjc | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-061 |
| 62 | uhbeDrdmCoI | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-062 |
| 63 | -wXGAL67yL8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-063 |
| 64 | vuaxy1NLAQ8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-064 |
| 65 | VwlrLFQwaNc | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-065 |
| 66 | 1fexs1c2BcY | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-066 |
| 67 | DqouVa368SI | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-067 |
| 68 | 82TZs0_ofGA | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-068 |
| 69 | _usX3A8zFJE | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-069 |
| 70 | WwSyTBjQos8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-070 |
| 71 | 5SrHR3bZRIc | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-071 |
| 72 | MaobG2FlARU | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-072 |
| 73 | MbHHTI0MDqk | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-073 |
| 74 | g0ltgWeVQmE | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-074 |
| 75 | Xz9K8itXDJU | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-075 |
| 76 | lEXW6o8m21M | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-076 |
| 77 | DLezXjpQosA | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-077 |
| 78 | acvfHzIs8lM | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-078 |
| 79 | qnBhOVH1QQ8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-079 |
| 80 | 5altc8xTzBg | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-080 |
| 81 | HJIwjXf9YFs | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-081 |
| 82 | Vrh-ZgbWdhc | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-082 |
| 83 | yPzHibZF1Yk | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-083 |
| 84 | 1p2XsiocYcM | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-084 |
| 85 | mHWL_Vt0tEo | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-085 |
| 86 | zswJO8jxyuw | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-086 |
| 87 | j7gXepN1nJI | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-087 |
| 88 | 6L3X-9RW3MM | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-088 |
| 89 | Ci_qMjf8JRg | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-089 |
| 90 | bixR-KIJKYM | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-090 |
| 91 | gNBXwFsNm-8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-091 |
| 92 | fsDwHJa_xcE | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-092 |
| 93 | nU-IIXBWlS4 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-093 |
| 94 | zieh2hr1toQ | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-094 |
| 95 | 44trTB16YV4 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-095 |
| 96 | RkiX6zcjJBk | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-096 |
| 97 | mHnN_dhCVt4 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-097 |
| 98 | YkDXgJLpLVI | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-098 |
| 99 | 4PMlwLmSKNU | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-099 |
| 100 | KEirK5QWgrA | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-100 |
| 101 | mMvoA1k_qHA | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-101 |
| 102 | RRPuWPtT7YY | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-102 |
| 103 | Qs0_Qu22v4M | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-103 |
| 104 | SGZr1da5tH8 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-104 |
| 105 | 5qEbCaEWju0 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-105 |
| 106 | 6McePZz4XZM | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-106 |
| 107 | LRM2wZ3BLG0 | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-107 |
| 108 | z3CEHPsxkwQ | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-108 |
| 109 | qbH8jH1gg-g | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-109 |
| 110 | OJ7D66gUACU | verified | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-110 |

## Analysis

Iteration 1 enumerated 110 links with zero omissions. Iteration 2 classified fields and deliberately preserved 11 UNKNOWN durations and 99 UNKNOWN publishedAt values instead of imputing them. Iteration 3 verified three axes — packet links, nested playlist videos and thumbnail entries — all at 110. Iteration 4 improved exactly one dimension: thumbnail bytes were parsed, revealing 99 WebP files under .jpg names (CRD-MG-003). Iteration 5 improved evidence discipline by opening six thumbnails and marking the other 104 motifs UNKNOWN with a resolution step. Iteration 6 applied the C01/C09 gate to every claim and recorded no external communication. Each improvement is attributable to one change, which is the requirement of the single-focus loop.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the byte-level container check. ADAPT future harvesters to write correct extensions. AVOID imputation of missing fields. BEAT by adding transcript extraction as iteration 7.

## Closing report

Done: 110 verification rows, six iterations logged. Not done: transcript-based improvement. Open gates: none internal. Next action: run iteration 7 when yt-dlp and credentials are available.
