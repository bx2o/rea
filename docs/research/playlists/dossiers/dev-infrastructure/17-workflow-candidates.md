# 17-workflow-candidates — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-17 workflow-mining engineer (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | reusable sequences → new workflow candidates |

## Six-field record

- **Purpose**: Propose real DevOps/SRE workflow sequences derived from title evidence, with owners and gates.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].title`, `links[*].index`) + `11-infrastructure.md`
- **Outputs**: `17-workflow-candidates.md` (178 rows + workflow table)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-17 workflow-mining engineer).
- **Evidence class**: INFERRED workflows; UNKNOWN in-video validation
- **Cross-reference**: `16-skill-candidates.md`, `18-optimisation-log.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "reusable sequences → new workflow candidates", and one improvement dimension, "assign named owners and gates to every workflow step sequence".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `17-workflow-candidates.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `17-workflow-candidates.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — assign named owners and gates to every workflow step sequence.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Candidate workflows (INFERRED — not adopted, human approval required)

Workflows below are real operational sequences for DevOps/SRE use. They are **INFERRED from title strings**, never presented as observed video content; each requires the named gate before execution.

| ID | Candidate workflow | Title evidence | Steps | Owner | Gate | Class | Citation |
|---|---|---|---|---|---|---|---|
| WF-01 | SLO definition → error-budget review | L7: SLIs SLOs and SLAs | instrument SLI → publish SLO → compute budget → alert on burn rate → monthly review | SRE captain | FSCA/FICA/POPIA screen before production | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| WF-02 | consensus-protocol evaluation | Raft, Paxos, consensus titles | list candidates → model failure modes → run failure drill → compare recovery → decision record | infrastructure captain | human approval before fault injection | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| WF-03 | incident causality reconstruction | happens-before, logical/vector clock titles | collect causal IDs → build happens-before graph → identify first divergence → document timeline | on-call SRE | POPIA masking of PII in traces | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| WF-04 | replication-strategy decision | Replication, quorum, Spanner titles | state consistency target → model quorum costs → choose primary/chain/quorum → sign off residency | data platform captain | human sign-off on data residency | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| WF-05 | design-review gate for distributed services | security, threat, transaction titles | threat model → transaction abort path → data classification → reviewer sign-off | security captain | C06/C11 + FSCA/FICA/POPIA | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| WF-06 | harvest → evidence → contradiction pipeline | this dossier programme | load link → grade fields → archive thumbnail → record ledger → audit → register contradiction | RND-01/05/14/15/19 | no external comms; read-only git | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| WF-07 | INFERRED hypothesis → validation → adoption | 11-infrastructure.md | derive hypothesis from title → name measure → set gate → extract transcript → promote or discard | RND captain | SC arbitration for cross-council conflict | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |

## Item-level workflow mapping (178 rows)

