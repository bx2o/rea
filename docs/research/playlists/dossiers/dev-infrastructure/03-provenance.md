# 03-provenance — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-03 channel & provenance analyst (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | channel, channel URL, authority signals |

## Six-field record

- **Purpose**: Record publisher provenance for each link without upgrading subscriber tokens into verified authority.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].channel`, `links[*].channelUrl`)
- **Outputs**: `03-provenance.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-03 channel & provenance analyst).
- **Evidence class**: SEEN literal channel/channelUrl; INFERRED authority signal; UNKNOWN where channelUrl absent
- **Cross-reference**: `14-data-quality.md`, `19-contradictions.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "channel, channel URL, authority signals", and one improvement dimension, "separate literal channel token from inferred authority signal".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `03-provenance.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `03-provenance.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — separate literal channel token from inferred authority signal.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Item-level provenance (178 rows)

| # | videoId | Channel (verbatim) | Channel URL | Authority signal | Class | Citation | Filter |
|---|---|---|---|---|---|---|---|
| 1 | UEAMfLPZZhE | 393K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[0].channel | ADOPT |
| 2 | 1F3DEq8ML1U | 100K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[1].channel | ADOPT |
| 3 | S2osKiqQG9s | 145K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[2].channel | ADAPT |
| 4 | MDuWnzVnfpI | 78K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[3].channel | ADOPT |
| 5 | LoGx_ldRBU0 | 94K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[4].channel | ADAPT |
| 6 | y8f7ZG_UnGI | 73K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[5].channel | ADOPT |
| 7 | 43TDfUNsM3E | 57K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[6].channel | ADOPT |
| 8 | FQ_2N3AQu0M | 57K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[7].channel | ADAPT |
| 9 | mAyW-4LeXZo | 63K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[8].channel | ADAPT |
| 10 | OKHIdpOAxto | 58K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[9].channel | ADAPT |
| 11 | x-D8iFU1d-o | 122K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[10].channel | ADAPT |
| 12 | A8oamrHf_cQ | 71K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[11].channel | ADOPT |
| 13 | 77qpCahU3fo | 58K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[12].channel | ADOPT |
| 14 | mBUCF1WGI_I | 64K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[13].channel | ADAPT |
| 15 | uNxl3BFcKSA | 53K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[14].channel | ADAPT |
| 16 | mlWOQuO55PE | 42K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[15].channel | ADAPT |
| 17 | rN6ma561tak | 54K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[16].channel | ADAPT |
| 18 | uXEYuDwm7e4 | 53K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[17].channel | ADAPT |
| 19 | -_rdWB9hN1c | 88K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[18].channel | ADAPT |
| 20 | noUNH3jDLC0 | 53K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[19].channel | ADAPT |
| 21 | 9uCP3qHNbWw | 37K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[20].channel | ADAPT |
| 22 | OqqliwwG0SM | 29K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[21].channel | ADOPT |
| 23 | oeycOVX70aE | 49K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[22].channel | ADAPT |
| 24 | cQP8WApzIQQ | 945K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[23].channel | ADOPT |
| 25 | gA4YXUJX7t8 | 287K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[24].channel | ADAPT |
| 26 | EpIgvowZr00 | 196K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[25].channel | ADAPT |
| 27 | M_teob23ZzY | 98K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[26].channel | ADAPT |
| 28 | UzzcUS2OHqo | 81K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[27].channel | ADAPT |
| 29 | 64Zp3tzNbpE | 94K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[28].channel | ADAPT |
| 30 | 4r8Mz3MMivY | 45K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[29].channel | ADAPT |
| 31 | pbmyrNjzdDk | 81K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[30].channel | ADOPT |
| 32 | IXHzbCuADt0 | 38K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[31].channel | ADAPT |
| 33 | jJSh54J1s5o | 42K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[32].channel | ADAPT |
| 34 | -pKNCjUhPjQ | 35K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[33].channel | ADAPT |
| 35 | aDp99WDIM_4 | 60K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[34].channel | ADAPT |
| 36 | 4eW5SWBi7vs | 40K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[35].channel | ADAPT |
| 37 | Cw6Nj2evjSs | 24K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[36].channel | ADAPT |
| 38 | mzIoSW-cInA | 30K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[37].channel | ADAPT |
| 39 | Myp8z0ybdzM | 35K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[38].channel | ADAPT |
| 40 | fR_NB714EAI | 19K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[39].channel | ADAPT |
| 41 | UKdLJ7-0iFM | 17K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[40].channel | ADAPT |
| 42 | K_euhRou98Y | 24K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[41].channel | AVOID |
| 43 | XvXK_vZ0BNw | 22K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[42].channel | AVOID |
| 44 | 7VbL89mKK3M | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[43].channel | ADOPT |
| 45 | pMQzLVK39Kk | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[44].channel | ADOPT |
| 46 | BkSdD5VtyRM | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[45].channel | ADOPT |
| 47 | C8nLSLs0fNw | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[46].channel | ADOPT |
| 48 | MnYlwjuGcg8 | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[47].channel | ADOPT |
| 49 | _e4wNoTV3Gw | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[48].channel | ADAPT |
| 50 | LKpIirL8f-I | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[49].channel | ADOPT |
| 51 | QyKK8lcpzVQ | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[50].channel | BEAT |
| 52 | SRsK-ZXTeZ0 | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[51].channel | ADAPT |
| 53 | GX4595KeZyc | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[52].channel | ADAPT |
| 54 | LFZDpF_A-BE | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[53].channel | AVOID |
| 55 | Jp7T9qtuRIE | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[54].channel | AVOID |
| 56 | f1ZJPEKeTEY | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[55].channel | AVOID |
| 57 | MVPkHPEsC4Y | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[56].channel | AVOID |
| 58 | W6qURtqrldc | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[57].channel | ADOPT |
| 59 | k-Yaq8AHlFA | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[58].channel | ADAPT |
| 60 | X0SAqsO1RxQ | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[59].channel | AVOID |
| 61 | Fm8iUFM2iWU | Distributed Systems Course | https://www.youtube.com/@DistributedSystems | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[60].channel | ADAPT |
| 62 | 0JGDh2YzycI | 7.7K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[61].channel | ADOPT |
| 63 | vXUi06sBMTU | 2.1K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[62].channel | ADOPT |
| 64 | 57WmZRV_m6o | 1.4K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[63].channel | ADAPT |
| 65 | cz5Oon-WQBw | 1K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[64].channel | ADOPT |
| 66 | JmxuYJRz_dM | 1K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[65].channel | ADAPT |
| 67 | IINPnOsDzg0 | 831 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[66].channel | ADAPT |
| 68 | Wq5nnU6GBzI | 496 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[67].channel | ADOPT |
| 69 | VfErW42Tt_Q | 784 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[68].channel | ADAPT |
| 70 | LTWZlOSAYzk | 522 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[69].channel | ADAPT |
| 71 | IYj_9Kb0azw | 459 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[70].channel | ADAPT |
| 72 | eG0wE_M94JM | 535 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[71].channel | ADAPT |
| 73 | u0yYjN0OBmA | 769 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[72].channel | ADAPT |
| 74 | U1vAEUHjCro | 627 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[73].channel | ADAPT |
| 75 | HzynQENHG7Q | 539 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[74].channel | ADAPT |
| 76 | lKDsCGPaPx0 | 560 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[75].channel | ADAPT |
| 77 | X5Ukd7DrblU | 553 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[76].channel | ADAPT |
| 78 | S0lX1mf-fCk | 524 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[77].channel | ADAPT |
| 79 | CgeW_YbriB8 | 513 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[78].channel | ADAPT |
| 80 | Ht38U8V3RPA | 505 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[79].channel | ADAPT |
| 81 | 76eHUzU13Fc | 461 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[80].channel | ADOPT |
| 82 | wUhqLOYC0G0 | 385 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[81].channel | ADAPT |
| 83 | NhAQU-7u-gg | 405 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[82].channel | ADAPT |
| 84 | V4jAaLjOGt0 | 341 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[83].channel | ADAPT |
| 85 | pRVE0ZM2nRk | 310 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[84].channel | ADAPT |
| 86 | NDkf2vzfxOA | 394 | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[85].channel | ADAPT |
| 87 | rZPRjLMWOao | 40K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[86].channel | ADOPT |
| 88 | 3J9lqpMjA2I | 12K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[87].channel | ADAPT |
| 89 | UqY1tF3zxjc | 12K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[88].channel | ADAPT |
| 90 | 5BHizc7BPyE | 19K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[89].channel | ADAPT |
| 91 | buBGyECx69c | 9.7K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[90].channel | ADAPT |
| 92 | WK3FuD7f9g8 | 15K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[91].channel | ADAPT |
| 93 | 2LiHI9hGa7c | 5.5K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[92].channel | ADOPT |
| 94 | 4hMkMpfKJkA | 4.8K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[93].channel | ADOPT |
| 95 | n5zwre0phXI | 5.5K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[94].channel | ADAPT |
| 96 | OTJlPJiTqRo | 4.8K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[95].channel | ADAPT |
| 97 | fYfX9IGUiVw | 5.9K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[96].channel | ADAPT |
| 98 | wHpB44jtS4g | 4.3K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[97].channel | ADAPT |
| 99 | InctqJZwCdo | 3.4K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[98].channel | ADAPT |
| 100 | 9KX2wvAgVSo | 4K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[99].channel | ADAPT |
| 101 | uNQGP0yupn0 | 4.7K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[100].channel | ADAPT |
| 102 | WlYUt9wgi38 | 2K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[101].channel | ADOPT |
| 103 | sGuGBkH79iI | 3.1K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[102].channel | ADAPT |
| 104 | M-do5QhglGU | 1.9K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[103].channel | ADAPT |
| 105 | hXoKhQzmlko | 2K | (absent — UNKNOWN) | subscriber-count token (literal SEEN); authority INFERRED | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[104].channel | BEAT |
| 106 | Azyizl9w2xo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[105].channel | ADOPT |
| 107 | wLzIhhLQlqk | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[106].channel | ADOPT |
| 108 | AmW7s7qd4mo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[107].channel | ADOPT |
| 109 | p8exeStSUMs | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[108].channel | ADOPT |
| 110 | MOOSjYWdjYU | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[109].channel | ADOPT |
| 111 | XwEUQp7iV8c | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[110].channel | ADOPT |
| 112 | VNRmsACNSaY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[111].channel | ADOPT |
| 113 | SKtR7NVxYFA | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[112].channel | ADOPT |
| 114 | -raiKzCpAjI | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[113].channel | ADOPT |
| 115 | dQ5OhyAwXVg | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[114].channel | ADOPT |
| 116 | MtrcTjJfWSY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[115].channel | ADAPT |
| 117 | -OTP2O-UHhI | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[116].channel | ADAPT |
| 118 | mnz22bmvR_k | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[117].channel | ADAPT |
| 119 | X-e8UPA6Ps0 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[118].channel | ADAPT |
| 120 | QnEPCfwek98 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[119].channel | ADAPT |
| 121 | ofGRixU8YrE | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[120].channel | ADAPT |
| 122 | wn94ENxEsxk | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[121].channel | ADAPT |
| 123 | 1LCmOHod1b4 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[122].channel | ADAPT |
| 124 | DCdfHKY5p8I | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[123].channel | ADAPT |
| 125 | Ojouctb4uzw | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[124].channel | ADAPT |
| 126 | _DisPAaBZqI | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[125].channel | ADAPT |
| 127 | zwIOj2jWudk | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[126].channel | ADAPT |
| 128 | ZXnuMY-C1so | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[127].channel | ADAPT |
| 129 | fmZRT5yC7Wc | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[128].channel | ADAPT |
| 130 | YVEFS_aJznk | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[129].channel | ADAPT |
| 131 | Ui87uiV2PTY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[130].channel | ADAPT |
| 132 | BNvmfIhgBoo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[131].channel | ADAPT |
| 133 | z6PQGVcKXrk | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[132].channel | ADAPT |
| 134 | R1FfoED7OGo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[133].channel | ADAPT |
| 135 | pOhEVBTBwm0 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[134].channel | ADOPT |
| 136 | RSA7bQImkM8 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[135].channel | ADOPT |
| 137 | QkV_5lNF1Lw | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[136].channel | ADAPT |
| 138 | snrmXBH03LU | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[137].channel | ADAPT |
| 139 | wmMEbrGq_nU | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[138].channel | ADOPT |
| 140 | iKJiRLu8FKA | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[139].channel | ADOPT |
| 141 | klorWr04oQg | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[140].channel | ADOPT |
| 142 | -L7FCspdGGY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[141].channel | ADAPT |
| 143 | odAqkr-meG8 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[142].channel | ADAPT |
| 144 | nEb0BCNbbCw | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[143].channel | ADAPT |
| 145 | yrdwsDxINps | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[144].channel | ADOPT |
| 146 | zbD12lQ4L-c | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[145].channel | ADAPT |
| 147 | 5dz1JGMqn0U | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[146].channel | ADAPT |
| 148 | aEOfsRKTlv0 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[147].channel | ADAPT |
| 149 | eJqJFk7Gp8k | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[148].channel | ADAPT |
| 150 | LByuGEoGPzU | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[149].channel | ADOPT |
| 151 | aiJTAqu4gxs | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[150].channel | ADAPT |
| 152 | SYwYrHKbNG8 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[151].channel | ADAPT |
| 153 | Lr5WfwUyu0o | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[152].channel | ADAPT |
| 154 | ZDTJaYKHoLg | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[153].channel | ADAPT |
| 155 | dFfY8L75T0Q | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[154].channel | ADAPT |
| 156 | MbiwvA_pvFE | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[155].channel | ADAPT |
| 157 | mo8OPP5FCTg | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[156].channel | ADAPT |
| 158 | cc3vjDHWYx8 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[157].channel | ADAPT |
| 159 | D_XLu653GOo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[158].channel | ADAPT |
| 160 | U6nNfCMADTM | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[159].channel | ADAPT |
| 161 | Atn7NMgaRbw | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[160].channel | ADAPT |
| 162 | W-TadPbi--A | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[161].channel | ADAPT |
| 163 | 45o1d_k76S0 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[162].channel | ADAPT |
| 164 | BUgTJ7IXNnY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[163].channel | ADAPT |
| 165 | QyR4TIbEJjo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[164].channel | ADAPT |
| 166 | E2W90VyhfMw | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[165].channel | ADAPT |
| 167 | vuApQk27Jus | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[166].channel | ADAPT |
| 168 | GzDvynMxMFg | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[167].channel | ADAPT |
| 169 | 7FMTEmyyXHY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[168].channel | ADAPT |
| 170 | SI8GrBH47Oo | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[169].channel | ADAPT |
| 171 | D8OmES6dHJM | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[170].channel | ADAPT |
| 172 | 5YxEBD2jRXI | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[171].channel | ADAPT |
| 173 | 0FQUJiAg5R8 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[172].channel | ADAPT |
| 174 | lhBo6uidRJQ | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[173].channel | ADAPT |
| 175 | 8VajmNIHEI4 | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[174].channel | ADAPT |
| 176 | 6BFrbitNQto | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[175].channel | ADAPT |
| 177 | tFS0qiimHPY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[176].channel | ADAPT |
| 178 | _4lNvHjBxlY | Education 4u | https://www.youtube.com/@education4uofficial | named publisher + handle URL (SEEN) | SEEN fields / INFERRED signal | docs/research/playlists/dev-infrastructure.json#links[177].channel | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

73 distinct literal `channel` values; 91 links carry `channelUrl` (`links[*].channelUrl`).

### Recovered Graph (Synthesised)

Subscriber-count tokens such as "393K" are recorded as literals; any judgement of authority is INFERRED and must not be used as accreditation.

### Limitations

No channel identity verification, upload date or view count was harvested (LIMITATION).

### Unknowns

channelUrl for the 87 links where the field is absent — fetch channel page with an authenticated client and record it.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Named university channels and named course publishers are ADAPT/ADOPT evidence; no unqualified authority claim is made.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 provenance rows with explicit UNKNOWN resolution for missing channelUrl.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `03-provenance.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Register the channel-field semantic mix in `19-contradictions.md`.

