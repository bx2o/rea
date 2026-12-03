# 11 — Infrastructure Analyst (RND-11)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Extract advertised hardware, kernel, parallelism and tooling signals and state what can be verified about deployment from metadata. |
| Inputs | `#links[].title` (127); `_generated/infra.md`; CS336 lecture titles 2025/2026; NPTEL Lec 06/20. |
| Outputs | This dossier; 127 infrastructure rows; a verified-vs-advertised tooling register for `16-skill-candidates.md`. |
| Owning council | C11 Dev Engineering with `crd-deployment` and `crd-resource-cost-governor`. |
| Evidence class | SEEN (title tokens), INFERRED (toolchain path), UNKNOWN (actual deployment/setup shown). |
| Cross-reference | `09-artifact-hunt.md`; `12-cost.md`; `04-duration-pacing.md`. |

## Process log (single focus: infrastructure token)

1. **DECLARE_FOCUS** — variable: infrastructure token in title. Dimension improved: separating hardware/tool names from generic series words.
2. **LOAD_ITEM** — one title at a time.
3. **EXTRACT** — matched GPU, TPU, Kernels, Triton, XLA, Parallelism, PyTorch, einops, HuggingFace, Resource Accounting, Scaling Law, Systems, Mixture of experts, Quantization.
4. **GRADE** — token SEEN; toolchain path INFERRED; deployment claim UNKNOWN.
5. **RECORD** — `_generated/infra.md`: 127 rows; 22 hits, 105 with `—`.
6. **VERIFY** — hit counts: Parallelism 4, PyTorch 3 (+1 `Pytorch`), Systems 3, GPU 2, Kernels 2, Scaling Law 2 (+2 `Scaling law` variants), and single hits for TPU-adjacent, XLA, HuggingFace, MoE, Quantization; rows sum to 127.
7. **IMPROVE** — collapsed the `Systems` hits into a separate "generic systems wording" note so they are not mistaken for a product deployment.
8. **ITERATE** — 127 rows scanned once.

## Evidence (Seen)

- 22/127 link rows contain an infrastructure token (axis = link rows).
- `GPU`: `izZba4UA7iY` (CS336 2026 Lec 5 "GPUs, TPUs") and `6OBtO9niT00` (CS336 2025 Lec 5 "GPUs").
- `Kernels`: `xnDHaNUvHBg` (2026 Lec 6 "Kernels, Triton, XLA") and `E8Mju53VB00` (2025 Lec 6 "Kernels, Triton").
- `Parallelism`: `SzpOcwdIL0Y` and `6-cXp-aOmdg` (2026 Lec 7/8), `l1RJcDjzK8M` and `LHpr5ytssLo` (2025 Lec 7/8 "Parallelism 1/2").
- `Scaling law(s)`: `Q15rhEWZPQ4` (2026 Lec 9), `vTfEyOyzV9E` (2026 Lec 11), `6Q-ESEmDf4Q` (2025 Lec 9), `OSYuUqGBQxw` (2025 Lec 11).
- `Mixture of experts`: `LPv1KfUXLCo` (2025 Lec 4); `Resource Accounting`: `msHyYioAyNE` (2025 Lec 2); `HuggingFace`: `dHqggovEOwk` (NPTEL Lec 20); `Quantization`: `Kx5x3HYBDls` (NPTEL Lec 30).
- `Systems`: `25KIyaeI_Fg` (CME295 2026 Lec 5 "LLM Systems") and two other title uses of the word.

## Recovered Graph (Synthesised)

- `INFERRED`: CS336 advertises a two-year stable systems spine — tokenization → PyTorch → architectures → hardware → kernels → parallelism → scaling → inference — with 2026 adding TPU and XLA names.
- `INFERRED`: scaling laws are split across two consecutive lectures in both years, indicating a deliberately paced topic rather than a one-off.
- `INFERRED`: no title mentions Kubernetes, Docker, Terraform, cloud provider, serving framework, observability stack, SLA or cost dashboard; production deployment is not advertised.
- `INFERRED`: `LLM Systems` in CME295 is a series label, not evidence of a deployed system.

## Limitations

- Advertised tooling names do not establish versions, configurations or whether code runs (`LIMITATION`, source `#links[].title`).
- No captions, slides or descriptions exist in the packet; no deployment architecture can be reconstructed.
- `Scaling Law` vs `Scaling law` case variants are preserved in the table; aggregated count is 4 rows, not 2.

## Unknowns

- Actual infra demonstrations, cluster setup and benchmark numbers — `UNKNOWN`. Resolution step: authenticated captions + `yt-dlp`/`ffmpeg` frame extraction, then read slides/logs from frames.
- Whether any video references an internal Neobank stack — `UNKNOWN`. Resolution step: full-text search of enriched captions after extraction.
- Hardware requirements for replaying the lectures — `UNKNOWN`. Resolution step: derive from extracted code/notebooks once available.