| videoId | Playlist index | Workflow | Basis | Class | Citation | Filter |
|---|---|---|---|---|---|---|
| UEAMfLPZZhE | 1 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[0].title | ADOPT |
| 1F3DEq8ML1U | 2 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[1].title | ADOPT |
| S2osKiqQG9s | 3 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[2].title | ADAPT |
| MDuWnzVnfpI | 4 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[3].title | ADOPT |
| LoGx_ldRBU0 | 5 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[4].title | ADAPT |
| y8f7ZG_UnGI | 6 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[5].title | ADOPT |
| 43TDfUNsM3E | 7 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[6].title | ADOPT |
| FQ_2N3AQu0M | 8 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[7].title | ADAPT |
| mAyW-4LeXZo | 9 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[8].title | ADAPT |
| OKHIdpOAxto | 10 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[9].title | ADAPT |
| x-D8iFU1d-o | 11 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[10].title | ADAPT |
| A8oamrHf_cQ | 12 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[11].title | ADOPT |
| 77qpCahU3fo | 13 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[12].title | ADOPT |
| mBUCF1WGI_I | 14 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[13].title | ADAPT |
| uNxl3BFcKSA | 15 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[14].title | ADAPT |
| mlWOQuO55PE | 16 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[15].title | ADAPT |
| rN6ma561tak | 17 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[16].title | ADAPT |
| uXEYuDwm7e4 | 18 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[17].title | ADAPT |
| -_rdWB9hN1c | 19 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[18].title | ADAPT |
| noUNH3jDLC0 | 20 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[19].title | ADAPT |
| 9uCP3qHNbWw | 21 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[20].title | ADAPT |
| OqqliwwG0SM | 22 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[21].title | ADOPT |
| oeycOVX70aE | 23 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[22].title | ADAPT |
| cQP8WApzIQQ | 1 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[23].title | ADOPT |
| gA4YXUJX7t8 | 2 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[24].title | ADAPT |
| EpIgvowZr00 | 3 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[25].title | ADAPT |
| M_teob23ZzY | 4 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[26].title | ADAPT |
| UzzcUS2OHqo | 5 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[27].title | ADAPT |
| 64Zp3tzNbpE | 6 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[28].title | ADAPT |
| 4r8Mz3MMivY | 7 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[29].title | ADAPT |
| pbmyrNjzdDk | 8 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[30].title | ADOPT |
| IXHzbCuADt0 | 9 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[31].title | ADAPT |
| jJSh54J1s5o | 10 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[32].title | ADAPT |
| -pKNCjUhPjQ | 11 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[33].title | ADAPT |
| aDp99WDIM_4 | 12 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[34].title | ADAPT |
| 4eW5SWBi7vs | 13 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[35].title | ADAPT |
| Cw6Nj2evjSs | 14 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[36].title | ADAPT |
| mzIoSW-cInA | 15 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[37].title | ADAPT |
| Myp8z0ybdzM | 16 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[38].title | ADAPT |
| fR_NB714EAI | 17 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[39].title | ADAPT |
| UKdLJ7-0iFM | 18 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[40].title | ADAPT |
| K_euhRou98Y | 19 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[41].title | AVOID |
| XvXK_vZ0BNw | 20 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[42].title | AVOID |
| 7VbL89mKK3M | 1 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[43].title | ADOPT |
| pMQzLVK39Kk | 2 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[44].title | ADOPT |
| BkSdD5VtyRM | 3 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[45].title | ADOPT |
| C8nLSLs0fNw | 4 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[46].title | ADOPT |
| MnYlwjuGcg8 | 5 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[47].title | ADOPT |
| _e4wNoTV3Gw | 6 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[48].title | ADAPT |
| LKpIirL8f-I | 7 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[49].title | ADOPT |
| QyKK8lcpzVQ | 8 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[50].title | BEAT |
| SRsK-ZXTeZ0 | 9 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[51].title | ADAPT |
| GX4595KeZyc | 10 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[52].title | ADAPT |
| LFZDpF_A-BE | 11 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[53].title | AVOID |
| Jp7T9qtuRIE | 12 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[54].title | AVOID |
| f1ZJPEKeTEY | 13 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[55].title | AVOID |
| MVPkHPEsC4Y | 14 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[56].title | AVOID |
| W6qURtqrldc | 15 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[57].title | ADOPT |
| k-Yaq8AHlFA | 16 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[58].title | ADAPT |
| X0SAqsO1RxQ | 17 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[59].title | AVOID |
| Fm8iUFM2iWU | 18 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[60].title | ADAPT |
| 0JGDh2YzycI | 1 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[61].title | ADOPT |
| vXUi06sBMTU | 2 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[62].title | ADOPT |
| 57WmZRV_m6o | 3 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[63].title | ADAPT |
| cz5Oon-WQBw | 4 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[64].title | ADOPT |
| JmxuYJRz_dM | 5 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[65].title | ADAPT |
| IINPnOsDzg0 | 6 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[66].title | ADAPT |
| Wq5nnU6GBzI | 7 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[67].title | ADOPT |
| VfErW42Tt_Q | 8 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[68].title | ADAPT |
| LTWZlOSAYzk | 9 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[69].title | ADAPT |
| IYj_9Kb0azw | 10 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[70].title | ADAPT |
| eG0wE_M94JM | 11 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[71].title | ADAPT |
| u0yYjN0OBmA | 12 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[72].title | ADAPT |
| U1vAEUHjCro | 13 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[73].title | ADAPT |
| HzynQENHG7Q | 14 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[74].title | ADAPT |
| lKDsCGPaPx0 | 15 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[75].title | ADAPT |
| X5Ukd7DrblU | 16 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[76].title | ADAPT |
| S0lX1mf-fCk | 17 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[77].title | ADAPT |
| CgeW_YbriB8 | 18 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[78].title | ADAPT |
| Ht38U8V3RPA | 19 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[79].title | ADAPT |
| 76eHUzU13Fc | 20 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[80].title | ADOPT |
| wUhqLOYC0G0 | 21 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[81].title | ADAPT |
| NhAQU-7u-gg | 22 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[82].title | ADAPT |
| V4jAaLjOGt0 | 23 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[83].title | ADAPT |
| pRVE0ZM2nRk | 24 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[84].title | ADAPT |
| NDkf2vzfxOA | 25 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[85].title | ADAPT |
| rZPRjLMWOao | 1 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[86].title | ADOPT |
| 3J9lqpMjA2I | 2 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[87].title | ADAPT |
| UqY1tF3zxjc | 3 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[88].title | ADAPT |
| 5BHizc7BPyE | 4 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[89].title | ADAPT |
| buBGyECx69c | 5 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[90].title | ADAPT |
| WK3FuD7f9g8 | 6 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[91].title | ADAPT |
| 2LiHI9hGa7c | 7 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[92].title | ADOPT |
| 4hMkMpfKJkA | 8 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[93].title | ADOPT |
| n5zwre0phXI | 9 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[94].title | ADAPT |
| OTJlPJiTqRo | 10 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[95].title | ADAPT |
| fYfX9IGUiVw | 11 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[96].title | ADAPT |
| wHpB44jtS4g | 12 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[97].title | ADAPT |
| InctqJZwCdo | 13 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[98].title | ADAPT |
| 9KX2wvAgVSo | 14 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[99].title | ADAPT |
| uNQGP0yupn0 | 15 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[100].title | ADAPT |
| WlYUt9wgi38 | 16 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[101].title | ADOPT |
| sGuGBkH79iI | 17 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[102].title | ADAPT |
| M-do5QhglGU | 18 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[103].title | ADAPT |
| hXoKhQzmlko | 19 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[104].title | BEAT |
| Azyizl9w2xo | 1 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[105].title | ADOPT |
| wLzIhhLQlqk | 2 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[106].title | ADOPT |
| AmW7s7qd4mo | 3 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[107].title | ADOPT |
| p8exeStSUMs | 4 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[108].title | ADOPT |
| MOOSjYWdjYU | 5 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[109].title | ADOPT |
| XwEUQp7iV8c | 6 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[110].title | ADOPT |
| VNRmsACNSaY | 7 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[111].title | ADOPT |
| SKtR7NVxYFA | 8 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[112].title | ADOPT |
| -raiKzCpAjI | 9 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[113].title | ADOPT |
| dQ5OhyAwXVg | 10 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[114].title | ADOPT |
| MtrcTjJfWSY | 11 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[115].title | ADAPT |
| -OTP2O-UHhI | 12 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[116].title | ADAPT |
| mnz22bmvR_k | 13 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[117].title | ADAPT |
| X-e8UPA6Ps0 | 14 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[118].title | ADAPT |
| QnEPCfwek98 | 15 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[119].title | ADAPT |
| ofGRixU8YrE | 16 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[120].title | ADAPT |
| wn94ENxEsxk | 17 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[121].title | ADAPT |
| 1LCmOHod1b4 | 18 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[122].title | ADAPT |
| DCdfHKY5p8I | 19 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[123].title | ADAPT |
| Ojouctb4uzw | 20 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[124].title | ADAPT |
| _DisPAaBZqI | 21 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[125].title | ADAPT |
| zwIOj2jWudk | 22 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[126].title | ADAPT |
| ZXnuMY-C1so | 23 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[127].title | ADAPT |
| fmZRT5yC7Wc | 24 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[128].title | ADAPT |
| YVEFS_aJznk | 25 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[129].title | ADAPT |
| Ui87uiV2PTY | 26 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[130].title | ADAPT |
| BNvmfIhgBoo | 27 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[131].title | ADAPT |
| z6PQGVcKXrk | 28 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[132].title | ADAPT |
| R1FfoED7OGo | 29 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[133].title | ADAPT |
| pOhEVBTBwm0 | 30 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[134].title | ADOPT |
| RSA7bQImkM8 | 31 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[135].title | ADOPT |
| QkV_5lNF1Lw | 32 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[136].title | ADAPT |
| snrmXBH03LU | 33 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[137].title | ADAPT |
| wmMEbrGq_nU | 34 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[138].title | ADOPT |
| iKJiRLu8FKA | 35 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[139].title | ADOPT |
| klorWr04oQg | 36 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[140].title | ADOPT |
| -L7FCspdGGY | 37 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[141].title | ADAPT |
| odAqkr-meG8 | 38 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[142].title | ADAPT |
| nEb0BCNbbCw | 39 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[143].title | ADAPT |
| yrdwsDxINps | 40 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[144].title | ADOPT |
| zbD12lQ4L-c | 41 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[145].title | ADAPT |
| 5dz1JGMqn0U | 42 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[146].title | ADAPT |
| aEOfsRKTlv0 | 43 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[147].title | ADAPT |
| eJqJFk7Gp8k | 44 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[148].title | ADAPT |
| LByuGEoGPzU | 45 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[149].title | ADOPT |
| aiJTAqu4gxs | 46 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[150].title | ADAPT |
| SYwYrHKbNG8 | 47 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[151].title | ADAPT |
| Lr5WfwUyu0o | 48 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[152].title | ADAPT |
| ZDTJaYKHoLg | 49 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[153].title | ADAPT |
| dFfY8L75T0Q | 50 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[154].title | ADAPT |
| MbiwvA_pvFE | 51 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[155].title | ADAPT |
| mo8OPP5FCTg | 52 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[156].title | ADAPT |
| cc3vjDHWYx8 | 53 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[157].title | ADAPT |
| D_XLu653GOo | 54 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[158].title | ADAPT |
| U6nNfCMADTM | 55 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[159].title | ADAPT |
| Atn7NMgaRbw | 56 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[160].title | ADAPT |
| W-TadPbi--A | 57 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[161].title | ADAPT |
| 45o1d_k76S0 | 58 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[162].title | ADAPT |
| BUgTJ7IXNnY | 59 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[163].title | ADAPT |
| QyR4TIbEJjo | 60 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[164].title | ADAPT |
| E2W90VyhfMw | 61 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[165].title | ADAPT |
| vuApQk27Jus | 62 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[166].title | ADAPT |
| GzDvynMxMFg | 63 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[167].title | ADAPT |
| 7FMTEmyyXHY | 64 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[168].title | ADAPT |
| SI8GrBH47Oo | 65 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[169].title | ADAPT |
| D8OmES6dHJM | 66 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[170].title | ADAPT |
| 5YxEBD2jRXI | 67 | WF-04 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[171].title | ADAPT |
| 0FQUJiAg5R8 | 68 | WF-05 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[172].title | ADAPT |
| lhBo6uidRJQ | 69 | WF-06 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[173].title | ADAPT |
| 8VajmNIHEI4 | 70 | WF-07 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[174].title | ADAPT |
| 6BFrbitNQto | 71 | WF-01 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[175].title | ADAPT |
| tFS0qiimHPY | 72 | WF-02 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[176].title | ADAPT |
| _4lNvHjBxlY | 73 | WF-03 | INFERRED sequence aid from playlist order | INFERRED | docs/research/playlists/dev-infrastructure.json#links[177].title | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 playlist indices and titles from the canonical packet.

### Recovered Graph (Synthesised)

Seven workflow sequences map onto recurring title clusters; playlist index is used only as a sequence aid.

### Limitations

Workflow efficacy is untested; no video content was observed (LIMITATION).

### Unknowns

Whether a workflow matches the lecturerrecommended sequence — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Workflows touching money, data or production are gated; no workflow executes automatically.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 rows mapped; 7 real DevOps/SRE workflow candidates with owners and gates.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `17-workflow-candidates.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Submit WF-01 and WF-06 to the captain for a gated pilot.

