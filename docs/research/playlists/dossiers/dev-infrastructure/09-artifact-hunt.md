# 09-artifact-hunt — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-09 code/artifact hunter (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | code, repos, diagrams, graphs mentioned in titles/thumbnails |

## Six-field record

- **Purpose**: Identify named systems in titles and mark repository/diagram artefacts as UNKNOWN.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].title`) + thumbnail index file list
- **Outputs**: `09-artifact-hunt.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-09 code/artifact hunter).
- **Evidence class**: INFERRED title-derived names; UNKNOWN code/repo/diagram artefacts
- **Cross-reference**: `02-title-semantics.md`, `05-thumbnail-evidence.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "code, repos, diagrams, graphs mentioned in titles/thumbnails", and one improvement dimension, "allow-list entity detection prevents fabricated repository names".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `09-artifact-hunt.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `09-artifact-hunt.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — allow-list entity detection prevents fabricated repository names.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Item-level artifact hunt (178 rows)

A named system in a title is not evidence of code shown in the video.

| videoId | Named artefact in title | Class | Code/repo link | Overall class | Citation | Filter |
|---|---|---|---|---|---|---|
| UEAMfLPZZhE | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[0].title | ADOPT |
| 1F3DEq8ML1U | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[1].title | ADOPT |
| S2osKiqQG9s | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[2].title | ADAPT |
| MDuWnzVnfpI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[3].title | ADOPT |
| LoGx_ldRBU0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[4].title | ADAPT |
| y8f7ZG_UnGI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[5].title | ADOPT |
| 43TDfUNsM3E | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[6].title | ADOPT |
| FQ_2N3AQu0M | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[7].title | ADAPT |
| mAyW-4LeXZo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[8].title | ADAPT |
| OKHIdpOAxto | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[9].title | ADAPT |
| x-D8iFU1d-o | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[10].title | ADAPT |
| A8oamrHf_cQ | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[11].title | ADOPT |
| 77qpCahU3fo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[12].title | ADOPT |
| mBUCF1WGI_I | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[13].title | ADAPT |
| uNxl3BFcKSA | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[14].title | ADAPT |
| mlWOQuO55PE | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[15].title | ADAPT |
| rN6ma561tak | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[16].title | ADAPT |
| uXEYuDwm7e4 | Raft | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[17].title | ADAPT |
| -_rdWB9hN1c | Two-phase commit | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[18].title | ADAPT |
| noUNH3jDLC0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[19].title | ADAPT |
| 9uCP3qHNbWw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[20].title | ADAPT |
| OqqliwwG0SM | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[21].title | ADOPT |
| oeycOVX70aE | Spanner | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[22].title | ADAPT |
| cQP8WApzIQQ | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[23].title | ADOPT |
| gA4YXUJX7t8 | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[24].title | ADAPT |
| EpIgvowZr00 | GFS | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[25].title | ADAPT |
| M_teob23ZzY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[26].title | ADAPT |
| UzzcUS2OHqo | Raft | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[27].title | ADAPT |
| 64Zp3tzNbpE | Raft | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[28].title | ADAPT |
| 4r8Mz3MMivY | Raft | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[29].title | ADAPT |
| pbmyrNjzdDk | Zookeeper | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[30].title | ADOPT |
| IXHzbCuADt0 | CRAQ | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[31].title | ADAPT |
| jJSh54J1s5o | Aurora | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[32].title | ADAPT |
| -pKNCjUhPjQ | Frangipani | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[33].title | ADAPT |
| aDp99WDIM_4 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[34].title | ADAPT |
| 4eW5SWBi7vs | Spanner | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[35].title | ADAPT |
| Cw6Nj2evjSs | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[36].title | ADAPT |
| mzIoSW-cInA | Spark | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[37].title | ADAPT |
| Myp8z0ybdzM | Memcached | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[38].title | ADAPT |
| fR_NB714EAI | COPS | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[39].title | ADAPT |
| UKdLJ7-0iFM | Certificate Transparency | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[40].title | ADAPT |
| K_euhRou98Y | Bitcoin | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[41].title | AVOID |
| XvXK_vZ0BNw | Blockstack | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[42].title | AVOID |
| 7VbL89mKK3M | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[43].title | ADOPT |
| pMQzLVK39Kk | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[44].title | ADOPT |
| BkSdD5VtyRM | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[45].title | ADOPT |
| C8nLSLs0fNw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[46].title | ADOPT |
| MnYlwjuGcg8 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[47].title | ADOPT |
| _e4wNoTV3Gw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[48].title | ADAPT |
| LKpIirL8f-I | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[49].title | ADOPT |
| QyKK8lcpzVQ | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[50].title | BEAT |
| SRsK-ZXTeZ0 | Paxos | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[51].title | ADAPT |
| GX4595KeZyc | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[52].title | ADAPT |
| LFZDpF_A-BE | Blockchain | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[53].title | AVOID |
| Jp7T9qtuRIE | Blockchain | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[54].title | AVOID |
| f1ZJPEKeTEY | Bitcoin, Blockchain | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[55].title | AVOID |
| MVPkHPEsC4Y | Bitcoin | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[56].title | AVOID |
| W6qURtqrldc | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[57].title | ADOPT |
| k-Yaq8AHlFA | CAP | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[58].title | ADAPT |
| X0SAqsO1RxQ | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[59].title | AVOID |
| Fm8iUFM2iWU | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[60].title | ADAPT |
| 0JGDh2YzycI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[61].title | ADOPT |
| vXUi06sBMTU | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[62].title | ADOPT |
| 57WmZRV_m6o | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[63].title | ADAPT |
| cz5Oon-WQBw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[64].title | ADOPT |
| JmxuYJRz_dM | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[65].title | ADAPT |
| IINPnOsDzg0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[66].title | ADAPT |
| Wq5nnU6GBzI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[67].title | ADOPT |
| VfErW42Tt_Q | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[68].title | ADAPT |
| LTWZlOSAYzk | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[69].title | ADAPT |
| IYj_9Kb0azw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[70].title | ADAPT |
| eG0wE_M94JM | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[71].title | ADAPT |
| u0yYjN0OBmA | Logical Clocks | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[72].title | ADAPT |
| U1vAEUHjCro | Vector Clocks | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[73].title | ADAPT |
| HzynQENHG7Q | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[74].title | ADAPT |
| lKDsCGPaPx0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[75].title | ADAPT |
| X5Ukd7DrblU | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[76].title | ADAPT |
| S0lX1mf-fCk | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[77].title | ADAPT |
| CgeW_YbriB8 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[78].title | ADAPT |
| Ht38U8V3RPA | Raft, Paxos | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[79].title | ADAPT |
| 76eHUzU13Fc | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[80].title | ADOPT |
| wUhqLOYC0G0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[81].title | ADAPT |
| NhAQU-7u-gg | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[82].title | ADAPT |
| V4jAaLjOGt0 | HDFS, GFS | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[83].title | ADAPT |
| pRVE0ZM2nRk | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[84].title | ADAPT |
| NDkf2vzfxOA | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[85].title | ADAPT |
| rZPRjLMWOao | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[86].title | ADOPT |
| 3J9lqpMjA2I | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[87].title | ADAPT |
| UqY1tF3zxjc | Vector Clocks, Lamport clocks, Lamport | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[88].title | ADAPT |
| 5BHizc7BPyE | Vector Clocks | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[89].title | ADAPT |
| buBGyECx69c | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[90].title | ADAPT |
| WK3FuD7f9g8 | Chandy-Lamport, Lamport | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[91].title | ADAPT |
| 2LiHI9hGa7c | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[92].title | ADOPT |
| 4hMkMpfKJkA | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[93].title | ADOPT |
| n5zwre0phXI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[94].title | ADAPT |
| OTJlPJiTqRo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[95].title | ADAPT |
| fYfX9IGUiVw | Paxos | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[96].title | ADAPT |
| wHpB44jtS4g | Paxos | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[97].title | ADAPT |
| InctqJZwCdo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[98].title | ADAPT |
| 9KX2wvAgVSo | Dynamo, Merkle trees | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[99].title | ADAPT |
| uNQGP0yupn0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[100].title | ADAPT |
| WlYUt9wgi38 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[101].title | ADOPT |
| sGuGBkH79iI | MapReduce | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[102].title | ADAPT |
| M-do5QhglGU | MapReduce | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[103].title | ADAPT |
| hXoKhQzmlko | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[104].title | BEAT |
| Azyizl9w2xo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[105].title | ADOPT |
| wLzIhhLQlqk | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[106].title | ADOPT |
| AmW7s7qd4mo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[107].title | ADOPT |
| p8exeStSUMs | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[108].title | ADOPT |
| MOOSjYWdjYU | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[109].title | ADOPT |
| XwEUQp7iV8c | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[110].title | ADOPT |
| VNRmsACNSaY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[111].title | ADOPT |
| SKtR7NVxYFA | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[112].title | ADOPT |
| -raiKzCpAjI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[113].title | ADOPT |
| dQ5OhyAwXVg | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[114].title | ADOPT |
| MtrcTjJfWSY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[115].title | ADAPT |
| -OTP2O-UHhI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[116].title | ADAPT |
| mnz22bmvR_k | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[117].title | ADAPT |
| X-e8UPA6Ps0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[118].title | ADAPT |
| QnEPCfwek98 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[119].title | ADAPT |
| ofGRixU8YrE | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[120].title | ADAPT |
| wn94ENxEsxk | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[121].title | ADAPT |
| 1LCmOHod1b4 | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[122].title | ADAPT |
| DCdfHKY5p8I | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[123].title | ADAPT |
| Ojouctb4uzw | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[124].title | ADAPT |
| _DisPAaBZqI | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[125].title | ADAPT |
| zwIOj2jWudk | RPC | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[126].title | ADAPT |
| ZXnuMY-C1so | RMI | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[127].title | ADAPT |
| fmZRT5yC7Wc | RMI | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[128].title | ADAPT |
| YVEFS_aJznk | RMI | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[129].title | ADAPT |
| Ui87uiV2PTY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[130].title | ADAPT |
| BNvmfIhgBoo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[131].title | ADAPT |
| z6PQGVcKXrk | Bully Algorithm | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[132].title | ADAPT |
| R1FfoED7OGo | Bully Algorithm | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[133].title | ADAPT |
| pOhEVBTBwm0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[134].title | ADOPT |
| RSA7bQImkM8 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[135].title | ADOPT |
| QkV_5lNF1Lw | MPI | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[136].title | ADAPT |
| snrmXBH03LU | MPI | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[137].title | ADAPT |
| wmMEbrGq_nU | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[138].title | ADOPT |
| iKJiRLu8FKA | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[139].title | ADOPT |
| klorWr04oQg | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[140].title | ADOPT |
| -L7FCspdGGY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[141].title | ADAPT |
| odAqkr-meG8 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[142].title | ADAPT |
| nEb0BCNbbCw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[143].title | ADAPT |
| yrdwsDxINps | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[144].title | ADOPT |
| zbD12lQ4L-c | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[145].title | ADAPT |
| 5dz1JGMqn0U | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[146].title | ADAPT |
| aEOfsRKTlv0 | CORBA | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[147].title | ADAPT |
| eJqJFk7Gp8k | CORBA | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[148].title | ADAPT |
| LByuGEoGPzU | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[149].title | ADOPT |
| aiJTAqu4gxs | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[150].title | ADAPT |
| SYwYrHKbNG8 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[151].title | ADAPT |
| Lr5WfwUyu0o | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[152].title | ADAPT |
| ZDTJaYKHoLg | Christian | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[153].title | ADAPT |
| dFfY8L75T0Q | Berkeley | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[154].title | ADAPT |
| MbiwvA_pvFE | Logical Clocks | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[155].title | ADAPT |
| mo8OPP5FCTg | Lamport | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[156].title | ADAPT |
| cc3vjDHWYx8 | Lamport | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[157].title | ADAPT |
| D_XLu653GOo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[158].title | ADAPT |
| U6nNfCMADTM | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[159].title | ADAPT |
| Atn7NMgaRbw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[160].title | ADAPT |
| W-TadPbi--A | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[161].title | ADAPT |
| 45o1d_k76S0 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[162].title | ADAPT |
| BUgTJ7IXNnY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[163].title | ADAPT |
| QyR4TIbEJjo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[164].title | ADAPT |
| E2W90VyhfMw | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[165].title | ADAPT |
| vuApQk27Jus | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[166].title | ADAPT |
| GzDvynMxMFg | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[167].title | ADAPT |
| 7FMTEmyyXHY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[168].title | ADAPT |
| SI8GrBH47Oo | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[169].title | ADAPT |
| D8OmES6dHJM | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[170].title | ADAPT |
| 5YxEBD2jRXI | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[171].title | ADAPT |
| 0FQUJiAg5R8 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[172].title | ADAPT |
| lhBo6uidRJQ | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[173].title | ADAPT |
| 8VajmNIHEI4 | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[174].title | ADAPT |
| 6BFrbitNQto | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[175].title | ADAPT |
| tFS0qiimHPY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[176].title | ADAPT |
| _4lNvHjBxlY | (none in title) | INFERRED from title string | UNKNOWN — search authenticated repo/diagram index | INFERRED name / UNKNOWN repo | docs/research/playlists/dev-infrastructure.json#links[177].title | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 title strings; 178 cited thumbnail file paths.

### Recovered Graph (Synthesised)

Known systems detected by allow-list include Raft, Paxos, Spanner, GFS, HDFS, MapReduce, Spark, Bitcoin, Zookeeper, Aurora, Dynamo, CORBA, RPC/RMI and Lamport clocks; all INFERRED.

### Limitations

Thumbnail visual content is not described, so diagrams in thumbnails cannot be claimed (LIMITATION).

### Unknowns

Repository URLs, code snippets and diagrams in any video — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Detected artefacts feed INFERRED hypotheses only; no artefact is treated as present in the programme.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 artifact-hunt rows with explicit UNKNOWN repository field.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `09-artifact-hunt.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Route named artefacts to RND-11/16 only as hypothesis seeds.

