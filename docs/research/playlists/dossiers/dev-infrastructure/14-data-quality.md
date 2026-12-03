# 14-data-quality — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-14 data-quality auditor (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | duplicates, missing fields, count mismatches |

## Six-field record

- **Purpose**: Audit completeness, duplicates and count reconciliation for the harvested packet.
- **Inputs**: docs/research/playlists/dev-infrastructure.json + docs/research/playlists/thumbnails/dev-infrastructure/thumbnail-index.json + filesystem
- **Outputs**: `14-data-quality.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-14 data-quality auditor).
- **Evidence class**: SEEN field presence/absence and counts; LIMITATION for advertisedCount mismatch
- **Cross-reference**: `19-contradictions.md`, `evidence-ledger.json`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "duplicates, missing fields, count mismatches", and one improvement dimension, "count reconciliation across three independent axes (links, playlist arrays, thumbnails)".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `14-data-quality.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `14-data-quality.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — count reconciliation across three independent axes (links, playlist arrays, thumbnails).
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Count reconciliation (axis: records; source files named)

| Axis | Count | Source |
|---|---|---|
| Declared links | 178 | docs/research/playlists/dev-infrastructure.json#totalLinks |
| links array | 178 | docs/research/playlists/dev-infrastructure.json#links[*] |
| Sum of playlist video arrays | 178 | docs/research/playlists/dev-infrastructure.json#playlists[*].videos[*] |
| Unique videoIds | 178 | docs/research/playlists/dev-infrastructure.json#links[*].videoId |
| Thumbnail index entries | 178 | docs/research/playlists/thumbnails/dev-infrastructure/thumbnail-index.json#entries[*] |
| JPEG files on disk | 178 | docs/research/playlists/thumbnails/dev-infrastructure/*.jpg |
| Links with channelUrl | 91 | docs/research/playlists/dev-infrastructure.json#links[*].channelUrl |

## Item-level data quality (178 rows)

| videoId | Missing fields | Anomaly | Duplicate check | Class | Citation | Filter |
|---|---|---|---|---|---|---|
| UEAMfLPZZhE | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[0]. | ADOPT |
| 1F3DEq8ML1U | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[1]. | ADOPT |
| S2osKiqQG9s | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[2]. | ADAPT |
| MDuWnzVnfpI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[3]. | ADOPT |
| LoGx_ldRBU0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[4]. | ADAPT |
| y8f7ZG_UnGI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[5]. | ADOPT |
| 43TDfUNsM3E | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[6]. | ADOPT |
| FQ_2N3AQu0M | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[7]. | ADAPT |
| mAyW-4LeXZo | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[8]. | ADAPT |
| OKHIdpOAxto | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[9]. | ADAPT |
| x-D8iFU1d-o | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[10]. | ADAPT |
| A8oamrHf_cQ | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[11]. | ADOPT |
| 77qpCahU3fo | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[12]. | ADOPT |
| mBUCF1WGI_I | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[13]. | ADAPT |
| uNxl3BFcKSA | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[14]. | ADAPT |
| mlWOQuO55PE | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[15]. | ADAPT |
| rN6ma561tak | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[16]. | ADAPT |
| uXEYuDwm7e4 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[17]. | ADAPT |
| -_rdWB9hN1c | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[18]. | ADAPT |
| noUNH3jDLC0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[19]. | ADAPT |
| 9uCP3qHNbWw | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[20]. | ADAPT |
| OqqliwwG0SM | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[21]. | ADOPT |
| oeycOVX70aE | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[22]. | ADAPT |
| cQP8WApzIQQ | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[23]. | ADOPT |
| gA4YXUJX7t8 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[24]. | ADAPT |
| EpIgvowZr00 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[25]. | ADAPT |
| M_teob23ZzY | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[26]. | ADAPT |
| UzzcUS2OHqo | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[27]. | ADAPT |
| 64Zp3tzNbpE | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[28]. | ADAPT |
| 4r8Mz3MMivY | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[29]. | ADAPT |
| pbmyrNjzdDk | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[30]. | ADOPT |
| IXHzbCuADt0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[31]. | ADAPT |
| jJSh54J1s5o | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[32]. | ADAPT |
| -pKNCjUhPjQ | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[33]. | ADAPT |
| aDp99WDIM_4 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[34]. | ADAPT |
| 4eW5SWBi7vs | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[35]. | ADAPT |
| Cw6Nj2evjSs | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[36]. | ADAPT |
| mzIoSW-cInA | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[37]. | ADAPT |
| Myp8z0ybdzM | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[38]. | ADAPT |
| fR_NB714EAI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[39]. | ADAPT |
| UKdLJ7-0iFM | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[40]. | ADAPT |
| K_euhRou98Y | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[41]. | AVOID |
| XvXK_vZ0BNw | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[42]. | AVOID |
| 7VbL89mKK3M | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[43]. | ADOPT |
| pMQzLVK39Kk | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[44]. | ADOPT |
| BkSdD5VtyRM | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[45]. | ADOPT |
| C8nLSLs0fNw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[46]. | ADOPT |
| MnYlwjuGcg8 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[47]. | ADOPT |
| _e4wNoTV3Gw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[48]. | ADAPT |
| LKpIirL8f-I | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[49]. | ADOPT |
| QyKK8lcpzVQ | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[50]. | BEAT |
| SRsK-ZXTeZ0 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[51]. | ADAPT |
| GX4595KeZyc | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[52]. | ADAPT |
| LFZDpF_A-BE | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[53]. | AVOID |
| Jp7T9qtuRIE | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[54]. | AVOID |
| f1ZJPEKeTEY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[55]. | AVOID |
| MVPkHPEsC4Y | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[56]. | AVOID |
| W6qURtqrldc | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[57]. | ADOPT |
| k-Yaq8AHlFA | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[58]. | ADAPT |
| X0SAqsO1RxQ | none | 0:39 promo clip filed between L16 and L17 | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[59]. | AVOID |
| Fm8iUFM2iWU | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[60]. | ADAPT |
| 0JGDh2YzycI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[61]. | ADOPT |
| vXUi06sBMTU | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[62]. | ADOPT |
| 57WmZRV_m6o | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[63]. | ADAPT |
| cz5Oon-WQBw | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[64]. | ADOPT |
| JmxuYJRz_dM | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[65]. | ADAPT |
| IINPnOsDzg0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[66]. | ADAPT |
| Wq5nnU6GBzI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[67]. | ADOPT |
| VfErW42Tt_Q | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[68]. | ADAPT |
| LTWZlOSAYzk | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[69]. | ADAPT |
| IYj_9Kb0azw | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[70]. | ADAPT |
| eG0wE_M94JM | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[71]. | ADAPT |
| u0yYjN0OBmA | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[72]. | ADAPT |
| U1vAEUHjCro | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[73]. | ADAPT |
| HzynQENHG7Q | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[74]. | ADAPT |
| lKDsCGPaPx0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[75]. | ADAPT |
| X5Ukd7DrblU | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[76]. | ADAPT |
| S0lX1mf-fCk | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[77]. | ADAPT |
| CgeW_YbriB8 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[78]. | ADAPT |
| Ht38U8V3RPA | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[79]. | ADAPT |
| 76eHUzU13Fc | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[80]. | ADOPT |
| wUhqLOYC0G0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[81]. | ADAPT |
| NhAQU-7u-gg | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[82]. | ADAPT |
| V4jAaLjOGt0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[83]. | ADAPT |
| pRVE0ZM2nRk | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[84]. | ADAPT |
| NDkf2vzfxOA | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[85]. | ADAPT |
| rZPRjLMWOao | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[86]. | ADOPT |
| 3J9lqpMjA2I | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[87]. | ADAPT |
| UqY1tF3zxjc | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[88]. | ADAPT |
| 5BHizc7BPyE | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[89]. | ADAPT |
| buBGyECx69c | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[90]. | ADAPT |
| WK3FuD7f9g8 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[91]. | ADAPT |
| 2LiHI9hGa7c | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[92]. | ADOPT |
| 4hMkMpfKJkA | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[93]. | ADOPT |
| n5zwre0phXI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[94]. | ADAPT |
| OTJlPJiTqRo | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[95]. | ADAPT |
| fYfX9IGUiVw | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[96]. | ADAPT |
| wHpB44jtS4g | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[97]. | ADAPT |
| InctqJZwCdo | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[98]. | ADAPT |
| 9KX2wvAgVSo | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[99]. | ADAPT |
| uNQGP0yupn0 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[100]. | ADAPT |
| WlYUt9wgi38 | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[101]. | ADOPT |
| sGuGBkH79iI | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[102]. | ADAPT |
| M-do5QhglGU | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[103]. | ADAPT |
| hXoKhQzmlko | channelUrl | channelUrl absent | no duplicate | UNKNOWN + resolution | docs/research/playlists/dev-infrastructure.json#links[104]. | BEAT |
| Azyizl9w2xo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[105]. | ADOPT |
| wLzIhhLQlqk | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[106]. | ADOPT |
| AmW7s7qd4mo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[107]. | ADOPT |
| p8exeStSUMs | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[108]. | ADOPT |
| MOOSjYWdjYU | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[109]. | ADOPT |
| XwEUQp7iV8c | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[110]. | ADOPT |
| VNRmsACNSaY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[111]. | ADOPT |
| SKtR7NVxYFA | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[112]. | ADOPT |
| -raiKzCpAjI | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[113]. | ADOPT |
| dQ5OhyAwXVg | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[114]. | ADOPT |
| MtrcTjJfWSY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[115]. | ADAPT |
| -OTP2O-UHhI | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[116]. | ADAPT |
| mnz22bmvR_k | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[117]. | ADAPT |
| X-e8UPA6Ps0 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[118]. | ADAPT |
| QnEPCfwek98 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[119]. | ADAPT |
| ofGRixU8YrE | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[120]. | ADAPT |
| wn94ENxEsxk | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[121]. | ADAPT |
| 1LCmOHod1b4 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[122]. | ADAPT |
| DCdfHKY5p8I | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[123]. | ADAPT |
| Ojouctb4uzw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[124]. | ADAPT |
| _DisPAaBZqI | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[125]. | ADAPT |
| zwIOj2jWudk | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[126]. | ADAPT |
| ZXnuMY-C1so | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[127]. | ADAPT |
| fmZRT5yC7Wc | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[128]. | ADAPT |
| YVEFS_aJznk | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[129]. | ADAPT |
| Ui87uiV2PTY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[130]. | ADAPT |
| BNvmfIhgBoo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[131]. | ADAPT |
| z6PQGVcKXrk | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[132]. | ADAPT |
| R1FfoED7OGo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[133]. | ADAPT |
| pOhEVBTBwm0 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[134]. | ADOPT |
| RSA7bQImkM8 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[135]. | ADOPT |
| QkV_5lNF1Lw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[136]. | ADAPT |
| snrmXBH03LU | none | Lec-33 absent from sequence | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[137]. | ADAPT |
| wmMEbrGq_nU | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[138]. | ADOPT |
| iKJiRLu8FKA | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[139]. | ADOPT |
| klorWr04oQg | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[140]. | ADOPT |
| -L7FCspdGGY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[141]. | ADAPT |
| odAqkr-meG8 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[142]. | ADAPT |
| nEb0BCNbbCw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[143]. | ADAPT |
| yrdwsDxINps | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[144]. | ADOPT |
| zbD12lQ4L-c | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[145]. | ADAPT |
| 5dz1JGMqn0U | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[146]. | ADAPT |
| aEOfsRKTlv0 | none | Lec-44 absent from sequence | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[147]. | ADAPT |
| eJqJFk7Gp8k | none | Lec-46 absent from sequence | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[148]. | ADAPT |
| LByuGEoGPzU | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[149]. | ADOPT |
| aiJTAqu4gxs | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[150]. | ADAPT |
| SYwYrHKbNG8 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[151]. | ADAPT |
| Lr5WfwUyu0o | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[152]. | ADAPT |
| ZDTJaYKHoLg | none | Lec-52 absent from sequence | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[153]. | ADAPT |
| dFfY8L75T0Q | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[154]. | ADAPT |
| MbiwvA_pvFE | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[155]. | ADAPT |
| mo8OPP5FCTg | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[156]. | ADAPT |
| cc3vjDHWYx8 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[157]. | ADAPT |
| D_XLu653GOo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[158]. | ADAPT |
| U6nNfCMADTM | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[159]. | ADAPT |
| Atn7NMgaRbw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[160]. | ADAPT |
| W-TadPbi--A | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[161]. | ADAPT |
| 45o1d_k76S0 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[162]. | ADAPT |
| BUgTJ7IXNnY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[163]. | ADAPT |
| QyR4TIbEJjo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[164]. | ADAPT |
| E2W90VyhfMw | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[165]. | ADAPT |
| vuApQk27Jus | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[166]. | ADAPT |
| GzDvynMxMFg | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[167]. | ADAPT |
| 7FMTEmyyXHY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[168]. | ADAPT |
| SI8GrBH47Oo | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[169]. | ADAPT |
| D8OmES6dHJM | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[170]. | ADAPT |
| 5YxEBD2jRXI | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[171]. | ADAPT |
| 0FQUJiAg5R8 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[172]. | ADAPT |
| lhBo6uidRJQ | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[173]. | ADAPT |
| 8VajmNIHEI4 | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[174]. | ADAPT |
| 6BFrbitNQto | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[175]. | ADAPT |
| tFS0qiimHPY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[176]. | ADAPT |
| _4lNvHjBxlY | none | none detected | no duplicate | SEEN | docs/research/playlists/dev-infrastructure.json#links[177]. | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178/178 links have videoId, title, channel, duration, durationSeconds, url, thumbnail, index, sourcePlaylistId; 178/178 thumbnail files exist.

### Recovered Graph (Synthesised)

Four lecture-number gaps, one promo insertion, 87 missing channelUrl fields and six advertisedCount=0 playlists are INFERRED anomalies from copied fields.

### Limitations

Advertised count 0 versus positive extracted count for every playlist is a source disagreement, not a corrected value (LIMITATION).

### Unknowns

Whether missing channelUrl values exist upstream — fetch each channel page with an authenticated client and record the URL.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Data-quality defects do not change strategic filter; they are queued for R3 arbitration.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 data-quality rows; three count axes reconcile at 178 with zero duplicate normalized titles.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `14-data-quality.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Move all flagged anomalies into `19-contradictions.md` without harmonising them.