## Strategic filter

- **ADOPT** — the CS336 systems spine as a training-plan reference for RND engineering onboarding.
- **ADAPT** — NPTEL's quantization/PEFT lectures into a resource-efficiency module for cost governance.
- **AVOID** — claiming the corpus teaches production deployment; no title advertises it.
- **BEAT** — add a `deployment_topics` field to future harvests and screen for serving/observability gaps explicitly.

## Infrastructure rows (127; axis = link rows in packet order)

| # | videoId | infrastructure/tooling token in title | deployment claim | class |
|--- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | — | none verifiable from metadata | UNKNOWN (content) |
| 002 | JNnUGln7C58 | — | none verifiable from metadata | UNKNOWN (content) |
| 003 | uoSynlTDyMs | — | none verifiable from metadata | UNKNOWN (content) |
| 004 | l07K2cdLofM | — | none verifiable from metadata | UNKNOWN (content) |
| 005 | 1S5nJp-qRs8 | — | none verifiable from metadata | UNKNOWN (content) |
| 006 | nU2a2lm6vDE | — | none verifiable from metadata | UNKNOWN (content) |
| 007 | 25KIyaeI_Fg | Systems | none verifiable from metadata | SEEN (title) |
| 008 | 3Vaj0Oka_t4 | — | none verifiable from metadata | UNKNOWN (content) |
| 009 | S3bCDcJhz4s | — | none verifiable from metadata | UNKNOWN (content) |
| 010 | GaIeu3npx04 | — | none verifiable from metadata | UNKNOWN (content) |
| 011 | 114i2Kz-LZA | — | none verifiable from metadata | UNKNOWN (content) |
| 012 | oyLUvz9nR6E | — | none verifiable from metadata | UNKNOWN (content) |
| 013 | iNaRBp4T57Q | — | none verifiable from metadata | UNKNOWN (content) |
| 014 | IvXTl3yj-4Y | — | none verifiable from metadata | UNKNOWN (content) |
| 015 | HpFdSlMeXzQ | — | none verifiable from metadata | UNKNOWN (content) |
| 016 | WUUq6TVAu8U | — | none verifiable from metadata | UNKNOWN (content) |
| 017 | agN3AlfGFrk | — | none verifiable from metadata | UNKNOWN (content) |
| 018 | _WaR2fjZpEQ | — | none verifiable from metadata | UNKNOWN (content) |
| 019 | tr-CUpw--ck | — | none verifiable from metadata | UNKNOWN (content) |
| 020 | Q86qzJ1K1Ss | — | none verifiable from metadata | UNKNOWN (content) |
| 021 | 8fNP4N46RRo | — | none verifiable from metadata | UNKNOWN (content) |
| 022 | h-7S6HNq0Vg | — | none verifiable from metadata | UNKNOWN (content) |
| 023 | k5Fh-UgTuCo | — | none verifiable from metadata | UNKNOWN (content) |
| 024 | PmW_TMQ3l0I | — | none verifiable from metadata | UNKNOWN (content) |
| 025 | VlA_jt_3Qc4 | — | none verifiable from metadata | UNKNOWN (content) |
| 026 | yT84Y5zCnaA | — | none verifiable from metadata | UNKNOWN (content) |
| 027 | Ub3GoFaUcds | — | none verifiable from metadata | UNKNOWN (content) |
| 028 | Q5baLehv5So | — | none verifiable from metadata | UNKNOWN (content) |
| 029 | vRQs7qfIDaU | — | none verifiable from metadata | UNKNOWN (content) |
| 030 | ebnX5Ur1hBk | — | none verifiable from metadata | UNKNOWN (content) |
| 031 | SQ3fZ1sAqXI | — | none verifiable from metadata | UNKNOWN (content) |
| 032 | UVX7SYGCKkA | — | none verifiable from metadata | UNKNOWN (content) |
| 033 | TO0CqzqiArM | — | none verifiable from metadata | UNKNOWN (content) |
| 034 | 35X6zlhoCy4 | — | none verifiable from metadata | UNKNOWN (content) |
| 035 | J7ruSOIzhrE | — | none verifiable from metadata | UNKNOWN (content) |
| 036 | vRTcE19M-KE | Systems | none verifiable from metadata | SEEN (title) |
| 037 | 9vM4p9NN0Ts | — | none verifiable from metadata | UNKNOWN (content) |
| 038 | Ub3GoFaUcds | — | none verifiable from metadata | UNKNOWN (content) |
| 039 | yT84Y5zCnaA | — | none verifiable from metadata | UNKNOWN (content) |
| 040 | Q5baLehv5So | — | none verifiable from metadata | UNKNOWN (content) |
| 041 | VlA_jt_3Qc4 | — | none verifiable from metadata | UNKNOWN (content) |
| 042 | PmW_TMQ3l0I | — | none verifiable from metadata | UNKNOWN (content) |
| 043 | k5Fh-UgTuCo | — | none verifiable from metadata | UNKNOWN (content) |
| 044 | h-7S6HNq0Vg | — | none verifiable from metadata | UNKNOWN (content) |
| 045 | 8fNP4N46RRo | — | none verifiable from metadata | UNKNOWN (content) |
| 046 | Q86qzJ1K1Ss | — | none verifiable from metadata | UNKNOWN (content) |
| 047 | JuoVZkPBiKk | — | none verifiable from metadata | UNKNOWN (content) |
| 048 | kuYAsz7zspQ | PyTorch | none verifiable from metadata | SEEN (title) |
| 049 | lVynu4bo1rY | — | none verifiable from metadata | UNKNOWN (content) |
| 050 | cKSwj_qZ8Jg | — | none verifiable from metadata | UNKNOWN (content) |
| 051 | izZba4UA7iY | GPU | none verifiable from metadata | SEEN (title) |
| 052 | xnDHaNUvHBg | Kernels | none verifiable from metadata | SEEN (title) |
| 053 | SzpOcwdIL0Y | Parallelism | none verifiable from metadata | SEEN (title) |
| 054 | 6-cXp-aOmdg | Parallelism | none verifiable from metadata | SEEN (title) |
| 055 | Q15rhEWZPQ4 | Scaling Law | none verifiable from metadata | SEEN (title) |
| 056 | EfM546A79aM | — | none verifiable from metadata | UNKNOWN (content) |
| 057 | vTfEyOyzV9E | Scaling Law | none verifiable from metadata | SEEN (title) |
| 058 | JpAxdTWQJxM | — | none verifiable from metadata | UNKNOWN (content) |
| 059 | -qm0ln33G24 | — | none verifiable from metadata | UNKNOWN (content) |
| 060 | 5sxHosTLPF8 | — | none verifiable from metadata | UNKNOWN (content) |
| 061 | 2oH6PWPrYFo | — | none verifiable from metadata | UNKNOWN (content) |
| 062 | dIFAi87Ws4E | — | none verifiable from metadata | UNKNOWN (content) |
| 063 | 26FtD08ZpOU | — | none verifiable from metadata | UNKNOWN (content) |
| 064 | 9EEm4iMAF5s | — | none verifiable from metadata | UNKNOWN (content) |
| 065 | -DGMjrOiyO8 | — | none verifiable from metadata | UNKNOWN (content) |
| 066 | ayABIBis9Q0 | — | none verifiable from metadata | UNKNOWN (content) |
| 067 | c_U-6OqbldQ | — | none verifiable from metadata | UNKNOWN (content) |
| 068 | UgOmrFkn9-U | — | none verifiable from metadata | UNKNOWN (content) |
| 069 | guNsMPj1U-c | — | none verifiable from metadata | UNKNOWN (content) |
| 070 | mIV5H0tSJPg | — | none verifiable from metadata | UNKNOWN (content) |
| 071 | CqYjJ7MXEeU | PyTorch | none verifiable from metadata | SEEN (title) |
| 072 | KKJxzPxhkdo | — | none verifiable from metadata | UNKNOWN (content) |
| 073 | PLfVoP3Fn7g | — | none verifiable from metadata | UNKNOWN (content) |
| 074 | PcxUVCmvsAM | — | none verifiable from metadata | UNKNOWN (content) |
| 075 | PJT7T7cVYSQ | — | none verifiable from metadata | UNKNOWN (content) |
| 076 | tWAr06PTuiU | — | none verifiable from metadata | UNKNOWN (content) |
| 077 | 5fMOJxJ5Ezc | — | none verifiable from metadata | UNKNOWN (content) |
| 078 | QRcjIOnIeOo | — | none verifiable from metadata | UNKNOWN (content) |
| 079 | Is-1zHabOq8 | — | none verifiable from metadata | UNKNOWN (content) |
| 080 | ofsTGSeakbE | — | none verifiable from metadata | UNKNOWN (content) |
| 081 | tjiXhpruvkE | — | none verifiable from metadata | UNKNOWN (content) |
| 082 | ey3u041VYiM | PyTorch | none verifiable from metadata | SEEN (title) |
| 083 | WZOqXkld9mk | — | none verifiable from metadata | UNKNOWN (content) |
| 084 | NB_4dkfJf_w | — | none verifiable from metadata | UNKNOWN (content) |
| 085 | dHqggovEOwk | HuggingFace | none verifiable from metadata | SEEN (title) |
| 086 | TPDiqPnJDTs | — | none verifiable from metadata | UNKNOWN (content) |
| 087 | sXPggianwos | — | none verifiable from metadata | UNKNOWN (content) |
| 088 | 6BXqKzOwObo | — | none verifiable from metadata | UNKNOWN (content) |
| 089 | iAvWWIDaUEw | — | none verifiable from metadata | UNKNOWN (content) |
| 090 | 0BsWItDlpxA | — | none verifiable from metadata | UNKNOWN (content) |
| 091 | tuAhkRhQq6A | — | none verifiable from metadata | UNKNOWN (content) |
| 092 | CAIoHdPI5mo | — | none verifiable from metadata | UNKNOWN (content) |
| 093 | xIQcWDrSrwo | — | none verifiable from metadata | UNKNOWN (content) |
| 094 | S0l-qUniC54 | — | none verifiable from metadata | UNKNOWN (content) |
| 095 | Kx5x3HYBDls | Quantization | none verifiable from metadata | SEEN (title) |
| 096 | q6VDs4B0dsY | — | none verifiable from metadata | UNKNOWN (content) |
| 097 | fpW3m_cEFJs | — | none verifiable from metadata | UNKNOWN (content) |
| 098 | _do3vOopK20 | — | none verifiable from metadata | UNKNOWN (content) |
| 099 | L14XWBvOCcU | — | none verifiable from metadata | UNKNOWN (content) |
| 100 | fKlO9Ss5bdA | — | none verifiable from metadata | UNKNOWN (content) |
| 101 | _JvTIUhdx-8 | — | none verifiable from metadata | UNKNOWN (content) |
| 102 | YOCwZu0pbPo | — | none verifiable from metadata | UNKNOWN (content) |
| 103 | SQ3fZ1sAqXI | — | none verifiable from metadata | UNKNOWN (content) |
| 104 | msHyYioAyNE | Pytorch | none verifiable from metadata | SEEN (title) |
| 105 | ptFiH_bHnJw | — | none verifiable from metadata | UNKNOWN (content) |
| 106 | LPv1KfUXLCo | Mixture of experts | none verifiable from metadata | SEEN (title) |
| 107 | 6OBtO9niT00 | GPU | none verifiable from metadata | SEEN (title) |
| 108 | E8Mju53VB00 | Kernels | none verifiable from metadata | SEEN (title) |
| 109 | l1RJcDjzK8M | Parallelism | none verifiable from metadata | SEEN (title) |
| 110 | LHpr5ytssLo | Parallelism | none verifiable from metadata | SEEN (title) |
| 111 | 6Q-ESEmDf4Q | Scaling law | none verifiable from metadata | SEEN (title) |
| 112 | fcgPYo3OtV0 | — | none verifiable from metadata | UNKNOWN (content) |
| 113 | OSYuUqGBQxw | Scaling law | none verifiable from metadata | SEEN (title) |
| 114 | x-R5l2HsXqM | — | none verifiable from metadata | UNKNOWN (content) |
| 115 | WePxmeXU1xg | — | none verifiable from metadata | UNKNOWN (content) |
| 116 | 9Cd0THLS1t0 | — | none verifiable from metadata | UNKNOWN (content) |
| 117 | Dfu7vC9jo4w | — | none verifiable from metadata | UNKNOWN (content) |
| 118 | 46f2QTDB08Q | — | none verifiable from metadata | UNKNOWN (content) |
| 119 | JdGFdViaOJk | — | none verifiable from metadata | UNKNOWN (content) |
| 120 | 114i2Kz-LZA | — | none verifiable from metadata | UNKNOWN (content) |
| 121 | GaIeu3npx04 | — | none verifiable from metadata | UNKNOWN (content) |
| 122 | S3bCDcJhz4s | — | none verifiable from metadata | UNKNOWN (content) |
| 123 | 3Vaj0Oka_t4 | — | none verifiable from metadata | UNKNOWN (content) |
| 124 | 25KIyaeI_Fg | Systems | none verifiable from metadata | SEEN (title) |
| 125 | nU2a2lm6vDE | — | none verifiable from metadata | UNKNOWN (content) |
| 126 | uoSynlTDyMs | — | none verifiable from metadata | UNKNOWN (content) |
| 127 | rkByitBwAQo | — | none verifiable from metadata | UNKNOWN (content) |

## Closing report

- **Done:** 127-row infra screen, 22 hits mapped to two-year CS336 spine and NPTEL efficiency cluster.
- **Evidence classes:** SEEN (tokens), INFERRED (spine), UNKNOWN (deployment content).
- **Files touched:** this dossier, `_generated/infra.md`.
- **Not done and why:** no frame/caption evidence.
- **Open gates:** enrichment gate; deployment-topic gap gate.
- **Next action:** RND-12 cost-model the 22 infra rows; RND-18 records the case-variant improvement.
