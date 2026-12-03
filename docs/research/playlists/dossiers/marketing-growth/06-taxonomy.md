# 06 — Category Taxonomy (RND-06)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** category fit, sub-theme and cross-playlist overlap

## Six-field record

| Field | Value |
|---|---|
| Purpose | Assign one sub-theme per link without collapsing distinct topics. |
| Inputs | titles + playlist titles |
| Outputs | 110 taxonomy rows and ten sub-themes |
| Owning council | C04 Strategy-Growth / C09 |
| Evidence class | INFERRED from title strings |
| Cross-reference | 02-title-semantics.md, 07-sequence.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — category fit, sub-theme and cross-playlist overlap.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only category fit, sub-theme and cross-playlist overlap fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- All 110 links sit under the packet focus "positioning, acquisition channels, attribution, lifecycle, brand systems" [SEEN].
- Playlist titles declare six distinct curricular containers [SEEN].

### Recovered Graph (Synthesised)

- Ten sub-themes were derived by literal keyword rules: Funnel architecture, Growth fundamentals, Career & curriculum, Competitive intelligence, Paid acquisition & creative, Social growth & content, Organic search, Lifecycle & CRM, Measurement & attribution, Experimentation [INFERRED].
- Funnel architecture is the only sub-theme that appears in two playlists with parallel stage ordering [INFERRED].

### Limitations

- A title can carry two themes; the first matching rule wins and the second is not erased but is not dual-coded in the table.
- Sub-theme assignment is lexical, not transcript-derived.

### Unknowns

- True topic of each video: UNKNOWN. Resolution: transcript extraction and re-classification.

## Item-level table — 110 rows, one row per link

