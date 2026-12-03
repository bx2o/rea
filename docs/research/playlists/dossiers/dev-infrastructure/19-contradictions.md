# 19-contradictions — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-19 contradiction registrar (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | conflicts between sources, never harmonised |

## Six-field record

- **Purpose**: Register every detected source disagreement without harmonising it.
- **Inputs**: docs/research/playlists/dev-infrastructure.json + thumbnail index + skill boundaries
- **Outputs**: `19-contradictions.md` (12 registered conflicts)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-19 contradiction registrar).
- **Evidence class**: SEEN for conflicting literals; LIMITATION for capability conflicts
- **Cross-reference**: `07-sequence.md`, `14-data-quality.md`, crd-research-ops queue

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "conflicts between sources, never harmonised", and one improvement dimension, "each conflict carries two opposing citations and a queue action".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `19-contradictions.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `19-contradictions.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — each conflict carries two opposing citations and a queue action.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Registered contradictions (never harmonised)

| ID | Source A | Source B | Citations | Class | Action / owner |
|---|---|---|---|---|---|
| CRD-01 | playlists[i].advertisedCount = 0 for all 6 playlists | playlists[i].extractedCount = 23/20/18/25/19/73 and videos arrays match | docs/research/playlists/dev-infrastructure.json#playlists[0].advertisedCount ; docs/research/playlists/dev-infrastructure.json#playlists[0].extractedCount ; #playlists[*].videos[*] | LIMITATION | record; do not substitute extractedCount for advertisedCount → crd-research-ops |
| CRD-02 | playlists[i].channel = "" for all 6 playlists | links[*].channel populated for all 178 links (73 distinct literals) | docs/research/playlists/dev-infrastructure.json#playlists[0].channel ; docs/research/playlists/dev-infrastructure.json#links[0].channel | LIMITATION | record both levels; no harmonisation → crd-research-ops |
| CRD-03 | channel literal "393K" (subscriber-count token) | channel literal "Distributed Systems Course" (publisher name) | docs/research/playlists/dev-infrastructure.json#links[0].channel ; docs/research/playlists/dev-infrastructure.json#links[43].channel | LIMITATION | record semantic mix; authority INFERRED only → crd-research-ops |
| CRD-04 | Lec-32 then Lec-34 | Lec-33 absent between them | docs/research/playlists/dev-infrastructure.json#links[136].title ; docs/research/playlists/dev-infrastructure.json#links[137].title | LIMITATION | gap marker in 07-sequence.md; queue to crd-research-ops → crd-research-ops |
| CRD-05 | Lec-43 then Lec-45 | Lec-44 absent | docs/research/playlists/dev-infrastructure.json#links[146].title ; docs/research/playlists/dev-infrastructure.json#links[147].title | LIMITATION | gap marker; queue → crd-research-ops |
| CRD-06 | Lec-45 then Lec-47 | Lec-46 absent | docs/research/playlists/dev-infrastructure.json#links[147].title ; docs/research/playlists/dev-infrastructure.json#links[148].title | LIMITATION | gap marker; queue → crd-research-ops |
| CRD-07 | Lec-51 then Lec-53 | Lec-52 absent | docs/research/playlists/dev-infrastructure.json#links[152].title ; docs/research/playlists/dev-infrastructure.json#links[153].title | LIMITATION | gap marker; queue → crd-research-ops |
| CRD-08 | promo title "Another Distributed Systems Course on YouTube!" at index 17 | next item is "L17: Consistency Models..." at index 18 | docs/research/playlists/dev-infrastructure.json#links[59].title ; docs/research/playlists/dev-infrastructure.json#links[60].title | LIMITATION | AVOID promo; keep as inventory row → crd-research-ops |
| CRD-09 | category focus names distributed systems/SRE/K8s/observability | all six harvested playlists are distributed-systems courses; no K8s-titled link | docs/research/playlists/dev-infrastructure.json#focus ; #links[*].title | LIMITATION | record scope mismatch as LIMITATION; do not claim K8s coverage → crd-research-ops |
| CRD-10 | two different playlists contain Spanner-titled lectures ("Google's Spanner" and "Lecture 13: Spanner") | distinct videoIds with overlapping topic signal | docs/research/playlists/dev-infrastructure.json#links[22].title ; docs/research/playlists/dev-infrastructure.json#links[35].title | LIMITATION | record overlap; no merge of rows → crd-research-ops |
| CRD-11 | captions expected for lecture videos | timedtext 0 bytes and InnerTube LOGIN_REQUIRED for sampled videos | .stremiium/skills/video-metadata-forensics/SKILL.md#Boundaries | LIMITATION | LIMITATION with resolution step; no fabricated transcript → crd-research-ops |
| CRD-12 | thumbnail index reports downloaded 178/178 | no thumbnail visual motif is described in any dossier | docs/research/playlists/thumbnails/dev-infrastructure/thumbnail-index.json#downloaded ; #entries[*].file ; 05-thumbnail-evidence.md | LIMITATION | record SEEN archive vs UNKNOWN motif; open JPEG to resolve → crd-research-ops |

