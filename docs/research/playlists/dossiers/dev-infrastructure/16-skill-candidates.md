# 16-skill-candidates — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-16 skill-mining engineer (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | reusable techniques → new skill candidates |

## Six-field record

- **Purpose**: Propose real DevOps/SRE skill candidates derived only from title/duration evidence.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].title`) + `11-infrastructure.md` hypotheses
- **Outputs**: `16-skill-candidates.md` (178 rows + candidate table)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-16 skill-mining engineer).
- **Evidence class**: INFERRED candidates; UNKNOWN in-video validation; no skill installed
- **Cross-reference**: `11-infrastructure.md`, `17-workflow-candidates.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "reusable techniques → new skill candidates", and one improvement dimension, "each candidate carries source title, steps, test and gate instead of a bare name".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `16-skill-candidates.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `16-skill-candidates.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — each candidate carries source title, steps, test and gate instead of a bare name.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Candidate skills (INFERRED — not installed, human approval required)

These are real DevOps/SRE skill candidates with concrete triggers, steps, tests and gates. **None is an observed video technique**; all are INFERRED from title/duration strings in `docs/research/playlists/dev-infrastructure.json#links[*]` and must be validated by the resolution step before adoption.

| ID | Candidate skill | Title evidence | INFERRED rationale | Steps | Test | Gate | Class | Citation |
|---|---|---|---|---|---|---|---|---|
| SC-SRE-01 | slo-error-budget-runbook | L7: SLIs SLOs and SLAs | IH-01; title names SLO trio and duration 21:57 | define SLI → set SLO → compute error budget → choose burn-rate alerts → review monthly | alert precision and burn-rate drift in staging | FSCA/FICA/POPIA screen before production use | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-02 | consensus-failure-drill | Raft / Paxos / consensus titles (16 title hits) | IH-02; repeated consensus cluster | select protocol → inject leader loss and partition → record quorum recovery → write post-mortem | time to quorum, divergent writes | human approval before fault injection | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-03 | causal-trace-id-scheme | happens-before / logical / vector clock titles | IH-03; 18 clock/time title hits | map events → assign causal IDs → detect out-of-order audit events → pilot on one service | out-of-order events per 10k writes | POPIA review of trace metadata | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-04 | quorum-budget-decision-record | Quorums / replication / Spanner titles | IH-04; 14 replication title hits | list read/write quorum options → model tail latency → choose configuration → record decision | p99 read latency, stale-read rate | human sign-off on data residency | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-05 | shard-key-cache-review | sharding / consistent hashing / Memcached titles | IH-05; cache and shard signals in titles | profile key distribution → check hot keys → define invalidation rule → add checklist gate | hot-key skew, stale-cache incidents | design review before merge | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-06 | chaos-byzantine-reply-matrix | Byzantine generals / BFT titles | IH-07; fault-model titles | enumerate replica faults → inject corrupt reply → verify detection → close matrix row | detection rate, false positives | human approval before chaos run | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-07 | two-phase-commit-migration-plan | Two-phase commit / distributed transaction titles | IH-09; transaction title cluster | map in-doubt states → write abort-path test → rehearse rollback → approve migration | in-doubt transaction count | FSCA/FICA reconciliation review | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-08 | storage-durability-comparison | GFS / HDFS / Spanner / Aurora titles | IH-06; storage-system title cluster | list replication settings → compare fsync semantics → record RPO/RTO → approve design | RPO/RTO under simulated node loss | FSCA record-keeping screen | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-09 | deployment-density-review | virtualization / scheduling / cluster titles | IH-08; cluster and scheduler title cluster | measure density → check noisy neighbours → set resource requests → record decision | CPU steal; pod eviction rate | human approval before production change | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-10 | batch-reconciliation-prototype | MapReduce / Spark / big-data titles | IH-10; batch-processing title cluster | prototype job → compare runtime/cost → record trade-off → approve schedule | job runtime; cost per run | cost approval before scheduled run | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |
| SC-SRE-11 | threat-model-review-gate | security / threat titles | IH-11; security title cluster | add threat-model section → list assets/trust boundaries → reviewer sign-off → archive | threat-model coverage per service | C06/C11 + POPIA screen | INFERRED | docs/research/playlists/dev-infrastructure.json#links[*].title |

## Item-level candidate mapping (178 rows)

