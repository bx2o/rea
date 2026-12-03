# 09 — Code/Artifact Hunter (RND-09)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Find code, repositories, diagrams and named artifacts *advertised* in titles and inspected posters, and refuse to claim in-video code that was never seen. |
| Inputs | `#links[].title` (127); 9 inspected JPEGs in `05-thumbnail-evidence.md`; `_generated/artifacts.md`. |
| Outputs | This dossier; 127 artifact rows; a shortlist of tool/code leads for `16-skill-candidates.md`. |
| Owning council | C11 Dev Engineering with `crd-engineering-product`; C04 for research traceability. |
| Evidence class | SEEN (title/poster tokens), INFERRED (relevance as a lead), UNKNOWN (actual code/diagrams in video). |
| Cross-reference | `02-title-semantics.md`; `05-thumbnail-evidence.md`; `11-infrastructure.md`; ledger `L###-VID`. |

## Process log (single focus: named artifact token)

1. **DECLARE_FOCUS** — variable: artifact token in title. Dimension improved: separating a course-series word ("Transformers") from a real code artifact ("Triton").
2. **LOAD_ITEM** — one title at a time.
3. **EXTRACT** — regex matched PyTorch, einops, Triton, XLA, HuggingFace, Knowledge Graph, RLVR, RLHF, PEFT, RAG, BERT, ELMo, Word2Vec, GloVe, fastText, LSTM, GRU, CNN, RNN, API Keys.
4. **GRADE** — token SEEN in title; lead relevance INFERRED; code/diagram presence UNKNOWN.
5. **RECORD** — `_generated/artifacts.md`: 127 rows, 54 with a token, 73 with `—`.
6. **VERIFY** — token-hit counts: Transformers 35, PyTorch 3 (+1 `Pytorch`), Triton 2, Knowledge Graph 3, and 13 single-occurrence tokens; sum of rows 127.
7. **IMPROVE** — marked `Transformers` hits as series-name tokens rather than code artifacts, preventing 35 false "code found" claims.
8. **ITERATE** — 127 rows scanned once.

## Evidence (Seen)

- 54/127 link rows contain at least one matched artifact token (axis = link rows).
- `PyTorch`: `CqYjJ7MXEeU` (NPTEL Lec 06), `ey3u041VYiM` (NPTEL Lec 17), `kuYAsz7zspQ` (CS336 2026 Lec 2, "PyTorch (einops)") plus case variant `Pytorch` on `msHyYioAyNE` (CS336 2025 Lec 2).
- `Triton`: `xnDHaNUvHBg` (CS336 2026 Lec 6) and `E8Mju53VB00` (CS336 2025 Lec 6); `XLA` appears in the same 2026 title.
- `HuggingFace`: `dHqggovEOwk` (NPTEL Lec 20).
- `Knowledge Graph`: `tuAhkRhQq6A`, `CAIoHdPI5mo`, `xIQcWDrSrwo` (NPTEL Lec 26–28).
- `RLVR`: `dIFAi87Ws4E` (CS336 2026 Lec 16); `RLHF`: `Dfu7vC9jo4w` (CS336 2025 Lec 15); `PEFT`: `S0l-qUniC54` (NPTEL Lec 29).
- `API Keys`: `l07K2cdLofM` (CS193T Lecture 7 on AI Costs).
- `Transformers` appears on 35 rows, overwhelmingly as the CME295 course-series name, not as a code-library reference.
- Inspected poster text adds `RAG, tool calling, harness` (`nU2a2lm6vDE.jpg`) — SEEN image text, not a title token.

## Recovered Graph (Synthesised)

- `INFERRED`: the corpus advertises a toolchain path — PyTorch/einops → Triton/XLA → parallelism → inference — that maps directly onto CS336 lectures 2, 6, 7–8 and 10 (2026 edition).
- `INFERRED`: there is no repository URL, commit hash, notebook filename or package version anywhere in the 127 titles; artifact discovery at code level is impossible from metadata.
- `INFERRED`: NPTEL supplies the named-model lineage (Word2Vec, GloVe, ELMo, BERT, LSTM/GRU, CNN/RNN) while Stanford supplies the named-systems lineage (Triton, XLA, RLVR, PEFT).
- `INFERRED`: the single `API Keys` mention is a cost/security lead, not an artifact; it is routed to `10-security.md`.