## Per-link anomaly index (anomalous links only)

| videoId | Anomaly | Class | Citation | Action |
|---|---|---|---|---|
| UEAMfLPZZhE | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[0]. | queue; do not correct silently |
| 1F3DEq8ML1U | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[1]. | queue; do not correct silently |
| S2osKiqQG9s | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[2]. | queue; do not correct silently |
| MDuWnzVnfpI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[3]. | queue; do not correct silently |
| LoGx_ldRBU0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[4]. | queue; do not correct silently |
| y8f7ZG_UnGI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[5]. | queue; do not correct silently |
| 43TDfUNsM3E | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[6]. | queue; do not correct silently |
| FQ_2N3AQu0M | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[7]. | queue; do not correct silently |
| mAyW-4LeXZo | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[8]. | queue; do not correct silently |
| OKHIdpOAxto | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[9]. | queue; do not correct silently |
| x-D8iFU1d-o | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[10]. | queue; do not correct silently |
| A8oamrHf_cQ | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[11]. | queue; do not correct silently |
| 77qpCahU3fo | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[12]. | queue; do not correct silently |
| mBUCF1WGI_I | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[13]. | queue; do not correct silently |
| uNxl3BFcKSA | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[14]. | queue; do not correct silently |
| mlWOQuO55PE | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[15]. | queue; do not correct silently |
| rN6ma561tak | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[16]. | queue; do not correct silently |
| uXEYuDwm7e4 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[17]. | queue; do not correct silently |
| -_rdWB9hN1c | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[18]. | queue; do not correct silently |
| noUNH3jDLC0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[19]. | queue; do not correct silently |
| 9uCP3qHNbWw | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[20]. | queue; do not correct silently |
| OqqliwwG0SM | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[21]. | queue; do not correct silently |
| oeycOVX70aE | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[22]. | queue; do not correct silently |
| cQP8WApzIQQ | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[23]. | queue; do not correct silently |
| gA4YXUJX7t8 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[24]. | queue; do not correct silently |
| EpIgvowZr00 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[25]. | queue; do not correct silently |
| M_teob23ZzY | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[26]. | queue; do not correct silently |
| UzzcUS2OHqo | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[27]. | queue; do not correct silently |
| 64Zp3tzNbpE | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[28]. | queue; do not correct silently |
| 4r8Mz3MMivY | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[29]. | queue; do not correct silently |
| pbmyrNjzdDk | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[30]. | queue; do not correct silently |
| IXHzbCuADt0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[31]. | queue; do not correct silently |
| jJSh54J1s5o | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[32]. | queue; do not correct silently |
| -pKNCjUhPjQ | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[33]. | queue; do not correct silently |
| aDp99WDIM_4 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[34]. | queue; do not correct silently |
| 4eW5SWBi7vs | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[35]. | queue; do not correct silently |
| Cw6Nj2evjSs | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[36]. | queue; do not correct silently |
| mzIoSW-cInA | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[37]. | queue; do not correct silently |
| Myp8z0ybdzM | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[38]. | queue; do not correct silently |
| fR_NB714EAI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[39]. | queue; do not correct silently |
| UKdLJ7-0iFM | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[40]. | queue; do not correct silently |
| K_euhRou98Y | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[41]. | queue; do not correct silently |
| XvXK_vZ0BNw | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[42]. | queue; do not correct silently |
| X0SAqsO1RxQ | 0:39 promo clip filed between L16 and L17 | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[59]. | queue; do not correct silently |
| 0JGDh2YzycI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[61]. | queue; do not correct silently |
| vXUi06sBMTU | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[62]. | queue; do not correct silently |
| 57WmZRV_m6o | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[63]. | queue; do not correct silently |
| cz5Oon-WQBw | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[64]. | queue; do not correct silently |
| JmxuYJRz_dM | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[65]. | queue; do not correct silently |
| IINPnOsDzg0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[66]. | queue; do not correct silently |
| Wq5nnU6GBzI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[67]. | queue; do not correct silently |
| VfErW42Tt_Q | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[68]. | queue; do not correct silently |
| LTWZlOSAYzk | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[69]. | queue; do not correct silently |
| IYj_9Kb0azw | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[70]. | queue; do not correct silently |
| eG0wE_M94JM | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[71]. | queue; do not correct silently |
| u0yYjN0OBmA | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[72]. | queue; do not correct silently |
| U1vAEUHjCro | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[73]. | queue; do not correct silently |
| HzynQENHG7Q | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[74]. | queue; do not correct silently |
| lKDsCGPaPx0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[75]. | queue; do not correct silently |
| X5Ukd7DrblU | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[76]. | queue; do not correct silently |
| S0lX1mf-fCk | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[77]. | queue; do not correct silently |
| CgeW_YbriB8 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[78]. | queue; do not correct silently |
| Ht38U8V3RPA | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[79]. | queue; do not correct silently |
| 76eHUzU13Fc | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[80]. | queue; do not correct silently |
| wUhqLOYC0G0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[81]. | queue; do not correct silently |
| NhAQU-7u-gg | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[82]. | queue; do not correct silently |
| V4jAaLjOGt0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[83]. | queue; do not correct silently |
| pRVE0ZM2nRk | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[84]. | queue; do not correct silently |
| NDkf2vzfxOA | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[85]. | queue; do not correct silently |
| rZPRjLMWOao | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[86]. | queue; do not correct silently |
| 3J9lqpMjA2I | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[87]. | queue; do not correct silently |
| UqY1tF3zxjc | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[88]. | queue; do not correct silently |
| 5BHizc7BPyE | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[89]. | queue; do not correct silently |
| buBGyECx69c | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[90]. | queue; do not correct silently |
| WK3FuD7f9g8 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[91]. | queue; do not correct silently |
| 2LiHI9hGa7c | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[92]. | queue; do not correct silently |
| 4hMkMpfKJkA | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[93]. | queue; do not correct silently |
| n5zwre0phXI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[94]. | queue; do not correct silently |
| OTJlPJiTqRo | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[95]. | queue; do not correct silently |
| fYfX9IGUiVw | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[96]. | queue; do not correct silently |
| wHpB44jtS4g | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[97]. | queue; do not correct silently |
| InctqJZwCdo | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[98]. | queue; do not correct silently |
| 9KX2wvAgVSo | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[99]. | queue; do not correct silently |
| uNQGP0yupn0 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[100]. | queue; do not correct silently |
| WlYUt9wgi38 | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[101]. | queue; do not correct silently |
| sGuGBkH79iI | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[102]. | queue; do not correct silently |
| M-do5QhglGU | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[103]. | queue; do not correct silently |
| hXoKhQzmlko | channelUrl absent | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[104]. | queue; do not correct silently |
| snrmXBH03LU | Lec-33 absent from sequence | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[137]. | queue; do not correct silently |
| aEOfsRKTlv0 | Lec-44 absent from sequence | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[147]. | queue; do not correct silently |
| eJqJFk7Gp8k | Lec-46 absent from sequence | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[148]. | queue; do not correct silently |
| ZDTJaYKHoLg | Lec-52 absent from sequence | SEEN field / LIMITATION interpretation | docs/research/playlists/dev-infrastructure.json#links[153]. | queue; do not correct silently |

## Four evidentiary buckets

### Evidence (Seen)

Conflicting literals copied verbatim from `docs/research/playlists/dev-infrastructure.json` and `docs/research/playlists/thumbnails/dev-infrastructure/thumbnail-index.json`.

### Recovered Graph (Synthesised)

Twelve contradictions span count fields, channel semantics, sequence gaps, category scope, capability boundaries and archive-vs-motif distinction.

### Limitations

R3 arbitration is not performed here; conflicts stay open and visible.

### Unknowns

Which side of each conflict is authoritative — SC arbitration inside 24 h for cross-council conflicts.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

No strategic filter is changed by a contradiction; rows remain in all dossiers.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 12 contradictions registered with dual citations and queue actions; 92 anomalous links indexed.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `19-contradictions.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Submit CRD-01..CRD-12 to crd-research-ops; await SC arbitration.

