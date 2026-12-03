# 07 — Curriculum Sequencer (RND-07)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Reconstruct lecture order and prerequisite chains per playlist from `index`, and surface gaps and cross-listing order conflicts. |
| Inputs | `#links[].sourcePlaylistId`, `#links[].index`, `#links[].title`; `#playlists[].title`; `_generated/sequence.md`. |
| Outputs | This dossier; 127 placement rows; an explicit gap/order register feeding `19-contradictions.md`. |
| Owning council | C15 Product Management with `crd-workflow-orchestrator` for curriculum packaging; C04 for research archive. |
| Evidence class | SEEN (playlist ID, index, title), INFERRED (prerequisite chain, gaps), UNKNOWN (actual teaching dependency). |
| Cross-reference | `04-duration-pacing.md`; `06-taxonomy.md`; `14-data-quality.md`; ledger `A-09`. |

## Process log (single focus: ordering)

1. **DECLARE_FOCUS** — variable: `index` within `sourcePlaylistId`. Dimension improved: exposing conflicting orderings of the same video.
2. **LOAD_ITEM** — read one link's playlist ID, index and title.
3. **EXTRACT** — copied the three fields verbatim; built `(playlistId, index)` keys.
4. **GRADE** — indices SEEN; prerequisite "prior index in same playlist" INFERRED; teaching dependency UNKNOWN.
5. **RECORD** — `_generated/sequence.md` with 127 rows, one per link placement.
6. **VERIFY** — each playlist's indices are contiguous: 1–37, 1–9, 1–18, 1–38, 1–17, 1–8 (axis = index values per playlist).
7. **IMPROVE** — added a duplicate-placement column so the same `videoId` in two playlists is visible in its own row.
8. **ITERATE** — 127 placements processed in playlist order.

## Evidence (Seen)

- Six playlists with 37, 9, 18, 38, 17 and 8 link rows respectively; indices restart at 1 in each.
- CME295 Autumn 2026 focused playlist `PLakGfbKCei80`: index 1 Transformers, 2 LLMs, 3 training, 4 RL, 5 LLM Systems, 6 AI Agents, 7 LLM Evaluation, 8 Diffusion LLMs.
- The hub playlist `PLoROMvodv4rObv1FMizXqumgVVdzX4_05` places the same eight lectures at indices 1, 10, 9, 8, 7, 6, 3, 11 respectively — i.e. the CME295 sequence is advertised in reverse lecture order there (1←L8, 3←L7, 6←L6, 7←L5, 8←L4, 9←L3, 10←L2, 11←L1).
- CS336 Spring 2026: lectures 1–17 plus `Guest Lecture: Dan Fu` at index 18; CS336 2025: lectures 1–17.
- NPTEL playlist: `Introduction to LLMs` at index 1, then `Lec 01`…`Lec 37` at indices 2–38.
- CME295 Autumn 2025 focused playlist: lectures 1–9 at indices 1–9; the hub also lists all nine at indices 20–28 with the same titles.

## Recovered Graph (Synthesised)

