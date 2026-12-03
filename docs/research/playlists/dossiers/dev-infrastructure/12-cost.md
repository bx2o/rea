# 12-cost — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-12 cost & resource analyst (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | effort, duration cost, series size |

## Six-field record

- **Purpose**: Quantify harvested duration cost per link and per series.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].durationSeconds`, `playlists[*]`)
- **Outputs**: `12-cost.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-12 cost & resource analyst).
- **Evidence class**: SEEN seconds; INFERRED minutes/share/effort band
- **Cross-reference**: `04-duration-pacing.md`, `18-optimisation-log.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "effort, duration cost, series size", and one improvement dimension, "series-share percentage computed per playlist instead of a global average".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `12-cost.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `12-cost.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — series-share percentage computed per playlist instead of a global average.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Series cost (axis: seconds; source: `docs/research/playlists/dev-infrastructure.json`)

| Pl | Playlist | Links | Seconds | Hours |
|---|---|---|---|---|
| P1 | Distributed Systems lecture series | 23 | 24918 | 6.92 |
| P2 | MIT 6.824 Distributed Systems (Spring 2020) | 20 | 93538 | 25.98 |
| P3 | Distributed Systems (www.distributedsystemscourse.com) | 18 | 16021 | 4.45 |
| P4 | UMass CS677: Distributed Systems - Spring 2024 | 25 | 111055 | 30.85 |
| P5 | CSE138 (Distributed Systems) lectures, Spring 2021 | 19 | 108486 | 30.14 |
| P6 | Distributed Systems | 73 | 26834 | 7.45 |

Corpus total: 380852 seconds (105.79 hours) across 178 links.

## Item-level cost (178 rows)

| # | videoId | Duration | Seconds | Minutes | Effort band | Share of playlist | Class | Citation | Filter |
|---|---|---|---|---|---|---|---|---|---|
| 1 | UEAMfLPZZhE | 14:36 | 876 | 14.6 | single-sitting / medium effort | 3.52% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[0].durationSeconds | ADOPT |
| 2 | 1F3DEq8ML1U | 13:07 | 787 | 13.1 | single-sitting / medium effort | 3.16% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[1].durationSeconds | ADOPT |
| 3 | S2osKiqQG9s | 19:45 | 1185 | 19.8 | single-sitting / medium effort | 4.76% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[2].durationSeconds | ADAPT |
| 4 | MDuWnzVnfpI | 11:35 | 695 | 11.6 | single-sitting / medium effort | 2.79% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[3].durationSeconds | ADOPT |
| 5 | LoGx_ldRBU0 | 10:42 | 642 | 10.7 | single-sitting / medium effort | 2.58% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[4].durationSeconds | ADAPT |
| 6 | y8f7ZG_UnGI | 20:45 | 1245 | 20.8 | single-sitting / medium effort | 5.00% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[5].durationSeconds | ADOPT |
| 7 | 43TDfUNsM3E | 8:19 | 499 | 8.3 | micro / low effort | 2.00% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[6].durationSeconds | ADOPT |
| 8 | FQ_2N3AQu0M | 20:48 | 1248 | 20.8 | single-sitting / medium effort | 5.01% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[7].durationSeconds | ADAPT |
| 9 | mAyW-4LeXZo | 15:58 | 958 | 16.0 | single-sitting / medium effort | 3.84% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[8].durationSeconds | ADAPT |
| 10 | OKHIdpOAxto | 16:25 | 985 | 16.4 | single-sitting / medium effort | 3.95% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[9].durationSeconds | ADAPT |
| 11 | x-D8iFU1d-o | 24:02 | 1442 | 24.0 | single-sitting / medium effort | 5.79% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[10].durationSeconds | ADAPT |
| 12 | A8oamrHf_cQ | 16:19 | 979 | 16.3 | single-sitting / medium effort | 3.93% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[11].durationSeconds | ADOPT |
| 13 | 77qpCahU3fo | 13:45 | 825 | 13.8 | single-sitting / medium effort | 3.31% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[12].durationSeconds | ADOPT |
| 14 | mBUCF1WGI_I | 25:21 | 1521 | 25.4 | single-sitting / medium effort | 6.10% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[13].durationSeconds | ADAPT |
| 15 | uNxl3BFcKSA | 9:37 | 577 | 9.6 | micro / low effort | 2.32% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[14].durationSeconds | ADAPT |
| 16 | mlWOQuO55PE | 10:15 | 615 | 10.3 | single-sitting / medium effort | 2.47% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[15].durationSeconds | ADAPT |
| 17 | rN6ma561tak | 18:15 | 1095 | 18.3 | single-sitting / medium effort | 4.39% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[16].durationSeconds | ADAPT |
| 18 | uXEYuDwm7e4 | 38:09 | 2289 | 38.1 | deep / high effort | 9.19% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[17].durationSeconds | ADAPT |
| 19 | -_rdWB9hN1c | 18:45 | 1125 | 18.8 | single-sitting / medium effort | 4.51% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[18].durationSeconds | ADAPT |
| 20 | noUNH3jDLC0 | 18:44 | 1124 | 18.7 | single-sitting / medium effort | 4.51% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[19].durationSeconds | ADAPT |
| 21 | 9uCP3qHNbWw | 14:59 | 899 | 15.0 | single-sitting / medium effort | 3.61% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[20].durationSeconds | ADAPT |
| 22 | OqqliwwG0SM | 36:26 | 2186 | 36.4 | deep / high effort | 8.77% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[21].durationSeconds | ADOPT |
| 23 | oeycOVX70aE | 18:41 | 1121 | 18.7 | single-sitting / medium effort | 4.50% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[22].durationSeconds | ADAPT |
| 24 | cQP8WApzIQQ | 1:19:35 | 4775 | 79.6 | deep / high effort | 5.10% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[23].durationSeconds | ADOPT |
| 25 | gA4YXUJX7t8 | 1:20:22 | 4822 | 80.4 | deep / high effort | 5.16% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[24].durationSeconds | ADAPT |
| 26 | EpIgvowZr00 | 1:22:22 | 4942 | 82.4 | deep / high effort | 5.28% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[25].durationSeconds | ADAPT |
| 27 | M_teob23ZzY | 1:19:20 | 4760 | 79.3 | deep / high effort | 5.09% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[26].durationSeconds | ADAPT |
| 28 | UzzcUS2OHqo | 1:22:28 | 4948 | 82.5 | deep / high effort | 5.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[27].durationSeconds | ADAPT |
| 29 | 64Zp3tzNbpE | 1:20:01 | 4801 | 80.0 | deep / high effort | 5.13% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[28].durationSeconds | ADAPT |
| 30 | 4r8Mz3MMivY | 1:17:37 | 4657 | 77.6 | deep / high effort | 4.98% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[29].durationSeconds | ADAPT |
| 31 | pbmyrNjzdDk | 1:20:32 | 4832 | 80.5 | deep / high effort | 5.17% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[30].durationSeconds | ADOPT |
| 32 | IXHzbCuADt0 | 1:18:34 | 4714 | 78.6 | deep / high effort | 5.04% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[31].durationSeconds | ADAPT |
| 33 | jJSh54J1s5o | 1:19:38 | 4778 | 79.6 | deep / high effort | 5.11% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[32].durationSeconds | ADAPT |
| 34 | -pKNCjUhPjQ | 1:20:03 | 4803 | 80.0 | deep / high effort | 5.13% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[33].durationSeconds | ADAPT |
| 35 | aDp99WDIM_4 | 1:17:24 | 4644 | 77.4 | deep / high effort | 4.96% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[34].durationSeconds | ADAPT |
| 36 | 4eW5SWBi7vs | 1:19:07 | 4747 | 79.1 | deep / high effort | 5.07% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[35].durationSeconds | ADAPT |
| 37 | Cw6Nj2evjSs | 1:22:37 | 4957 | 82.6 | deep / high effort | 5.30% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[36].durationSeconds | ADAPT |
| 38 | mzIoSW-cInA | 1:08:13 | 4093 | 68.2 | deep / high effort | 4.38% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[37].durationSeconds | ADAPT |
| 39 | Myp8z0ybdzM | 1:18:01 | 4681 | 78.0 | deep / high effort | 5.00% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[38].durationSeconds | ADAPT |
| 40 | fR_NB714EAI | 1:23:29 | 5009 | 83.5 | deep / high effort | 5.36% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[39].durationSeconds | ADAPT |
| 41 | UKdLJ7-0iFM | 1:13:40 | 4420 | 73.7 | deep / high effort | 4.73% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[40].durationSeconds | ADAPT |
| 42 | K_euhRou98Y | 56:54 | 3414 | 56.9 | deep / high effort | 3.65% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[41].durationSeconds | AVOID |
| 43 | XvXK_vZ0BNw | 1:19:01 | 4741 | 79.0 | deep / high effort | 5.07% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[42].durationSeconds | AVOID |
| 44 | 7VbL89mKK3M | 9:04 | 544 | 9.1 | micro / low effort | 3.40% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[43].durationSeconds | ADOPT |
| 45 | pMQzLVK39Kk | 11:30 | 690 | 11.5 | single-sitting / medium effort | 4.31% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[44].durationSeconds | ADOPT |
| 46 | BkSdD5VtyRM | 14:44 | 884 | 14.7 | single-sitting / medium effort | 5.52% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[45].durationSeconds | ADOPT |
| 47 | C8nLSLs0fNw | 5:43 | 343 | 5.7 | micro / low effort | 2.14% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[46].durationSeconds | ADOPT |
| 48 | MnYlwjuGcg8 | 22:26 | 1346 | 22.4 | single-sitting / medium effort | 8.40% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[47].durationSeconds | ADOPT |
| 49 | _e4wNoTV3Gw | 26:35 | 1595 | 26.6 | single-sitting / medium effort | 9.96% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[48].durationSeconds | ADAPT |
| 50 | LKpIirL8f-I | 21:57 | 1317 | 21.9 | single-sitting / medium effort | 8.22% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[49].durationSeconds | ADOPT |
| 51 | QyKK8lcpzVQ | 16:36 | 996 | 16.6 | single-sitting / medium effort | 6.22% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[50].durationSeconds | BEAT |
| 52 | SRsK-ZXTeZ0 | 35:33 | 2133 | 35.5 | deep / high effort | 13.31% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[51].durationSeconds | ADAPT |
| 53 | GX4595KeZyc | 25:33 | 1533 | 25.6 | single-sitting / medium effort | 9.57% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[52].durationSeconds | ADAPT |
| 54 | LFZDpF_A-BE | 1:34 | 94 | 1.6 | micro / low effort | 0.59% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[53].durationSeconds | AVOID |
| 55 | Jp7T9qtuRIE | 4:01 | 241 | 4.0 | micro / low effort | 1.50% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[54].durationSeconds | AVOID |
| 56 | f1ZJPEKeTEY | 19:56 | 1196 | 19.9 | single-sitting / medium effort | 7.47% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[55].durationSeconds | AVOID |
| 57 | MVPkHPEsC4Y | 11:52 | 712 | 11.9 | single-sitting / medium effort | 4.44% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[56].durationSeconds | AVOID |
| 58 | W6qURtqrldc | 12:51 | 771 | 12.8 | single-sitting / medium effort | 4.81% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[57].durationSeconds | ADOPT |
| 59 | k-Yaq8AHlFA | 7:29 | 449 | 7.5 | micro / low effort | 2.80% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[58].durationSeconds | ADAPT |
| 60 | X0SAqsO1RxQ | 0:39 | 39 | 0.7 | micro / low effort | 0.24% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[59].durationSeconds | AVOID |
| 61 | Fm8iUFM2iWU | 18:58 | 1138 | 19.0 | single-sitting / medium effort | 7.10% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[60].durationSeconds | ADAPT |
| 62 | 0JGDh2YzycI | 1:18:24 | 4704 | 78.4 | deep / high effort | 4.24% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[61].durationSeconds | ADOPT |
| 63 | vXUi06sBMTU | 1:17:18 | 4638 | 77.3 | deep / high effort | 4.18% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[62].durationSeconds | ADOPT |
| 64 | 57WmZRV_m6o | 1:20:33 | 4833 | 80.5 | deep / high effort | 4.35% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[63].durationSeconds | ADAPT |
| 65 | cz5Oon-WQBw | 1:18:39 | 4719 | 78.7 | deep / high effort | 4.25% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[64].durationSeconds | ADOPT |
| 66 | JmxuYJRz_dM | 1:18:59 | 4739 | 79.0 | deep / high effort | 4.27% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[65].durationSeconds | ADAPT |
| 67 | IINPnOsDzg0 | 1:20:35 | 4835 | 80.6 | deep / high effort | 4.35% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[66].durationSeconds | ADAPT |
| 68 | Wq5nnU6GBzI | 1:21:49 | 4909 | 81.8 | deep / high effort | 4.42% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[67].durationSeconds | ADOPT |
| 69 | VfErW42Tt_Q | 1:20:53 | 4853 | 80.9 | deep / high effort | 4.37% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[68].durationSeconds | ADAPT |
| 70 | LTWZlOSAYzk | 58:24 | 3504 | 58.4 | deep / high effort | 3.16% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[69].durationSeconds | ADAPT |
| 71 | IYj_9Kb0azw | 1:16:53 | 4613 | 76.9 | deep / high effort | 4.15% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[70].durationSeconds | ADAPT |
| 72 | eG0wE_M94JM | 1:18:21 | 4701 | 78.3 | deep / high effort | 4.23% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[71].durationSeconds | ADAPT |
| 73 | u0yYjN0OBmA | 1:16:54 | 4614 | 76.9 | deep / high effort | 4.15% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[72].durationSeconds | ADAPT |
| 74 | U1vAEUHjCro | 1:11:13 | 4273 | 71.2 | deep / high effort | 3.85% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[73].durationSeconds | ADAPT |
| 75 | HzynQENHG7Q | 54:24 | 3264 | 54.4 | deep / high effort | 2.94% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[74].durationSeconds | ADAPT |
| 76 | lKDsCGPaPx0 | 1:07:42 | 4062 | 67.7 | deep / high effort | 3.66% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[75].durationSeconds | ADAPT |
| 77 | X5Ukd7DrblU | 1:14:06 | 4446 | 74.1 | deep / high effort | 4.00% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[76].durationSeconds | ADAPT |
| 78 | S0lX1mf-fCk | 1:07:10 | 4030 | 67.2 | deep / high effort | 3.63% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[77].durationSeconds | ADAPT |
| 79 | CgeW_YbriB8 | 1:10:43 | 4243 | 70.7 | deep / high effort | 3.82% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[78].durationSeconds | ADAPT |
| 80 | Ht38U8V3RPA | 1:02:27 | 3747 | 62.5 | deep / high effort | 3.37% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[79].durationSeconds | ADAPT |
| 81 | 76eHUzU13Fc | 1:08:19 | 4099 | 68.3 | deep / high effort | 3.69% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[80].durationSeconds | ADOPT |
| 82 | wUhqLOYC0G0 | 1:17:12 | 4632 | 77.2 | deep / high effort | 4.17% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[81].durationSeconds | ADAPT |
| 83 | NhAQU-7u-gg | 1:14:03 | 4443 | 74.0 | deep / high effort | 4.00% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[82].durationSeconds | ADAPT |
| 84 | V4jAaLjOGt0 | 1:19:06 | 4746 | 79.1 | deep / high effort | 4.27% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[83].durationSeconds | ADAPT |
| 85 | pRVE0ZM2nRk | 1:13:23 | 4403 | 73.4 | deep / high effort | 3.96% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[84].durationSeconds | ADAPT |
| 86 | NDkf2vzfxOA | 1:23:25 | 5005 | 83.4 | deep / high effort | 4.51% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[85].durationSeconds | ADAPT |
| 87 | rZPRjLMWOao | 1:35:00 | 5700 | 95.0 | seminar / very high effort | 5.25% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[86].durationSeconds | ADOPT |
| 88 | 3J9lqpMjA2I | 1:34:29 | 5669 | 94.5 | seminar / very high effort | 5.23% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[87].durationSeconds | ADAPT |
| 89 | UqY1tF3zxjc | 1:35:14 | 5714 | 95.2 | seminar / very high effort | 5.27% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[88].durationSeconds | ADAPT |
| 90 | 5BHizc7BPyE | 1:37:03 | 5823 | 97.0 | seminar / very high effort | 5.37% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[89].durationSeconds | ADAPT |
| 91 | buBGyECx69c | 1:36:15 | 5775 | 96.3 | seminar / very high effort | 5.32% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[90].durationSeconds | ADAPT |
| 92 | WK3FuD7f9g8 | 1:36:10 | 5770 | 96.2 | seminar / very high effort | 5.32% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[91].durationSeconds | ADAPT |
| 93 | 2LiHI9hGa7c | 1:35:34 | 5734 | 95.6 | seminar / very high effort | 5.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[92].durationSeconds | ADOPT |
| 94 | 4hMkMpfKJkA | 1:34:39 | 5679 | 94.7 | seminar / very high effort | 5.23% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[93].durationSeconds | ADOPT |
| 95 | n5zwre0phXI | 1:35:53 | 5753 | 95.9 | seminar / very high effort | 5.30% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[94].durationSeconds | ADAPT |
| 96 | OTJlPJiTqRo | 1:34:37 | 5677 | 94.6 | seminar / very high effort | 5.23% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[95].durationSeconds | ADAPT |
| 97 | fYfX9IGUiVw | 1:34:16 | 5656 | 94.3 | seminar / very high effort | 5.21% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[96].durationSeconds | ADAPT |
| 98 | wHpB44jtS4g | 1:37:40 | 5860 | 97.7 | seminar / very high effort | 5.40% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[97].durationSeconds | ADAPT |
| 99 | InctqJZwCdo | 1:35:17 | 5717 | 95.3 | seminar / very high effort | 5.27% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[98].durationSeconds | ADAPT |
| 100 | 9KX2wvAgVSo | 1:35:40 | 5740 | 95.7 | seminar / very high effort | 5.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[99].durationSeconds | ADAPT |
| 101 | uNQGP0yupn0 | 1:35:04 | 5704 | 95.1 | seminar / very high effort | 5.26% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[100].durationSeconds | ADAPT |
| 102 | WlYUt9wgi38 | 1:37:32 | 5852 | 97.5 | seminar / very high effort | 5.39% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[101].durationSeconds | ADOPT |
| 103 | sGuGBkH79iI | 1:35:12 | 5712 | 95.2 | seminar / very high effort | 5.27% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[102].durationSeconds | ADAPT |
| 104 | M-do5QhglGU | 1:33:46 | 5626 | 93.8 | seminar / very high effort | 5.19% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[103].durationSeconds | ADAPT |
| 105 | hXoKhQzmlko | 1:28:45 | 5325 | 88.8 | deep / high effort | 4.91% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[104].durationSeconds | BEAT |
| 106 | Azyizl9w2xo | 6:47 | 407 | 6.8 | micro / low effort | 1.52% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[105].durationSeconds | ADOPT |
| 107 | wLzIhhLQlqk | 6:00 | 360 | 6.0 | micro / low effort | 1.34% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[106].durationSeconds | ADOPT |
| 108 | AmW7s7qd4mo | 5:01 | 301 | 5.0 | micro / low effort | 1.12% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[107].durationSeconds | ADOPT |
| 109 | p8exeStSUMs | 5:04 | 304 | 5.1 | micro / low effort | 1.13% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[108].durationSeconds | ADOPT |
| 110 | MOOSjYWdjYU | 5:06 | 306 | 5.1 | micro / low effort | 1.14% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[109].durationSeconds | ADOPT |
| 111 | XwEUQp7iV8c | 3:42 | 222 | 3.7 | micro / low effort | 0.83% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[110].durationSeconds | ADOPT |
| 112 | VNRmsACNSaY | 4:00 | 240 | 4.0 | micro / low effort | 0.89% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[111].durationSeconds | ADOPT |
| 113 | SKtR7NVxYFA | 5:10 | 310 | 5.2 | micro / low effort | 1.16% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[112].durationSeconds | ADOPT |
| 114 | -raiKzCpAjI | 4:38 | 278 | 4.6 | micro / low effort | 1.04% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[113].durationSeconds | ADOPT |
| 115 | dQ5OhyAwXVg | 6:52 | 412 | 6.9 | micro / low effort | 1.54% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[114].durationSeconds | ADOPT |
| 116 | MtrcTjJfWSY | 5:51 | 351 | 5.8 | micro / low effort | 1.31% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[115].durationSeconds | ADAPT |
| 117 | -OTP2O-UHhI | 4:31 | 271 | 4.5 | micro / low effort | 1.01% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[116].durationSeconds | ADAPT |
| 118 | mnz22bmvR_k | 4:42 | 282 | 4.7 | micro / low effort | 1.05% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[117].durationSeconds | ADAPT |
| 119 | X-e8UPA6Ps0 | 5:30 | 330 | 5.5 | micro / low effort | 1.23% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[118].durationSeconds | ADAPT |
| 120 | QnEPCfwek98 | 6:27 | 387 | 6.5 | micro / low effort | 1.44% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[119].durationSeconds | ADAPT |
| 121 | ofGRixU8YrE | 11:23 | 683 | 11.4 | single-sitting / medium effort | 2.55% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[120].durationSeconds | ADAPT |
| 122 | wn94ENxEsxk | 10:14 | 614 | 10.2 | single-sitting / medium effort | 2.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[121].durationSeconds | ADAPT |
| 123 | 1LCmOHod1b4 | 13:12 | 792 | 13.2 | single-sitting / medium effort | 2.95% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[122].durationSeconds | ADAPT |
| 124 | DCdfHKY5p8I | 3:55 | 235 | 3.9 | micro / low effort | 0.88% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[123].durationSeconds | ADAPT |
| 125 | Ojouctb4uzw | 5:06 | 306 | 5.1 | micro / low effort | 1.14% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[124].durationSeconds | ADAPT |
| 126 | _DisPAaBZqI | 10:15 | 615 | 10.3 | single-sitting / medium effort | 2.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[125].durationSeconds | ADAPT |
| 127 | zwIOj2jWudk | 3:22 | 202 | 3.4 | micro / low effort | 0.75% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[126].durationSeconds | ADAPT |
| 128 | ZXnuMY-C1so | 5:46 | 346 | 5.8 | micro / low effort | 1.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[127].durationSeconds | ADAPT |
| 129 | fmZRT5yC7Wc | 6:35 | 395 | 6.6 | micro / low effort | 1.47% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[128].durationSeconds | ADAPT |
| 130 | YVEFS_aJznk | 8:28 | 508 | 8.5 | micro / low effort | 1.89% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[129].durationSeconds | ADAPT |
| 131 | Ui87uiV2PTY | 8:21 | 501 | 8.3 | micro / low effort | 1.87% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[130].durationSeconds | ADAPT |
| 132 | BNvmfIhgBoo | 6:37 | 397 | 6.6 | micro / low effort | 1.48% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[131].durationSeconds | ADAPT |
| 133 | z6PQGVcKXrk | 10:01 | 601 | 10.0 | single-sitting / medium effort | 2.24% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[132].durationSeconds | ADAPT |
| 134 | R1FfoED7OGo | 4:25 | 265 | 4.4 | micro / low effort | 0.99% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[133].durationSeconds | ADAPT |
| 135 | pOhEVBTBwm0 | 5:05 | 305 | 5.1 | micro / low effort | 1.14% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[134].durationSeconds | ADOPT |
| 136 | RSA7bQImkM8 | 4:15 | 255 | 4.3 | micro / low effort | 0.95% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[135].durationSeconds | ADOPT |
| 137 | QkV_5lNF1Lw | 6:24 | 384 | 6.4 | micro / low effort | 1.43% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[136].durationSeconds | ADAPT |
| 138 | snrmXBH03LU | 3:28 | 208 | 3.5 | micro / low effort | 0.78% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[137].durationSeconds | ADAPT |
| 139 | wmMEbrGq_nU | 5:27 | 327 | 5.5 | micro / low effort | 1.22% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[138].durationSeconds | ADOPT |
| 140 | iKJiRLu8FKA | 3:04 | 184 | 3.1 | micro / low effort | 0.69% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[139].durationSeconds | ADOPT |
| 141 | klorWr04oQg | 9:02 | 542 | 9.0 | micro / low effort | 2.02% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[140].durationSeconds | ADOPT |
| 142 | -L7FCspdGGY | 4:53 | 293 | 4.9 | micro / low effort | 1.09% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[141].durationSeconds | ADAPT |
| 143 | odAqkr-meG8 | 6:03 | 363 | 6.0 | micro / low effort | 1.35% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[142].durationSeconds | ADAPT |
| 144 | nEb0BCNbbCw | 6:09 | 369 | 6.2 | micro / low effort | 1.38% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[143].durationSeconds | ADAPT |
| 145 | yrdwsDxINps | 4:21 | 261 | 4.3 | micro / low effort | 0.97% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[144].durationSeconds | ADOPT |
| 146 | zbD12lQ4L-c | 6:21 | 381 | 6.3 | micro / low effort | 1.42% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[145].durationSeconds | ADAPT |
| 147 | 5dz1JGMqn0U | 4:39 | 279 | 4.7 | micro / low effort | 1.04% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[146].durationSeconds | ADAPT |
| 148 | aEOfsRKTlv0 | 5:56 | 356 | 5.9 | micro / low effort | 1.33% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[147].durationSeconds | ADAPT |
| 149 | eJqJFk7Gp8k | 4:00 | 240 | 4.0 | micro / low effort | 0.89% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[148].durationSeconds | ADAPT |
| 150 | LByuGEoGPzU | 8:27 | 507 | 8.4 | micro / low effort | 1.89% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[149].durationSeconds | ADOPT |
| 151 | aiJTAqu4gxs | 7:34 | 454 | 7.6 | micro / low effort | 1.69% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[150].durationSeconds | ADAPT |
| 152 | SYwYrHKbNG8 | 3:49 | 229 | 3.8 | micro / low effort | 0.85% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[151].durationSeconds | ADAPT |
| 153 | Lr5WfwUyu0o | 7:45 | 465 | 7.8 | micro / low effort | 1.73% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[152].durationSeconds | ADAPT |
| 154 | ZDTJaYKHoLg | 5:21 | 321 | 5.3 | micro / low effort | 1.20% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[153].durationSeconds | ADAPT |
| 155 | dFfY8L75T0Q | 6:16 | 376 | 6.3 | micro / low effort | 1.40% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[154].durationSeconds | ADAPT |
| 156 | MbiwvA_pvFE | 4:55 | 295 | 4.9 | micro / low effort | 1.10% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[155].durationSeconds | ADAPT |
| 157 | mo8OPP5FCTg | 13:36 | 816 | 13.6 | single-sitting / medium effort | 3.04% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[156].durationSeconds | ADAPT |
| 158 | cc3vjDHWYx8 | 9:35 | 575 | 9.6 | micro / low effort | 2.14% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[157].durationSeconds | ADAPT |
| 159 | D_XLu653GOo | 9:42 | 582 | 9.7 | micro / low effort | 2.17% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[158].durationSeconds | ADAPT |
| 160 | U6nNfCMADTM | 5:34 | 334 | 5.6 | micro / low effort | 1.24% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[159].durationSeconds | ADAPT |
| 161 | Atn7NMgaRbw | 6:02 | 362 | 6.0 | micro / low effort | 1.35% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[160].durationSeconds | ADAPT |
| 162 | W-TadPbi--A | 5:45 | 345 | 5.8 | micro / low effort | 1.29% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[161].durationSeconds | ADAPT |
| 163 | 45o1d_k76S0 | 5:53 | 353 | 5.9 | micro / low effort | 1.32% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[162].durationSeconds | ADAPT |
| 164 | BUgTJ7IXNnY | 6:06 | 366 | 6.1 | micro / low effort | 1.36% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[163].durationSeconds | ADAPT |
| 165 | QyR4TIbEJjo | 5:18 | 318 | 5.3 | micro / low effort | 1.19% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[164].durationSeconds | ADAPT |
| 166 | E2W90VyhfMw | 4:48 | 288 | 4.8 | micro / low effort | 1.07% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[165].durationSeconds | ADAPT |
| 167 | vuApQk27Jus | 6:41 | 401 | 6.7 | micro / low effort | 1.49% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[166].durationSeconds | ADAPT |
| 168 | GzDvynMxMFg | 8:29 | 509 | 8.5 | micro / low effort | 1.90% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[167].durationSeconds | ADAPT |
| 169 | 7FMTEmyyXHY | 6:45 | 405 | 6.8 | micro / low effort | 1.51% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[168].durationSeconds | ADAPT |
| 170 | SI8GrBH47Oo | 6:07 | 367 | 6.1 | micro / low effort | 1.37% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[169].durationSeconds | ADAPT |
| 171 | D8OmES6dHJM | 3:07 | 187 | 3.1 | micro / low effort | 0.70% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[170].durationSeconds | ADAPT |
| 172 | 5YxEBD2jRXI | 5:09 | 309 | 5.2 | micro / low effort | 1.15% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[171].durationSeconds | ADAPT |
| 173 | 0FQUJiAg5R8 | 3:31 | 211 | 3.5 | micro / low effort | 0.79% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[172].durationSeconds | ADAPT |
| 174 | lhBo6uidRJQ | 3:15 | 195 | 3.3 | micro / low effort | 0.73% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[173].durationSeconds | ADAPT |
| 175 | 8VajmNIHEI4 | 5:35 | 335 | 5.6 | micro / low effort | 1.25% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[174].durationSeconds | ADAPT |
| 176 | 6BFrbitNQto | 4:08 | 248 | 4.1 | micro / low effort | 0.92% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[175].durationSeconds | ADAPT |
| 177 | tFS0qiimHPY | 7:48 | 468 | 7.8 | micro / low effort | 1.74% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[176].durationSeconds | ADAPT |
| 178 | _4lNvHjBxlY | 4:05 | 245 | 4.1 | micro / low effort | 0.91% | SEEN seconds / INFER effort | docs/research/playlists/dev-infrastructure.json#links[177].durationSeconds | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 durationSeconds integers; six per-playlist video arrays summing to 178.

### Recovered Graph (Synthesised)

Effort bands and per-playlist share percentages are INFERRED from seconds; they are planning aids, not measured effort.

### Limitations

Watch effort is not effort to implement the subject matter (LIMITATION).

### Unknowns

Actual study time per learner and implementation cost — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

AVOID items still carry cost rows for inventory completeness; BEAT items are candidates for internal replacement artefacts.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 cost rows; six playlist totals reconcile to 380852 seconds.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `12-cost.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Use extended-format share to scope the INFERRED chunking hypothesis in `18-optimisation-log.md`.

