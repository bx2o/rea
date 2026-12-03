# 05 — Thumbnail Evidence Engineer (RND-05)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Cite the archived poster for every link, grade artefact existence separately from visual content, and record only motifs actually opened. |
| Inputs | `docs/research/playlists/thumbnails/llm-engineering/thumbnail-index.json` (127 entries, HTTP 200); 109 archived JPEGs under `docs/research/playlists/thumbnails/llm-engineering/`; 9 JPEGs opened with an image-capable reader. |
| Outputs | This dossier; 127 thumbnail rows; 13 SEEN motif claim rows covering 9 unique opened IDs (`L###-MOTIF`) and 114 UNKNOWN motif claim rows. |
| Owning council | C04 Strategy-Growth via `crd-research-ops`; C12 Cybersecurity Intel for provenance of third-party imagery if reused. |
| Evidence class | SEEN (file existence, index bytes, opened image content), UNKNOWN (unopened image content), LIMITATION (no frame extraction). |
| Cross-reference | `01-link-inventory.md`; `09-artifact-hunt.md`; `16-skill-candidates.md`; `evidence-ledger.json` `L###-TH`, `L###-MOTIF`, `A-03`, `A-12`. |

## Process log (single focus: poster artefact)

1. **DECLARE_FOCUS** — variable: archived JPEG. Dimension improved: separating "file exists" from "image inspected".
2. **LOAD_ITEM** — one `thumbnail-index.json#entries[videoId]` at a time; verify the corresponding file with filesystem stat.
3. **EXTRACT** — copied `http`, `bytes`, `file` verbatim; recorded `url` equality against `#links[].thumbnail` (127/127 equal).
4. **GRADE** — existence SEEN with index + file citation; motif SEEN only for the 9 JPEGs actually opened; all other motifs UNKNOWN.
5. **RECORD** — `_generated/thumbs.md`: 127 rows, 13 with motif text (9 unique opened IDs, 4 of them cross-listed), 114 marked `not inspected this pass`.
6. **VERIFY** — all 109 unique files exist; byte sizes equal index bytes on all 127 entries; HTTP 200 on all 127.
7. **IMPROVE** — removed a prior conflation where file presence was treated as visual evidence; added explicit class column per row.
8. **ITERATE** — 127 rows; 9 image reads performed in a separate batch and cited by file path.

## Evidence (Seen)

- `thumbnail-index.json` declares `total: 127`, `downloaded: 127`, `entries.length: 127`, 109 unique `videoId` values.
- All 109 unique files exist; `stat` byte sizes match the index on all 127 entries; every entry records `http: 200`.
- Opened and inspected (SEEN motif, citation = JPEG path):
  - `rkByitBwAQo.jpg` — split red Stanford panel: "Lecture 8 / Diffusion LLMs / Training, inference / CME 295"; presenter at chalkboard on right.
  - `Ub3GoFaUcds.jpg` — split red Stanford panel: "Lecture 1 / Transformers / End-to-end walkthrough / CME 295"; presenter in red polo at board.
  - `nU2a2lm6vDE.jpg` — split red Stanford panel: "Lecture 6 / AI Agents / RAG, tool calling, harness / CME 295"; presenter in black tee at board.
  - `-DGMjrOiyO8.jpg` — NPTEL dark-blue/red promo: "Introduction to LARGE LANGUAGE MODELS / Fundamental concepts underlying LLMs / ENROLL NOW! / Visit nptel.ac.in"; two presenters, NPTEL crest.
  - `ofsTGSeakbE.jpg` — NPTEL graphic: "Lecture 15 / LARGE LANGUAGE MODELS | LLM / Introduction to Transformer: Self & Multi-Head Attention / DR. TANMOY CHAKRABORTY / Visit nptel.ac.in/courses/101202576"; presenter in black.
  - `_JvTIUhdx-8.jpg` — NPTEL graphic: "Lecture 36 / LARGE LANGUAGE MODELS | LLM / Ethical NLP - Bias and Toxicity / ANWOY CHATTERJEE / Visit nptel.ac.in/courses/101202576"; presenter in plaid shirt.
  - `SQ3fZ1sAqXI.jpg` — Stanford lecture capture: presenter behind podium/laptop, whiteboard with handwriting, projection screen, "Stanford" watermark.
  - `JuoVZkPBiKk.jpg` — Stanford lecture capture: seated presenter at laptop, whiteboard with mathematical notation, "Stanford" watermark.
  - `JNnUGln7C58.jpg` — plain blue studio background, presenter in red polo, no text overlay.