- `INFERRED`: a canonical teaching chain exists for each focused playlist: CME295 (Transformers → LLMs → training → RL → systems → agents → evaluation → diffusion), CS336 (tokenization → tooling → architectures → kernels → parallelism → scaling → inference → data → post-training → alignment).
- `INFERRED`: the hub playlist is a discovery feed sorted by recency of upload, not a curriculum; its index is unsuitable as a prerequisite signal.
- `INFERRED`: NPTEL provides a bottom-up path (statistical LMs → word vectors → RNN/LSTM → attention → transformers → pre-training → alignment → retrieval → PEFT/compression → responsibility) that complements the top-down Stanford path.
- `INFERRED` gaps at title level: no dedicated RAG implementation lecture in the Stanford playlists (the term appears only on `nU2a2lm6vDE`'s poster); no dedicated prompt-engineering lecture in CS336; no lecture on production serving/observability in either.

## Limitations

- Prerequisite links are derived from numbering only; a lecture numbered 6 may not depend on 5 (`LIMITATION`, source `#links[].index`).
- Titles name topics, not teaching depth; the "gaps" above are absence of title-level topics, not proof of absence in the videos.
- The hub's reverse order may be an artefact of harvest ordering rather than playlist curation; both readings are recorded in `19-contradictions.md`.

## Unknowns

- Actual dependency graph between lectures — `UNKNOWN`. Resolution step: authenticated captions + frame extraction, then compare equations and code across lectures.
- Whether the Autumn 2025 and Autumn 2026 CME295 editions are updated versions of the same curriculum — `UNKNOWN`. Resolution step: fetch descriptions/syllabi via authenticated metadata.

## Strategic filter

- **ADOPT** — the three focused course playlists (CME295 2026, CS336 2026, NPTEL) as the canonical teaching sequence.
- **ADAPT** — the hub playlist as a discovery index only; map its rows back to focused playlist indices before sequencing.
- **AVOID** — using hub `index` as prerequisite order; treating title-topic absence as proof of content absence.
- **BEAT** — publish a de-duplicated `prerequisite.json` with edges labelled `SEEN (index)` or `INFERRED (topic order)`, reviewed per iteration.

## Placement rows (127; axis = one row per playlist placement)

| playlist | index | videoId | topic label from title | prerequisite (INFERRED) | duplicate placement | class |
|--- | --- | --- | --- | --- | --- | ---|
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 1 | rkByitBwAQo | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 8 - Diffusion LLMs | entry point (none) | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 2 | JNnUGln7C58 | Is Every AI an LLM? AI vs. LLM Explained by Afshine & Shervine Amidi | prior index 1 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 3 | uoSynlTDyMs | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 7 - LLM Evaluation | prior index 2 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 4 | l07K2cdLofM | AI Costs: Tokens, Energy, Model Choice & API Keys \| Stanford CS193T Lecture 7 with Cynthia Bailey | prior index 3 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 5 | 1S5nJp-qRs8 | Post-Training Techniques: On-Policy Distillation \| Afshine & Shervine Amidi | prior index 4 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 6 | nU2a2lm6vDE | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 6 - AI Agents | prior index 5 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 7 | 25KIyaeI_Fg | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 5 -  LLM Systems | prior index 6 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 8 | 3Vaj0Oka_t4 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 4 - Reinforcement Learning with LLMs | prior index 7 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 9 | S3bCDcJhz4s | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 3 - LLM training | prior index 8 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 10 | GaIeu3npx04 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 2 - Large Language Models | prior index 9 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 11 | 114i2Kz-LZA | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 1 - Transformers | prior index 10 in same playlist | PLakGfbKCei80 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 12 | oyLUvz9nR6E | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 8 - Trending Topics | prior index 11 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 13 | iNaRBp4T57Q | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 7 - Evaluation | prior index 12 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 14 | IvXTl3yj-4Y | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 6 - Model Training | prior index 13 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 15 | HpFdSlMeXzQ | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 5 - Architectures | prior index 14 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 16 | WUUq6TVAu8U | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 4 - Latent Space & Guidance | prior index 15 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 17 | agN3AlfGFrk | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 3 - Flow matching | prior index 16 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 18 | _WaR2fjZpEQ | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 2 - Score matching | prior index 17 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 19 | tr-CUpw--ck | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 1 - Diffusion | prior index 18 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 20 | Q86qzJ1K1Ss | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 9 - Recap & Current Trends | prior index 19 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 21 | 8fNP4N46RRo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 8 - LLM Evaluation | prior index 20 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 22 | h-7S6HNq0Vg | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 7 - Agentic LLMs | prior index 21 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 23 | k5Fh-UgTuCo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 6 - LLM Reasoning | prior index 22 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 24 | PmW_TMQ3l0I | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 5 - LLM tuning | prior index 23 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 25 | VlA_jt_3Qc4 | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 4 - LLM Training | prior index 24 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 26 | yT84Y5zCnaA | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 2 - Transformer-Based Models & Tricks | prior index 25 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 27 | Ub3GoFaUcds | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 1 - Transformer | prior index 26 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 28 | Q5baLehv5So | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 3 - Tranformers & Large Language Models | prior index 27 in same playlist | PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 29 | vRQs7qfIDaU | Stanford CS25: V5 I On the Biology of a Large Language Model, Josh Batson of Anthropic | prior index 28 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 30 | ebnX5Ur1hBk | Stanford CS25: V5 I Large Language Model Reasoning, Denny Zhou of Google Deepmind | prior index 29 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 31 | SQ3fZ1sAqXI | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 1: Overview and Tokenization | prior index 30 in same playlist | PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 32 | UVX7SYGCKkA | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 12 - Efficient Training, Shikhar Murty | prior index 31 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 33 | TO0CqzqiArM | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 11 - Benchmarking by Yann Dubois | prior index 32 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 34 | 35X6zlhoCy4 | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 10 - Post-training by Archit Sharma | prior index 33 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 35 | J7ruSOIzhrE | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 7 - Attention, Final Projects and LLM Intro | prior index 34 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 36 | vRTcE19M-KE | Stanford Webinar - Large Language Models Get the Hype, but Compound Systems Are the Future of AI | prior index 35 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | 37 | 9vM4p9NN0Ts | Stanford CS229 I Machine Learning I Building Large Language Models (LLMs) | prior index 36 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 1 | Ub3GoFaUcds | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 1 - Transformer | entry point (none) | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 2 | yT84Y5zCnaA | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 2 - Transformer-Based Models & Tricks | prior index 1 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 3 | Q5baLehv5So | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 3 - Tranformers & Large Language Models | prior index 2 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 4 | VlA_jt_3Qc4 | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 4 - LLM Training | prior index 3 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 5 | PmW_TMQ3l0I | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 5 - LLM tuning | prior index 4 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 6 | k5Fh-UgTuCo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 6 - LLM Reasoning | prior index 5 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 7 | h-7S6HNq0Vg | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 7 - Agentic LLMs | prior index 6 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 8 | 8fNP4N46RRo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 8 - LLM Evaluation | prior index 7 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOCXd21gf0CF4xr35yINeOy | 9 | Q86qzJ1K1Ss | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 9 - Recap & Current Trends | prior index 8 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 1 | JuoVZkPBiKk | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 1: Overview, Tokenization | entry point (none) | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 2 | kuYAsz7zspQ | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 2: PyTorch (einops) | prior index 1 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 3 | lVynu4bo1rY | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 3: Architectures | prior index 2 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 4 | cKSwj_qZ8Jg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 4: Attention Alternatives | prior index 3 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 5 | izZba4UA7iY | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 5: GPUs, TPUs | prior index 4 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 6 | xnDHaNUvHBg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 6: Kernels, Triton, XLA | prior index 5 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 7 | SzpOcwdIL0Y | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 7: Parallelism | prior index 6 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 8 | 6-cXp-aOmdg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 8: Parallelism | prior index 7 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 9 | Q15rhEWZPQ4 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 9: Scaling Laws | prior index 8 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 10 | EfM546A79aM | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 10: Inference | prior index 9 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 11 | vTfEyOyzV9E | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 11:  Scaling Laws | prior index 10 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 12 | JpAxdTWQJxM | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 12: Evaluation | prior index 11 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 13 | -qm0ln33G24 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 13: Data (Sources, Datasets) | prior index 12 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 14 | 5sxHosTLPF8 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 14: Data | prior index 13 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 15 | 2oH6PWPrYFo | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 15: Mid/Post-Training | prior index 14 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 16 | dIFAi87Ws4E | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 16: Post-Training - RLVR | prior index 15 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 17 | 26FtD08ZpOU | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 17: Alignment - Multimodality | prior index 16 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rMqXOcazWaTUHhq-yembLCV | 18 | 9EEm4iMAF5s | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Guest Lecture: Dan Fu | prior index 17 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 1 | -DGMjrOiyO8 | Introduction to Large Language Models (LLMs) | entry point (none) | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 2 | ayABIBis9Q0 | Lec 01 \| Introduction and Recent Advances | prior index 1 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 3 | c_U-6OqbldQ | Lec 02 \| Introduction to Natural Language Processing | prior index 2 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 4 | UgOmrFkn9-U | Lec 03 \| Introduction to Statistical Language Models | prior index 3 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 5 | guNsMPj1U-c | Lec 04 \| Statistical LM: Advanced Smoothing and Evaluation | prior index 4 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 6 | mIV5H0tSJPg | Lec 05 \| Introduction to Deep Learning | prior index 5 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 7 | CqYjJ7MXEeU | Lec 06 \| Introduction to PyTorch | prior index 6 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 8 | KKJxzPxhkdo | Lec 07 \| Word Representation: Word2Vec & fastText | prior index 7 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 9 | PLfVoP3Fn7g | Lec 08 \| Word Representation: GloVe | prior index 8 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 10 | PcxUVCmvsAM | Lec 09 \| Tokenization Strategies | prior index 9 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 11 | PJT7T7cVYSQ | Lec 10 \| Neural Language Models: CNN & RNN | prior index 10 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 12 | tWAr06PTuiU | Lec 11 \| Neural Language Models: LSTM & GRU | prior index 11 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 13 | 5fMOJxJ5Ezc | Lec 12 \| Sequence-to-Sequence Models | prior index 12 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 14 | QRcjIOnIeOo | Lec 13 \| Decoding Strategies | prior index 13 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 15 | Is-1zHabOq8 | Lec 14 \| Attention in Sequence-to-Sequence Models | prior index 14 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 16 | ofsTGSeakbE | Lec 15 \| Introduction to Transformer: Self & Multi-Head Attention | prior index 15 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 17 | tjiXhpruvkE | Lec 16 \| Introduction to Transformer: Positional Encoding and Layer Normalization | prior index 16 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 18 | ey3u041VYiM | Lec 17 \| Implementation of Transformer using PyTorch | prior index 17 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 19 | WZOqXkld9mk | Lec 18 \| Pre-Training Strategies: ELMo, BERT | prior index 18 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 20 | NB_4dkfJf_w | Lec 19 \| Pre-Training Strategies: Encoder-decoder and Decoder-only Models | prior index 19 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 21 | dHqggovEOwk | Lec 20 \| Introduction to HuggingFace | prior index 20 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 22 | TPDiqPnJDTs | Lec 21 \| Instruction Tuning | prior index 21 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 23 | sXPggianwos | Lec 22 \| Prompt-based Learning | prior index 22 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 24 | 6BXqKzOwObo | Lec 23 \| Advanced Prompting and Prompt Sensitivity | prior index 23 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 25 | iAvWWIDaUEw | Lec 24 \| Alignment of Language Models-I | prior index 24 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 26 | 0BsWItDlpxA | Lec 25 \| Alignment of Language Models-II | prior index 25 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 27 | tuAhkRhQq6A | Lec 26 \| Knowledge and Retrieval: Knowledge Graph | prior index 26 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 28 | CAIoHdPI5mo | Lec 27 \| Knowledge and Retrieval: Knowledge Graph Completion and Evaluation | prior index 27 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 29 | xIQcWDrSrwo | Lec 28 \| Knowledge and Retrieval: Translation and Rotation Models | prior index 28 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 30 | S0l-qUniC54 | Lec 29 \| Parameter Efficient Fine-Tuning (PEFT) | prior index 29 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 31 | Kx5x3HYBDls | Lec 30 \| Quantization, Pruning & Distillation | prior index 30 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 32 | q6VDs4B0dsY | Lec 31 \| An Alternate Formulation of Transformers: Residual Stream Perspective | prior index 31 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 33 | fpW3m_cEFJs | Lec 32 \| Interpretability Techniques | prior index 32 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 34 | _do3vOopK20 | Lec 33 \| Knowledge and Retrieval: Multiplicative models | prior index 33 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 35 | L14XWBvOCcU | Lec 34 \| Knowledge and Retrieval: Modeling Hierarchies | prior index 34 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 36 | fKlO9Ss5bdA | Lec 35 \| Knowledge and Retrieval: Temporal Knowledge Graphs | prior index 35 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 37 | _JvTIUhdx-8 | Lec 36 \| Responsible LLMs | prior index 36 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLp6ek2hDcoNDDRINFiWGDlPKUwW-g1Hjk | 38 | YOCwZu0pbPo | Lec 37 \| Conclusion: Expert Panel Discussion | prior index 37 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 1 | SQ3fZ1sAqXI | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 1: Overview and Tokenization | entry point (none) | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 2 | msHyYioAyNE | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lec. 2: Pytorch, Resource Accounting | prior index 1 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 3 | ptFiH_bHnJw | Stanford CS336 Lang. Modeling from Scratch \| Spring 2025 \| Lec. 3: Architectures, Hyperparameters | prior index 2 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 4 | LPv1KfUXLCo | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 4: Mixture of experts | prior index 3 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 5 | 6OBtO9niT00 | Stanford CS336 I Language Modeling from Scratch \| Spring 2025 \| Lecture 5: GPUs | prior index 4 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 6 | E8Mju53VB00 | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 6: Kernels, Triton | prior index 5 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 7 | l1RJcDjzK8M | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 7: Parallelism 1 | prior index 6 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 8 | LHpr5ytssLo | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 8: Parallelism 2 | prior index 7 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 9 | 6Q-ESEmDf4Q | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 9: Scaling laws 1 | prior index 8 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 10 | fcgPYo3OtV0 | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 10: Inference | prior index 9 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 11 | OSYuUqGBQxw | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 11: Scaling laws 2 | prior index 10 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 12 | x-R5l2HsXqM | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 12: Evaluation | prior index 11 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 13 | WePxmeXU1xg | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 13: Data 1 | prior index 12 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 14 | 9Cd0THLS1t0 | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 14: Data 2 | prior index 13 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 15 | Dfu7vC9jo4w | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 15: Alignment - SFT/RLHF | prior index 14 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 16 | 46f2QTDB08Q | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 16: Alignment - RL 1 | prior index 15 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_ | 17 | JdGFdViaOJk | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 17: Alignment - RL 2 | prior index 16 in same playlist | — | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 1 | 114i2Kz-LZA | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 1 - Transformers | entry point (none) | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 2 | GaIeu3npx04 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 2 - Large Language Models | prior index 1 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 3 | S3bCDcJhz4s | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 3 - LLM training | prior index 2 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 4 | 3Vaj0Oka_t4 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 4 - Reinforcement Learning with LLMs | prior index 3 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 5 | 25KIyaeI_Fg | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 5 -  LLM Systems | prior index 4 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 6 | nU2a2lm6vDE | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 6 - AI Agents | prior index 5 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 7 | uoSynlTDyMs | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 7 - LLM Evaluation | prior index 6 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |
| PLakGfbKCei80 | 8 | rkByitBwAQo | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 8 - Diffusion LLMs | prior index 7 in same playlist | PLoROMvodv4rObv1FMizXqumgVVdzX4_05 | SEEN (index/title), INFERRED (prerequisite) |

## Closing report

- **Done:** 127 placements ordered, reverse-order cross-listing detected, title-level gaps listed.
- **Evidence classes:** SEEN (indices/titles), INFERRED (chains/gaps), UNKNOWN (dependencies).
- **Files touched:** this dossier, `_generated/sequence.md`.
- **Not done and why:** no captions; no syllabus fetch.
- **Open gates:** dependency-validation gate; hub-order arbitration gate (R3).
- **Next action:** RND-19 files the hub-vs-focused ordering contradiction; RND-17 turns the chains into a curriculum workflow candidate.
