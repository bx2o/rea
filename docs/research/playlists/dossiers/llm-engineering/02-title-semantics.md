# 02 — Title Semantics Analyst (RND-02)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Extract title tokens, claims, named entities and framing from each of the 127 link rows without inferring what is said in the video. |
| Inputs | `docs/research/playlists/llm-engineering.json#links[].title` (127 strings); deterministic token/entity output in `_generated/titles.md`. |
| Outputs | This dossier; 127 title rows; leading claims adopted into the strategic reading of `06-taxonomy.md` and `16-skill-candidates.md`. |
| Owning council | C04 Strategy-Growth via `crd-research-ops`; named-lab/authority signals cross-referenced to C07 Rainmaker for external-relations context. |
| Evidence class | SEEN (title string verbatim), INFERRED (tokens, entity tagging, framing); UNKNOWN (spoken emphasis, slide wording). |
| Cross-reference | `01-link-inventory.md` row order; `03-provenance.md`; `06-taxonomy.md`; `09-artifact-hunt.md`; ledger `L###-M`. |

## Process log (single focus: title-string semantics)

1. **DECLARE_FOCUS** — variable: title string only. Dimension improved: separating *advertised* topic from *verified* content.
2. **LOAD_ITEM** — one row at a time, `links[i].title`, i = 0…126 (`SEEN`, packet citation).
3. **EXTRACT** — lowercased, removed non-alphanumerics (retaining `+`, `&`, `#`, `.`, `-`), split on whitespace, dropped stopwords; matched entity regexes for course codes, institutions, tools, labs and method acronyms.
4. **GRADE** — title characters SEEN; token counts and entity labels INFERRED from those characters; any statement about video content UNKNOWN.
5. **RECORD** — `00-generate-inventory.mjs --generate` wrote `_generated/titles.md` with exactly 127 rows; each row's title is byte-identical to the packet string after pipe-escaping.
6. **VERIFY** — spot-checked `L001-M` and `L127-M` ledger claims against the packet; tokeniser never modifies the stored title.
7. **IMPROVE** — added a separate `framing` column so question hooks and event/guest framing are not misread as course lectures.
8. **ITERATE** — repeated for all 127 titles; one variable, one classification per row.

## Evidence (Seen)

- 127 title strings are present verbatim in `#links[].title`.
- Named course families visible in titles: CME295 (Transformers & LLMs), CME296 (Diffusion & Vision), CS336 (Language Modeling from Scratch), CS224N (NLP with Deep Learning), CS229, CS25, CS193T.
- Two explicitly named guest/lab speakers in titles: `Josh Batson of Anthropic` (`vRQs7qfIDaU`) and `Denny Zhou of Google Deepmind` (`ebnX5Ur1hBk`).
- Title-level hooks: `Is Every AI an LLM? AI vs. LLM Explained…` (`JNnUGln7C58`, 75 s) and `AI Costs: Tokens, Energy, Model Choice & API Keys` (`l07K2cdLofM`).
- Two thumbnails inspected in this role's sister dossier carry text not present in the title: `Training, inference` (`rkByitBwAQo`) and `RAG, tool calling, harness` (`nU2a2lm6vDE`) — SEEN in `05-thumbnail-evidence.md`, not in title.

## Recovered Graph (Synthesised)

- `INFERRED`: the corpus is dominated by **course-lecture framing**. Most titles carry a course code + term + lecture number + topic; this implies a curriculum-intent corpus rather than a product-demo corpus.
- `INFERRED`: three framing classes exist — course-lecture label, question hook (`JNnUGln7C58`), event/guest framing (`CS25`, `Webinar`, `Guest Lecture`, `Panel`).
- `INFERRED`: title topics cluster into architecture, training systems, evaluation, agents/RAG, RL/alignment, data/tokenization, knowledge graphs, compression, interpretability and responsibility. These are advertising claims only.
- `INFERRED`: a typo is present — `Tranformers` in `Q5baLehv5So` — which affects naive token searches.

