# 07 — Curriculum Sequencer (RND-07)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** playlist order, prerequisite chain and curriculum gaps

## Six-field record

| Field | Value |
|---|---|
| Purpose | Recover the teaching order from playlist indices and name prerequisites without inventing them. |
| Inputs | playlists[].videos[].index + titles |
| Outputs | 110 sequence rows, prerequisite notes and gap flags |
| Owning council | C04 / C02 |
| Evidence class | SEEN indices; INFERRED prerequisites |
| Cross-reference | 06-taxonomy.md, 19-contradictions.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — playlist order, prerequisite chain and curriculum gaps.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only playlist order, prerequisite chain and curriculum gaps fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Every link has an integer index within its source playlist [SEEN].
- Fightclub Belgium order is explicit: What is Growth Marketing → Prerequisites for Growth → Awareness → Acquisition → Activation → Retention → Revenue → Referral → B2B leads → Competitor Analysis [SEEN: indices 1-10].

### Recovered Graph (Synthesised)

- A prerequisite chain can be inferred for the funnel cohort: fundamentals and prerequisites precede the six stages [INFERRED].
- Career and curriculum videos (prerequisite, roadmap, learn) act as entry nodes for self-study [INFERRED].

### Limitations

- Playlist order is publication order, not necessarily prerequisite order.
- No video was watched; conceptual dependencies are inferred from titles.

### Unknowns

- Actual prerequisites asserted inside each video: UNKNOWN. Resolution: transcript extraction.

## Item-level table — 110 rows, one row per link

