# 10-security — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-10 security analyst (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | security-relevant claims, attack surfaces, safe handling |

## Six-field record

- **Purpose**: Screen all links for security-relevant title signals and record safe-handling gates.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].title`) + AGENTS.md non-negotiables
- **Outputs**: `10-security.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-10 security analyst).
- **Evidence class**: INFERRED title signals; UNKNOWN in-video security detail; LIMITATION capability boundary
- **Cross-reference**: `13-regulatory.md`, `19-contradictions.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "security-relevant claims, attack surfaces, safe handling", and one improvement dimension, "title-token screening with no attack-surface claim from unseen content".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `10-security.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `10-security.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — title-token screening with no attack-surface claim from unseen content.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Item-level security screening (178 rows)

No attack surface is asserted as present in a video; all signals are title-derived INFERRED screening results.

| videoId | Security title token | Surface (INFERRED) | Handling/gate | Class | Citation | Filter |
|---|---|---|---|---|---|---|
| UEAMfLPZZhE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[0].title | ADOPT |
| 1F3DEq8ML1U | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[1].title | ADOPT |
| S2osKiqQG9s | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[2].title | ADAPT |
| MDuWnzVnfpI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[3].title | ADOPT |
| LoGx_ldRBU0 | byzantine fault | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[4].title | ADAPT |
| y8f7ZG_UnGI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[5].title | ADOPT |
| 43TDfUNsM3E | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[6].title | ADOPT |
| FQ_2N3AQu0M | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[7].title | ADAPT |
| mAyW-4LeXZo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[8].title | ADAPT |
| OKHIdpOAxto | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[9].title | ADAPT |
| x-D8iFU1d-o | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[10].title | ADAPT |
| A8oamrHf_cQ | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[11].title | ADOPT |
| 77qpCahU3fo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[12].title | ADOPT |
| mBUCF1WGI_I | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[13].title | ADAPT |
| uNxl3BFcKSA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[14].title | ADAPT |
| mlWOQuO55PE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[15].title | ADAPT |
| rN6ma561tak | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[16].title | ADAPT |
| uXEYuDwm7e4 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[17].title | ADAPT |
| -_rdWB9hN1c | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[18].title | ADAPT |
| noUNH3jDLC0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[19].title | ADAPT |
| 9uCP3qHNbWw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[20].title | ADAPT |
| OqqliwwG0SM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[21].title | ADOPT |
| oeycOVX70aE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[22].title | ADAPT |
| cQP8WApzIQQ | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[23].title | ADOPT |
| gA4YXUJX7t8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[24].title | ADAPT |
| EpIgvowZr00 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[25].title | ADAPT |
| M_teob23ZzY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[26].title | ADAPT |
| UzzcUS2OHqo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[27].title | ADAPT |
| 64Zp3tzNbpE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[28].title | ADAPT |
| 4r8Mz3MMivY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[29].title | ADAPT |
| pbmyrNjzdDk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[30].title | ADOPT |
| IXHzbCuADt0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[31].title | ADAPT |
| jJSh54J1s5o | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[32].title | ADAPT |
| -pKNCjUhPjQ | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[33].title | ADAPT |
| aDp99WDIM_4 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[34].title | ADAPT |
| 4eW5SWBi7vs | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[35].title | ADAPT |
| Cw6Nj2evjSs | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[36].title | ADAPT |
| mzIoSW-cInA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[37].title | ADAPT |
| Myp8z0ybdzM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[38].title | ADAPT |
| fR_NB714EAI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[39].title | ADAPT |
| UKdLJ7-0iFM | integrity/transparency | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[40].title | ADAPT |
| K_euhRou98Y | consensus/crypto | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[41].title | AVOID |
| XvXK_vZ0BNw | consensus/crypto | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[42].title | AVOID |
| 7VbL89mKK3M | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[43].title | ADOPT |
| pMQzLVK39Kk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[44].title | ADOPT |
| BkSdD5VtyRM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[45].title | ADOPT |
| C8nLSLs0fNw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[46].title | ADOPT |
| MnYlwjuGcg8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[47].title | ADOPT |
| _e4wNoTV3Gw | byzantine fault | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[48].title | ADAPT |
| LKpIirL8f-I | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[49].title | ADOPT |
| QyKK8lcpzVQ | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[50].title | BEAT |
| SRsK-ZXTeZ0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[51].title | ADAPT |
| GX4595KeZyc | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[52].title | ADAPT |
| LFZDpF_A-BE | consensus/crypto | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[53].title | AVOID |
| Jp7T9qtuRIE | consensus/crypto | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[54].title | AVOID |
| f1ZJPEKeTEY | consensus/crypto | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[55].title | AVOID |
| MVPkHPEsC4Y | consensus/crypto | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[56].title | AVOID |
| W6qURtqrldc | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[57].title | ADOPT |
| k-Yaq8AHlFA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[58].title | ADAPT |
| X0SAqsO1RxQ | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[59].title | AVOID |
| Fm8iUFM2iWU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[60].title | ADAPT |
| 0JGDh2YzycI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[61].title | ADOPT |
| vXUi06sBMTU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[62].title | ADOPT |
| 57WmZRV_m6o | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[63].title | ADAPT |
| cz5Oon-WQBw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[64].title | ADOPT |
| JmxuYJRz_dM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[65].title | ADAPT |
| IINPnOsDzg0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[66].title | ADAPT |
| Wq5nnU6GBzI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[67].title | ADOPT |
| VfErW42Tt_Q | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[68].title | ADAPT |
| LTWZlOSAYzk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[69].title | ADAPT |
| IYj_9Kb0azw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[70].title | ADAPT |
| eG0wE_M94JM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[71].title | ADAPT |
| u0yYjN0OBmA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[72].title | ADAPT |
| U1vAEUHjCro | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[73].title | ADAPT |
| HzynQENHG7Q | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[74].title | ADAPT |
| lKDsCGPaPx0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[75].title | ADAPT |
| X5Ukd7DrblU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[76].title | ADAPT |
| S0lX1mf-fCk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[77].title | ADAPT |
| CgeW_YbriB8 | byzantine fault | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[78].title | ADAPT |
| Ht38U8V3RPA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[79].title | ADAPT |
| 76eHUzU13Fc | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[80].title | ADOPT |
| wUhqLOYC0G0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[81].title | ADAPT |
| NhAQU-7u-gg | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[82].title | ADAPT |
| V4jAaLjOGt0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[83].title | ADAPT |
| pRVE0ZM2nRk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[84].title | ADAPT |
| NDkf2vzfxOA | security/threat | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[85].title | ADAPT |
| rZPRjLMWOao | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[86].title | ADOPT |
| 3J9lqpMjA2I | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[87].title | ADAPT |
| UqY1tF3zxjc | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[88].title | ADAPT |
| 5BHizc7BPyE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[89].title | ADAPT |
| buBGyECx69c | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[90].title | ADAPT |
| WK3FuD7f9g8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[91].title | ADAPT |
| 2LiHI9hGa7c | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[92].title | ADOPT |
| 4hMkMpfKJkA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[93].title | ADOPT |
| n5zwre0phXI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[94].title | ADAPT |
| OTJlPJiTqRo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[95].title | ADAPT |
| fYfX9IGUiVw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[96].title | ADAPT |
| wHpB44jtS4g | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[97].title | ADAPT |
| InctqJZwCdo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[98].title | ADAPT |
| 9KX2wvAgVSo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[99].title | ADAPT |
| uNQGP0yupn0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[100].title | ADAPT |
| WlYUt9wgi38 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[101].title | ADOPT |
| sGuGBkH79iI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[102].title | ADAPT |
| M-do5QhglGU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[103].title | ADAPT |
| hXoKhQzmlko | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[104].title | BEAT |
| Azyizl9w2xo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[105].title | ADOPT |
| wLzIhhLQlqk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[106].title | ADOPT |
| AmW7s7qd4mo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[107].title | ADOPT |
| p8exeStSUMs | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[108].title | ADOPT |
| MOOSjYWdjYU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[109].title | ADOPT |
| XwEUQp7iV8c | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[110].title | ADOPT |
| VNRmsACNSaY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[111].title | ADOPT |
| SKtR7NVxYFA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[112].title | ADOPT |
| -raiKzCpAjI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[113].title | ADOPT |
| dQ5OhyAwXVg | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[114].title | ADOPT |
| MtrcTjJfWSY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[115].title | ADAPT |
| -OTP2O-UHhI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[116].title | ADAPT |
| mnz22bmvR_k | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[117].title | ADAPT |
| X-e8UPA6Ps0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[118].title | ADAPT |
| QnEPCfwek98 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[119].title | ADAPT |
| ofGRixU8YrE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[120].title | ADAPT |
| wn94ENxEsxk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[121].title | ADAPT |
| 1LCmOHod1b4 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[122].title | ADAPT |
| DCdfHKY5p8I | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[123].title | ADAPT |
| Ojouctb4uzw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[124].title | ADAPT |
| _DisPAaBZqI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[125].title | ADAPT |
| zwIOj2jWudk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[126].title | ADAPT |
| ZXnuMY-C1so | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[127].title | ADAPT |
| fmZRT5yC7Wc | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[128].title | ADAPT |
| YVEFS_aJznk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[129].title | ADAPT |
| Ui87uiV2PTY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[130].title | ADAPT |
| BNvmfIhgBoo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[131].title | ADAPT |
| z6PQGVcKXrk | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[132].title | ADAPT |
| R1FfoED7OGo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[133].title | ADAPT |
| pOhEVBTBwm0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[134].title | ADOPT |
| RSA7bQImkM8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[135].title | ADOPT |
| QkV_5lNF1Lw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[136].title | ADAPT |
| snrmXBH03LU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[137].title | ADAPT |
| wmMEbrGq_nU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[138].title | ADOPT |
| iKJiRLu8FKA | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[139].title | ADOPT |
| klorWr04oQg | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[140].title | ADOPT |
| -L7FCspdGGY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[141].title | ADAPT |
| odAqkr-meG8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[142].title | ADAPT |
| nEb0BCNbbCw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[143].title | ADAPT |
| yrdwsDxINps | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[144].title | ADOPT |
| zbD12lQ4L-c | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[145].title | ADAPT |
| 5dz1JGMqn0U | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[146].title | ADAPT |
| aEOfsRKTlv0 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[147].title | ADAPT |
| eJqJFk7Gp8k | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[148].title | ADAPT |
| LByuGEoGPzU | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[149].title | ADOPT |
| aiJTAqu4gxs | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[150].title | ADAPT |
| SYwYrHKbNG8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[151].title | ADAPT |
| Lr5WfwUyu0o | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[152].title | ADAPT |
| ZDTJaYKHoLg | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[153].title | ADAPT |
| dFfY8L75T0Q | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[154].title | ADAPT |
| MbiwvA_pvFE | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[155].title | ADAPT |
| mo8OPP5FCTg | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[156].title | ADAPT |
| cc3vjDHWYx8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[157].title | ADAPT |
| D_XLu653GOo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[158].title | ADAPT |
| U6nNfCMADTM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[159].title | ADAPT |
| Atn7NMgaRbw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[160].title | ADAPT |
| W-TadPbi--A | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[161].title | ADAPT |
| 45o1d_k76S0 | security/threat | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[162].title | ADAPT |
| BUgTJ7IXNnY | security/threat | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[163].title | ADAPT |
| QyR4TIbEJjo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[164].title | ADAPT |
| E2W90VyhfMw | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[165].title | ADAPT |
| vuApQk27Jus | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[166].title | ADAPT |
| GzDvynMxMFg | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[167].title | ADAPT |
| 7FMTEmyyXHY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[168].title | ADAPT |
| SI8GrBH47Oo | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[169].title | ADAPT |
| D8OmES6dHJM | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[170].title | ADAPT |
| 5YxEBD2jRXI | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[171].title | ADAPT |
| 0FQUJiAg5R8 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[172].title | ADAPT |
| lhBo6uidRJQ | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[173].title | ADAPT |
| 8VajmNIHEI4 | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[174].title | ADAPT |
| 6BFrbitNQto | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[175].title | ADAPT |
| tFS0qiimHPY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[176].title | ADAPT |
| _4lNvHjBxlY | none detected in title (INFERRED) | INFERRED from title only | C06/C11 + FSCA/FICA/POPIA screen if finance/data touched | INFERRED signal / UNKNOWN in-video detail | docs/research/playlists/dev-infrastructure.json#links[177].title | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 verbatim titles; explicit security/threat, integrity/transparency and crypto/consensus token counts.

### Recovered Graph (Synthesised)

Security screening clusters: Byzantine fault models, integrity/transparency, blockchain consensus, general security lectures; all INFERRED.

### Limitations

No transcript or frame means no verified vulnerability, exploit or control description (LIMITATION).

### Unknowns

Any specific vulnerability, exploit demo or security control shown in-video — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Security and crypto titles are ADAPT or AVOID with mandatory gate; never ADOPT directly into a money/data service.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 security screens recorded with named gates.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `10-security.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Escalate finance/data-touching items to RND-13 and the C06/C11 gate.

