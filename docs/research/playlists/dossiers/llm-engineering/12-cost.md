# 12 — Cost & Resource Analyst (RND-12)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Convert per-link duration into an explicitly axed watch-time budget and identify which series carries the largest consumption cost. |
| Inputs | `#links[].durationSeconds`, `#links[].sourcePlaylistId`, `#playlists[].title`; `_generated/cost.md`; `04-duration-pacing.md` bucket counts. |
| Outputs | This dossier; 127 cost rows; two axis-labelled totals for planning. |
| Owning council | C11 Dev Engineering with `crd-resource-cost-governor`; C15 Product Management for sequencing trade-offs. |
| Evidence class | SEEN (seconds, minutes derived by division), INFERRED (buckets/series totals), UNKNOWN (monetary cost, compute). |
| Cross-reference | `04-duration-pacing.md`; `11-infrastructure.md`; `07-sequence.md`; ledger `A-10`. |

## Process log (single focus: time cost)

1. **DECLARE_FOCUS** — variable: `durationSeconds` as a consumption cost. Dimension improved: axis separation (link rows vs unique videos).
2. **LOAD_ITEM** — one row at a time.
3. **EXTRACT** — seconds verbatim; minutes = seconds/60 (one decimal, INFERRED); series title from `#playlists[]`.
4. **GRADE** — seconds SEEN; bucket/series total INFERRED; money/compute UNKNOWN.
5. **RECORD** — `_generated/cost.md` with 127 rows.
6. **VERIFY** — sum over link rows 583,298 s; sum over 109 unique IDs 470,123 s; difference 113,175 s equals the 18 duplicate rows' durations.
7. **IMPROVE** — printed both totals with axis labels in the same paragraph to prevent cross-axis comparison.
8. **ITERATE** — 127 rows processed once.

## Evidence (Seen)

