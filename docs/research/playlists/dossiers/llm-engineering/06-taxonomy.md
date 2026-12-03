# 06 — Category Taxonomist (RND-06)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Assign each link one deterministic sub-theme and one core/adjacent category-fit verdict, derived from title text only. |
| Inputs | `#links[].title` (127 strings); packet `focus` field `"model architecture, training, inference, evaluation, agents, RAG"`; `_generated/taxonomy.md`. |
| Outputs | This dossier; 127 taxonomy rows; theme counts used by `07-sequence.md`, `16-skill-candidates.md` and `19-contradictions.md`. |
| Owning council | C04 Strategy-Growth via `crd-research-ops`; C15 Product Management for programme-fit decisions. |
| Evidence class | SEEN (titles and focus string), INFERRED (theme/fit), UNKNOWN (actual syllabus coverage). |
| Cross-reference | `02-title-semantics.md`; `07-sequence.md`; `13-regulatory.md`; ledger `A-08`. |

## Process log (single focus: one sub-theme per link)

1. **DECLARE_FOCUS** — variable: title keyword → sub-theme. Dimension improved: mutual exclusion by first-match rule order.
2. **LOAD_ITEM** — one title at a time from `#links[i].title`.
3. **EXTRACT** — applied an ordered regex list (diffusion → evaluation → agents → reasoning → RL/alignment → training systems → data → knowledge → compression → interpretability → architecture → orientation → fallback).
4. **GRADE** — theme and fit INFERRED from SEEN title text; no content assumption.
5. **RECORD** — `_generated/taxonomy.md` with 127 rows and an overlap column naming the second playlist.
6. **VERIFY** — theme counts sum to 127 and fit counts sum to 127 (axis = link rows).
7. **IMPROVE** — placed architecture after compression so a title naming both `Transformer` and `Quantization` lands in compression, not architecture; rule order is recorded in the generator.
8. **ITERATE** — one classification per row, 127 iterations.

## Evidence (Seen)

- Packet focus string is `"model architecture, training, inference, evaluation, agents, RAG"` (`#focus`).
- Theme counts (axis = **link rows**, source `#links[].title`, rules in `00-generate-inventory.mjs`): Architecture & sequence modelling 31; Training systems, hardware & scaling 16; General LLM engineering 16; RL, alignment & post-training 13; Data & tokenization 11; Diffusion & vision models 10; Evaluation & benchmarking 9; Agents, RAG & compound systems 5; Knowledge & retrieval 5; Orientation & surveys 3; Reasoning 3; Interpretability, safety & responsibility 3; Compression & parameter efficiency 2.
- Fit counts (axis = link rows): core 88, adjacent 39.
- 36 link rows are cross-listed (18 IDs × 2); overlap column cites the second `sourcePlaylistId`.

## Recovered Graph (Synthesised)

- `INFERRED`: architecture is the largest advertised sub-theme, but the corpus is not narrowly "LLM engineering" — 10 diffusion/vision rows and 5 knowledge/retrieval rows sit at the edge of the stated focus.
- `INFERRED`: the 16 "General LLM engineering" rows are mostly NPTEL lectures with generic titles whose specific topic is not visible in the title string; reclassification requires description or captions.
- `INFERRED`: evaluation (9) and agents/RAG (5) are under-represented relative to the programme focus, suggesting a curriculum gap for applied evaluation and RAG implementation.
- `INFERRED`: cross-listing inflates Architecture similarly; unique-video-axis theme counts would differ from the link-row counts above.

## Limitations

- First-match rules are coarse: a lecture titled `Transformers & LLMs | Autumn 2026 | Lecture 8 - Diffusion LLMs` is classified Diffusion, not Architecture. This is a deliberate precedence choice, not a ground truth.
- `core` means "title matches a focus keyword set", not "the programme needs it" (`LIMITATION`, source `#focus` + rule list).
- 16 fallback rows cannot be resolved further without content.

## Unknowns

- True syllabus coverage of every link — `UNKNOWN`. Resolution step: authenticated description/caption fetch plus `yt-dlp`/`ffmpeg` frame extraction.
- Whether cross-listed rows have identical title text in both playlists — checked for all 18 and found identical; no claim is made about internally identical video content.

## Strategic filter

- **ADOPT** — the 13-theme vocabulary as a stable routing taxonomy for future playlist packets.
- **ADAPT** — add a second, multi-label pass once descriptions are available; keep first-match label as the primary key.
- **AVOID** — using the 88/39 core/adjacent split as a quality ranking.
- **BEAT** — train a title+thumbnail classifier on the 9 SEEN motifs and reclassify the 16 fallback rows under human review.

## Taxonomy rows (127; axis = link rows in packet order)