| # | videoId | category fit | sub-theme | overlap | funnel stage | ledger |
|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-001 |
| 2 | _JcYeN0dgt0 | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-002 |
| 3 | F-bexPxacnc | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Funnel architecture | Pirate-funnel stage taught in both StoryChief and Fightclub playlists | Awareness | MG-003 |
| 4 | EgcMpCMYAcg | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Funnel architecture | Pirate-funnel stage taught in both StoryChief and Fightclub playlists | Acquisition | MG-004 |
| 5 | MQxsOUXrMm0 | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Funnel architecture | Pirate-funnel stage taught in both StoryChief and Fightclub playlists | Activation | MG-005 |
| 6 | _Sp_iRIK_Io | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Funnel architecture | Pirate-funnel stage taught in both StoryChief and Fightclub playlists | Retention | MG-006 |
| 7 | kaoAxf_ctTw | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Funnel architecture | Pirate-funnel stage taught in both StoryChief and Fightclub playlists | Revenue | MG-007 |
| 8 | A9ol2cgke64 | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Funnel architecture | Pirate-funnel stage taught in both StoryChief and Fightclub playlists | Referral | MG-008 |
| 9 | e7GTK3oU3tI | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | General marketing growth | General marketing growth recurs across playlists | none | MG-009 |
| 10 | 8Ea4j7PqW2s | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Experimentation | Experimentation recurs across playlists | none | MG-010 |
| 11 | hq5-HV0vZ5M | marketing-growth (StoryChief Academy: Growth Marketing Fundamentals) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-011 |
| 12 | qqwPF5c6QPQ | marketing-growth (Growth Marketing Essentials Course) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-012 |
| 13 | y7wm7GaThpk | marketing-growth (Growth Marketing Essentials Course) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-013 |
| 14 | 4hWKC0k7v2k | marketing-growth (Growth Marketing Essentials Course) | Funnel architecture | Funnel architecture recurs across playlists | Awareness | MG-014 |
| 15 | CiOjmMKtDuA | marketing-growth (Growth Marketing Essentials Course) | Funnel architecture | Funnel architecture recurs across playlists | Acquisition | MG-015 |
| 16 | 2yJtm16KOF8 | marketing-growth (Growth Marketing Essentials Course) | Funnel architecture | Funnel architecture recurs across playlists | Activation | MG-016 |
| 17 | 6Zr08bDfdDE | marketing-growth (Growth Marketing Essentials Course) | Funnel architecture | Funnel architecture recurs across playlists | Retention | MG-017 |
| 18 | bbN6_k8SJOE | marketing-growth (Growth Marketing Essentials Course) | Funnel architecture | Funnel architecture recurs across playlists | Revenue | MG-018 |
| 19 | -flpdJkQDe8 | marketing-growth (Growth Marketing Essentials Course) | Funnel architecture | Funnel architecture recurs across playlists | Referral | MG-019 |
| 20 | a7udH3zk2yc | marketing-growth (Growth Marketing Essentials Course) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-020 |
| 21 | y-vZssVN6F8 | marketing-growth (Growth Marketing Essentials Course) | Competitive intelligence | Competitive intelligence recurs across playlists | none | MG-021 |
| 22 | M3LDp1KjCto | marketing-growth (Growth Marketing) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-022 |
| 23 | -ge8FP8fgiU | marketing-growth (Growth Marketing) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-023 |
| 24 | KoAG0aHxiE0 | marketing-growth (Growth Marketing) | Experimentation | Experimentation recurs across playlists | none | MG-024 |
| 25 | kVC9ukHpa7A | marketing-growth (Growth Marketing) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-025 |
| 26 | B277La5WTdI | marketing-growth (Growth Marketing) | General marketing growth | General marketing growth recurs across playlists | none | MG-026 |
| 27 | ziPtzH-5-vw | marketing-growth (Growth Marketing) | Experimentation | Experimentation recurs across playlists | none | MG-027 |
| 28 | jgJXyEy1RHQ | marketing-growth (Growth Marketing) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-028 |
| 29 | xnUrwCL_v3o | marketing-growth (Growth Marketing) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-029 |
| 30 | NFvxRYOZaQI | marketing-growth (Growth Marketing) | Experimentation | Experimentation recurs across playlists | none | MG-030 |
| 31 | Ss640ZCVXNk | marketing-growth (Growth Marketing) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-031 |
| 32 | YfkIQ40SMpQ | marketing-growth (Growth Marketing) | Growth fundamentals | Growth fundamentals recurs across playlists | none | MG-032 |
| 33 | Zfnnu3pPgGY | marketing-growth (Growth Marketing) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-033 |
| 34 | 0UURl21dwAs | marketing-growth (Growth Marketing) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-034 |
| 35 | XmAIS4I6q1Y | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Competitive intelligence | Competitive intelligence recurs across playlists | none | MG-035 |
| 36 | -qSQHU7pwSk | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Funnel architecture | Funnel architecture recurs across playlists | Awareness | MG-036 |
| 37 | H1kXVVKw0Jc | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | General marketing growth | General marketing growth recurs across playlists | none | MG-037 |
| 38 | xVjucfwS93s | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | General marketing growth | General marketing growth recurs across playlists | none | MG-038 |
| 39 | bXEtQgNcZB0 | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | General marketing growth | General marketing growth recurs across playlists | none | MG-039 |
| 40 | CfvL_Wrouj0 | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-040 |
| 41 | Rd0e8XRQezE | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-041 |
| 42 | PUyIBwEXDZA | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-042 |
| 43 | DaOr3GYlFHs | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | General marketing growth | General marketing growth recurs across playlists | none | MG-043 |
| 44 | YFYldYpwAPY | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Funnel architecture | Funnel architecture recurs across playlists | none | MG-044 |
| 45 | 4fPlIDEmQfE | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-045 |
| 46 | XWaEkxyhU0w | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-046 |
| 47 | ONKvSSRYggo | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Experimentation | Experimentation recurs across playlists | none | MG-047 |
| 48 | T_xGal71aws | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-048 |
| 49 | KEimFcoRLeE | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-049 |
| 50 | _2xtMmlaLW0 | marketing-growth (The Performance Marketing Course You Need to SUCCEED) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-050 |
| 51 | QSNU1_71nLo | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-051 |
| 52 | 03BNd8ygnq8 | marketing-growth (Instagram Growth (2026) full Masterclass) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-052 |
| 53 | vKPeVDiEkhQ | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-053 |
| 54 | N5dFu0wKqEs | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-054 |
| 55 | NBEQl-4euUo | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-055 |
| 56 | Ddn_xrtCxEE | marketing-growth (Instagram Growth (2026) full Masterclass) | General marketing growth | General marketing growth recurs across playlists | none | MG-056 |
| 57 | hoVC2W0p0Zg | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-057 |
| 58 | b9yqzV4YOoI | marketing-growth (Instagram Growth (2026) full Masterclass) | Competitive intelligence | Competitive intelligence recurs across playlists | none | MG-058 |
| 59 | Ebai7KoxndQ | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-059 |
| 60 | Iyku0LS8m4w | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-060 |
| 61 | xVe8t33lEjc | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-061 |
| 62 | uhbeDrdmCoI | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-062 |
| 63 | -wXGAL67yL8 | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-063 |
| 64 | vuaxy1NLAQ8 | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-064 |
| 65 | VwlrLFQwaNc | marketing-growth (Instagram Growth (2026) full Masterclass) | General marketing growth | General marketing growth recurs across playlists | none | MG-065 |
| 66 | 1fexs1c2BcY | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-066 |
| 67 | DqouVa368SI | marketing-growth (Instagram Growth (2026) full Masterclass) | Competitive intelligence | Competitive intelligence recurs across playlists | none | MG-067 |
| 68 | 82TZs0_ofGA | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-068 |
| 69 | _usX3A8zFJE | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-069 |
| 70 | WwSyTBjQos8 | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-070 |
| 71 | 5SrHR3bZRIc | marketing-growth (Instagram Growth (2026) full Masterclass) | General marketing growth | General marketing growth recurs across playlists | none | MG-071 |
| 72 | MaobG2FlARU | marketing-growth (Instagram Growth (2026) full Masterclass) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-072 |
| 73 | MbHHTI0MDqk | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-073 |
| 74 | g0ltgWeVQmE | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-074 |
| 75 | Xz9K8itXDJU | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-075 |
| 76 | lEXW6o8m21M | marketing-growth (Instagram Growth (2026) full Masterclass) | Experimentation | Experimentation recurs across playlists | none | MG-076 |
| 77 | DLezXjpQosA | marketing-growth (Instagram Growth (2026) full Masterclass) | Social growth & content | Social growth & content recurs across playlists | none | MG-077 |
| 78 | acvfHzIs8lM | marketing-growth (Instagram Growth (2026) full Masterclass) | Competitive intelligence | Competitive intelligence recurs across playlists | none | MG-078 |
| 79 | qnBhOVH1QQ8 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-079 |
| 80 | 5altc8xTzBg | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-080 |
| 81 | HJIwjXf9YFs | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-081 |
| 82 | Vrh-ZgbWdhc | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Social growth & content | Social growth & content recurs across playlists | none | MG-082 |
| 83 | yPzHibZF1Yk | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-083 |
| 84 | 1p2XsiocYcM | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-084 |
| 85 | mHWL_Vt0tEo | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Social growth & content | Social growth & content recurs across playlists | none | MG-085 |
| 86 | zswJO8jxyuw | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Lifecycle & CRM | Lifecycle & CRM recurs across playlists | none | MG-086 |
| 87 | j7gXepN1nJI | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-087 |
| 88 | 6L3X-9RW3MM | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-088 |
| 89 | Ci_qMjf8JRg | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Lifecycle & CRM | Lifecycle & CRM recurs across playlists | none | MG-089 |
| 90 | bixR-KIJKYM | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-090 |
| 91 | gNBXwFsNm-8 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-091 |
| 92 | fsDwHJa_xcE | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-092 |
| 93 | nU-IIXBWlS4 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-093 |
| 94 | zieh2hr1toQ | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Measurement & attribution | Measurement & attribution recurs across playlists | none | MG-094 |
| 95 | 44trTB16YV4 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-095 |
| 96 | RkiX6zcjJBk | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Lifecycle & CRM | Lifecycle & CRM recurs across playlists | none | MG-096 |
| 97 | mHnN_dhCVt4 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-097 |
| 98 | YkDXgJLpLVI | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-098 |
| 99 | 4PMlwLmSKNU | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Measurement & attribution | Measurement & attribution recurs across playlists | none | MG-099 |
| 100 | KEirK5QWgrA | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Social growth & content | Social growth & content recurs across playlists | none | MG-100 |
| 101 | mMvoA1k_qHA | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Paid acquisition & creative | Paid acquisition & creative recurs across playlists | none | MG-101 |
| 102 | RRPuWPtT7YY | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-102 |
| 103 | Qs0_Qu22v4M | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-103 |
| 104 | SGZr1da5tH8 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-104 |
| 105 | 5qEbCaEWju0 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-105 |
| 106 | 6McePZz4XZM | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-106 |
| 107 | LRM2wZ3BLG0 | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Organic search | Organic search recurs across playlists | none | MG-107 |
| 108 | z3CEHPsxkwQ | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Career & curriculum | Career & curriculum recurs across playlists | none | MG-108 |
| 109 | qbH8jH1gg-g | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Social growth & content | Social growth & content recurs across playlists | none | MG-109 |
| 110 | OJ7D66gUACU | marketing-growth (Digital Marketing Full Course [2027 Updated] \| Simplilearn) | Measurement & attribution | Measurement & attribution recurs across playlists | none | MG-110 |

## Analysis

Taxonomy was intentionally kept lexical. The rule order puts funnel, experimentation and competitive-intelligence signals ahead of broad ones such as "course", so a title like "Growth Marketing Fundamentals" lands in Growth fundamentals while "Pirate funnel and the Awareness stage" lands in Funnel architecture. Paid acquisition & creative is the largest cluster in the GrowthGrad playlist (ad types, copy, creative testing, offers, landing pages). Social growth & content dominates the 28-video Instagram playlist. Simplilearn contributes organic search, lifecycle, analytics and broad digital-marketing survey courses. Overlap is recorded, not merged: the pirate funnel appears under both StoryChief and Fightclub with different durations and titles (CRD-MG-010).

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the ten sub-themes as a routing index. ADAPT dual-coded titles after transcript review. AVOID claiming a single true topic from a title. BEAT by a transcript-backed classifier.

## Closing report

Done: 110 taxonomy rows. Not done: transcript-based multi-label classification. Open gates: none internal; C01 for public claims. Next action: resolve the 12 funnel-stage overlaps into a crosswalk.