- Two inspected NPTEL posters expose a public course URL and lecturer names; these are public teaching credits, not personal data requiring POPIA masking in this dossier.

## Recovered Graph (Synthesised)

- `INFERRED`: two dominant visual templates — Stanford red split-panel lecture cards and NPTEL dark-blue/red lecture graphics — with a smaller Stanford lecture-capture (whiteboard) template and a plain studio clip.
- `INFERRED`: title-only entries can gain *advertised* detail from posters: `rkByitBwAQo` advertises "Training, inference"; `nU2a2lm6vDE` advertises "RAG, tool calling, harness"; `Ub3GoFaUcds` advertises "End-to-end walkthrough". These remain INFERRED as to what the video actually teaches.
- `INFERRED`: the poster set is a reusable design corpus for a future `thumbnail-template-classifier` skill (see `16-skill-candidates.md`).

## Limitations

- 9/109 unique posters opened; motif coverage is 8.3% of unique files (axis = unique video IDs), which yields 13 SEEN motif claim rows (axis = link rows). The remaining 100 unique motifs / 114 link rows are `UNKNOWN` — do not upgrade them on the basis of filename or title.
- Posters are 480×360-class thumbnails with overlaid text; small text may be misread. Only the quoted strings above are claimed as legible.
- `archive-thumbnails.mjs` writes one file per row, hence 127 index entries for 109 unique IDs: the index axis is **rows**, the directory axis is **unique files**.

## Unknowns

- Visual motifs of the 114 unopened link rows (100 unique IDs) — `UNKNOWN`. Resolution step: open each cited JPEG with an image-capable reader and record the motif with the file path as citation.
- Any in-video frames, slides, code or diagrams — `UNKNOWN`. Resolution step: authenticated `yt-dlp` + `ffmpeg` extraction on a credentialled machine.
- Whether the poster was uploaded by the publisher or auto-generated — `UNKNOWN`. Resolution step: authenticated metadata fetch.

## Strategic filter

- **ADOPT** — the 109 archived JPEGs as SEEN artefacts; cite file path for every visual claim.
- **ADAPT** — the three Stanford split-panel posters as design references for a programme lecture series, with attribution retained.
- **AVOID** — treating unopened posters as visual evidence; treating poster text as proof of in-video content.
- **BEAT** — auto-classify all 109 posters with an image model and store motif + confidence in the ledger, then re-verify a sample by eye.

## Thumbnail rows (127; axis = link rows in packet order)