| # | videoId | sub-theme (INFERRED) | category fit (INFERRED) | overlap | class |
|--- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | Diffusion & vision models | adjacent | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 002 | JNnUGln7C58 | Orientation & surveys | adjacent | none | INFERRED (title-derived) |
| 003 | uoSynlTDyMs | Evaluation & benchmarking | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 004 | l07K2cdLofM | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 005 | 1S5nJp-qRs8 | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 006 | nU2a2lm6vDE | Agents, RAG & compound systems | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 007 | 25KIyaeI_Fg | Architecture & sequence modelling | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 008 | 3Vaj0Oka_t4 | RL, alignment & post-training | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 009 | S3bCDcJhz4s | Architecture & sequence modelling | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 010 | GaIeu3npx04 | Architecture & sequence modelling | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 011 | 114i2Kz-LZA | Architecture & sequence modelling | core | same video in PLakGfbKCei80 | INFERRED (title-derived) |
| 012 | oyLUvz9nR6E | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 013 | iNaRBp4T57Q | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 014 | IvXTl3yj-4Y | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 015 | HpFdSlMeXzQ | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 016 | WUUq6TVAu8U | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 017 | agN3AlfGFrk | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 018 | _WaR2fjZpEQ | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 019 | tr-CUpw--ck | Diffusion & vision models | adjacent | none | INFERRED (title-derived) |
| 020 | Q86qzJ1K1Ss | Architecture & sequence modelling | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 021 | 8fNP4N46RRo | Evaluation & benchmarking | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 022 | h-7S6HNq0Vg | Agents, RAG & compound systems | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 023 | k5Fh-UgTuCo | Reasoning | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 024 | PmW_TMQ3l0I | Architecture & sequence modelling | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 025 | VlA_jt_3Qc4 | Architecture & sequence modelling | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 026 | yT84Y5zCnaA | Architecture & sequence modelling | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 027 | Ub3GoFaUcds | Architecture & sequence modelling | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 028 | Q5baLehv5So | Architecture & sequence modelling | core | same video in PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | INFERRED (title-derived) |
| 029 | vRQs7qfIDaU | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 030 | ebnX5Ur1hBk | Reasoning | core | none | INFERRED (title-derived) |
| 031 | SQ3fZ1sAqXI | Data & tokenization | core | same video in PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | INFERRED (title-derived) |
| 032 | UVX7SYGCKkA | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 033 | TO0CqzqiArM | Evaluation & benchmarking | core | none | INFERRED (title-derived) |
| 034 | 35X6zlhoCy4 | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 035 | J7ruSOIzhrE | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 036 | vRTcE19M-KE | Agents, RAG & compound systems | core | none | INFERRED (title-derived) |
| 037 | 9vM4p9NN0Ts | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 038 | Ub3GoFaUcds | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 039 | yT84Y5zCnaA | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 040 | Q5baLehv5So | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 041 | VlA_jt_3Qc4 | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 042 | PmW_TMQ3l0I | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 043 | k5Fh-UgTuCo | Reasoning | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 044 | h-7S6HNq0Vg | Agents, RAG & compound systems | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 045 | 8fNP4N46RRo | Evaluation & benchmarking | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 046 | Q86qzJ1K1Ss | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 047 | JuoVZkPBiKk | Data & tokenization | core | none | INFERRED (title-derived) |
| 048 | kuYAsz7zspQ | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 049 | lVynu4bo1rY | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 050 | cKSwj_qZ8Jg | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 051 | izZba4UA7iY | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 052 | xnDHaNUvHBg | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 053 | SzpOcwdIL0Y | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 054 | 6-cXp-aOmdg | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 055 | Q15rhEWZPQ4 | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 056 | EfM546A79aM | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 057 | vTfEyOyzV9E | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 058 | JpAxdTWQJxM | Evaluation & benchmarking | core | none | INFERRED (title-derived) |
| 059 | -qm0ln33G24 | Data & tokenization | core | none | INFERRED (title-derived) |
| 060 | 5sxHosTLPF8 | Data & tokenization | core | none | INFERRED (title-derived) |
| 061 | 2oH6PWPrYFo | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 062 | dIFAi87Ws4E | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 063 | 26FtD08ZpOU | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 064 | 9EEm4iMAF5s | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 065 | -DGMjrOiyO8 | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 066 | ayABIBis9Q0 | Orientation & surveys | adjacent | none | INFERRED (title-derived) |
| 067 | c_U-6OqbldQ | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 068 | UgOmrFkn9-U | Data & tokenization | core | none | INFERRED (title-derived) |
| 069 | guNsMPj1U-c | Evaluation & benchmarking | core | none | INFERRED (title-derived) |
| 070 | mIV5H0tSJPg | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 071 | CqYjJ7MXEeU | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 072 | KKJxzPxhkdo | Data & tokenization | core | none | INFERRED (title-derived) |
| 073 | PLfVoP3Fn7g | Data & tokenization | core | none | INFERRED (title-derived) |
| 074 | PcxUVCmvsAM | Data & tokenization | core | none | INFERRED (title-derived) |
| 075 | PJT7T7cVYSQ | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 076 | tWAr06PTuiU | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 077 | 5fMOJxJ5Ezc | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 078 | QRcjIOnIeOo | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 079 | Is-1zHabOq8 | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 080 | ofsTGSeakbE | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 081 | tjiXhpruvkE | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 082 | ey3u041VYiM | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 083 | WZOqXkld9mk | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 084 | NB_4dkfJf_w | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 085 | dHqggovEOwk | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 086 | TPDiqPnJDTs | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 087 | sXPggianwos | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 088 | 6BXqKzOwObo | Interpretability, safety & responsibility | adjacent | none | INFERRED (title-derived) |
| 089 | iAvWWIDaUEw | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 090 | 0BsWItDlpxA | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 091 | tuAhkRhQq6A | Knowledge & retrieval | adjacent | none | INFERRED (title-derived) |
| 092 | CAIoHdPI5mo | Evaluation & benchmarking | core | none | INFERRED (title-derived) |
| 093 | xIQcWDrSrwo | Knowledge & retrieval | adjacent | none | INFERRED (title-derived) |
| 094 | S0l-qUniC54 | Compression & parameter efficiency | adjacent | none | INFERRED (title-derived) |
| 095 | Kx5x3HYBDls | Compression & parameter efficiency | adjacent | none | INFERRED (title-derived) |
| 096 | q6VDs4B0dsY | Architecture & sequence modelling | core | none | INFERRED (title-derived) |
| 097 | fpW3m_cEFJs | Interpretability, safety & responsibility | adjacent | none | INFERRED (title-derived) |
| 098 | _do3vOopK20 | Knowledge & retrieval | adjacent | none | INFERRED (title-derived) |
| 099 | L14XWBvOCcU | Knowledge & retrieval | adjacent | none | INFERRED (title-derived) |
| 100 | fKlO9Ss5bdA | Knowledge & retrieval | adjacent | none | INFERRED (title-derived) |
| 101 | _JvTIUhdx-8 | Interpretability, safety & responsibility | adjacent | none | INFERRED (title-derived) |
| 102 | YOCwZu0pbPo | Orientation & surveys | adjacent | none | INFERRED (title-derived) |
| 103 | SQ3fZ1sAqXI | Data & tokenization | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 104 | msHyYioAyNE | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 105 | ptFiH_bHnJw | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 106 | LPv1KfUXLCo | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 107 | 6OBtO9niT00 | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 108 | E8Mju53VB00 | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 109 | l1RJcDjzK8M | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 110 | LHpr5ytssLo | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 111 | 6Q-ESEmDf4Q | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 112 | fcgPYo3OtV0 | General LLM engineering | adjacent | none | INFERRED (title-derived) |
| 113 | OSYuUqGBQxw | Training systems, hardware & scaling | core | none | INFERRED (title-derived) |
| 114 | x-R5l2HsXqM | Evaluation & benchmarking | core | none | INFERRED (title-derived) |
| 115 | WePxmeXU1xg | Data & tokenization | core | none | INFERRED (title-derived) |
| 116 | 9Cd0THLS1t0 | Data & tokenization | core | none | INFERRED (title-derived) |
| 117 | Dfu7vC9jo4w | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 118 | 46f2QTDB08Q | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 119 | JdGFdViaOJk | RL, alignment & post-training | core | none | INFERRED (title-derived) |
| 120 | 114i2Kz-LZA | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 121 | GaIeu3npx04 | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 122 | S3bCDcJhz4s | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 123 | 3Vaj0Oka_t4 | RL, alignment & post-training | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 124 | 25KIyaeI_Fg | Architecture & sequence modelling | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 125 | nU2a2lm6vDE | Agents, RAG & compound systems | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 126 | uoSynlTDyMs | Evaluation & benchmarking | core | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |
| 127 | rkByitBwAQo | Diffusion & vision models | adjacent | same video in PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | INFERRED (title-derived) |

## Closing report

- **Done:** 127 INFERRED sub-themes, 127 fit verdicts, overlap citations for 36 cross-listed rows.
- **Evidence classes:** SEEN (title/focus), INFERRED (theme/fit), UNKNOWN (syllabus), LIMITATION (rule precedence).
- **Files touched:** this dossier, `_generated/taxonomy.md`.
- **Not done and why:** no captions/descriptions; rule-based classification only.
- **Open gates:** second-pass classification gate after metadata enrichment.
- **Next action:** RND-07 builds prerequisite chains; RND-19 records focus-vs-corpus scope tension.
