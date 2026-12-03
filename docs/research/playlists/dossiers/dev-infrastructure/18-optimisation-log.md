# 18-optimisation-log — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-18 optimisation analyst (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | one measured improvement per iteration |

## Six-field record

- **Purpose**: Log measured dossier-generation improvements and convert title/duration evidence into INFERRED improvement hypotheses.
- **Inputs**: docs/research/playlists/dev-infrastructure.json + generated dossiers + `_validate.js` output
- **Outputs**: `18-optimisation-log.md` (178 rows + measured log + hypotheses)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-18 optimisation analyst).
- **Evidence class**: SEEN measured artefact metrics; INFERRED study/process hypotheses; no claim of observed video content
- **Cross-reference**: `04-duration-pacing.md`, `11-infrastructure.md`, `14-data-quality.md`, `AAA-REVIEW.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "one measured improvement per iteration", and one improvement dimension, "one dimension changed per pass, with before/after numbers".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `18-optimisation-log.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `18-optimisation-log.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — one dimension changed per pass, with before/after numbers.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Evidence boundary (read first)

There are two distinct claim types here. **Measured iterations** are `SEEN` in the generated artefacts and cite `_validate.js` output. **Improvement hypotheses** are `INFERRED` from title/duration strings only and are **never claimed as observed from videos**.

## Measured iterations (one dimension each)

| Iteration | Dimension | Before | After | Evidence class | Citation |
|---|---|---|---|---|---|
| 1 | item-level link coverage | 0 rows | 178/178 rows + 178 ledger items | SEEN | 01-link-inventory.md ; evidence-ledger.json#items |
| 2 | six-field metadata completeness | 0 rows | 178/178 rows with nine SEEN fields each | SEEN | evidence-ledger.json#items[*].fields |
| 3 | thumbnail archive evidence | 0 cited files | 178/178 JPEGs cited with HTTP + bytes | SEEN | 05-thumbnail-evidence.md ; thumbnail-index.json |
| 4 | duration bucket classification | 0 links bucketed | 178/178 bucketed; 4 buckets reconcile | SEEN | 04-duration-pacing.md ; evidence-ledger.json#counts.durationBucketCounts |
| 5 | strategic filter coverage | 0 links filtered | 178/178 filtered; ADOPT 43 / ADAPT 126 / AVOID 7 / BEAT 2 | SEEN | evidence-ledger.json#counts.strategicFilterCounts |
| 6 | evidence-class discipline | 0 claims graded | 1074 claims, each with one class + citation | SEEN | evidence-ledger.json#claims[*] |
| 7 | in-video boundary disclosure | 0 resolution steps | 178/178 UNKNOWN in-video rows with a named resolution step | SEEN | 08-reconstruction.md ; evidence-ledger.json#items[*].fields.inVideoContent |

## INFERRED improvement hypotheses (title/duration evidence only)

| ID | Evidence basis | INFERRED hypothesis (not observed in-video) | Measure | Validation step | Class | Citation |
|---|---|---|---|---|---|---|
| OPT-H1 | 75 links are short<10m; 18 are extended>=90m (`04-duration-pacing.md`) | Chunk extended lectures into 15-minute study units with a pre-read; INFERRED from duration only. | recall score per unit | Extract transcript, segment it, then A/B a study cohort. | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| OPT-H2 | 16 consensus title hits (`02-title-semantics.md`) | Sequence consensus before replication and consistency topics; INFERRED from title clustering. | prerequisite misordering count | Extract transcripts and compare topic introductions. | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| OPT-H3 | SLO trio appears in one 21:57 title (`11-infrastructure.md` IH-01) | Turn the SLO title into an error-budget runbook in one sitting; INFERRED from title and duration. | runbook completeness checklist | Extract transcript and compare against SRE workbook. | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| OPT-H4 | 87 links lack channelUrl (`14-data-quality.md`) | Backfill channelUrl in a second harvest pass to raise provenance completeness; INFERRED from missing-field count. | channelUrl coverage 91/178 → 178/178 | Authenticated channel-page fetch for the 87 missing links. | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| OPT-H5 | Four lecture-number gaps + one promo insertion (`07-sequence.md`) | Add a sequence-integrity gate to the harvest pipeline; INFERRED from title-number anomalies. | gap count per playlist | Search channel upload list with an authenticated client. | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |

## Item-level study-unit mapping (178 rows)

| videoId | Duration | Bucket | Hypothesis group | Basis | Class | Citation | Filter |
|---|---|---|---|---|---|---|---|
| UEAMfLPZZhE | 14:36 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[0].durationSeconds | ADOPT |
| 1F3DEq8ML1U | 13:07 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[1].durationSeconds | ADOPT |
| S2osKiqQG9s | 19:45 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[2].durationSeconds | ADAPT |
| MDuWnzVnfpI | 11:35 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[3].durationSeconds | ADOPT |
| LoGx_ldRBU0 | 10:42 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[4].durationSeconds | ADAPT |
| y8f7ZG_UnGI | 20:45 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[5].durationSeconds | ADOPT |
| 43TDfUNsM3E | 8:19 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[6].durationSeconds | ADOPT |
| FQ_2N3AQu0M | 20:48 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[7].durationSeconds | ADAPT |
| mAyW-4LeXZo | 15:58 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[8].durationSeconds | ADAPT |
| OKHIdpOAxto | 16:25 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[9].durationSeconds | ADAPT |
| x-D8iFU1d-o | 24:02 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[10].durationSeconds | ADAPT |
| A8oamrHf_cQ | 16:19 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[11].durationSeconds | ADOPT |
| 77qpCahU3fo | 13:45 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[12].durationSeconds | ADOPT |
| mBUCF1WGI_I | 25:21 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[13].durationSeconds | ADAPT |
| uNxl3BFcKSA | 9:37 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[14].durationSeconds | ADAPT |
| mlWOQuO55PE | 10:15 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[15].durationSeconds | ADAPT |
| rN6ma561tak | 18:15 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[16].durationSeconds | ADAPT |
| uXEYuDwm7e4 | 38:09 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[17].durationSeconds | ADAPT |
| -_rdWB9hN1c | 18:45 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[18].durationSeconds | ADAPT |
| noUNH3jDLC0 | 18:44 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[19].durationSeconds | ADAPT |
| 9uCP3qHNbWw | 14:59 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[20].durationSeconds | ADAPT |
| OqqliwwG0SM | 36:26 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[21].durationSeconds | ADOPT |
| oeycOVX70aE | 18:41 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[22].durationSeconds | ADAPT |
| cQP8WApzIQQ | 1:19:35 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[23].durationSeconds | ADOPT |
| gA4YXUJX7t8 | 1:20:22 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[24].durationSeconds | ADAPT |
| EpIgvowZr00 | 1:22:22 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[25].durationSeconds | ADAPT |
| M_teob23ZzY | 1:19:20 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[26].durationSeconds | ADAPT |
| UzzcUS2OHqo | 1:22:28 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[27].durationSeconds | ADAPT |
| 64Zp3tzNbpE | 1:20:01 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[28].durationSeconds | ADAPT |
| 4r8Mz3MMivY | 1:17:37 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[29].durationSeconds | ADAPT |
| pbmyrNjzdDk | 1:20:32 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[30].durationSeconds | ADOPT |
| IXHzbCuADt0 | 1:18:34 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[31].durationSeconds | ADAPT |
| jJSh54J1s5o | 1:19:38 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[32].durationSeconds | ADAPT |
| -pKNCjUhPjQ | 1:20:03 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[33].durationSeconds | ADAPT |
| aDp99WDIM_4 | 1:17:24 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[34].durationSeconds | ADAPT |
| 4eW5SWBi7vs | 1:19:07 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[35].durationSeconds | ADAPT |
| Cw6Nj2evjSs | 1:22:37 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[36].durationSeconds | ADAPT |
| mzIoSW-cInA | 1:08:13 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[37].durationSeconds | ADAPT |
| Myp8z0ybdzM | 1:18:01 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[38].durationSeconds | ADAPT |
| fR_NB714EAI | 1:23:29 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[39].durationSeconds | ADAPT |
| UKdLJ7-0iFM | 1:13:40 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[40].durationSeconds | ADAPT |
| K_euhRou98Y | 56:54 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[41].durationSeconds | AVOID |
| XvXK_vZ0BNw | 1:19:01 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[42].durationSeconds | AVOID |
| 7VbL89mKK3M | 9:04 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[43].durationSeconds | ADOPT |
| pMQzLVK39Kk | 11:30 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[44].durationSeconds | ADOPT |
| BkSdD5VtyRM | 14:44 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[45].durationSeconds | ADOPT |
| C8nLSLs0fNw | 5:43 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[46].durationSeconds | ADOPT |
| MnYlwjuGcg8 | 22:26 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[47].durationSeconds | ADOPT |
| _e4wNoTV3Gw | 26:35 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[48].durationSeconds | ADAPT |
| LKpIirL8f-I | 21:57 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[49].durationSeconds | ADOPT |
| QyKK8lcpzVQ | 16:36 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[50].durationSeconds | BEAT |
| SRsK-ZXTeZ0 | 35:33 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[51].durationSeconds | ADAPT |
| GX4595KeZyc | 25:33 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[52].durationSeconds | ADAPT |
| LFZDpF_A-BE | 1:34 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[53].durationSeconds | AVOID |
| Jp7T9qtuRIE | 4:01 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[54].durationSeconds | AVOID |
| f1ZJPEKeTEY | 19:56 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[55].durationSeconds | AVOID |
| MVPkHPEsC4Y | 11:52 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[56].durationSeconds | AVOID |
| W6qURtqrldc | 12:51 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[57].durationSeconds | ADOPT |
| k-Yaq8AHlFA | 7:29 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[58].durationSeconds | ADAPT |
| X0SAqsO1RxQ | 0:39 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[59].durationSeconds | AVOID |
| Fm8iUFM2iWU | 18:58 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[60].durationSeconds | ADAPT |
| 0JGDh2YzycI | 1:18:24 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[61].durationSeconds | ADOPT |
| vXUi06sBMTU | 1:17:18 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[62].durationSeconds | ADOPT |
| 57WmZRV_m6o | 1:20:33 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[63].durationSeconds | ADAPT |
| cz5Oon-WQBw | 1:18:39 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[64].durationSeconds | ADOPT |
| JmxuYJRz_dM | 1:18:59 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[65].durationSeconds | ADAPT |
| IINPnOsDzg0 | 1:20:35 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[66].durationSeconds | ADAPT |
| Wq5nnU6GBzI | 1:21:49 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[67].durationSeconds | ADOPT |
| VfErW42Tt_Q | 1:20:53 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[68].durationSeconds | ADAPT |
| LTWZlOSAYzk | 58:24 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[69].durationSeconds | ADAPT |
| IYj_9Kb0azw | 1:16:53 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[70].durationSeconds | ADAPT |
| eG0wE_M94JM | 1:18:21 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[71].durationSeconds | ADAPT |
| u0yYjN0OBmA | 1:16:54 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[72].durationSeconds | ADAPT |
| U1vAEUHjCro | 1:11:13 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[73].durationSeconds | ADAPT |
| HzynQENHG7Q | 54:24 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[74].durationSeconds | ADAPT |
| lKDsCGPaPx0 | 1:07:42 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[75].durationSeconds | ADAPT |
| X5Ukd7DrblU | 1:14:06 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[76].durationSeconds | ADAPT |
| S0lX1mf-fCk | 1:07:10 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[77].durationSeconds | ADAPT |
| CgeW_YbriB8 | 1:10:43 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[78].durationSeconds | ADAPT |
| Ht38U8V3RPA | 1:02:27 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[79].durationSeconds | ADAPT |
| 76eHUzU13Fc | 1:08:19 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[80].durationSeconds | ADOPT |
| wUhqLOYC0G0 | 1:17:12 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[81].durationSeconds | ADAPT |
| NhAQU-7u-gg | 1:14:03 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[82].durationSeconds | ADAPT |
| V4jAaLjOGt0 | 1:19:06 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[83].durationSeconds | ADAPT |
| pRVE0ZM2nRk | 1:13:23 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[84].durationSeconds | ADAPT |
| NDkf2vzfxOA | 1:23:25 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[85].durationSeconds | ADAPT |
| rZPRjLMWOao | 1:35:00 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[86].durationSeconds | ADOPT |
| 3J9lqpMjA2I | 1:34:29 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[87].durationSeconds | ADAPT |
| UqY1tF3zxjc | 1:35:14 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[88].durationSeconds | ADAPT |
| 5BHizc7BPyE | 1:37:03 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[89].durationSeconds | ADAPT |
| buBGyECx69c | 1:36:15 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[90].durationSeconds | ADAPT |
| WK3FuD7f9g8 | 1:36:10 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[91].durationSeconds | ADAPT |
| 2LiHI9hGa7c | 1:35:34 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[92].durationSeconds | ADOPT |
| 4hMkMpfKJkA | 1:34:39 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[93].durationSeconds | ADOPT |
| n5zwre0phXI | 1:35:53 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[94].durationSeconds | ADAPT |
| OTJlPJiTqRo | 1:34:37 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[95].durationSeconds | ADAPT |
| fYfX9IGUiVw | 1:34:16 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[96].durationSeconds | ADAPT |
| wHpB44jtS4g | 1:37:40 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[97].durationSeconds | ADAPT |
| InctqJZwCdo | 1:35:17 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[98].durationSeconds | ADAPT |
| 9KX2wvAgVSo | 1:35:40 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[99].durationSeconds | ADAPT |
| uNQGP0yupn0 | 1:35:04 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[100].durationSeconds | ADAPT |
| WlYUt9wgi38 | 1:37:32 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[101].durationSeconds | ADOPT |
| sGuGBkH79iI | 1:35:12 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[102].durationSeconds | ADAPT |
| M-do5QhglGU | 1:33:46 | extended>=90m | OPT-01 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[103].durationSeconds | ADAPT |
| hXoKhQzmlko | 1:28:45 | long30-90m | OPT-04 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[104].durationSeconds | BEAT |
| Azyizl9w2xo | 6:47 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[105].durationSeconds | ADOPT |
| wLzIhhLQlqk | 6:00 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[106].durationSeconds | ADOPT |
| AmW7s7qd4mo | 5:01 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[107].durationSeconds | ADOPT |
| p8exeStSUMs | 5:04 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[108].durationSeconds | ADOPT |
| MOOSjYWdjYU | 5:06 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[109].durationSeconds | ADOPT |
| XwEUQp7iV8c | 3:42 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[110].durationSeconds | ADOPT |
| VNRmsACNSaY | 4:00 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[111].durationSeconds | ADOPT |
| SKtR7NVxYFA | 5:10 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[112].durationSeconds | ADOPT |
| -raiKzCpAjI | 4:38 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[113].durationSeconds | ADOPT |
| dQ5OhyAwXVg | 6:52 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[114].durationSeconds | ADOPT |
| MtrcTjJfWSY | 5:51 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[115].durationSeconds | ADAPT |
| -OTP2O-UHhI | 4:31 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[116].durationSeconds | ADAPT |
| mnz22bmvR_k | 4:42 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[117].durationSeconds | ADAPT |
| X-e8UPA6Ps0 | 5:30 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[118].durationSeconds | ADAPT |
| QnEPCfwek98 | 6:27 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[119].durationSeconds | ADAPT |
| ofGRixU8YrE | 11:23 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[120].durationSeconds | ADAPT |
| wn94ENxEsxk | 10:14 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[121].durationSeconds | ADAPT |
| 1LCmOHod1b4 | 13:12 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[122].durationSeconds | ADAPT |
| DCdfHKY5p8I | 3:55 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[123].durationSeconds | ADAPT |
| Ojouctb4uzw | 5:06 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[124].durationSeconds | ADAPT |
| _DisPAaBZqI | 10:15 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[125].durationSeconds | ADAPT |
| zwIOj2jWudk | 3:22 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[126].durationSeconds | ADAPT |
| ZXnuMY-C1so | 5:46 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[127].durationSeconds | ADAPT |
| fmZRT5yC7Wc | 6:35 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[128].durationSeconds | ADAPT |
| YVEFS_aJznk | 8:28 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[129].durationSeconds | ADAPT |
| Ui87uiV2PTY | 8:21 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[130].durationSeconds | ADAPT |
| BNvmfIhgBoo | 6:37 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[131].durationSeconds | ADAPT |
| z6PQGVcKXrk | 10:01 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[132].durationSeconds | ADAPT |
| R1FfoED7OGo | 4:25 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[133].durationSeconds | ADAPT |
| pOhEVBTBwm0 | 5:05 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[134].durationSeconds | ADOPT |
| RSA7bQImkM8 | 4:15 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[135].durationSeconds | ADOPT |
| QkV_5lNF1Lw | 6:24 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[136].durationSeconds | ADAPT |
| snrmXBH03LU | 3:28 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[137].durationSeconds | ADAPT |
| wmMEbrGq_nU | 5:27 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[138].durationSeconds | ADOPT |
| iKJiRLu8FKA | 3:04 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[139].durationSeconds | ADOPT |
| klorWr04oQg | 9:02 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[140].durationSeconds | ADOPT |
| -L7FCspdGGY | 4:53 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[141].durationSeconds | ADAPT |
| odAqkr-meG8 | 6:03 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[142].durationSeconds | ADAPT |
| nEb0BCNbbCw | 6:09 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[143].durationSeconds | ADAPT |
| yrdwsDxINps | 4:21 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[144].durationSeconds | ADOPT |
| zbD12lQ4L-c | 6:21 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[145].durationSeconds | ADAPT |
| 5dz1JGMqn0U | 4:39 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[146].durationSeconds | ADAPT |
| aEOfsRKTlv0 | 5:56 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[147].durationSeconds | ADAPT |
| eJqJFk7Gp8k | 4:00 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[148].durationSeconds | ADAPT |
| LByuGEoGPzU | 8:27 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[149].durationSeconds | ADOPT |
| aiJTAqu4gxs | 7:34 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[150].durationSeconds | ADAPT |
| SYwYrHKbNG8 | 3:49 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[151].durationSeconds | ADAPT |
| Lr5WfwUyu0o | 7:45 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[152].durationSeconds | ADAPT |
| ZDTJaYKHoLg | 5:21 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[153].durationSeconds | ADAPT |
| dFfY8L75T0Q | 6:16 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[154].durationSeconds | ADAPT |
| MbiwvA_pvFE | 4:55 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[155].durationSeconds | ADAPT |
| mo8OPP5FCTg | 13:36 | medium10-30m | OPT-02 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[156].durationSeconds | ADAPT |
| cc3vjDHWYx8 | 9:35 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[157].durationSeconds | ADAPT |
| D_XLu653GOo | 9:42 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[158].durationSeconds | ADAPT |
| U6nNfCMADTM | 5:34 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[159].durationSeconds | ADAPT |
| Atn7NMgaRbw | 6:02 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[160].durationSeconds | ADAPT |
| W-TadPbi--A | 5:45 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[161].durationSeconds | ADAPT |
| 45o1d_k76S0 | 5:53 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[162].durationSeconds | ADAPT |
| BUgTJ7IXNnY | 6:06 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[163].durationSeconds | ADAPT |
| QyR4TIbEJjo | 5:18 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[164].durationSeconds | ADAPT |
| E2W90VyhfMw | 4:48 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[165].durationSeconds | ADAPT |
| vuApQk27Jus | 6:41 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[166].durationSeconds | ADAPT |
| GzDvynMxMFg | 8:29 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[167].durationSeconds | ADAPT |
| 7FMTEmyyXHY | 6:45 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[168].durationSeconds | ADAPT |
| SI8GrBH47Oo | 6:07 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[169].durationSeconds | ADAPT |
| D8OmES6dHJM | 3:07 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[170].durationSeconds | ADAPT |
| 5YxEBD2jRXI | 5:09 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[171].durationSeconds | ADAPT |
| 0FQUJiAg5R8 | 3:31 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[172].durationSeconds | ADAPT |
| lhBo6uidRJQ | 3:15 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[173].durationSeconds | ADAPT |
| 8VajmNIHEI4 | 5:35 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[174].durationSeconds | ADAPT |
| 6BFrbitNQto | 4:08 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[175].durationSeconds | ADAPT |
| tFS0qiimHPY | 7:48 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[176].durationSeconds | ADAPT |
| _4lNvHjBxlY | 4:05 | short<10m | OPT-03 | INFERRED study-unit hypothesis | docs/research/playlists/dev-infrastructure.json#links[177].durationSeconds | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

Seven measured before/after dimensions computed from generated artefacts; 178 duration rows.

### Recovered Graph (Synthesised)

Five INFERRED hypotheses connect duration distribution and title clusters to study/process improvements, each with a measure and a transcript-validation step.

### Limitations

Hypotheses are unvalidated and no video was watched; measured improvements concern dossier artefacts only (LIMITATION).

### Unknowns

Whether any study-unit hypothesis improves real learning outcomes — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

No optimisation changes a strategic filter; AVOID items remain AVOID despite study-unit mapping.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 7 measured iterations with before/after numbers; 5 INFERRED hypotheses with validation steps; 178 mapped rows.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `18-optimisation-log.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Run OPT-H4 backfill only after an authenticated-fetch capability gate is approved.