## Limitations

- A token in a title is an advertised topic, not proof the video contains runnable code or a diagram (`LIMITATION`, source `#links[].title`).
- No video frames were extracted; no GitHub URL is present in the packet; no repository can be named.
- Case variants (`Pytorch` vs `PyTorch`) are left distinct in counts to preserve byte fidelity; total "PyTorch-family" rows are 4, not 3.

## Unknowns

- Actual code, diagrams, equations and repo links shown in each video — `UNKNOWN`. Resolution step: authenticated captions plus `yt-dlp`/`ffmpeg` frame extraction; OCR frames for URLs and code.
- Whether the poster's "RAG, tool calling, harness" corresponds to a specific framework — `UNKNOWN`. Resolution step: extract frames from `nU2a2lm6vDE` and read the slide text.

## Strategic filter

- **ADOPT** — the 4 PyTorch-family and 2 Triton rows as high-value code leads.
- **ADAPT** — treat the 35 "Transformers" hits as curriculum labels, not artifacts.
- **AVOID** — asserting that any video contains working code; none was observed.
- **BEAT** — add `description` and `chapters` to the harvest; run URL extraction and frame OCR to replace INFERRED leads with SEEN artifacts.

## Artifact rows (127; axis = link rows in packet order)

| # | videoId | artifact/method token in title | in-video code or diagram | class | resolution |
|--- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 002 | JNnUGln7C58 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 003 | uoSynlTDyMs | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 004 | l07K2cdLofM | API Keys | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 005 | 1S5nJp-qRs8 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 006 | nU2a2lm6vDE | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 007 | 25KIyaeI_Fg | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 008 | 3Vaj0Oka_t4 | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 009 | S3bCDcJhz4s | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 010 | GaIeu3npx04 | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 011 | 114i2Kz-LZA | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 012 | oyLUvz9nR6E | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 013 | iNaRBp4T57Q | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 014 | IvXTl3yj-4Y | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 015 | HpFdSlMeXzQ | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 016 | WUUq6TVAu8U | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 017 | agN3AlfGFrk | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 018 | _WaR2fjZpEQ | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 019 | tr-CUpw--ck | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 020 | Q86qzJ1K1Ss | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 021 | 8fNP4N46RRo | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 022 | h-7S6HNq0Vg | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 023 | k5Fh-UgTuCo | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 024 | PmW_TMQ3l0I | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 025 | VlA_jt_3Qc4 | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 026 | yT84Y5zCnaA | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 027 | Ub3GoFaUcds | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 028 | Q5baLehv5So | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 029 | vRQs7qfIDaU | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 030 | ebnX5Ur1hBk | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 031 | SQ3fZ1sAqXI | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 032 | UVX7SYGCKkA | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 033 | TO0CqzqiArM | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 034 | 35X6zlhoCy4 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 035 | J7ruSOIzhrE | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 036 | vRTcE19M-KE | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 037 | 9vM4p9NN0Ts | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 038 | Ub3GoFaUcds | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 039 | yT84Y5zCnaA | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 040 | Q5baLehv5So | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 041 | VlA_jt_3Qc4 | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 042 | PmW_TMQ3l0I | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 043 | k5Fh-UgTuCo | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 044 | h-7S6HNq0Vg | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 045 | 8fNP4N46RRo | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 046 | Q86qzJ1K1Ss | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 047 | JuoVZkPBiKk | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 048 | kuYAsz7zspQ | PyTorch | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 049 | lVynu4bo1rY | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 050 | cKSwj_qZ8Jg | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 051 | izZba4UA7iY | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 052 | xnDHaNUvHBg | Triton | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 053 | SzpOcwdIL0Y | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 054 | 6-cXp-aOmdg | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 055 | Q15rhEWZPQ4 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 056 | EfM546A79aM | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 057 | vTfEyOyzV9E | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 058 | JpAxdTWQJxM | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 059 | -qm0ln33G24 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 060 | 5sxHosTLPF8 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 061 | 2oH6PWPrYFo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 062 | dIFAi87Ws4E | RLVR | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 063 | 26FtD08ZpOU | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 064 | 9EEm4iMAF5s | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 065 | -DGMjrOiyO8 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 066 | ayABIBis9Q0 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 067 | c_U-6OqbldQ | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 068 | UgOmrFkn9-U | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 069 | guNsMPj1U-c | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 070 | mIV5H0tSJPg | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 071 | CqYjJ7MXEeU | PyTorch | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 072 | KKJxzPxhkdo | Word2Vec | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 073 | PLfVoP3Fn7g | GloVe | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 074 | PcxUVCmvsAM | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 075 | PJT7T7cVYSQ | CNN | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 076 | tWAr06PTuiU | LSTM | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 077 | 5fMOJxJ5Ezc | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 078 | QRcjIOnIeOo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 079 | Is-1zHabOq8 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 080 | ofsTGSeakbE | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 081 | tjiXhpruvkE | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 082 | ey3u041VYiM | PyTorch | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 083 | WZOqXkld9mk | ELMo | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 084 | NB_4dkfJf_w | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 085 | dHqggovEOwk | HuggingFace | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 086 | TPDiqPnJDTs | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 087 | sXPggianwos | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 088 | 6BXqKzOwObo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 089 | iAvWWIDaUEw | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 090 | 0BsWItDlpxA | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 091 | tuAhkRhQq6A | Knowledge Graph | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 092 | CAIoHdPI5mo | Knowledge Graph | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 093 | xIQcWDrSrwo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 094 | S0l-qUniC54 | PEFT | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 095 | Kx5x3HYBDls | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 096 | q6VDs4B0dsY | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 097 | fpW3m_cEFJs | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 098 | _do3vOopK20 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 099 | L14XWBvOCcU | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 100 | fKlO9Ss5bdA | Knowledge Graph | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 101 | _JvTIUhdx-8 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 102 | YOCwZu0pbPo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 103 | SQ3fZ1sAqXI | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 104 | msHyYioAyNE | Pytorch | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 105 | ptFiH_bHnJw | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 106 | LPv1KfUXLCo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 107 | 6OBtO9niT00 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 108 | E8Mju53VB00 | Triton | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 109 | l1RJcDjzK8M | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 110 | LHpr5ytssLo | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 111 | 6Q-ESEmDf4Q | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 112 | fcgPYo3OtV0 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 113 | OSYuUqGBQxw | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 114 | x-R5l2HsXqM | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 115 | WePxmeXU1xg | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 116 | 9Cd0THLS1t0 | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 117 | Dfu7vC9jo4w | RLHF | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 118 | 46f2QTDB08Q | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 119 | JdGFdViaOJk | — | not available | UNKNOWN | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 120 | 114i2Kz-LZA | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 121 | GaIeu3npx04 | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 122 | S3bCDcJhz4s | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 123 | 3Vaj0Oka_t4 | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 124 | 25KIyaeI_Fg | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 125 | nU2a2lm6vDE | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 126 | uoSynlTDyMs | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |
| 127 | rkByitBwAQo | Transformers | not available | SEEN (title token), INFERRED (relevance) | Run authenticated caption extraction plus yt-dlp/ffmpeg frame extraction on a machine with the required credentials, then re-grade in-video speech/code/diagrams/frames. |

## Closing report

- **Done:** 127 artifact-token rows, 54 hits, series-token contamination isolated.
- **Evidence classes:** SEEN (tokens), INFERRED (lead relevance), UNKNOWN (video code/diagrams).
- **Files touched:** this dossier, `_generated/artifacts.md`.
- **Not done and why:** no frames or captions available.
- **Open gates:** frame-extraction gate; repository-URL gate.
- **Next action:** RND-16 converts the toolchain path into a skill candidate; RND-11 handles the infrastructure signal.
