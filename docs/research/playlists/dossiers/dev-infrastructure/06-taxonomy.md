# 06-taxonomy — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-06 category taxonomist (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | category fit, sub-theme, overlap |

## Six-field record

- **Purpose**: Assign every link one sub-theme and category-fit judgement from title text alone.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].title`, `playlists[*]`)
- **Outputs**: `06-taxonomy.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-06 category taxonomist).
- **Evidence class**: INFERRED classification over SEEN title strings
- **Cross-reference**: `02-title-semantics.md`, `07-sequence.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "category fit, sub-theme, overlap", and one improvement dimension, "fixed 13-label sub-theme vocabulary with no residual unclassified titles".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `06-taxonomy.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `06-taxonomy.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — fixed 13-label sub-theme vocabulary with no residual unclassified titles.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Sub-theme distribution (axis: link count; source: `docs/research/playlists/dev-infrastructure.json`)

| Sub-theme | Links |
|---|---|
| foundations-courseware | 45 |
| communication-middleware | 22 |
| time-causality | 19 |
| consensus-coordination | 16 |
| infrastructure-platform | 14 |
| storage-data | 13 |
| replication | 12 |
| transactions-concurrency | 12 |
| consistency | 12 |
| blockchain-consensus | 6 |
| security-assurance | 4 |
| batch-processing | 2 |
| sre-observability | 1 |

## Item-level taxonomy (178 rows)

| # | videoId | Sub-theme | Category fit | Overlap | Class | Citation | Filter |
|---|---|---|---|---|---|---|---|
| 1 | UEAMfLPZZhE | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[0].title | ADOPT |
| 2 | 1F3DEq8ML1U | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[1].title | ADOPT |
| 3 | S2osKiqQG9s | communication-middleware | core-adjacent | 1 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[2].title | ADAPT |
| 4 | MDuWnzVnfpI | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[3].title | ADOPT |
| 5 | LoGx_ldRBU0 | consensus-coordination | core-adjacent | 3 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[4].title | ADAPT |
| 6 | y8f7ZG_UnGI | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[5].title | ADOPT |
| 7 | 43TDfUNsM3E | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[6].title | ADOPT |
| 8 | FQ_2N3AQu0M | time-causality | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[7].title | ADAPT |
| 9 | mAyW-4LeXZo | time-causality | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[8].title | ADAPT |
| 10 | OKHIdpOAxto | time-causality | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[9].title | ADAPT |
| 11 | x-D8iFU1d-o | time-causality | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[10].title | ADAPT |
| 12 | A8oamrHf_cQ | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[11].title | ADOPT |
| 13 | 77qpCahU3fo | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[12].title | ADOPT |
| 14 | mBUCF1WGI_I | replication | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[13].title | ADAPT |
| 15 | uNxl3BFcKSA | replication | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[14].title | ADAPT |
| 16 | mlWOQuO55PE | replication | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[15].title | ADAPT |
| 17 | rN6ma561tak | consensus-coordination | core-adjacent | 3 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[16].title | ADAPT |
| 18 | uXEYuDwm7e4 | consensus-coordination | core-adjacent | 3 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[17].title | ADAPT |
| 19 | -_rdWB9hN1c | transactions-concurrency | core-adjacent | 1 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[18].title | ADAPT |
| 20 | noUNH3jDLC0 | consistency | core-adjacent | 2 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[19].title | ADAPT |
| 21 | 9uCP3qHNbWw | consistency | core-adjacent | 2 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[20].title | ADAPT |
| 22 | OqqliwwG0SM | foundations-courseware | core | 8 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[21].title | ADOPT |
| 23 | oeycOVX70aE | replication | core-adjacent | 4 in P1 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[22].title | ADAPT |
| 24 | cQP8WApzIQQ | foundations-courseware | core | 2 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[23].title | ADOPT |
| 25 | gA4YXUJX7t8 | communication-middleware | core-adjacent | 1 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[24].title | ADAPT |
| 26 | EpIgvowZr00 | storage-data | core-adjacent | 1 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[25].title | ADAPT |
| 27 | M_teob23ZzY | replication | core-adjacent | 4 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[26].title | ADAPT |
| 28 | UzzcUS2OHqo | consensus-coordination | core-adjacent | 3 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[27].title | ADAPT |
| 29 | 64Zp3tzNbpE | consensus-coordination | core-adjacent | 3 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[28].title | ADAPT |
| 30 | 4r8Mz3MMivY | consensus-coordination | core-adjacent | 3 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[29].title | ADAPT |
| 31 | pbmyrNjzdDk | foundations-courseware | core | 2 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[30].title | ADOPT |
| 32 | IXHzbCuADt0 | replication | core-adjacent | 4 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[31].title | ADAPT |
| 33 | jJSh54J1s5o | replication | core-adjacent | 4 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[32].title | ADAPT |
| 34 | -pKNCjUhPjQ | consistency | core-adjacent | 3 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[33].title | ADAPT |
| 35 | aDp99WDIM_4 | transactions-concurrency | core-adjacent | 2 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[34].title | ADAPT |
| 36 | 4eW5SWBi7vs | replication | core-adjacent | 4 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[35].title | ADAPT |
| 37 | Cw6Nj2evjSs | transactions-concurrency | core-adjacent | 2 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[36].title | ADAPT |
| 38 | mzIoSW-cInA | batch-processing | core-adjacent | 1 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[37].title | ADAPT |
| 39 | Myp8z0ybdzM | consistency | core-adjacent | 3 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[38].title | ADAPT |
| 40 | fR_NB714EAI | consistency | core-adjacent | 3 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[39].title | ADAPT |
| 41 | UKdLJ7-0iFM | security-assurance | core-adjacent | 1 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[40].title | ADAPT |
| 42 | K_euhRou98Y | blockchain-consensus | adjacent/peripheral | 2 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[41].title | AVOID |
| 43 | XvXK_vZ0BNw | blockchain-consensus | adjacent/peripheral | 2 in P2 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[42].title | AVOID |
| 44 | 7VbL89mKK3M | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[43].title | ADOPT |
| 45 | pMQzLVK39Kk | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[44].title | ADOPT |
| 46 | BkSdD5VtyRM | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[45].title | ADOPT |
| 47 | C8nLSLs0fNw | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[46].title | ADOPT |
| 48 | MnYlwjuGcg8 | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[47].title | ADOPT |
| 49 | _e4wNoTV3Gw | consensus-coordination | core-adjacent | 2 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[48].title | ADAPT |
| 50 | LKpIirL8f-I | sre-observability | core-adjacent | 1 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[49].title | ADOPT |
| 51 | QyKK8lcpzVQ | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[50].title | BEAT |
| 52 | SRsK-ZXTeZ0 | consensus-coordination | core-adjacent | 2 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[51].title | ADAPT |
| 53 | GX4595KeZyc | time-causality | core-adjacent | 1 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[52].title | ADAPT |
| 54 | LFZDpF_A-BE | blockchain-consensus | adjacent/peripheral | 4 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[53].title | AVOID |
| 55 | Jp7T9qtuRIE | blockchain-consensus | adjacent/peripheral | 4 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[54].title | AVOID |
| 56 | f1ZJPEKeTEY | blockchain-consensus | adjacent/peripheral | 4 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[55].title | AVOID |
| 57 | MVPkHPEsC4Y | blockchain-consensus | adjacent/peripheral | 4 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[56].title | AVOID |
| 58 | W6qURtqrldc | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[57].title | ADOPT |
| 59 | k-Yaq8AHlFA | consistency | core-adjacent | 2 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[58].title | ADAPT |
| 60 | X0SAqsO1RxQ | foundations-courseware | core | 8 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[59].title | AVOID |
| 61 | Fm8iUFM2iWU | consistency | core-adjacent | 2 in P3 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[60].title | ADAPT |
| 62 | 0JGDh2YzycI | foundations-courseware | core | 5 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[61].title | ADOPT |
| 63 | vXUi06sBMTU | foundations-courseware | core | 5 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[62].title | ADOPT |
| 64 | 57WmZRV_m6o | communication-middleware | core-adjacent | 1 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[63].title | ADAPT |
| 65 | cz5Oon-WQBw | foundations-courseware | core | 5 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[64].title | ADOPT |
| 66 | JmxuYJRz_dM | transactions-concurrency | core-adjacent | 2 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[65].title | ADAPT |
| 67 | IINPnOsDzg0 | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[66].title | ADAPT |
| 68 | Wq5nnU6GBzI | foundations-courseware | core | 5 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[67].title | ADOPT |
| 69 | VfErW42Tt_Q | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[68].title | ADAPT |
| 70 | LTWZlOSAYzk | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[69].title | ADAPT |
| 71 | IYj_9Kb0azw | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[70].title | ADAPT |
| 72 | eG0wE_M94JM | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[71].title | ADAPT |
| 73 | u0yYjN0OBmA | time-causality | core-adjacent | 2 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[72].title | ADAPT |
| 74 | U1vAEUHjCro | time-causality | core-adjacent | 2 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[73].title | ADAPT |
| 75 | HzynQENHG7Q | consensus-coordination | core-adjacent | 3 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[74].title | ADAPT |
| 76 | lKDsCGPaPx0 | transactions-concurrency | core-adjacent | 2 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[75].title | ADAPT |
| 77 | X5Ukd7DrblU | consistency | core-adjacent | 1 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[76].title | ADAPT |
| 78 | S0lX1mf-fCk | replication | core-adjacent | 1 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[77].title | ADAPT |
| 79 | CgeW_YbriB8 | consensus-coordination | core-adjacent | 3 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[78].title | ADAPT |
| 80 | Ht38U8V3RPA | consensus-coordination | core-adjacent | 3 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[79].title | ADAPT |
| 81 | 76eHUzU13Fc | foundations-courseware | core | 5 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[80].title | ADOPT |
| 82 | wUhqLOYC0G0 | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[81].title | ADAPT |
| 83 | NhAQU-7u-gg | storage-data | core-adjacent | 2 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[82].title | ADAPT |
| 84 | V4jAaLjOGt0 | storage-data | core-adjacent | 2 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[83].title | ADAPT |
| 85 | pRVE0ZM2nRk | infrastructure-platform | core-adjacent | 7 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[84].title | ADAPT |
| 86 | NDkf2vzfxOA | security-assurance | core-adjacent | 1 in P4 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[85].title | ADAPT |
| 87 | rZPRjLMWOao | foundations-courseware | core | 5 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[86].title | ADOPT |
| 88 | 3J9lqpMjA2I | time-causality | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[87].title | ADAPT |
| 89 | UqY1tF3zxjc | time-causality | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[88].title | ADAPT |
| 90 | 5BHizc7BPyE | time-causality | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[89].title | ADAPT |
| 91 | buBGyECx69c | consistency | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[90].title | ADAPT |
| 92 | WK3FuD7f9g8 | time-causality | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[91].title | ADAPT |
| 93 | 2LiHI9hGa7c | foundations-courseware | core | 5 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[92].title | ADOPT |
| 94 | 4hMkMpfKJkA | foundations-courseware | core | 5 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[93].title | ADOPT |
| 95 | n5zwre0phXI | replication | core-adjacent | 2 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[94].title | ADAPT |
| 96 | OTJlPJiTqRo | consensus-coordination | core-adjacent | 3 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[95].title | ADAPT |
| 97 | fYfX9IGUiVw | consensus-coordination | core-adjacent | 3 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[96].title | ADAPT |
| 98 | wHpB44jtS4g | consensus-coordination | core-adjacent | 3 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[97].title | ADAPT |
| 99 | InctqJZwCdo | consistency | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[98].title | ADAPT |
| 100 | 9KX2wvAgVSo | replication | core-adjacent | 2 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[99].title | ADAPT |
| 101 | uNQGP0yupn0 | consistency | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[100].title | ADAPT |
| 102 | WlYUt9wgi38 | foundations-courseware | core | 5 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[101].title | ADOPT |
| 103 | sGuGBkH79iI | batch-processing | core-adjacent | 1 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[102].title | ADAPT |
| 104 | M-do5QhglGU | consistency | core-adjacent | 4 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[103].title | ADAPT |
| 105 | hXoKhQzmlko | foundations-courseware | core | 5 in P5 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[104].title | BEAT |
| 106 | Azyizl9w2xo | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[105].title | ADOPT |
| 107 | wLzIhhLQlqk | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[106].title | ADOPT |
| 108 | AmW7s7qd4mo | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[107].title | ADOPT |
| 109 | p8exeStSUMs | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[108].title | ADOPT |
| 110 | MOOSjYWdjYU | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[109].title | ADOPT |
| 111 | XwEUQp7iV8c | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[110].title | ADOPT |
| 112 | VNRmsACNSaY | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[111].title | ADOPT |
| 113 | SKtR7NVxYFA | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[112].title | ADOPT |
| 114 | -raiKzCpAjI | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[113].title | ADOPT |
| 115 | dQ5OhyAwXVg | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[114].title | ADOPT |
| 116 | MtrcTjJfWSY | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[115].title | ADAPT |
| 117 | -OTP2O-UHhI | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[116].title | ADAPT |
| 118 | mnz22bmvR_k | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[117].title | ADAPT |
| 119 | X-e8UPA6Ps0 | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[118].title | ADAPT |
| 120 | QnEPCfwek98 | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[119].title | ADAPT |
| 121 | ofGRixU8YrE | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[120].title | ADAPT |
| 122 | wn94ENxEsxk | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[121].title | ADAPT |
| 123 | 1LCmOHod1b4 | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[122].title | ADAPT |
| 124 | DCdfHKY5p8I | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[123].title | ADAPT |
| 125 | Ojouctb4uzw | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[124].title | ADAPT |
| 126 | _DisPAaBZqI | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[125].title | ADAPT |
| 127 | zwIOj2jWudk | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[126].title | ADAPT |
| 128 | ZXnuMY-C1so | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[127].title | ADAPT |
| 129 | fmZRT5yC7Wc | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[128].title | ADAPT |
| 130 | YVEFS_aJznk | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[129].title | ADAPT |
| 131 | Ui87uiV2PTY | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[130].title | ADAPT |
| 132 | BNvmfIhgBoo | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[131].title | ADAPT |
| 133 | z6PQGVcKXrk | consensus-coordination | core-adjacent | 2 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[132].title | ADAPT |
| 134 | R1FfoED7OGo | consensus-coordination | core-adjacent | 2 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[133].title | ADAPT |
| 135 | pOhEVBTBwm0 | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[134].title | ADOPT |
| 136 | RSA7bQImkM8 | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[135].title | ADOPT |
| 137 | QkV_5lNF1Lw | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[136].title | ADAPT |
| 138 | snrmXBH03LU | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[137].title | ADAPT |
| 139 | wmMEbrGq_nU | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[138].title | ADOPT |
| 140 | iKJiRLu8FKA | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[139].title | ADOPT |
| 141 | klorWr04oQg | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[140].title | ADOPT |
| 142 | -L7FCspdGGY | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[141].title | ADAPT |
| 143 | odAqkr-meG8 | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[142].title | ADAPT |
| 144 | nEb0BCNbbCw | infrastructure-platform | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[143].title | ADAPT |
| 145 | yrdwsDxINps | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[144].title | ADOPT |
| 146 | zbD12lQ4L-c | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[145].title | ADAPT |
| 147 | 5dz1JGMqn0U | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[146].title | ADAPT |
| 148 | aEOfsRKTlv0 | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[147].title | ADAPT |
| 149 | eJqJFk7Gp8k | communication-middleware | core-adjacent | 19 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[148].title | ADAPT |
| 150 | LByuGEoGPzU | foundations-courseware | core | 17 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[149].title | ADOPT |
| 151 | aiJTAqu4gxs | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[150].title | ADAPT |
| 152 | SYwYrHKbNG8 | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[151].title | ADAPT |
| 153 | Lr5WfwUyu0o | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[152].title | ADAPT |
| 154 | ZDTJaYKHoLg | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[153].title | ADAPT |
| 155 | dFfY8L75T0Q | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[154].title | ADAPT |
| 156 | MbiwvA_pvFE | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[155].title | ADAPT |
| 157 | mo8OPP5FCTg | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[156].title | ADAPT |
| 158 | cc3vjDHWYx8 | time-causality | core-adjacent | 8 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[157].title | ADAPT |
| 159 | D_XLu653GOo | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[158].title | ADAPT |
| 160 | U6nNfCMADTM | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[159].title | ADAPT |
| 161 | Atn7NMgaRbw | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[160].title | ADAPT |
| 162 | W-TadPbi--A | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[161].title | ADAPT |
| 163 | 45o1d_k76S0 | security-assurance | core-adjacent | 2 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[162].title | ADAPT |
| 164 | BUgTJ7IXNnY | security-assurance | core-adjacent | 2 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[163].title | ADAPT |
| 165 | QyR4TIbEJjo | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[164].title | ADAPT |
| 166 | E2W90VyhfMw | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[165].title | ADAPT |
| 167 | vuApQk27Jus | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[166].title | ADAPT |
| 168 | GzDvynMxMFg | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[167].title | ADAPT |
| 169 | 7FMTEmyyXHY | replication | core-adjacent | 1 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[168].title | ADAPT |
| 170 | SI8GrBH47Oo | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[169].title | ADAPT |
| 171 | D8OmES6dHJM | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[170].title | ADAPT |
| 172 | 5YxEBD2jRXI | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[171].title | ADAPT |
| 173 | 0FQUJiAg5R8 | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[172].title | ADAPT |
| 174 | lhBo6uidRJQ | transactions-concurrency | core-adjacent | 7 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[173].title | ADAPT |
| 175 | 8VajmNIHEI4 | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[174].title | ADAPT |
| 176 | 6BFrbitNQto | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[175].title | ADAPT |
| 177 | tFS0qiimHPY | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[176].title | ADAPT |
| 178 | _4lNvHjBxlY | storage-data | core-adjacent | 10 in P6 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[177].title | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 title strings; 6 playlist titles and membership lists.

### Recovered Graph (Synthesised)

Thirteen sub-theme labels are INFERRED by a fixed ordered regex list; first match wins; default foundation label catches the residue.

### Limitations

A title can span several themes; single-label assignment loses that overlap (LIMITATION).

### Unknowns

Whether a lecturer actually covers the inferred theme — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Blockchain and gaming items remain rows but are AVOID for direct adoption in this category.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 links classified; distribution sums to 178.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `06-taxonomy.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Use sub-theme distribution to decide sequencing gates in `07-sequence.md`.