| # | videoId | playlist | index | prerequisite note | stage | gap flag | ledger |
|---|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | StoryChief Academy: Growth Marketing Fundamentals | 1 | No funnel stage named; prerequisite UNKNOWN | none named | GAP: no duration | MG-001 |
| 2 | _JcYeN0dgt0 | StoryChief Academy: Growth Marketing Fundamentals | 2 | No funnel stage named; prerequisite UNKNOWN | none named | GAP: no duration | MG-002 |
| 3 | F-bexPxacnc | StoryChief Academy: Growth Marketing Fundamentals | 3 | Stage named in title; stage mechanics UNKNOWN | Awareness | GAP: no duration | MG-003 |
| 4 | EgcMpCMYAcg | StoryChief Academy: Growth Marketing Fundamentals | 4 | Stage named in title; stage mechanics UNKNOWN | Acquisition | GAP: no duration | MG-004 |
| 5 | MQxsOUXrMm0 | StoryChief Academy: Growth Marketing Fundamentals | 5 | Stage named in title; stage mechanics UNKNOWN | Activation | GAP: no duration | MG-005 |
| 6 | _Sp_iRIK_Io | StoryChief Academy: Growth Marketing Fundamentals | 6 | Stage named in title; stage mechanics UNKNOWN | Retention | GAP: no duration | MG-006 |
| 7 | kaoAxf_ctTw | StoryChief Academy: Growth Marketing Fundamentals | 7 | Stage named in title; stage mechanics UNKNOWN | Revenue | GAP: no duration | MG-007 |
| 8 | A9ol2cgke64 | StoryChief Academy: Growth Marketing Fundamentals | 8 | Stage named in title; stage mechanics UNKNOWN | Referral | GAP: no duration | MG-008 |
| 9 | e7GTK3oU3tI | StoryChief Academy: Growth Marketing Fundamentals | 9 | No funnel stage named; prerequisite UNKNOWN | none named | GAP: no duration | MG-009 |
| 10 | 8Ea4j7PqW2s | StoryChief Academy: Growth Marketing Fundamentals | 10 | No funnel stage named; prerequisite UNKNOWN | none named | GAP: no duration | MG-010 |
| 11 | hq5-HV0vZ5M | StoryChief Academy: Growth Marketing Fundamentals | 11 | No funnel stage named; prerequisite UNKNOWN | none named | GAP: no duration | MG-011 |
| 12 | qqwPF5c6QPQ | Growth Marketing Essentials Course | 1 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-012 |
| 13 | y7wm7GaThpk | Growth Marketing Essentials Course | 2 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-013 |
| 14 | 4hWKC0k7v2k | Growth Marketing Essentials Course | 3 | Stage named in title; stage mechanics UNKNOWN | Awareness | no duration gap | MG-014 |
| 15 | CiOjmMKtDuA | Growth Marketing Essentials Course | 4 | Stage named in title; stage mechanics UNKNOWN | Acquisition | no duration gap | MG-015 |
| 16 | 2yJtm16KOF8 | Growth Marketing Essentials Course | 5 | Stage named in title; stage mechanics UNKNOWN | Activation | no duration gap | MG-016 |
| 17 | 6Zr08bDfdDE | Growth Marketing Essentials Course | 6 | Stage named in title; stage mechanics UNKNOWN | Retention | no duration gap | MG-017 |
| 18 | bbN6_k8SJOE | Growth Marketing Essentials Course | 7 | Stage named in title; stage mechanics UNKNOWN | Revenue | no duration gap | MG-018 |
| 19 | -flpdJkQDe8 | Growth Marketing Essentials Course | 8 | Stage named in title; stage mechanics UNKNOWN | Referral | no duration gap | MG-019 |
| 20 | a7udH3zk2yc | Growth Marketing Essentials Course | 9 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-020 |
| 21 | y-vZssVN6F8 | Growth Marketing Essentials Course | 10 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-021 |
| 22 | M3LDp1KjCto | Growth Marketing | 1 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-022 |
| 23 | -ge8FP8fgiU | Growth Marketing | 2 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-023 |
| 24 | KoAG0aHxiE0 | Growth Marketing | 3 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-024 |
| 25 | kVC9ukHpa7A | Growth Marketing | 4 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-025 |
| 26 | B277La5WTdI | Growth Marketing | 5 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-026 |
| 27 | ziPtzH-5-vw | Growth Marketing | 6 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-027 |
| 28 | jgJXyEy1RHQ | Growth Marketing | 7 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-028 |
| 29 | xnUrwCL_v3o | Growth Marketing | 8 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-029 |
| 30 | NFvxRYOZaQI | Growth Marketing | 9 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-030 |
| 31 | Ss640ZCVXNk | Growth Marketing | 10 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-031 |
| 32 | YfkIQ40SMpQ | Growth Marketing | 11 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-032 |
| 33 | Zfnnu3pPgGY | Growth Marketing | 12 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-033 |
| 34 | 0UURl21dwAs | Growth Marketing | 13 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-034 |
| 35 | XmAIS4I6q1Y | The Performance Marketing Course You Need to SUCCEED | 1 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-035 |
| 36 | -qSQHU7pwSk | The Performance Marketing Course You Need to SUCCEED | 2 | Stage named in title; stage mechanics UNKNOWN | Awareness | no duration gap | MG-036 |
| 37 | H1kXVVKw0Jc | The Performance Marketing Course You Need to SUCCEED | 3 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-037 |
| 38 | xVjucfwS93s | The Performance Marketing Course You Need to SUCCEED | 4 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-038 |
| 39 | bXEtQgNcZB0 | The Performance Marketing Course You Need to SUCCEED | 5 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-039 |
| 40 | CfvL_Wrouj0 | The Performance Marketing Course You Need to SUCCEED | 6 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-040 |
| 41 | Rd0e8XRQezE | The Performance Marketing Course You Need to SUCCEED | 7 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-041 |
| 42 | PUyIBwEXDZA | The Performance Marketing Course You Need to SUCCEED | 8 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-042 |
| 43 | DaOr3GYlFHs | The Performance Marketing Course You Need to SUCCEED | 9 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-043 |
| 44 | YFYldYpwAPY | The Performance Marketing Course You Need to SUCCEED | 10 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-044 |
| 45 | 4fPlIDEmQfE | The Performance Marketing Course You Need to SUCCEED | 11 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-045 |
| 46 | XWaEkxyhU0w | The Performance Marketing Course You Need to SUCCEED | 12 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-046 |
| 47 | ONKvSSRYggo | The Performance Marketing Course You Need to SUCCEED | 13 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-047 |
| 48 | T_xGal71aws | The Performance Marketing Course You Need to SUCCEED | 14 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-048 |
| 49 | KEimFcoRLeE | The Performance Marketing Course You Need to SUCCEED | 15 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-049 |
| 50 | _2xtMmlaLW0 | The Performance Marketing Course You Need to SUCCEED | 16 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-050 |
| 51 | QSNU1_71nLo | Instagram Growth (2026) full Masterclass | 1 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-051 |
| 52 | 03BNd8ygnq8 | Instagram Growth (2026) full Masterclass | 2 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-052 |
| 53 | vKPeVDiEkhQ | Instagram Growth (2026) full Masterclass | 3 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-053 |
| 54 | N5dFu0wKqEs | Instagram Growth (2026) full Masterclass | 4 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-054 |
| 55 | NBEQl-4euUo | Instagram Growth (2026) full Masterclass | 5 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-055 |
| 56 | Ddn_xrtCxEE | Instagram Growth (2026) full Masterclass | 6 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-056 |
| 57 | hoVC2W0p0Zg | Instagram Growth (2026) full Masterclass | 7 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-057 |
| 58 | b9yqzV4YOoI | Instagram Growth (2026) full Masterclass | 8 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-058 |
| 59 | Ebai7KoxndQ | Instagram Growth (2026) full Masterclass | 9 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-059 |
| 60 | Iyku0LS8m4w | Instagram Growth (2026) full Masterclass | 10 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-060 |
| 61 | xVe8t33lEjc | Instagram Growth (2026) full Masterclass | 11 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-061 |
| 62 | uhbeDrdmCoI | Instagram Growth (2026) full Masterclass | 12 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-062 |
| 63 | -wXGAL67yL8 | Instagram Growth (2026) full Masterclass | 13 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-063 |
| 64 | vuaxy1NLAQ8 | Instagram Growth (2026) full Masterclass | 14 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-064 |
| 65 | VwlrLFQwaNc | Instagram Growth (2026) full Masterclass | 15 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-065 |
| 66 | 1fexs1c2BcY | Instagram Growth (2026) full Masterclass | 16 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-066 |
| 67 | DqouVa368SI | Instagram Growth (2026) full Masterclass | 17 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-067 |
| 68 | 82TZs0_ofGA | Instagram Growth (2026) full Masterclass | 18 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-068 |
| 69 | _usX3A8zFJE | Instagram Growth (2026) full Masterclass | 19 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-069 |
| 70 | WwSyTBjQos8 | Instagram Growth (2026) full Masterclass | 20 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-070 |
| 71 | 5SrHR3bZRIc | Instagram Growth (2026) full Masterclass | 21 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-071 |
| 72 | MaobG2FlARU | Instagram Growth (2026) full Masterclass | 22 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-072 |
| 73 | MbHHTI0MDqk | Instagram Growth (2026) full Masterclass | 23 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-073 |
| 74 | g0ltgWeVQmE | Instagram Growth (2026) full Masterclass | 24 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-074 |
| 75 | Xz9K8itXDJU | Instagram Growth (2026) full Masterclass | 25 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-075 |
| 76 | lEXW6o8m21M | Instagram Growth (2026) full Masterclass | 26 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-076 |
| 77 | DLezXjpQosA | Instagram Growth (2026) full Masterclass | 27 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-077 |
| 78 | acvfHzIs8lM | Instagram Growth (2026) full Masterclass | 28 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-078 |
| 79 | qnBhOVH1QQ8 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 1 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-079 |
| 80 | 5altc8xTzBg | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 2 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-080 |
| 81 | HJIwjXf9YFs | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 3 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-081 |
| 82 | Vrh-ZgbWdhc | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 4 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-082 |
| 83 | yPzHibZF1Yk | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 5 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-083 |
| 84 | 1p2XsiocYcM | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 6 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-084 |
| 85 | mHWL_Vt0tEo | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 7 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-085 |
| 86 | zswJO8jxyuw | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 8 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-086 |
| 87 | j7gXepN1nJI | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 9 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-087 |
| 88 | 6L3X-9RW3MM | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 10 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-088 |
| 89 | Ci_qMjf8JRg | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 11 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-089 |
| 90 | bixR-KIJKYM | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 12 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-090 |
| 91 | gNBXwFsNm-8 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 13 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-091 |
| 92 | fsDwHJa_xcE | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 14 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-092 |
| 93 | nU-IIXBWlS4 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 15 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-093 |
| 94 | zieh2hr1toQ | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 16 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-094 |
| 95 | 44trTB16YV4 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 17 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-095 |
| 96 | RkiX6zcjJBk | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 18 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-096 |
| 97 | mHnN_dhCVt4 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 19 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-097 |
| 98 | YkDXgJLpLVI | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 20 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-098 |
| 99 | 4PMlwLmSKNU | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 21 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-099 |
| 100 | KEirK5QWgrA | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 22 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-100 |
| 101 | mMvoA1k_qHA | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 23 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-101 |
| 102 | RRPuWPtT7YY | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 24 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-102 |
| 103 | Qs0_Qu22v4M | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 25 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-103 |
| 104 | SGZr1da5tH8 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 26 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-104 |
| 105 | 5qEbCaEWju0 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 27 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-105 |
| 106 | 6McePZz4XZM | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 28 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-106 |
| 107 | LRM2wZ3BLG0 | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 29 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-107 |
| 108 | z3CEHPsxkwQ | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 30 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-108 |
| 109 | qbH8jH1gg-g | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 31 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-109 |
| 110 | OJ7D66gUACU | Digital Marketing Full Course [2027 Updated] \| Simplilearn | 32 | No funnel stage named; prerequisite UNKNOWN | none named | no duration gap | MG-110 |

## Analysis

The strongest sequence is the Fightclub pirate-funnel course: index 1 defines growth marketing, index 2 states prerequisites, and indices 3-8 walk Awareness through Referral, followed by two applied sessions (B2B leads, competitor analysis). StoryChief mirrors the same six stages in indices 3-8 but places its fundamentals video at index 1 and its "How to think like a growth marketer" at index 2 — the same conceptual order, a different packaging. Elena Bezborodova's playlist is not a linear course: it starts with a negative career video, then two-minute definitions, then tactics and career guides. Simplilearn's playlist is a catalogue rather than a sequence, mixing a 24-hour course, five-minute explainers and topic-specific tutorials. The sequencer therefore flags gaps rather than harmonising: 11 rows have no duration, 99 have no publication date, and no transcript confirms a stated prerequisite.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the Fightclub chain as the clearest six-stage spine. ADAPT StoryChief as an alternate delivery. AVOID treating Simplilearn playlist order as a curriculum. BEAT by publishing a cited prerequisite graph.

## Closing report

Done: 110 sequence rows. Not done: transcript-confirmed dependencies. Open gates: none internal. Next action: build the funnel crosswalk flagged in CRD-MG-010.