## Limitations

- Title tokens cannot establish what a lecture actually covers; a title naming `RAG` does not prove a RAG implementation is shown (`LIMITATION`, source `#links[].title`).
- The tokeniser drops the word "LLM" as a stopword by design; token counts are therefore topic-density indicators, not vocabulary inventories.
- Entity regexes are deterministic and shallow; `817K`-style channel values are excluded from entity detection and handled in `03-provenance.md`.

## Unknowns

- Spoken definitions, slide text, code shown and diagrams drawn for all 127 links — `UNKNOWN`. Resolution step: authenticated captions + `yt-dlp`/`ffmpeg` frame extraction on a credentialled machine.
- Authorship of the Autumn 2026 CME295 lectures is not stated in titles — `UNKNOWN`. Resolution step: retrieve the course page or video description via authenticated metadata fetch.

## Strategic filter

- **ADOPT** — title-derived topic labels as a *routing hint* for curriculum sequencing and skill mining, always labelled INFERRED.
- **ADAPT** — use the two thumbnail-only topic labels to enrich three title-only entries, with image citation and explicit class.
- **AVOID** — quoting a title topic as if it were video content; using token counts as a proxy for depth.
- **BEAT** — add a description/caption field in a future harvest and re-run token extraction to compare advertised vs delivered topic coverage.

## Title rows (127; axis = link rows in packet order)