| # | videoId | archived jpg | bytes | http | visual motif | class |
|--- | --- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | `docs/research/playlists/thumbnails/llm-engineering/rkByitBwAQo.jpg` | 11758 | 200 | Split red Stanford panel reading "Lecture 8 / Diffusion LLMs / Training, inference / CME 295"; presenter at chalkboard on right half. | SEEN (file+index), SEEN (image read) |
| 002 | JNnUGln7C58 | `docs/research/playlists/thumbnails/llm-engineering/JNnUGln7C58.jpg` | 5282 | 200 | Plain blue studio background with a presenter in a red polo; no text overlay in the frame. | SEEN (file+index), SEEN (image read) |
| 003 | uoSynlTDyMs | `docs/research/playlists/thumbnails/llm-engineering/uoSynlTDyMs.jpg` | 13786 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 004 | l07K2cdLofM | `docs/research/playlists/thumbnails/llm-engineering/l07K2cdLofM.jpg` | 7832 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 005 | 1S5nJp-qRs8 | `docs/research/playlists/thumbnails/llm-engineering/1S5nJp-qRs8.jpg` | 6264 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 006 | nU2a2lm6vDE | `docs/research/playlists/thumbnails/llm-engineering/nU2a2lm6vDE.jpg` | 10266 | 200 | Split red Stanford panel reading "Lecture 6 / AI Agents / RAG, tool calling, harness / CME 295"; presenter in black tee at board. | SEEN (file+index), SEEN (image read) |
| 007 | 25KIyaeI_Fg | `docs/research/playlists/thumbnails/llm-engineering/25KIyaeI_Fg.jpg` | 12960 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 008 | 3Vaj0Oka_t4 | `docs/research/playlists/thumbnails/llm-engineering/3Vaj0Oka_t4.jpg` | 12880 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 009 | S3bCDcJhz4s | `docs/research/playlists/thumbnails/llm-engineering/S3bCDcJhz4s.jpg` | 12484 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 010 | GaIeu3npx04 | `docs/research/playlists/thumbnails/llm-engineering/GaIeu3npx04.jpg` | 12134 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 011 | 114i2Kz-LZA | `docs/research/playlists/thumbnails/llm-engineering/114i2Kz-LZA.jpg` | 11788 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 012 | oyLUvz9nR6E | `docs/research/playlists/thumbnails/llm-engineering/oyLUvz9nR6E.jpg` | 12306 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 013 | iNaRBp4T57Q | `docs/research/playlists/thumbnails/llm-engineering/iNaRBp4T57Q.jpg` | 11956 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 014 | IvXTl3yj-4Y | `docs/research/playlists/thumbnails/llm-engineering/IvXTl3yj-4Y.jpg` | 12818 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 015 | HpFdSlMeXzQ | `docs/research/playlists/thumbnails/llm-engineering/HpFdSlMeXzQ.jpg` | 11410 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 016 | WUUq6TVAu8U | `docs/research/playlists/thumbnails/llm-engineering/WUUq6TVAu8U.jpg` | 12430 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 017 | agN3AlfGFrk | `docs/research/playlists/thumbnails/llm-engineering/agN3AlfGFrk.jpg` | 12190 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 018 | _WaR2fjZpEQ | `docs/research/playlists/thumbnails/llm-engineering/_WaR2fjZpEQ.jpg` | 13000 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 019 | tr-CUpw--ck | `docs/research/playlists/thumbnails/llm-engineering/tr-CUpw--ck.jpg` | 10396 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 020 | Q86qzJ1K1Ss | `docs/research/playlists/thumbnails/llm-engineering/Q86qzJ1K1Ss.jpg` | 10970 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 021 | 8fNP4N46RRo | `docs/research/playlists/thumbnails/llm-engineering/8fNP4N46RRo.jpg` | 11400 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 022 | h-7S6HNq0Vg | `docs/research/playlists/thumbnails/llm-engineering/h-7S6HNq0Vg.jpg` | 11356 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 023 | k5Fh-UgTuCo | `docs/research/playlists/thumbnails/llm-engineering/k5Fh-UgTuCo.jpg` | 9874 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 024 | PmW_TMQ3l0I | `docs/research/playlists/thumbnails/llm-engineering/PmW_TMQ3l0I.jpg` | 9510 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 025 | VlA_jt_3Qc4 | `docs/research/playlists/thumbnails/llm-engineering/VlA_jt_3Qc4.jpg` | 9630 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 026 | yT84Y5zCnaA | `docs/research/playlists/thumbnails/llm-engineering/yT84Y5zCnaA.jpg` | 9876 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 027 | Ub3GoFaUcds | `docs/research/playlists/thumbnails/llm-engineering/Ub3GoFaUcds.jpg` | 9560 | 200 | Split red Stanford panel reading "Lecture 1 / Transformers / End-to-end walkthrough / CME 295"; presenter in red polo at board. | SEEN (file+index), SEEN (image read) |
| 028 | Q5baLehv5So | `docs/research/playlists/thumbnails/llm-engineering/Q5baLehv5So.jpg` | 10222 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 029 | vRQs7qfIDaU | `docs/research/playlists/thumbnails/llm-engineering/vRQs7qfIDaU.jpg` | 6618 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 030 | ebnX5Ur1hBk | `docs/research/playlists/thumbnails/llm-engineering/ebnX5Ur1hBk.jpg` | 7308 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 031 | SQ3fZ1sAqXI | `docs/research/playlists/thumbnails/llm-engineering/SQ3fZ1sAqXI.jpg` | 6442 | 200 | Stanford lecture-capture frame: presenter behind podium/laptop, whiteboard with handwriting, projection screen, "Stanford" watermark. | SEEN (file+index), SEEN (image read) |
| 032 | UVX7SYGCKkA | `docs/research/playlists/thumbnails/llm-engineering/UVX7SYGCKkA.jpg` | 5992 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 033 | TO0CqzqiArM | `docs/research/playlists/thumbnails/llm-engineering/TO0CqzqiArM.jpg` | 4966 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 034 | 35X6zlhoCy4 | `docs/research/playlists/thumbnails/llm-engineering/35X6zlhoCy4.jpg` | 6288 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 035 | J7ruSOIzhrE | `docs/research/playlists/thumbnails/llm-engineering/J7ruSOIzhrE.jpg` | 4424 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 036 | vRTcE19M-KE | `docs/research/playlists/thumbnails/llm-engineering/vRTcE19M-KE.jpg` | 10494 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 037 | 9vM4p9NN0Ts | `docs/research/playlists/thumbnails/llm-engineering/9vM4p9NN0Ts.jpg` | 7646 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 038 | Ub3GoFaUcds | `docs/research/playlists/thumbnails/llm-engineering/Ub3GoFaUcds.jpg` | 9560 | 200 | Split red Stanford panel reading "Lecture 1 / Transformers / End-to-end walkthrough / CME 295"; presenter in red polo at board. | SEEN (file+index), SEEN (image read) |
| 039 | yT84Y5zCnaA | `docs/research/playlists/thumbnails/llm-engineering/yT84Y5zCnaA.jpg` | 9876 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 040 | Q5baLehv5So | `docs/research/playlists/thumbnails/llm-engineering/Q5baLehv5So.jpg` | 10222 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 041 | VlA_jt_3Qc4 | `docs/research/playlists/thumbnails/llm-engineering/VlA_jt_3Qc4.jpg` | 9630 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 042 | PmW_TMQ3l0I | `docs/research/playlists/thumbnails/llm-engineering/PmW_TMQ3l0I.jpg` | 9510 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 043 | k5Fh-UgTuCo | `docs/research/playlists/thumbnails/llm-engineering/k5Fh-UgTuCo.jpg` | 9874 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 044 | h-7S6HNq0Vg | `docs/research/playlists/thumbnails/llm-engineering/h-7S6HNq0Vg.jpg` | 11356 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 045 | 8fNP4N46RRo | `docs/research/playlists/thumbnails/llm-engineering/8fNP4N46RRo.jpg` | 11400 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 046 | Q86qzJ1K1Ss | `docs/research/playlists/thumbnails/llm-engineering/Q86qzJ1K1Ss.jpg` | 10970 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 047 | JuoVZkPBiKk | `docs/research/playlists/thumbnails/llm-engineering/JuoVZkPBiKk.jpg` | 7194 | 200 | Stanford lecture-capture frame: seated presenter at laptop, whiteboard with mathematical notation, "Stanford" watermark. | SEEN (file+index), SEEN (image read) |
| 048 | kuYAsz7zspQ | `docs/research/playlists/thumbnails/llm-engineering/kuYAsz7zspQ.jpg` | 8142 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 049 | lVynu4bo1rY | `docs/research/playlists/thumbnails/llm-engineering/lVynu4bo1rY.jpg` | 9344 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 050 | cKSwj_qZ8Jg | `docs/research/playlists/thumbnails/llm-engineering/cKSwj_qZ8Jg.jpg` | 10840 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 051 | izZba4UA7iY | `docs/research/playlists/thumbnails/llm-engineering/izZba4UA7iY.jpg` | 9458 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 052 | xnDHaNUvHBg | `docs/research/playlists/thumbnails/llm-engineering/xnDHaNUvHBg.jpg` | 10368 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 053 | SzpOcwdIL0Y | `docs/research/playlists/thumbnails/llm-engineering/SzpOcwdIL0Y.jpg` | 8578 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 054 | 6-cXp-aOmdg | `docs/research/playlists/thumbnails/llm-engineering/6-cXp-aOmdg.jpg` | 5772 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 055 | Q15rhEWZPQ4 | `docs/research/playlists/thumbnails/llm-engineering/Q15rhEWZPQ4.jpg` | 6512 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 056 | EfM546A79aM | `docs/research/playlists/thumbnails/llm-engineering/EfM546A79aM.jpg` | 8936 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 057 | vTfEyOyzV9E | `docs/research/playlists/thumbnails/llm-engineering/vTfEyOyzV9E.jpg` | 5940 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 058 | JpAxdTWQJxM | `docs/research/playlists/thumbnails/llm-engineering/JpAxdTWQJxM.jpg` | 6134 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 059 | -qm0ln33G24 | `docs/research/playlists/thumbnails/llm-engineering/-qm0ln33G24.jpg` | 9328 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 060 | 5sxHosTLPF8 | `docs/research/playlists/thumbnails/llm-engineering/5sxHosTLPF8.jpg` | 7450 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 061 | 2oH6PWPrYFo | `docs/research/playlists/thumbnails/llm-engineering/2oH6PWPrYFo.jpg` | 7784 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 062 | dIFAi87Ws4E | `docs/research/playlists/thumbnails/llm-engineering/dIFAi87Ws4E.jpg` | 7478 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 063 | 26FtD08ZpOU | `docs/research/playlists/thumbnails/llm-engineering/26FtD08ZpOU.jpg` | 8116 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 064 | 9EEm4iMAF5s | `docs/research/playlists/thumbnails/llm-engineering/9EEm4iMAF5s.jpg` | 7354 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 065 | -DGMjrOiyO8 | `docs/research/playlists/thumbnails/llm-engineering/-DGMjrOiyO8.jpg` | 18028 | 200 | NPTEL dark-blue/red promotional frame: "Introduction to LARGE LANGUAGE MODELS / Fundamental concepts underlying LLMs / ENROL NOW! / Visit nptel.ac.in"; two presenters; NPTEL crest. | SEEN (file+index), SEEN (image read) |
| 066 | ayABIBis9Q0 | `docs/research/playlists/thumbnails/llm-engineering/ayABIBis9Q0.jpg` | 17204 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 067 | c_U-6OqbldQ | `docs/research/playlists/thumbnails/llm-engineering/c_U-6OqbldQ.jpg` | 17506 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 068 | UgOmrFkn9-U | `docs/research/playlists/thumbnails/llm-engineering/UgOmrFkn9-U.jpg` | 17158 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 069 | guNsMPj1U-c | `docs/research/playlists/thumbnails/llm-engineering/guNsMPj1U-c.jpg` | 18874 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 070 | mIV5H0tSJPg | `docs/research/playlists/thumbnails/llm-engineering/mIV5H0tSJPg.jpg` | 19114 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 071 | CqYjJ7MXEeU | `docs/research/playlists/thumbnails/llm-engineering/CqYjJ7MXEeU.jpg` | 15274 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 072 | KKJxzPxhkdo | `docs/research/playlists/thumbnails/llm-engineering/KKJxzPxhkdo.jpg` | 17572 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 073 | PLfVoP3Fn7g | `docs/research/playlists/thumbnails/llm-engineering/PLfVoP3Fn7g.jpg` | 16916 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 074 | PcxUVCmvsAM | `docs/research/playlists/thumbnails/llm-engineering/PcxUVCmvsAM.jpg` | 17308 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 075 | PJT7T7cVYSQ | `docs/research/playlists/thumbnails/llm-engineering/PJT7T7cVYSQ.jpg` | 16568 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 076 | tWAr06PTuiU | `docs/research/playlists/thumbnails/llm-engineering/tWAr06PTuiU.jpg` | 17050 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 077 | 5fMOJxJ5Ezc | `docs/research/playlists/thumbnails/llm-engineering/5fMOJxJ5Ezc.jpg` | 17272 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 078 | QRcjIOnIeOo | `docs/research/playlists/thumbnails/llm-engineering/QRcjIOnIeOo.jpg` | 19716 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 079 | Is-1zHabOq8 | `docs/research/playlists/thumbnails/llm-engineering/Is-1zHabOq8.jpg` | 17130 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 080 | ofsTGSeakbE | `docs/research/playlists/thumbnails/llm-engineering/ofsTGSeakbE.jpg` | 17784 | 200 | NPTEL dark-blue/red graphic: "Lecture 15 / LARGE LANGUAGE MODELS \| LLM / Introduction to Transformer: Self & Multi-Head Attention / DR. TANMOY CHAKRABORTY / Visit nptel.ac.in/courses/101202576"; presenter in black. | SEEN (file+index), SEEN (image read) |
| 081 | tjiXhpruvkE | `docs/research/playlists/thumbnails/llm-engineering/tjiXhpruvkE.jpg` | 18230 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 082 | ey3u041VYiM | `docs/research/playlists/thumbnails/llm-engineering/ey3u041VYiM.jpg` | 16290 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 083 | WZOqXkld9mk | `docs/research/playlists/thumbnails/llm-engineering/WZOqXkld9mk.jpg` | 17654 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 084 | NB_4dkfJf_w | `docs/research/playlists/thumbnails/llm-engineering/NB_4dkfJf_w.jpg` | 19862 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 085 | dHqggovEOwk | `docs/research/playlists/thumbnails/llm-engineering/dHqggovEOwk.jpg` | 16264 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 086 | TPDiqPnJDTs | `docs/research/playlists/thumbnails/llm-engineering/TPDiqPnJDTs.jpg` | 15410 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 087 | sXPggianwos | `docs/research/playlists/thumbnails/llm-engineering/sXPggianwos.jpg` | 16836 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 088 | 6BXqKzOwObo | `docs/research/playlists/thumbnails/llm-engineering/6BXqKzOwObo.jpg` | 17022 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 089 | iAvWWIDaUEw | `docs/research/playlists/thumbnails/llm-engineering/iAvWWIDaUEw.jpg` | 18540 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 090 | 0BsWItDlpxA | `docs/research/playlists/thumbnails/llm-engineering/0BsWItDlpxA.jpg` | 16226 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 091 | tuAhkRhQq6A | `docs/research/playlists/thumbnails/llm-engineering/tuAhkRhQq6A.jpg` | 15926 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 092 | CAIoHdPI5mo | `docs/research/playlists/thumbnails/llm-engineering/CAIoHdPI5mo.jpg` | 15922 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 093 | xIQcWDrSrwo | `docs/research/playlists/thumbnails/llm-engineering/xIQcWDrSrwo.jpg` | 15812 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 094 | S0l-qUniC54 | `docs/research/playlists/thumbnails/llm-engineering/S0l-qUniC54.jpg` | 15860 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 095 | Kx5x3HYBDls | `docs/research/playlists/thumbnails/llm-engineering/Kx5x3HYBDls.jpg` | 17124 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 096 | q6VDs4B0dsY | `docs/research/playlists/thumbnails/llm-engineering/q6VDs4B0dsY.jpg` | 18360 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 097 | fpW3m_cEFJs | `docs/research/playlists/thumbnails/llm-engineering/fpW3m_cEFJs.jpg` | 17494 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 098 | _do3vOopK20 | `docs/research/playlists/thumbnails/llm-engineering/_do3vOopK20.jpg` | 15758 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 099 | L14XWBvOCcU | `docs/research/playlists/thumbnails/llm-engineering/L14XWBvOCcU.jpg` | 15868 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 100 | fKlO9Ss5bdA | `docs/research/playlists/thumbnails/llm-engineering/fKlO9Ss5bdA.jpg` | 15866 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 101 | _JvTIUhdx-8 | `docs/research/playlists/thumbnails/llm-engineering/_JvTIUhdx-8.jpg` | 17190 | 200 | NPTEL dark-blue/red graphic: "Lecture 36 / LARGE LANGUAGE MODELS \| LLM / Ethical NLP - Bias and Toxicity / ANWOY CHATTERJEE / Visit nptel.ac.in/courses/101202576"; presenter in plaid shirt. | SEEN (file+index), SEEN (image read) |
| 102 | YOCwZu0pbPo | `docs/research/playlists/thumbnails/llm-engineering/YOCwZu0pbPo.jpg` | 19732 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 103 | SQ3fZ1sAqXI | `docs/research/playlists/thumbnails/llm-engineering/SQ3fZ1sAqXI.jpg` | 6442 | 200 | Stanford lecture-capture frame: presenter behind podium/laptop, whiteboard with handwriting, projection screen, "Stanford" watermark. | SEEN (file+index), SEEN (image read) |
| 104 | msHyYioAyNE | `docs/research/playlists/thumbnails/llm-engineering/msHyYioAyNE.jpg` | 6926 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 105 | ptFiH_bHnJw | `docs/research/playlists/thumbnails/llm-engineering/ptFiH_bHnJw.jpg` | 6228 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 106 | LPv1KfUXLCo | `docs/research/playlists/thumbnails/llm-engineering/LPv1KfUXLCo.jpg` | 5602 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 107 | 6OBtO9niT00 | `docs/research/playlists/thumbnails/llm-engineering/6OBtO9niT00.jpg` | 6250 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 108 | E8Mju53VB00 | `docs/research/playlists/thumbnails/llm-engineering/E8Mju53VB00.jpg` | 6184 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 109 | l1RJcDjzK8M | `docs/research/playlists/thumbnails/llm-engineering/l1RJcDjzK8M.jpg` | 5686 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 110 | LHpr5ytssLo | `docs/research/playlists/thumbnails/llm-engineering/LHpr5ytssLo.jpg` | 5324 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 111 | 6Q-ESEmDf4Q | `docs/research/playlists/thumbnails/llm-engineering/6Q-ESEmDf4Q.jpg` | 6684 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 112 | fcgPYo3OtV0 | `docs/research/playlists/thumbnails/llm-engineering/fcgPYo3OtV0.jpg` | 5936 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 113 | OSYuUqGBQxw | `docs/research/playlists/thumbnails/llm-engineering/OSYuUqGBQxw.jpg` | 7218 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 114 | x-R5l2HsXqM | `docs/research/playlists/thumbnails/llm-engineering/x-R5l2HsXqM.jpg` | 5724 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 115 | WePxmeXU1xg | `docs/research/playlists/thumbnails/llm-engineering/WePxmeXU1xg.jpg` | 6184 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 116 | 9Cd0THLS1t0 | `docs/research/playlists/thumbnails/llm-engineering/9Cd0THLS1t0.jpg` | 9156 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 117 | Dfu7vC9jo4w | `docs/research/playlists/thumbnails/llm-engineering/Dfu7vC9jo4w.jpg` | 6198 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 118 | 46f2QTDB08Q | `docs/research/playlists/thumbnails/llm-engineering/46f2QTDB08Q.jpg` | 5826 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 119 | JdGFdViaOJk | `docs/research/playlists/thumbnails/llm-engineering/JdGFdViaOJk.jpg` | 6852 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 120 | 114i2Kz-LZA | `docs/research/playlists/thumbnails/llm-engineering/114i2Kz-LZA.jpg` | 11788 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 121 | GaIeu3npx04 | `docs/research/playlists/thumbnails/llm-engineering/GaIeu3npx04.jpg` | 12134 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 122 | S3bCDcJhz4s | `docs/research/playlists/thumbnails/llm-engineering/S3bCDcJhz4s.jpg` | 12484 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 123 | 3Vaj0Oka_t4 | `docs/research/playlists/thumbnails/llm-engineering/3Vaj0Oka_t4.jpg` | 12880 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 124 | 25KIyaeI_Fg | `docs/research/playlists/thumbnails/llm-engineering/25KIyaeI_Fg.jpg` | 12960 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 125 | nU2a2lm6vDE | `docs/research/playlists/thumbnails/llm-engineering/nU2a2lm6vDE.jpg` | 10266 | 200 | Split red Stanford panel reading "Lecture 6 / AI Agents / RAG, tool calling, harness / CME 295"; presenter in black tee at board. | SEEN (file+index), SEEN (image read) |
| 126 | uoSynlTDyMs | `docs/research/playlists/thumbnails/llm-engineering/uoSynlTDyMs.jpg` | 13786 | 200 | not inspected this pass | SEEN (file+index), UNKNOWN (motif) |
| 127 | rkByitBwAQo | `docs/research/playlists/thumbnails/llm-engineering/rkByitBwAQo.jpg` | 11758 | 200 | Split red Stanford panel reading "Lecture 8 / Diffusion LLMs / Training, inference / CME 295"; presenter at chalkboard on right half. | SEEN (file+index), SEEN (image read) |

## Closing report

- **Done:** 127-row poster inventory, 109 files verified, 9 unique posters opened (13 SEEN motif claim rows) and SEEN-cited.
- **Evidence classes:** SEEN (artefact/index/image), UNKNOWN (uninspected motifs and video frames), LIMITATION (no frame extraction).
- **Files touched:** this dossier, `_generated/thumbs.md`; source thumbnails read-only.
- **Not done and why:** 100 motifs not opened (time-bounded pass); no video frames available.
- **Open gates:** full motif-inspection gate; frame-extraction gate.
- **Next action:** RND-09 mines artifact tokens visible in the inspected posters; RND-20 checks that no UNKNOWN motif was upgraded.