| videoId | Hypothesis IDs | Candidate skill | Class | Citation | Filter |
|---|---|---|---|---|---|
| UEAMfLPZZhE | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[0].title | ADOPT |
| 1F3DEq8ML1U | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[1].title | ADOPT |
| S2osKiqQG9s | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[2].title | ADAPT |
| MDuWnzVnfpI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[3].title | ADOPT |
| LoGx_ldRBU0 | IH-07 | SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[4].title | ADAPT |
| y8f7ZG_UnGI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[5].title | ADOPT |
| 43TDfUNsM3E | IH-07 | SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[6].title | ADOPT |
| FQ_2N3AQu0M | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[7].title | ADAPT |
| mAyW-4LeXZo | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[8].title | ADAPT |
| OKHIdpOAxto | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[9].title | ADAPT |
| x-D8iFU1d-o | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[10].title | ADAPT |
| A8oamrHf_cQ | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[11].title | ADOPT |
| 77qpCahU3fo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[12].title | ADOPT |
| mBUCF1WGI_I | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[13].title | ADAPT |
| uNxl3BFcKSA | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[14].title | ADAPT |
| mlWOQuO55PE | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[15].title | ADAPT |
| rN6ma561tak | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[16].title | ADAPT |
| uXEYuDwm7e4 | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[17].title | ADAPT |
| -_rdWB9hN1c | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[18].title | ADAPT |
| noUNH3jDLC0 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[19].title | ADAPT |
| 9uCP3qHNbWw | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[20].title | ADAPT |
| OqqliwwG0SM | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[21].title | ADOPT |
| oeycOVX70aE | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[22].title | ADAPT |
| cQP8WApzIQQ | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[23].title | ADOPT |
| gA4YXUJX7t8 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[24].title | ADAPT |
| EpIgvowZr00 | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[25].title | ADAPT |
| M_teob23ZzY | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[26].title | ADAPT |
| UzzcUS2OHqo | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[27].title | ADAPT |
| 64Zp3tzNbpE | IH-02, IH-07 | SC-SRE-02/SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[28].title | ADAPT |
| 4r8Mz3MMivY | IH-02, IH-07 | SC-SRE-02/SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[29].title | ADAPT |
| pbmyrNjzdDk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[30].title | ADOPT |
| IXHzbCuADt0 | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[31].title | ADAPT |
| jJSh54J1s5o | IH-04, IH-06, IH-08 | SC-SRE-04/SC-SRE-08/SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[32].title | ADAPT |
| -pKNCjUhPjQ | IH-05 | SC-SRE-05 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[33].title | ADAPT |
| aDp99WDIM_4 | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[34].title | ADAPT |
| 4eW5SWBi7vs | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[35].title | ADAPT |
| Cw6Nj2evjSs | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[36].title | ADAPT |
| mzIoSW-cInA | IH-10 | SC-SRE-10 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[37].title | ADAPT |
| Myp8z0ybdzM | IH-05 | SC-SRE-05 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[38].title | ADAPT |
| fR_NB714EAI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[39].title | ADAPT |
| UKdLJ7-0iFM | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[40].title | ADAPT |
| K_euhRou98Y | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[41].title | AVOID |
| XvXK_vZ0BNw | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[42].title | AVOID |
| 7VbL89mKK3M | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[43].title | ADOPT |
| pMQzLVK39Kk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[44].title | ADOPT |
| BkSdD5VtyRM | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[45].title | ADOPT |
| C8nLSLs0fNw | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[46].title | ADOPT |
| MnYlwjuGcg8 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[47].title | ADOPT |
| _e4wNoTV3Gw | IH-07 | SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[48].title | ADAPT |
| LKpIirL8f-I | IH-01 | SC-SRE-01 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[49].title | ADOPT |
| QyKK8lcpzVQ | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[50].title | BEAT |
| SRsK-ZXTeZ0 | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[51].title | ADAPT |
| GX4595KeZyc | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[52].title | ADAPT |
| LFZDpF_A-BE | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[53].title | AVOID |
| Jp7T9qtuRIE | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[54].title | AVOID |
| f1ZJPEKeTEY | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[55].title | AVOID |
| MVPkHPEsC4Y | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[56].title | AVOID |
| W6qURtqrldc | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[57].title | ADOPT |
| k-Yaq8AHlFA | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[58].title | ADAPT |
| X0SAqsO1RxQ | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[59].title | AVOID |
| Fm8iUFM2iWU | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[60].title | ADAPT |
| 0JGDh2YzycI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[61].title | ADOPT |
| vXUi06sBMTU | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[62].title | ADOPT |
| 57WmZRV_m6o | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[63].title | ADAPT |
| cz5Oon-WQBw | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[64].title | ADOPT |
| JmxuYJRz_dM | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[65].title | ADAPT |
| IINPnOsDzg0 | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[66].title | ADAPT |
| Wq5nnU6GBzI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[67].title | ADOPT |
| VfErW42Tt_Q | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[68].title | ADAPT |
| LTWZlOSAYzk | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[69].title | ADAPT |
| IYj_9Kb0azw | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[70].title | ADAPT |
| eG0wE_M94JM | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[71].title | ADAPT |
| u0yYjN0OBmA | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[72].title | ADAPT |
| U1vAEUHjCro | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[73].title | ADAPT |
| HzynQENHG7Q | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[74].title | ADAPT |
| lKDsCGPaPx0 | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[75].title | ADAPT |
| X5Ukd7DrblU | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[76].title | ADAPT |
| S0lX1mf-fCk | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[77].title | ADAPT |
| CgeW_YbriB8 | IH-07 | SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[78].title | ADAPT |
| Ht38U8V3RPA | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[79].title | ADAPT |
| 76eHUzU13Fc | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[80].title | ADOPT |
| wUhqLOYC0G0 | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[81].title | ADAPT |
| NhAQU-7u-gg | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[82].title | ADAPT |
| V4jAaLjOGt0 | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[83].title | ADAPT |
| pRVE0ZM2nRk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[84].title | ADAPT |
| NDkf2vzfxOA | IH-11 | SC-SRE-11 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[85].title | ADAPT |
| rZPRjLMWOao | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[86].title | ADOPT |
| 3J9lqpMjA2I | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[87].title | ADAPT |
| UqY1tF3zxjc | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[88].title | ADAPT |
| 5BHizc7BPyE | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[89].title | ADAPT |
| buBGyECx69c | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[90].title | ADAPT |
| WK3FuD7f9g8 | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[91].title | ADAPT |
| 2LiHI9hGa7c | IH-07 | SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[92].title | ADOPT |
| 4hMkMpfKJkA | IH-07 | SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[93].title | ADOPT |
| n5zwre0phXI | IH-04 | SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[94].title | ADAPT |
| OTJlPJiTqRo | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[95].title | ADAPT |
| fYfX9IGUiVw | IH-02 | SC-SRE-02 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[96].title | ADAPT |
| wHpB44jtS4g | IH-02, IH-04 | SC-SRE-02/SC-SRE-04 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[97].title | ADAPT |
| InctqJZwCdo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[98].title | ADAPT |
| 9KX2wvAgVSo | IH-04, IH-05 | SC-SRE-04/SC-SRE-05 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[99].title | ADAPT |
| uNQGP0yupn0 | IH-05 | SC-SRE-05 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[100].title | ADAPT |
| WlYUt9wgi38 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[101].title | ADOPT |
| sGuGBkH79iI | IH-10 | SC-SRE-10 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[102].title | ADAPT |
| M-do5QhglGU | IH-10 | SC-SRE-10 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[103].title | ADAPT |
| hXoKhQzmlko | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[104].title | BEAT |
| Azyizl9w2xo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[105].title | ADOPT |
| wLzIhhLQlqk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[106].title | ADOPT |
| AmW7s7qd4mo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[107].title | ADOPT |
| p8exeStSUMs | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[108].title | ADOPT |
| MOOSjYWdjYU | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[109].title | ADOPT |
| XwEUQp7iV8c | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[110].title | ADOPT |
| VNRmsACNSaY | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[111].title | ADOPT |
| SKtR7NVxYFA | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[112].title | ADOPT |
| -raiKzCpAjI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[113].title | ADOPT |
| dQ5OhyAwXVg | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[114].title | ADOPT |
| MtrcTjJfWSY | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[115].title | ADAPT |
| -OTP2O-UHhI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[116].title | ADAPT |
| mnz22bmvR_k | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[117].title | ADAPT |
| X-e8UPA6Ps0 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[118].title | ADAPT |
| QnEPCfwek98 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[119].title | ADAPT |
| ofGRixU8YrE | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[120].title | ADAPT |
| wn94ENxEsxk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[121].title | ADAPT |
| 1LCmOHod1b4 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[122].title | ADAPT |
| DCdfHKY5p8I | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[123].title | ADAPT |
| Ojouctb4uzw | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[124].title | ADAPT |
| _DisPAaBZqI | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[125].title | ADAPT |
| zwIOj2jWudk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[126].title | ADAPT |
| ZXnuMY-C1so | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[127].title | ADAPT |
| fmZRT5yC7Wc | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[128].title | ADAPT |
| YVEFS_aJznk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[129].title | ADAPT |
| Ui87uiV2PTY | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[130].title | ADAPT |
| BNvmfIhgBoo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[131].title | ADAPT |
| z6PQGVcKXrk | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[132].title | ADAPT |
| R1FfoED7OGo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[133].title | ADAPT |
| pOhEVBTBwm0 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[134].title | ADOPT |
| RSA7bQImkM8 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[135].title | ADOPT |
| QkV_5lNF1Lw | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[136].title | ADAPT |
| snrmXBH03LU | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[137].title | ADAPT |
| wmMEbrGq_nU | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[138].title | ADOPT |
| iKJiRLu8FKA | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[139].title | ADOPT |
| klorWr04oQg | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[140].title | ADOPT |
| -L7FCspdGGY | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[141].title | ADAPT |
| odAqkr-meG8 | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[142].title | ADAPT |
| nEb0BCNbbCw | IH-08 | SC-SRE-09 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[143].title | ADAPT |
| yrdwsDxINps | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[144].title | ADOPT |
| zbD12lQ4L-c | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[145].title | ADAPT |
| 5dz1JGMqn0U | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[146].title | ADAPT |
| aEOfsRKTlv0 | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[147].title | ADAPT |
| eJqJFk7Gp8k | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[148].title | ADAPT |
| LByuGEoGPzU | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[149].title | ADOPT |
| aiJTAqu4gxs | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[150].title | ADAPT |
| SYwYrHKbNG8 | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[151].title | ADAPT |
| Lr5WfwUyu0o | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[152].title | ADAPT |
| ZDTJaYKHoLg | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[153].title | ADAPT |
| dFfY8L75T0Q | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[154].title | ADAPT |
| MbiwvA_pvFE | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[155].title | ADAPT |
| mo8OPP5FCTg | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[156].title | ADAPT |
| cc3vjDHWYx8 | IH-03 | SC-SRE-03 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[157].title | ADAPT |
| D_XLu653GOo | (none) | no candidate from title | INFERRED | docs/research/playlists/dev-infrastructure.json#links[158].title | ADAPT |
| U6nNfCMADTM | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[159].title | ADAPT |
| Atn7NMgaRbw | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[160].title | ADAPT |
| W-TadPbi--A | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[161].title | ADAPT |
| 45o1d_k76S0 | IH-11 | SC-SRE-11 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[162].title | ADAPT |
| BUgTJ7IXNnY | IH-11 | SC-SRE-11 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[163].title | ADAPT |
| QyR4TIbEJjo | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[164].title | ADAPT |
| E2W90VyhfMw | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[165].title | ADAPT |
| vuApQk27Jus | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[166].title | ADAPT |
| GzDvynMxMFg | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[167].title | ADAPT |
| 7FMTEmyyXHY | IH-04, IH-06 | SC-SRE-04/SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[168].title | ADAPT |
| SI8GrBH47Oo | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[169].title | ADAPT |
| D8OmES6dHJM | IH-09 | SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[170].title | ADAPT |
| 5YxEBD2jRXI | IH-06, IH-07 | SC-SRE-08/SC-SRE-06 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[171].title | ADAPT |
| 0FQUJiAg5R8 | IH-06, IH-09 | SC-SRE-08/SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[172].title | ADAPT |
| lhBo6uidRJQ | IH-06, IH-09 | SC-SRE-08/SC-SRE-07 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[173].title | ADAPT |
| 8VajmNIHEI4 | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[174].title | ADAPT |
| 6BFrbitNQto | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[175].title | ADAPT |
| tFS0qiimHPY | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[176].title | ADAPT |
| _4lNvHjBxlY | IH-06 | SC-SRE-08 | INFERRED | docs/research/playlists/dev-infrastructure.json#links[177].title | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 titles and 178 durations from the canonical packet; 11 hypothesis rows in `11-infrastructure.md`.

### Recovered Graph (Synthesised)

Nine candidate skills map to INFERRED hypothesis families; every candidate has a named test and a human/governance gate before installation.

### Limitations

No candidate is installed and none is validated against video content (LIMITATION).

### Unknowns

Whether a candidate duplicates a technique actually taught in a video — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

Candidates touching money/data/production require the FSCA/FICA/POPIA screen and human authorisation before use.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 rows mapped; 9 real DevOps/SRE skill candidates with steps, tests and gates.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `16-skill-candidates.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Submit SC-SRE-01 and SC-SRE-02 to the human-authorisation gate before any installation.

