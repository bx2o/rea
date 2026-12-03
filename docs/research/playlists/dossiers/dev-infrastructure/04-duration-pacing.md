# 04-duration-pacing — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-04 duration & pacing analyst (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | duration, durationSeconds, cohort distribution |

## Six-field record

- **Purpose**: Measure the harvested duration distribution link by link and derive pacing cohorts.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].duration`, `links[*].durationSeconds`)
- **Outputs**: `04-duration-pacing.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-04 duration & pacing analyst).
- **Evidence class**: SEEN duration strings/seconds; INFERRED bucket, rank and effort band
- **Cross-reference**: `12-cost.md`, `18-optimisation-log.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "duration, durationSeconds, cohort distribution", and one improvement dimension, "four named duration buckets with explicit boundaries".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `04-duration-pacing.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `04-duration-pacing.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — four named duration buckets with explicit boundaries.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Bucket boundaries

| Bucket | Rule (seconds) | Links |
|---|---|---|
| short<10m | <600 | 75 |
| medium10-30m | 600–1799 | 36 |
| long30-90m | 1800–5399 | 49 |
| extended>=90m | >=5400 | 18 |

## Item-level duration and pacing (178 rows)

| # | videoId | Duration | Seconds | Bucket | Rank in playlist | Effort band | Class | Citation | Filter |
|---|---|---|---|---|---|---|---|---|---|
| 1 | UEAMfLPZZhE | 14:36 | 876 | medium10-30m | 8/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[0].durationSeconds | ADOPT |
| 2 | 1F3DEq8ML1U | 13:07 | 787 | medium10-30m | 6/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[1].durationSeconds | ADOPT |
| 3 | S2osKiqQG9s | 19:45 | 1185 | medium10-30m | 17/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[2].durationSeconds | ADAPT |
| 4 | MDuWnzVnfpI | 11:35 | 695 | medium10-30m | 5/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[3].durationSeconds | ADOPT |
| 5 | LoGx_ldRBU0 | 10:42 | 642 | medium10-30m | 4/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[4].durationSeconds | ADAPT |
| 6 | y8f7ZG_UnGI | 20:45 | 1245 | medium10-30m | 18/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[5].durationSeconds | ADOPT |
| 7 | 43TDfUNsM3E | 8:19 | 499 | short<10m | 1/23 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[6].durationSeconds | ADOPT |
| 8 | FQ_2N3AQu0M | 20:48 | 1248 | medium10-30m | 19/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[7].durationSeconds | ADAPT |
| 9 | mAyW-4LeXZo | 15:58 | 958 | medium10-30m | 10/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[8].durationSeconds | ADAPT |
| 10 | OKHIdpOAxto | 16:25 | 985 | medium10-30m | 12/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[9].durationSeconds | ADAPT |
| 11 | x-D8iFU1d-o | 24:02 | 1442 | medium10-30m | 20/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[10].durationSeconds | ADAPT |
| 12 | A8oamrHf_cQ | 16:19 | 979 | medium10-30m | 11/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[11].durationSeconds | ADOPT |
| 13 | 77qpCahU3fo | 13:45 | 825 | medium10-30m | 7/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[12].durationSeconds | ADOPT |
| 14 | mBUCF1WGI_I | 25:21 | 1521 | medium10-30m | 21/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[13].durationSeconds | ADAPT |
| 15 | uNxl3BFcKSA | 9:37 | 577 | short<10m | 2/23 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[14].durationSeconds | ADAPT |
| 16 | mlWOQuO55PE | 10:15 | 615 | medium10-30m | 3/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[15].durationSeconds | ADAPT |
| 17 | rN6ma561tak | 18:15 | 1095 | medium10-30m | 13/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[16].durationSeconds | ADAPT |
| 18 | uXEYuDwm7e4 | 38:09 | 2289 | long30-90m | 23/23 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[17].durationSeconds | ADAPT |
| 19 | -_rdWB9hN1c | 18:45 | 1125 | medium10-30m | 16/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[18].durationSeconds | ADAPT |
| 20 | noUNH3jDLC0 | 18:44 | 1124 | medium10-30m | 15/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[19].durationSeconds | ADAPT |
| 21 | 9uCP3qHNbWw | 14:59 | 899 | medium10-30m | 9/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[20].durationSeconds | ADAPT |
| 22 | OqqliwwG0SM | 36:26 | 2186 | long30-90m | 22/23 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[21].durationSeconds | ADOPT |
| 23 | oeycOVX70aE | 18:41 | 1121 | medium10-30m | 14/23 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[22].durationSeconds | ADAPT |
| 24 | cQP8WApzIQQ | 1:19:35 | 4775 | long30-90m | 11/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[23].durationSeconds | ADOPT |
| 25 | gA4YXUJX7t8 | 1:20:22 | 4822 | long30-90m | 15/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[24].durationSeconds | ADAPT |
| 26 | EpIgvowZr00 | 1:22:22 | 4942 | long30-90m | 17/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[25].durationSeconds | ADAPT |
| 27 | M_teob23ZzY | 1:19:20 | 4760 | long30-90m | 10/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[26].durationSeconds | ADAPT |
| 28 | UzzcUS2OHqo | 1:22:28 | 4948 | long30-90m | 18/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[27].durationSeconds | ADAPT |
| 29 | 64Zp3tzNbpE | 1:20:01 | 4801 | long30-90m | 13/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[28].durationSeconds | ADAPT |
| 30 | 4r8Mz3MMivY | 1:17:37 | 4657 | long30-90m | 5/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[29].durationSeconds | ADAPT |
| 31 | pbmyrNjzdDk | 1:20:32 | 4832 | long30-90m | 16/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[30].durationSeconds | ADOPT |
| 32 | IXHzbCuADt0 | 1:18:34 | 4714 | long30-90m | 7/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[31].durationSeconds | ADAPT |
| 33 | jJSh54J1s5o | 1:19:38 | 4778 | long30-90m | 12/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[32].durationSeconds | ADAPT |
| 34 | -pKNCjUhPjQ | 1:20:03 | 4803 | long30-90m | 14/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[33].durationSeconds | ADAPT |
| 35 | aDp99WDIM_4 | 1:17:24 | 4644 | long30-90m | 4/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[34].durationSeconds | ADAPT |
| 36 | 4eW5SWBi7vs | 1:19:07 | 4747 | long30-90m | 9/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[35].durationSeconds | ADAPT |
| 37 | Cw6Nj2evjSs | 1:22:37 | 4957 | long30-90m | 19/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[36].durationSeconds | ADAPT |
| 38 | mzIoSW-cInA | 1:08:13 | 4093 | long30-90m | 2/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[37].durationSeconds | ADAPT |
| 39 | Myp8z0ybdzM | 1:18:01 | 4681 | long30-90m | 6/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[38].durationSeconds | ADAPT |
| 40 | fR_NB714EAI | 1:23:29 | 5009 | long30-90m | 20/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[39].durationSeconds | ADAPT |
| 41 | UKdLJ7-0iFM | 1:13:40 | 4420 | long30-90m | 3/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[40].durationSeconds | ADAPT |
| 42 | K_euhRou98Y | 56:54 | 3414 | long30-90m | 1/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[41].durationSeconds | AVOID |
| 43 | XvXK_vZ0BNw | 1:19:01 | 4741 | long30-90m | 8/20 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[42].durationSeconds | AVOID |
| 44 | 7VbL89mKK3M | 9:04 | 544 | short<10m | 6/18 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[43].durationSeconds | ADOPT |
| 45 | pMQzLVK39Kk | 11:30 | 690 | medium10-30m | 7/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[44].durationSeconds | ADOPT |
| 46 | BkSdD5VtyRM | 14:44 | 884 | medium10-30m | 10/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[45].durationSeconds | ADOPT |
| 47 | C8nLSLs0fNw | 5:43 | 343 | short<10m | 4/18 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[46].durationSeconds | ADOPT |
| 48 | MnYlwjuGcg8 | 22:26 | 1346 | medium10-30m | 15/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[47].durationSeconds | ADOPT |
| 49 | _e4wNoTV3Gw | 26:35 | 1595 | medium10-30m | 17/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[48].durationSeconds | ADAPT |
| 50 | LKpIirL8f-I | 21:57 | 1317 | medium10-30m | 14/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[49].durationSeconds | ADOPT |
| 51 | QyKK8lcpzVQ | 16:36 | 996 | medium10-30m | 11/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[50].durationSeconds | BEAT |
| 52 | SRsK-ZXTeZ0 | 35:33 | 2133 | long30-90m | 18/18 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[51].durationSeconds | ADAPT |
| 53 | GX4595KeZyc | 25:33 | 1533 | medium10-30m | 16/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[52].durationSeconds | ADAPT |
| 54 | LFZDpF_A-BE | 1:34 | 94 | short<10m | 2/18 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[53].durationSeconds | AVOID |
| 55 | Jp7T9qtuRIE | 4:01 | 241 | short<10m | 3/18 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[54].durationSeconds | AVOID |
| 56 | f1ZJPEKeTEY | 19:56 | 1196 | medium10-30m | 13/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[55].durationSeconds | AVOID |
| 57 | MVPkHPEsC4Y | 11:52 | 712 | medium10-30m | 8/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[56].durationSeconds | AVOID |
| 58 | W6qURtqrldc | 12:51 | 771 | medium10-30m | 9/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[57].durationSeconds | ADOPT |
| 59 | k-Yaq8AHlFA | 7:29 | 449 | short<10m | 5/18 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[58].durationSeconds | ADAPT |
| 60 | X0SAqsO1RxQ | 0:39 | 39 | short<10m | 1/18 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[59].durationSeconds | AVOID |
| 61 | Fm8iUFM2iWU | 18:58 | 1138 | medium10-30m | 12/18 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[60].durationSeconds | ADAPT |
| 62 | 0JGDh2YzycI | 1:18:24 | 4704 | long30-90m | 17/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[61].durationSeconds | ADOPT |
| 63 | vXUi06sBMTU | 1:17:18 | 4638 | long30-90m | 15/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[62].durationSeconds | ADOPT |
| 64 | 57WmZRV_m6o | 1:20:33 | 4833 | long30-90m | 21/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[63].durationSeconds | ADAPT |
| 65 | cz5Oon-WQBw | 1:18:39 | 4719 | long30-90m | 18/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[64].durationSeconds | ADOPT |
| 66 | JmxuYJRz_dM | 1:18:59 | 4739 | long30-90m | 19/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[65].durationSeconds | ADAPT |
| 67 | IINPnOsDzg0 | 1:20:35 | 4835 | long30-90m | 22/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[66].durationSeconds | ADAPT |
| 68 | Wq5nnU6GBzI | 1:21:49 | 4909 | long30-90m | 24/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[67].durationSeconds | ADOPT |
| 69 | VfErW42Tt_Q | 1:20:53 | 4853 | long30-90m | 23/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[68].durationSeconds | ADAPT |
| 70 | LTWZlOSAYzk | 58:24 | 3504 | long30-90m | 2/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[69].durationSeconds | ADAPT |
| 71 | IYj_9Kb0azw | 1:16:53 | 4613 | long30-90m | 12/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[70].durationSeconds | ADAPT |
| 72 | eG0wE_M94JM | 1:18:21 | 4701 | long30-90m | 16/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[71].durationSeconds | ADAPT |
| 73 | u0yYjN0OBmA | 1:16:54 | 4614 | long30-90m | 13/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[72].durationSeconds | ADAPT |
| 74 | U1vAEUHjCro | 1:11:13 | 4273 | long30-90m | 8/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[73].durationSeconds | ADAPT |
| 75 | HzynQENHG7Q | 54:24 | 3264 | long30-90m | 1/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[74].durationSeconds | ADAPT |
| 76 | lKDsCGPaPx0 | 1:07:42 | 4062 | long30-90m | 5/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[75].durationSeconds | ADAPT |
| 77 | X5Ukd7DrblU | 1:14:06 | 4446 | long30-90m | 11/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[76].durationSeconds | ADAPT |
| 78 | S0lX1mf-fCk | 1:07:10 | 4030 | long30-90m | 4/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[77].durationSeconds | ADAPT |
| 79 | CgeW_YbriB8 | 1:10:43 | 4243 | long30-90m | 7/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[78].durationSeconds | ADAPT |
| 80 | Ht38U8V3RPA | 1:02:27 | 3747 | long30-90m | 3/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[79].durationSeconds | ADAPT |
| 81 | 76eHUzU13Fc | 1:08:19 | 4099 | long30-90m | 6/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[80].durationSeconds | ADOPT |
| 82 | wUhqLOYC0G0 | 1:17:12 | 4632 | long30-90m | 14/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[81].durationSeconds | ADAPT |
| 83 | NhAQU-7u-gg | 1:14:03 | 4443 | long30-90m | 10/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[82].durationSeconds | ADAPT |
| 84 | V4jAaLjOGt0 | 1:19:06 | 4746 | long30-90m | 20/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[83].durationSeconds | ADAPT |
| 85 | pRVE0ZM2nRk | 1:13:23 | 4403 | long30-90m | 9/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[84].durationSeconds | ADAPT |
| 86 | NDkf2vzfxOA | 1:23:25 | 5005 | long30-90m | 25/25 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[85].durationSeconds | ADAPT |
| 87 | rZPRjLMWOao | 1:35:00 | 5700 | extended>=90m | 7/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[86].durationSeconds | ADOPT |
| 88 | 3J9lqpMjA2I | 1:34:29 | 5669 | extended>=90m | 4/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[87].durationSeconds | ADAPT |
| 89 | UqY1tF3zxjc | 1:35:14 | 5714 | extended>=90m | 10/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[88].durationSeconds | ADAPT |
| 90 | 5BHizc7BPyE | 1:37:03 | 5823 | extended>=90m | 17/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[89].durationSeconds | ADAPT |
| 91 | buBGyECx69c | 1:36:15 | 5775 | extended>=90m | 16/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[90].durationSeconds | ADAPT |
| 92 | WK3FuD7f9g8 | 1:36:10 | 5770 | extended>=90m | 15/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[91].durationSeconds | ADAPT |
| 93 | 2LiHI9hGa7c | 1:35:34 | 5734 | extended>=90m | 12/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[92].durationSeconds | ADOPT |
| 94 | 4hMkMpfKJkA | 1:34:39 | 5679 | extended>=90m | 6/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[93].durationSeconds | ADOPT |
| 95 | n5zwre0phXI | 1:35:53 | 5753 | extended>=90m | 14/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[94].durationSeconds | ADAPT |
| 96 | OTJlPJiTqRo | 1:34:37 | 5677 | extended>=90m | 5/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[95].durationSeconds | ADAPT |
| 97 | fYfX9IGUiVw | 1:34:16 | 5656 | extended>=90m | 3/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[96].durationSeconds | ADAPT |
| 98 | wHpB44jtS4g | 1:37:40 | 5860 | extended>=90m | 19/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[97].durationSeconds | ADAPT |
| 99 | InctqJZwCdo | 1:35:17 | 5717 | extended>=90m | 11/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[98].durationSeconds | ADAPT |
| 100 | 9KX2wvAgVSo | 1:35:40 | 5740 | extended>=90m | 13/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[99].durationSeconds | ADAPT |
| 101 | uNQGP0yupn0 | 1:35:04 | 5704 | extended>=90m | 8/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[100].durationSeconds | ADAPT |
| 102 | WlYUt9wgi38 | 1:37:32 | 5852 | extended>=90m | 18/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[101].durationSeconds | ADOPT |
| 103 | sGuGBkH79iI | 1:35:12 | 5712 | extended>=90m | 9/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[102].durationSeconds | ADAPT |
| 104 | M-do5QhglGU | 1:33:46 | 5626 | extended>=90m | 2/19 | seminar / very high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[103].durationSeconds | ADAPT |
| 105 | hXoKhQzmlko | 1:28:45 | 5325 | long30-90m | 1/19 | deep / high effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[104].durationSeconds | BEAT |
| 106 | Azyizl9w2xo | 6:47 | 407 | short<10m | 56/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[105].durationSeconds | ADOPT |
| 107 | wLzIhhLQlqk | 6:00 | 360 | short<10m | 42/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[106].durationSeconds | ADOPT |
| 108 | AmW7s7qd4mo | 5:01 | 301 | short<10m | 24/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[107].durationSeconds | ADOPT |
| 109 | p8exeStSUMs | 5:04 | 304 | short<10m | 25/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[108].durationSeconds | ADOPT |
| 110 | MOOSjYWdjYU | 5:06 | 306 | short<10m | 27/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[109].durationSeconds | ADOPT |
| 111 | XwEUQp7iV8c | 3:42 | 222 | short<10m | 7/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[110].durationSeconds | ADOPT |
| 112 | VNRmsACNSaY | 4:00 | 240 | short<10m | 10/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[111].durationSeconds | ADOPT |
| 113 | SKtR7NVxYFA | 5:10 | 310 | short<10m | 30/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[112].durationSeconds | ADOPT |
| 114 | -raiKzCpAjI | 4:38 | 278 | short<10m | 18/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[113].durationSeconds | ADOPT |
| 115 | dQ5OhyAwXVg | 6:52 | 412 | short<10m | 57/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[114].durationSeconds | ADOPT |
| 116 | MtrcTjJfWSY | 5:51 | 351 | short<10m | 39/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[115].durationSeconds | ADAPT |
| 117 | -OTP2O-UHhI | 4:31 | 271 | short<10m | 17/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[116].durationSeconds | ADAPT |
| 118 | mnz22bmvR_k | 4:42 | 282 | short<10m | 20/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[117].durationSeconds | ADAPT |
| 119 | X-e8UPA6Ps0 | 5:30 | 330 | short<10m | 34/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[118].durationSeconds | ADAPT |
| 120 | QnEPCfwek98 | 6:27 | 387 | short<10m | 51/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[119].durationSeconds | ADAPT |
| 121 | ofGRixU8YrE | 11:23 | 683 | medium10-30m | 71/73 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[120].durationSeconds | ADAPT |
| 122 | wn94ENxEsxk | 10:14 | 614 | medium10-30m | 69/73 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[121].durationSeconds | ADAPT |
| 123 | 1LCmOHod1b4 | 13:12 | 792 | medium10-30m | 72/73 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[122].durationSeconds | ADAPT |
| 124 | DCdfHKY5p8I | 3:55 | 235 | short<10m | 9/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[123].durationSeconds | ADAPT |
| 125 | Ojouctb4uzw | 5:06 | 306 | short<10m | 28/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[124].durationSeconds | ADAPT |
| 126 | _DisPAaBZqI | 10:15 | 615 | medium10-30m | 70/73 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[125].durationSeconds | ADAPT |
| 127 | zwIOj2jWudk | 3:22 | 202 | short<10m | 4/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[126].durationSeconds | ADAPT |
| 128 | ZXnuMY-C1so | 5:46 | 346 | short<10m | 38/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[127].durationSeconds | ADAPT |
| 129 | fmZRT5yC7Wc | 6:35 | 395 | short<10m | 52/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[128].durationSeconds | ADAPT |
| 130 | YVEFS_aJznk | 8:28 | 508 | short<10m | 63/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[129].durationSeconds | ADAPT |
| 131 | Ui87uiV2PTY | 8:21 | 501 | short<10m | 61/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[130].durationSeconds | ADAPT |
| 132 | BNvmfIhgBoo | 6:37 | 397 | short<10m | 53/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[131].durationSeconds | ADAPT |
| 133 | z6PQGVcKXrk | 10:01 | 601 | medium10-30m | 68/73 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[132].durationSeconds | ADAPT |
| 134 | R1FfoED7OGo | 4:25 | 265 | short<10m | 16/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[133].durationSeconds | ADAPT |
| 135 | pOhEVBTBwm0 | 5:05 | 305 | short<10m | 26/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[134].durationSeconds | ADOPT |
| 136 | RSA7bQImkM8 | 4:15 | 255 | short<10m | 14/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[135].durationSeconds | ADOPT |
| 137 | QkV_5lNF1Lw | 6:24 | 384 | short<10m | 50/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[136].durationSeconds | ADAPT |
| 138 | snrmXBH03LU | 3:28 | 208 | short<10m | 5/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[137].durationSeconds | ADAPT |
| 139 | wmMEbrGq_nU | 5:27 | 327 | short<10m | 33/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[138].durationSeconds | ADOPT |
| 140 | iKJiRLu8FKA | 3:04 | 184 | short<10m | 1/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[139].durationSeconds | ADOPT |
| 141 | klorWr04oQg | 9:02 | 542 | short<10m | 65/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[140].durationSeconds | ADOPT |
| 142 | -L7FCspdGGY | 4:53 | 293 | short<10m | 22/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[141].durationSeconds | ADAPT |
| 143 | odAqkr-meG8 | 6:03 | 363 | short<10m | 44/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[142].durationSeconds | ADAPT |
| 144 | nEb0BCNbbCw | 6:09 | 369 | short<10m | 47/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[143].durationSeconds | ADAPT |
| 145 | yrdwsDxINps | 4:21 | 261 | short<10m | 15/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[144].durationSeconds | ADOPT |
| 146 | zbD12lQ4L-c | 6:21 | 381 | short<10m | 49/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[145].durationSeconds | ADAPT |
| 147 | 5dz1JGMqn0U | 4:39 | 279 | short<10m | 19/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[146].durationSeconds | ADAPT |
| 148 | aEOfsRKTlv0 | 5:56 | 356 | short<10m | 41/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[147].durationSeconds | ADAPT |
| 149 | eJqJFk7Gp8k | 4:00 | 240 | short<10m | 11/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[148].durationSeconds | ADAPT |
| 150 | LByuGEoGPzU | 8:27 | 507 | short<10m | 62/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[149].durationSeconds | ADOPT |
| 151 | aiJTAqu4gxs | 7:34 | 454 | short<10m | 58/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[150].durationSeconds | ADAPT |
| 152 | SYwYrHKbNG8 | 3:49 | 229 | short<10m | 8/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[151].durationSeconds | ADAPT |
| 153 | Lr5WfwUyu0o | 7:45 | 465 | short<10m | 59/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[152].durationSeconds | ADAPT |
| 154 | ZDTJaYKHoLg | 5:21 | 321 | short<10m | 32/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[153].durationSeconds | ADAPT |
| 155 | dFfY8L75T0Q | 6:16 | 376 | short<10m | 48/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[154].durationSeconds | ADAPT |
| 156 | MbiwvA_pvFE | 4:55 | 295 | short<10m | 23/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[155].durationSeconds | ADAPT |
| 157 | mo8OPP5FCTg | 13:36 | 816 | medium10-30m | 73/73 | single-sitting / medium effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[156].durationSeconds | ADAPT |
| 158 | cc3vjDHWYx8 | 9:35 | 575 | short<10m | 66/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[157].durationSeconds | ADAPT |
| 159 | D_XLu653GOo | 9:42 | 582 | short<10m | 67/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[158].durationSeconds | ADAPT |
| 160 | U6nNfCMADTM | 5:34 | 334 | short<10m | 35/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[159].durationSeconds | ADAPT |
| 161 | Atn7NMgaRbw | 6:02 | 362 | short<10m | 43/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[160].durationSeconds | ADAPT |
| 162 | W-TadPbi--A | 5:45 | 345 | short<10m | 37/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[161].durationSeconds | ADAPT |
| 163 | 45o1d_k76S0 | 5:53 | 353 | short<10m | 40/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[162].durationSeconds | ADAPT |
| 164 | BUgTJ7IXNnY | 6:06 | 366 | short<10m | 45/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[163].durationSeconds | ADAPT |
| 165 | QyR4TIbEJjo | 5:18 | 318 | short<10m | 31/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[164].durationSeconds | ADAPT |
| 166 | E2W90VyhfMw | 4:48 | 288 | short<10m | 21/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[165].durationSeconds | ADAPT |
| 167 | vuApQk27Jus | 6:41 | 401 | short<10m | 54/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[166].durationSeconds | ADAPT |
| 168 | GzDvynMxMFg | 8:29 | 509 | short<10m | 64/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[167].durationSeconds | ADAPT |
| 169 | 7FMTEmyyXHY | 6:45 | 405 | short<10m | 55/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[168].durationSeconds | ADAPT |
| 170 | SI8GrBH47Oo | 6:07 | 367 | short<10m | 46/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[169].durationSeconds | ADAPT |
| 171 | D8OmES6dHJM | 3:07 | 187 | short<10m | 2/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[170].durationSeconds | ADAPT |
| 172 | 5YxEBD2jRXI | 5:09 | 309 | short<10m | 29/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[171].durationSeconds | ADAPT |
| 173 | 0FQUJiAg5R8 | 3:31 | 211 | short<10m | 6/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[172].durationSeconds | ADAPT |
| 174 | lhBo6uidRJQ | 3:15 | 195 | short<10m | 3/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[173].durationSeconds | ADAPT |
| 175 | 8VajmNIHEI4 | 5:35 | 335 | short<10m | 36/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[174].durationSeconds | ADAPT |
| 176 | 6BFrbitNQto | 4:08 | 248 | short<10m | 13/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[175].durationSeconds | ADAPT |
| 177 | tFS0qiimHPY | 7:48 | 468 | short<10m | 60/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[176].durationSeconds | ADAPT |
| 178 | _4lNvHjBxlY | 4:05 | 245 | short<10m | 12/73 | micro / low effort | SEEN duration / INFERRED bucket | docs/research/playlists/dev-infrastructure.json#links[177].durationSeconds | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

All 178 `duration` strings and `durationSeconds` integers copied from `docs/research/playlists/dev-infrastructure.json#links[i]`; aggregate 380852 seconds.

### Recovered Graph (Synthesised)

Bucket boundaries and within-playlist rank are INFERRED from copied seconds; they are classification aids, not measured video pacing.

### Limitations

Duration is a container length, not a measure of how fast content is delivered (LIMITATION).

### Unknowns

Actual segment timing inside each video — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Extended-format items are ADAPT, not ADOPT, until segmented; sub-60s promo clip is AVOID.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 links bucketed; four bucket counts reconcile to 178.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `04-duration-pacing.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Feed bucket distribution into `12-cost.md` and INFERRED study-unit hypotheses in `18-optimisation-log.md`.