- Per-series watch-time totals (axis = sum of `durationSeconds` over that playlist's link rows): LLM hub 203,138 s (56.4 h); CME295 Autumn 2025 58,242 s (16.2 h); CS336 Spring 2026 86,996 s (24.2 h); NPTEL Introduction to LLMs 104,383 s (29.0 h); CS336 2025 80,345 s (22.3 h); CME295 Autumn 2026 50,194 s (13.9 h).
- Link-row total 583,298 s ≈ 162.0 h; unique-video total 470,123 s ≈ 130.6 h; 18 cross-listed video IDs.
- Bucket counts (axis = link rows): long 95, medium 20, short 9, micro 3. `JNnUGln7C58` is 75 s; `1S5nJp-qRs8` is 94 s.

## Recovered Graph (Synthesised)

- `INFERRED`: a complete link-row replay is ~162 h; a de-duplicated replay is ~130.6 h, a 19.4% saving attributable entirely to cross-listing.
- `INFERRED`: the hub playlist is the most expensive single series on the link-row axis but contributes almost no unique content beyond its short explainers and CS25/webinar items.
- `INFERRED`: a "core path" of CME295 Autumn 2026 (13.9 h) plus CS336 Spring 2026 (24.2 h) is ~38.1 h on the link-row axis — the cheapest high-coverage route through the Stanford material.
- `INFERRED`: NPTEL's 29.0 h is the longest single-publisher path and is mostly medium-length lectures.

## Limitations

- Cost is watch-time only; no currency, licence fee, compute-hour or bandwidth figures exist in the packet (`LIMITATION`, source `#links`).
- 1× playback speed is assumed; the packet has no playback-rate data.
- Duplicate counting is a property of the link-row axis, not a claim that a viewer would watch a video twice.

## Unknowns

- Monetary cost of review or of running any demonstrated system — `UNKNOWN`. Resolution step: obtain rate card and compute usage logs from the owning council; no figure is invented here.
- Whether shorter videos are condensed versions of longer lectures — `UNKNOWN`. Resolution step: authenticated captions and topic comparison.
- Network bytes consumed by the 127 thumbnail fetches beyond recorded `bytes` — `UNKNOWN`; only per-file sizes are SEEN.

## Strategic filter

- **ADOPT** — the 130.6 h unique-video budget as the planning baseline.
- **ADAPT** — the 38.1 h Stanford core path for time-boxed onboarding.
- **AVOID** — quoting 162 h as unique content; assigning a monetary figure without a rate card.
- **BEAT** — add a `review_cost_model` field (rate × duration × reviewer count) once C11 supplies approved rates.

## Cost rows (127; axis = link rows in packet order)

| # | videoId | seconds | minutes | bucket | series | class |
|--- | --- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | 6487 | 108.1 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 002 | JNnUGln7C58 | 75 | 1.3 | micro (<10 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 003 | uoSynlTDyMs | 6300 | 105.0 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 004 | l07K2cdLofM | 2940 | 49.0 | medium (30-60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 005 | 1S5nJp-qRs8 | 94 | 1.6 | micro (<10 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 006 | nU2a2lm6vDE | 6044 | 100.7 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 007 | 25KIyaeI_Fg | 6421 | 107.0 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 008 | 3Vaj0Oka_t4 | 6207 | 103.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 009 | S3bCDcJhz4s | 6272 | 104.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 010 | GaIeu3npx04 | 6195 | 103.3 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 011 | 114i2Kz-LZA | 6268 | 104.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 012 | oyLUvz9nR6E | 6574 | 109.6 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 013 | iNaRBp4T57Q | 6072 | 101.2 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 014 | IvXTl3yj-4Y | 6058 | 101.0 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 015 | HpFdSlMeXzQ | 6386 | 106.4 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 016 | WUUq6TVAu8U | 6058 | 101.0 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 017 | agN3AlfGFrk | 6454 | 107.6 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 018 | _WaR2fjZpEQ | 6528 | 108.8 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 019 | tr-CUpw--ck | 6386 | 106.4 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 020 | Q86qzJ1K1Ss | 6691 | 111.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 021 | 8fNP4N46RRo | 6565 | 109.4 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 022 | h-7S6HNq0Vg | 6563 | 109.4 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 023 | k5Fh-UgTuCo | 6430 | 107.2 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 024 | PmW_TMQ3l0I | 6462 | 107.7 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 025 | VlA_jt_3Qc4 | 6447 | 107.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 026 | yT84Y5zCnaA | 6440 | 107.3 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 027 | Ub3GoFaUcds | 6119 | 102.0 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 028 | Q5baLehv5So | 6525 | 108.8 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 029 | vRQs7qfIDaU | 4352 | 72.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 030 | ebnX5Ur1hBk | 3967 | 66.1 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 031 | SQ3fZ1sAqXI | 4739 | 79.0 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 032 | UVX7SYGCKkA | 3752 | 62.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 033 | TO0CqzqiArM | 5064 | 84.4 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 034 | 35X6zlhoCy4 | 4782 | 79.7 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 035 | J7ruSOIzhrE | 4664 | 77.7 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 036 | vRTcE19M-KE | 3486 | 58.1 | medium (30-60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 037 | 9vM4p9NN0Ts | 6271 | 104.5 | long (>60 min) | Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 038 | Ub3GoFaUcds | 6119 | 102.0 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 039 | yT84Y5zCnaA | 6440 | 107.3 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 040 | Q5baLehv5So | 6525 | 108.8 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 041 | VlA_jt_3Qc4 | 6447 | 107.5 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 042 | PmW_TMQ3l0I | 6462 | 107.7 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 043 | k5Fh-UgTuCo | 6430 | 107.2 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 044 | h-7S6HNq0Vg | 6563 | 109.4 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 045 | 8fNP4N46RRo | 6565 | 109.4 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 046 | Q86qzJ1K1Ss | 6691 | 111.5 | long (>60 min) | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | SEEN (seconds), INFERRED (bucket) |
| 047 | JuoVZkPBiKk | 4762 | 79.4 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 048 | kuYAsz7zspQ | 4645 | 77.4 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 049 | lVynu4bo1rY | 5354 | 89.2 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 050 | cKSwj_qZ8Jg | 5181 | 86.3 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 051 | izZba4UA7iY | 4719 | 78.7 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 052 | xnDHaNUvHBg | 5201 | 86.7 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 053 | SzpOcwdIL0Y | 4863 | 81.0 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 054 | 6-cXp-aOmdg | 4811 | 80.2 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 055 | Q15rhEWZPQ4 | 4677 | 78.0 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 056 | EfM546A79aM | 5130 | 85.5 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 057 | vTfEyOyzV9E | 4624 | 77.1 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 058 | JpAxdTWQJxM | 4714 | 78.6 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 059 | -qm0ln33G24 | 4922 | 82.0 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 060 | 5sxHosTLPF8 | 5086 | 84.8 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 061 | 2oH6PWPrYFo | 4795 | 79.9 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 062 | dIFAi87Ws4E | 4551 | 75.8 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 063 | 26FtD08ZpOU | 4660 | 77.7 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 064 | 9EEm4iMAF5s | 4301 | 71.7 | long (>60 min) | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | SEEN (seconds), INFERRED (bucket) |
| 065 | -DGMjrOiyO8 | 434 | 7.2 | micro (<10 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 066 | ayABIBis9Q0 | 2969 | 49.5 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 067 | c_U-6OqbldQ | 3107 | 51.8 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 068 | UgOmrFkn9-U | 3167 | 52.8 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 069 | guNsMPj1U-c | 3337 | 55.6 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 070 | mIV5H0tSJPg | 5008 | 83.5 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 071 | CqYjJ7MXEeU | 3778 | 63.0 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 072 | KKJxzPxhkdo | 4468 | 74.5 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 073 | PLfVoP3Fn7g | 1680 | 28.0 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 074 | PcxUVCmvsAM | 4389 | 73.2 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 075 | PJT7T7cVYSQ | 2413 | 40.2 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 076 | tWAr06PTuiU | 2212 | 36.9 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 077 | 5fMOJxJ5Ezc | 1356 | 22.6 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 078 | QRcjIOnIeOo | 1065 | 17.8 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 079 | Is-1zHabOq8 | 1253 | 20.9 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 080 | ofsTGSeakbE | 3704 | 61.7 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 081 | tjiXhpruvkE | 5213 | 86.9 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 082 | ey3u041VYiM | 2613 | 43.5 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 083 | WZOqXkld9mk | 2903 | 48.4 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 084 | NB_4dkfJf_w | 3273 | 54.5 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 085 | dHqggovEOwk | 2919 | 48.6 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 086 | TPDiqPnJDTs | 1973 | 32.9 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 087 | sXPggianwos | 3652 | 60.9 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 088 | 6BXqKzOwObo | 1837 | 30.6 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 089 | iAvWWIDaUEw | 3815 | 63.6 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 090 | 0BsWItDlpxA | 2583 | 43.0 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 091 | tuAhkRhQq6A | 1298 | 21.6 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 092 | CAIoHdPI5mo | 1664 | 27.7 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 093 | xIQcWDrSrwo | 1201 | 20.0 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 094 | S0l-qUniC54 | 3779 | 63.0 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 095 | Kx5x3HYBDls | 3430 | 57.2 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 096 | q6VDs4B0dsY | 2795 | 46.6 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 097 | fpW3m_cEFJs | 3801 | 63.4 | long (>60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 098 | _do3vOopK20 | 2185 | 36.4 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 099 | L14XWBvOCcU | 1579 | 26.3 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 100 | fKlO9Ss5bdA | 1552 | 25.9 | short (10-30 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 101 | _JvTIUhdx-8 | 3209 | 53.5 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 102 | YOCwZu0pbPo | 2769 | 46.1 | medium (30-60 min) | Introduction to Large Language Models (LLMs) | SEEN (seconds), INFERRED (bucket) |
| 103 | SQ3fZ1sAqXI | 4739 | 79.0 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 104 | msHyYioAyNE | 4762 | 79.4 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 105 | ptFiH_bHnJw | 5223 | 87.0 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 106 | LPv1KfUXLCo | 4924 | 82.1 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 107 | 6OBtO9niT00 | 4461 | 74.3 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 108 | E8Mju53VB00 | 4822 | 80.4 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 109 | l1RJcDjzK8M | 5082 | 84.7 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 110 | LHpr5ytssLo | 4510 | 75.2 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 111 | 6Q-ESEmDf4Q | 3918 | 65.3 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 112 | fcgPYo3OtV0 | 4972 | 82.9 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 113 | OSYuUqGBQxw | 4693 | 78.2 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 114 | x-R5l2HsXqM | 4848 | 80.8 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 115 | WePxmeXU1xg | 4747 | 79.1 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 116 | 9Cd0THLS1t0 | 4752 | 79.2 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 117 | Dfu7vC9jo4w | 4491 | 74.8 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 118 | 46f2QTDB08Q | 4832 | 80.5 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 119 | JdGFdViaOJk | 4569 | 76.2 | long (>60 min) | Stanford CS336 Language Modeling from Scratch I 2025 | SEEN (seconds), INFERRED (bucket) |
| 120 | 114i2Kz-LZA | 6268 | 104.5 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 121 | GaIeu3npx04 | 6195 | 103.3 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 122 | S3bCDcJhz4s | 6272 | 104.5 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 123 | 3Vaj0Oka_t4 | 6207 | 103.5 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 124 | 25KIyaeI_Fg | 6421 | 107.0 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 125 | nU2a2lm6vDE | 6044 | 100.7 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 126 | uoSynlTDyMs | 6300 | 105.0 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |
| 127 | rkByitBwAQo | 6487 | 108.1 | long (>60 min) | Stanford CME295: Transformers and Large Language Models \| Autumn 2026 | SEEN (seconds), INFERRED (bucket) |

## Closing report

- **Done:** 127 cost rows, 6 series totals, two axis-labelled grand totals, 4 duration buckets.
- **Evidence classes:** SEEN (seconds), INFERRED (minutes/buckets/totals), UNKNOWN (money/compute).
- **Files touched:** this dossier, `_generated/cost.md`.
- **Not done and why:** no rate card; no playback telemetry.
- **Open gates:** cost-model gate (C11).
- **Next action:** RND-18 logs the axis-separation improvement; RND-17 packages a de-dup review workflow.