| # | videoId | title | token count | named entities | framing | class |
|--- | --- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 8 - Diffusion LLMs | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 002 | JNnUGln7C58 | Is Every AI an LLM? AI vs. LLM Explained by Afshine & Shervine Amidi | 9 | — | question hook | SEEN (title), INFERRED (tokens/framing) |
| 003 | uoSynlTDyMs | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 7 - LLM Evaluation | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 004 | l07K2cdLofM | AI Costs: Tokens, Energy, Model Choice & API Keys \| Stanford CS193T Lecture 7 with Cynthia Bailey | 12 | CS193T, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 005 | 1S5nJp-qRs8 | Post-Training Techniques: On-Policy Distillation \| Afshine & Shervine Amidi | 8 | — | descriptive | SEEN (title), INFERRED (tokens/framing) |
| 006 | nU2a2lm6vDE | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 6 - AI Agents | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 007 | 25KIyaeI_Fg | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 5 -  LLM Systems | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 008 | 3Vaj0Oka_t4 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 4 - Reinforcement Learning with LLMs | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 009 | S3bCDcJhz4s | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 3 - LLM training | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 010 | GaIeu3npx04 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 2 - Large Language Models | 6 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 011 | 114i2Kz-LZA | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 1 - Transformers | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 012 | oyLUvz9nR6E | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 8 - Trending Topics | 9 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 013 | iNaRBp4T57Q | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 7 - Evaluation | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 014 | IvXTl3yj-4Y | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 6 - Model Training | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 015 | HpFdSlMeXzQ | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 5 - Architectures | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 016 | WUUq6TVAu8U | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 4 - Latent Space & Guidance | 11 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 017 | agN3AlfGFrk | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 3 - Flow matching | 9 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 018 | _WaR2fjZpEQ | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 2 - Score matching | 9 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 019 | tr-CUpw--ck | Stanford CME296 Diffusion & Large Vision Models \| Spring 2026 \| Lecture 1 - Diffusion | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 020 | Q86qzJ1K1Ss | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 9 - Recap & Current Trends | 10 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 021 | 8fNP4N46RRo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 8 - LLM Evaluation | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 022 | h-7S6HNq0Vg | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 7 - Agentic LLMs | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 023 | k5Fh-UgTuCo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 6 - LLM Reasoning | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 024 | PmW_TMQ3l0I | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 5 - LLM tuning | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 025 | VlA_jt_3Qc4 | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 4 - LLM Training | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 026 | yT84Y5zCnaA | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 2 - Transformer-Based Models & Tricks | 9 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 027 | Ub3GoFaUcds | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 1 - Transformer | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 028 | Q5baLehv5So | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 3 - Tranformers & Large Language Models | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 029 | vRQs7qfIDaU | Stanford CS25: V5 I On the Biology of a Large Language Model, Josh Batson of Anthropic | 8 | CS25, Stanford, named lab speaker | event/guest framing | SEEN (title), INFERRED (tokens/framing) |
| 030 | ebnX5Ur1hBk | Stanford CS25: V5 I Large Language Model Reasoning, Denny Zhou of Google Deepmind | 9 | CS25, Stanford, named lab speaker | event/guest framing | SEEN (title), INFERRED (tokens/framing) |
| 031 | SQ3fZ1sAqXI | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 1: Overview and Tokenization | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 032 | UVX7SYGCKkA | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 12 - Efficient Training, Shikhar Murty | 11 | CS224N, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 033 | TO0CqzqiArM | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 11 - Benchmarking by Yann Dubois | 10 | CS224N, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 034 | 35X6zlhoCy4 | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 10 - Post-training by Archit Sharma | 10 | CS224N, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 035 | J7ruSOIzhrE | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 7 - Attention, Final Projects and LLM Intro | 10 | CS224N, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 036 | vRTcE19M-KE | Stanford Webinar - Large Language Models Get the Hype, but Compound Systems Are the Future of AI | 10 | Stanford | event/guest framing | SEEN (title), INFERRED (tokens/framing) |
| 037 | 9vM4p9NN0Ts | Stanford CS229 I Machine Learning I Building Large Language Models (LLMs) | 7 | CS229, Stanford | descriptive | SEEN (title), INFERRED (tokens/framing) |
| 038 | Ub3GoFaUcds | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 1 - Transformer | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 039 | yT84Y5zCnaA | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 2 - Transformer-Based Models & Tricks | 9 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 040 | Q5baLehv5So | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 3 - Tranformers & Large Language Models | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 041 | VlA_jt_3Qc4 | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 4 - LLM Training | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 042 | PmW_TMQ3l0I | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 5 - LLM tuning | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 043 | k5Fh-UgTuCo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 6 - LLM Reasoning | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 044 | h-7S6HNq0Vg | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 7 - Agentic LLMs | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 045 | 8fNP4N46RRo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 8 - LLM Evaluation | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 046 | Q86qzJ1K1Ss | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 9 - Recap & Current Trends | 10 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 047 | JuoVZkPBiKk | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 1: Overview, Tokenization | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 048 | kuYAsz7zspQ | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 2: PyTorch (einops) | 7 | CS336, Stanford, named tooling | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 049 | lVynu4bo1rY | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 3: Architectures | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 050 | cKSwj_qZ8Jg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 4: Attention Alternatives | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 051 | izZba4UA7iY | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 5: GPUs, TPUs | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 052 | xnDHaNUvHBg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 6: Kernels, Triton, XLA | 8 | CS336, Stanford, named tooling | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 053 | SzpOcwdIL0Y | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 7: Parallelism | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 054 | 6-cXp-aOmdg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 8: Parallelism | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 055 | Q15rhEWZPQ4 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 9: Scaling Laws | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 056 | EfM546A79aM | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 10: Inference | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 057 | vTfEyOyzV9E | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 11:  Scaling Laws | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 058 | JpAxdTWQJxM | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 12: Evaluation | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 059 | -qm0ln33G24 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 13: Data (Sources, Datasets) | 8 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 060 | 5sxHosTLPF8 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 14: Data | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 061 | 2oH6PWPrYFo | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 15: Mid/Post-Training | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 062 | dIFAi87Ws4E | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 16: Post-Training - RLVR | 8 | CS336, Stanford, named method acronym | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 063 | 26FtD08ZpOU | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 17: Alignment - Multimodality | 8 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 064 | 9EEm4iMAF5s | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Guest Lecture: Dan Fu | 8 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 065 | -DGMjrOiyO8 | Introduction to Large Language Models (LLMs) | 0 | — | descriptive | SEEN (title), INFERRED (tokens/framing) |
| 066 | ayABIBis9Q0 | Lec 01 \| Introduction and Recent Advances | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 067 | c_U-6OqbldQ | Lec 02 \| Introduction to Natural Language Processing | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 068 | UgOmrFkn9-U | Lec 03 \| Introduction to Statistical Language Models | 2 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 069 | guNsMPj1U-c | Lec 04 \| Statistical LM: Advanced Smoothing and Evaluation | 6 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 070 | mIV5H0tSJPg | Lec 05 \| Introduction to Deep Learning | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 071 | CqYjJ7MXEeU | Lec 06 \| Introduction to PyTorch | 2 | named tooling | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 072 | KKJxzPxhkdo | Lec 07 \| Word Representation: Word2Vec & fastText | 6 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 073 | PLfVoP3Fn7g | Lec 08 \| Word Representation: GloVe | 4 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 074 | PcxUVCmvsAM | Lec 09 \| Tokenization Strategies | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 075 | PJT7T7cVYSQ | Lec 10 \| Neural Language Models: CNN & RNN | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 076 | tWAr06PTuiU | Lec 11 \| Neural Language Models: LSTM & GRU | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 077 | 5fMOJxJ5Ezc | Lec 12 \| Sequence-to-Sequence Models | 2 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 078 | QRcjIOnIeOo | Lec 13 \| Decoding Strategies | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 079 | Is-1zHabOq8 | Lec 14 \| Attention in Sequence-to-Sequence Models | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 080 | ofsTGSeakbE | Lec 15 \| Introduction to Transformer: Self & Multi-Head Attention | 6 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 081 | tjiXhpruvkE | Lec 16 \| Introduction to Transformer: Positional Encoding and Layer Normalization | 6 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 082 | ey3u041VYiM | Lec 17 \| Implementation of Transformer using PyTorch | 5 | named tooling | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 083 | WZOqXkld9mk | Lec 18 \| Pre-Training Strategies: ELMo, BERT | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 084 | NB_4dkfJf_w | Lec 19 \| Pre-Training Strategies: Encoder-decoder and Decoder-only Models | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 085 | dHqggovEOwk | Lec 20 \| Introduction to HuggingFace | 2 | named tooling | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 086 | TPDiqPnJDTs | Lec 21 \| Instruction Tuning | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 087 | sXPggianwos | Lec 22 \| Prompt-based Learning | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 088 | 6BXqKzOwObo | Lec 23 \| Advanced Prompting and Prompt Sensitivity | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 089 | iAvWWIDaUEw | Lec 24 \| Alignment of Language Models-I | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 090 | 0BsWItDlpxA | Lec 25 \| Alignment of Language Models-II | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 091 | tuAhkRhQq6A | Lec 26 \| Knowledge and Retrieval: Knowledge Graph | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 092 | CAIoHdPI5mo | Lec 27 \| Knowledge and Retrieval: Knowledge Graph Completion and Evaluation | 7 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 093 | xIQcWDrSrwo | Lec 28 \| Knowledge and Retrieval: Translation and Rotation Models | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 094 | S0l-qUniC54 | Lec 29 \| Parameter Efficient Fine-Tuning (PEFT) | 5 | named method acronym | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 095 | Kx5x3HYBDls | Lec 30 \| Quantization, Pruning & Distillation | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 096 | q6VDs4B0dsY | Lec 31 \| An Alternate Formulation of Transformers: Residual Stream Perspective | 7 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 097 | fpW3m_cEFJs | Lec 32 \| Interpretability Techniques | 3 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 098 | _do3vOopK20 | Lec 33 \| Knowledge and Retrieval: Multiplicative models | 4 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 099 | L14XWBvOCcU | Lec 34 \| Knowledge and Retrieval: Modeling Hierarchies | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 100 | fKlO9Ss5bdA | Lec 35 \| Knowledge and Retrieval: Temporal Knowledge Graphs | 6 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 101 | _JvTIUhdx-8 | Lec 36 \| Responsible LLMs | 2 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 102 | YOCwZu0pbPo | Lec 37 \| Conclusion: Expert Panel Discussion | 5 | — | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 103 | SQ3fZ1sAqXI | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 1: Overview and Tokenization | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 104 | msHyYioAyNE | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lec. 2: Pytorch, Resource Accounting | 9 | CS336, Stanford, named tooling | descriptive | SEEN (title), INFERRED (tokens/framing) |
| 105 | ptFiH_bHnJw | Stanford CS336 Lang. Modeling from Scratch \| Spring 2025 \| Lec. 3: Architectures, Hyperparameters | 9 | CS336, Stanford | descriptive | SEEN (title), INFERRED (tokens/framing) |
| 106 | LPv1KfUXLCo | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 4: Mixture of experts | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 107 | 6OBtO9niT00 | Stanford CS336 I Language Modeling from Scratch \| Spring 2025 \| Lecture 5: GPUs | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 108 | E8Mju53VB00 | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 6: Kernels, Triton | 7 | CS336, Stanford, named tooling | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 109 | l1RJcDjzK8M | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 7: Parallelism 1 | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 110 | LHpr5ytssLo | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 8: Parallelism 2 | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 111 | 6Q-ESEmDf4Q | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 9: Scaling laws 1 | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 112 | fcgPYo3OtV0 | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 10: Inference | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 113 | OSYuUqGBQxw | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 11: Scaling laws 2 | 7 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 114 | x-R5l2HsXqM | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 12: Evaluation | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 115 | WePxmeXU1xg | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 13: Data 1 | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 116 | 9Cd0THLS1t0 | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 14: Data 2 | 6 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 117 | Dfu7vC9jo4w | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 15: Alignment - SFT/RLHF | 9 | CS336, Stanford, named method acronym | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 118 | 46f2QTDB08Q | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 16: Alignment - RL 1 | 8 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 119 | JdGFdViaOJk | Stanford CS336 Language Modeling from Scratch \| Spring 2025 \| Lecture 17: Alignment - RL 2 | 8 | CS336, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 120 | 114i2Kz-LZA | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 1 - Transformers | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 121 | GaIeu3npx04 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 2 - Large Language Models | 6 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 122 | S3bCDcJhz4s | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 3 - LLM training | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 123 | 3Vaj0Oka_t4 | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 4 - Reinforcement Learning with LLMs | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 124 | 25KIyaeI_Fg | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 5 -  LLM Systems | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 125 | nU2a2lm6vDE | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 6 - AI Agents | 8 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 126 | uoSynlTDyMs | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 7 - LLM Evaluation | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |
| 127 | rkByitBwAQo | Stanford CME295 Transformers & LLMs \| Autumn 2026 \| Lecture 8 - Diffusion LLMs | 7 | CME295/296, Stanford | course-lecture label | SEEN (title), INFERRED (tokens/framing) |

## Closing report

- **Done:** per-link token, entity and framing analysis for 127 titles; deterministic table generated.
- **Evidence classes:** SEEN (titles), INFERRED (tokens/entities/framing), UNKNOWN (content), LIMITATION (title-only boundary).
- **Files touched:** this dossier, `_generated/titles.md`; generator and ledger from RND-01.
- **Not done and why:** no transcript retrieval — 0-byte timedtext, LOGIN_REQUIRED player, no `yt-dlp`/`ffmpeg`.
- **Open gates:** caption gate; description-fetch gate.
- **Next action:** RND-06 maps these topic labels to sub-themes; RND-09 mines artifact tokens.
