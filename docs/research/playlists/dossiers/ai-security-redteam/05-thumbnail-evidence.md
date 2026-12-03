# Dossier 05 — Thumbnail Evidence

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Verify thumbnail availability and byte size for every link; do not assert visual content without inspecting the cited JPEG. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 05-thumbnail-evidence.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-05 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

thumbnail URL · archived image · visual motif

## Step log

1. **DECLARE_FOCUS** — one variable per specialist (see six-field Purpose); no second hypothesis in the same loop.
2. **LOAD_PACKET** — `read docs/research/playlists/ai-security-redteam.json` → 6 playlists, 156 videos, 9 fields per video.
3. **LOAD_THUMBNAILS** — `read docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json` → 156 entries, 156 downloaded, all HTTP 200.
4. **ENUMERATE** — `generate-dossiers.js: flatten()` → 156 flat items, global index 1–156, playlist membership retained.
5. **EXTRACT + GRADE** — each present field copied verbatim and graded `SEEN` with `source=docs/research/playlists/ai-security-redteam.json#<videoId>`.
6. **CLASSIFY** — sub-theme, duration bucket, security class and strategic filter derived only from copied title/duration fields; graded `INFERRED`.
7. **BOUNDARY** — verified capability limits graded `LIMITATION`; in-video speech/code/frames and thumbnail visual motifs graded `UNKNOWN` with named resolution steps.
8. **RECORD** — one item-level row per link in this dossier and one entry per link in `evidence-ledger.json`.
9. **VERIFY** — re-read source packet and assert 156/156 rows, field integrity and count axes; any mismatch is logged to `19-contradictions.md`, never silently corrected.
10. **IMPROVE** — exactly one dimension changed per iteration; before/after recorded in `18-optimisation-log.md`.
11. **GATE** — C01 (evidence + safe handling) and C12 (Cybersecurity-Intel) applied; titles recorded as data, zero operational attack procedures authored.
12. **AAA** — 10-dimension critic pass, target ≥9.0/10 and zero Critical/High, recorded in `AAA-REVIEW.md`.

## Four evidentiary buckets

### Evidence (Seen)
- 156/156 thumbnails archived with HTTP 200.
- Thumbnail URL in packet and file/http/bytes in thumbnail index are SEEN with citations.

### Recovered Graph (Synthesised)
- Thumbnail presence is a verifiable artefact; visual motif is deliberately not synthesised from the URL or title.

### Limitations
- This loop did not open and visually inspect 156 JPEGs; no motif claims are made.

### Unknowns
- Thumbnail visual motif not asserted for any link. Resolution: Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | 200 | 11850 | thumbnails/ai-security-redteam/DabrWAKNQZc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 2 · YkT4V0eDtdg | 200 | 13080 | thumbnails/ai-security-redteam/YkT4V0eDtdg.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 3 · 8i95orzUrY0 | 200 | 11914 | thumbnails/ai-security-redteam/8i95orzUrY0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 4 · s_Ztu6c-IGQ | 200 | 11624 | thumbnails/ai-security-redteam/s_Ztu6c-IGQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 5 · jle327dpdpw | 200 | 11966 | thumbnails/ai-security-redteam/jle327dpdpw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 6 · HQadhDsQKgY | 200 | 11578 | thumbnails/ai-security-redteam/HQadhDsQKgY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 7 · EyfbvY3gmbU | 200 | 12178 | thumbnails/ai-security-redteam/EyfbvY3gmbU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 8 · cEHTxmpAgjA | 200 | 12090 | thumbnails/ai-security-redteam/cEHTxmpAgjA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 9 · B9A9X6XMXOI | 200 | 12814 | thumbnails/ai-security-redteam/B9A9X6XMXOI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 10 · 1lJLqtlhZOs | 200 | 12682 | thumbnails/ai-security-redteam/1lJLqtlhZOs.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 11 · DwFVhFdD2fs | 200 | 11170 | thumbnails/ai-security-redteam/DwFVhFdD2fs.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 12 · r30lMqmU-S0 | 200 | 7690 | thumbnails/ai-security-redteam/r30lMqmU-S0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 13 · Vg0QJC_7eLE | 200 | 9494 | thumbnails/ai-security-redteam/Vg0QJC_7eLE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 14 · RbpHr0S8njA | 200 | 7450 | thumbnails/ai-security-redteam/RbpHr0S8njA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 15 · U53akDzK4xs | 200 | 8164 | thumbnails/ai-security-redteam/U53akDzK4xs.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 16 · sq_tvsS0lrU | 200 | 8590 | thumbnails/ai-security-redteam/sq_tvsS0lrU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 17 · tguRVaZgRkA | 200 | 9454 | thumbnails/ai-security-redteam/tguRVaZgRkA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 18 · 3NssI_z1Kfc | 200 | 8608 | thumbnails/ai-security-redteam/3NssI_z1Kfc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 19 · MEVh613o_kw | 200 | 11070 | thumbnails/ai-security-redteam/MEVh613o_kw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 20 · RfxnD00xxwo | 200 | 9488 | thumbnails/ai-security-redteam/RfxnD00xxwo.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 21 · hSRN_6Zu7as | 200 | 9910 | thumbnails/ai-security-redteam/hSRN_6Zu7as.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 22 · MTFKSAfyGIo | 200 | 7042 | thumbnails/ai-security-redteam/MTFKSAfyGIo.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 23 · RF5e_CFW84s | 200 | 7482 | thumbnails/ai-security-redteam/RF5e_CFW84s.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 24 · wpv506KgCWE | 200 | 6660 | thumbnails/ai-security-redteam/wpv506KgCWE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 25 · 9FrHzqg7Obg | 200 | 8534 | thumbnails/ai-security-redteam/9FrHzqg7Obg.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 26 · F7prNcK24n8 | 200 | 6504 | thumbnails/ai-security-redteam/F7prNcK24n8.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 27 · e9C4pYNZ24M | 200 | 8990 | thumbnails/ai-security-redteam/e9C4pYNZ24M.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 28 · h7NdVAdm1vQ | 200 | 9428 | thumbnails/ai-security-redteam/h7NdVAdm1vQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 29 · UaMpYKF7V5M | 200 | 8972 | thumbnails/ai-security-redteam/UaMpYKF7V5M.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 30 · q-4zKTR9m3g | 200 | 8784 | thumbnails/ai-security-redteam/q-4zKTR9m3g.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 31 · WWWPmw5TXFM | 200 | 8692 | thumbnails/ai-security-redteam/WWWPmw5TXFM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 32 · R09bJ5NJCbA | 200 | 8940 | thumbnails/ai-security-redteam/R09bJ5NJCbA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 33 · _QE_g1LRFvM | 200 | 9296 | thumbnails/ai-security-redteam/_QE_g1LRFvM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 34 · 4CmZNxAw6Xg | 200 | 22478 | thumbnails/ai-security-redteam/4CmZNxAw6Xg.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 35 · XTQOdssu_EM | 200 | 23464 | thumbnails/ai-security-redteam/XTQOdssu_EM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 36 · 2JzyLOmQRDQ | 200 | 23724 | thumbnails/ai-security-redteam/2JzyLOmQRDQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 37 · 75u8t08XqQ4 | 200 | 22730 | thumbnails/ai-security-redteam/75u8t08XqQ4.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 38 · Wy4f5gKwJ9Q | 200 | 23910 | thumbnails/ai-security-redteam/Wy4f5gKwJ9Q.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 39 · jKDMx-Kb6Sg | 200 | 22576 | thumbnails/ai-security-redteam/jKDMx-Kb6Sg.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 40 · 0l5y-JM88EU | 200 | 23196 | thumbnails/ai-security-redteam/0l5y-JM88EU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 41 · 2SVKT-3w5RU | 200 | 23064 | thumbnails/ai-security-redteam/2SVKT-3w5RU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 42 · 9iSN9d-Vxsc | 200 | 23406 | thumbnails/ai-security-redteam/9iSN9d-Vxsc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 43 · D4c7I9QzHMo | 200 | 22122 | thumbnails/ai-security-redteam/D4c7I9QzHMo.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 44 · Sg518HpmnOQ | 200 | 21556 | thumbnails/ai-security-redteam/Sg518HpmnOQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 45 · sl-yVm8-7kE | 200 | 22344 | thumbnails/ai-security-redteam/sl-yVm8-7kE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 46 · B75eEZZR9z0 | 200 | 22284 | thumbnails/ai-security-redteam/B75eEZZR9z0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 47 · Y9lMnhFSBgA | 200 | 23166 | thumbnails/ai-security-redteam/Y9lMnhFSBgA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 48 · 3G6wj5zMSoU | 200 | 22382 | thumbnails/ai-security-redteam/3G6wj5zMSoU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 49 · r7Iali3ZXsQ | 200 | 22704 | thumbnails/ai-security-redteam/r7Iali3ZXsQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 50 · NE7XdJbgfzE | 200 | 22580 | thumbnails/ai-security-redteam/NE7XdJbgfzE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 51 · 66lBrpHs8dk | 200 | 22920 | thumbnails/ai-security-redteam/66lBrpHs8dk.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 52 · sQ31jG4BrsI | 200 | 22558 | thumbnails/ai-security-redteam/sQ31jG4BrsI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 53 · yNdtsQYfuDY | 200 | 22716 | thumbnails/ai-security-redteam/yNdtsQYfuDY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 54 · uhZIbpxi73s | 200 | 22684 | thumbnails/ai-security-redteam/uhZIbpxi73s.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 55 · lpskovOLw6E | 200 | 23176 | thumbnails/ai-security-redteam/lpskovOLw6E.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 56 · qxhQATzcbYQ | 200 | 21944 | thumbnails/ai-security-redteam/qxhQATzcbYQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 57 · rHxYZwMz-DY | 200 | 13418 | thumbnails/ai-security-redteam/rHxYZwMz-DY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 58 · UafxorrS3mQ | 200 | 10468 | thumbnails/ai-security-redteam/UafxorrS3mQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 59 · LCec9K0aAkM | 200 | 9954 | thumbnails/ai-security-redteam/LCec9K0aAkM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 60 · hN_r3JW6xsY | 200 | 12634 | thumbnails/ai-security-redteam/hN_r3JW6xsY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 61 · usDt-s2sACI | 200 | 12720 | thumbnails/ai-security-redteam/usDt-s2sACI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 62 · BWaGnsRirtU | 200 | 12070 | thumbnails/ai-security-redteam/BWaGnsRirtU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 63 · EIHLXWnK1Dw | 200 | 13944 | thumbnails/ai-security-redteam/EIHLXWnK1Dw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 64 · dRebw65X5eQ | 200 | 15144 | thumbnails/ai-security-redteam/dRebw65X5eQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 65 · 6xexyQwG7SY | 200 | 14788 | thumbnails/ai-security-redteam/6xexyQwG7SY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 66 · vPTbWnCZ0sg | 200 | 13752 | thumbnails/ai-security-redteam/vPTbWnCZ0sg.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 67 · wH2kE527cwQ | 200 | 15332 | thumbnails/ai-security-redteam/wH2kE527cwQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 68 · 7h_5BJHIpnU | 200 | 15198 | thumbnails/ai-security-redteam/7h_5BJHIpnU.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 69 · QGkmlsvjMYI | 200 | 12826 | thumbnails/ai-security-redteam/QGkmlsvjMYI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 70 · 52xkWbDMUUM | 200 | 9472 | thumbnails/ai-security-redteam/52xkWbDMUUM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 71 · AwFyiFOXrd0 | 200 | 14038 | thumbnails/ai-security-redteam/AwFyiFOXrd0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 72 · u0RppDmw1So | 200 | 8332 | thumbnails/ai-security-redteam/u0RppDmw1So.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 73 · kRXVQdzRbzI | 200 | 11626 | thumbnails/ai-security-redteam/kRXVQdzRbzI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 74 · _1QnyKTqQ6w | 200 | 13584 | thumbnails/ai-security-redteam/_1QnyKTqQ6w.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 75 · w2rElXYV2Fs | 200 | 12120 | thumbnails/ai-security-redteam/w2rElXYV2Fs.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 76 · tNJs8CFj_B8 | 200 | 14906 | thumbnails/ai-security-redteam/tNJs8CFj_B8.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 77 · ChgqGBwl8NQ | 200 | 14000 | thumbnails/ai-security-redteam/ChgqGBwl8NQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 78 · GT-ClZAi6rE | 200 | 11548 | thumbnails/ai-security-redteam/GT-ClZAi6rE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 79 · Ra2altDvPYI | 200 | 12950 | thumbnails/ai-security-redteam/Ra2altDvPYI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 80 · CUMhiSdOSkY | 200 | 13274 | thumbnails/ai-security-redteam/CUMhiSdOSkY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 81 · CwSG5sa0Nao | 200 | 13430 | thumbnails/ai-security-redteam/CwSG5sa0Nao.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 82 · 1N49x1EWw7s | 200 | 17852 | thumbnails/ai-security-redteam/1N49x1EWw7s.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 83 · qEfk44G4zFM | 200 | 16170 | thumbnails/ai-security-redteam/qEfk44G4zFM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 84 · hUBRnh5dzrI | 200 | 11318 | thumbnails/ai-security-redteam/hUBRnh5dzrI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 85 · jGy7_NusjuQ | 200 | 9708 | thumbnails/ai-security-redteam/jGy7_NusjuQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 86 · ogbrNZ3SCRY | 200 | 11492 | thumbnails/ai-security-redteam/ogbrNZ3SCRY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 87 · ot3053UxJOc | 200 | 11296 | thumbnails/ai-security-redteam/ot3053UxJOc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 88 · 0W3Z3Br56XM | 200 | 12160 | thumbnails/ai-security-redteam/0W3Z3Br56XM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 89 · Q1wQuHw5JKI | 200 | 28418 | thumbnails/ai-security-redteam/Q1wQuHw5JKI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 90 · Iwxmscx3XXc | 200 | 11108 | thumbnails/ai-security-redteam/Iwxmscx3XXc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 91 · SbZ7JUII-SQ | 200 | 11358 | thumbnails/ai-security-redteam/SbZ7JUII-SQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 92 · bJfmmey4JT4 | 200 | 24900 | thumbnails/ai-security-redteam/bJfmmey4JT4.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 93 · 85sVwKay8f0 | 200 | 9828 | thumbnails/ai-security-redteam/85sVwKay8f0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 94 · YAQ-HB2Rqjk | 200 | 9448 | thumbnails/ai-security-redteam/YAQ-HB2Rqjk.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 95 · yQoj9YUTUb0 | 200 | 9064 | thumbnails/ai-security-redteam/yQoj9YUTUb0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 96 · Ehl1_nrCji4 | 200 | 4246 | thumbnails/ai-security-redteam/Ehl1_nrCji4.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 97 · J-iHJFB1_jc | 200 | 28332 | thumbnails/ai-security-redteam/J-iHJFB1_jc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 98 · z7x3E27MEzM | 200 | 13300 | thumbnails/ai-security-redteam/z7x3E27MEzM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 99 · L8QP4qMY4mA | 200 | 9342 | thumbnails/ai-security-redteam/L8QP4qMY4mA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 100 · ABfV3yLJTwY | 200 | 11122 | thumbnails/ai-security-redteam/ABfV3yLJTwY.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 101 · QEMegm7WP44 | 200 | 10496 | thumbnails/ai-security-redteam/QEMegm7WP44.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 102 · 1hBDOCxn_oQ | 200 | 16722 | thumbnails/ai-security-redteam/1hBDOCxn_oQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 103 · C_jSaZxDWP8 | 200 | 15284 | thumbnails/ai-security-redteam/C_jSaZxDWP8.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 104 · NSTP01zk3EM | 200 | 9924 | thumbnails/ai-security-redteam/NSTP01zk3EM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 105 · EMLHiInFpk0 | 200 | 14570 | thumbnails/ai-security-redteam/EMLHiInFpk0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 106 · Q12DsNZCXjo | 200 | 11718 | thumbnails/ai-security-redteam/Q12DsNZCXjo.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 107 · nfIxs3s5CPc | 200 | 11416 | thumbnails/ai-security-redteam/nfIxs3s5CPc.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 108 · ZHgag2CUYcI | 200 | 12480 | thumbnails/ai-security-redteam/ZHgag2CUYcI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 109 · ViLU16F1Gs4 | 200 | 10488 | thumbnails/ai-security-redteam/ViLU16F1Gs4.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 110 · 2qCxnW74rbM | 200 | 10112 | thumbnails/ai-security-redteam/2qCxnW74rbM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 111 · 5MD5ZRlcZcM | 200 | 17334 | thumbnails/ai-security-redteam/5MD5ZRlcZcM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 112 · k27Ixrpx6Xo | 200 | 14326 | thumbnails/ai-security-redteam/k27Ixrpx6Xo.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 113 · 35jZ8fE0Igw | 200 | 12046 | thumbnails/ai-security-redteam/35jZ8fE0Igw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 114 · 3GGej5YOxYM | 200 | 32746 | thumbnails/ai-security-redteam/3GGej5YOxYM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 115 · JEao8m44gNw | 200 | 19166 | thumbnails/ai-security-redteam/JEao8m44gNw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 116 · xjTGmGBQEmw | 200 | 21908 | thumbnails/ai-security-redteam/xjTGmGBQEmw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 117 · 6oRO2fc3A4I | 200 | 7116 | thumbnails/ai-security-redteam/6oRO2fc3A4I.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 118 · U1IXuuiiaEM | 200 | 12280 | thumbnails/ai-security-redteam/U1IXuuiiaEM.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 119 · tRLVlYj0JMo | 200 | 12502 | thumbnails/ai-security-redteam/tRLVlYj0JMo.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 120 · -PsCd6z7h5I | 200 | 12564 | thumbnails/ai-security-redteam/-PsCd6z7h5I.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 121 · YyNcMlIrBUQ | 200 | 14908 | thumbnails/ai-security-redteam/YyNcMlIrBUQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 122 · 4TC798jABFk | 200 | 13920 | thumbnails/ai-security-redteam/4TC798jABFk.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 123 · pHiWW0Iqft0 | 200 | 15070 | thumbnails/ai-security-redteam/pHiWW0Iqft0.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 124 · qh2l_cTTtlA | 200 | 8956 | thumbnails/ai-security-redteam/qh2l_cTTtlA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 125 · XH0YbEq_KCE | 200 | 14642 | thumbnails/ai-security-redteam/XH0YbEq_KCE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 126 · lEtAUTE3Ui8 | 200 | 11464 | thumbnails/ai-security-redteam/lEtAUTE3Ui8.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 127 · dwyV8i9VdJk | 200 | 12552 | thumbnails/ai-security-redteam/dwyV8i9VdJk.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 128 · Rnf4ipPGmSI | 200 | 12820 | thumbnails/ai-security-redteam/Rnf4ipPGmSI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 129 · 7Rij4hlBBRw | 200 | 8794 | thumbnails/ai-security-redteam/7Rij4hlBBRw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 130 · F-8ZIVAfoOk | 200 | 11236 | thumbnails/ai-security-redteam/F-8ZIVAfoOk.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 131 · 24ni7UUgR8A | 200 | 17606 | thumbnails/ai-security-redteam/24ni7UUgR8A.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 132 · dTtfPtXHZMw | 200 | 13540 | thumbnails/ai-security-redteam/dTtfPtXHZMw.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 133 · kC4SnrXmsEk | 200 | 15178 | thumbnails/ai-security-redteam/kC4SnrXmsEk.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 134 · wtwHYCBEsPE | 200 | 13902 | thumbnails/ai-security-redteam/wtwHYCBEsPE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 135 · 3LmqwzyBpME | 200 | 7056 | thumbnails/ai-security-redteam/3LmqwzyBpME.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 136 · 5ccUvOGi8QA | 200 | 13244 | thumbnails/ai-security-redteam/5ccUvOGi8QA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 137 · aFcFA3Lw0bA | 200 | 13250 | thumbnails/ai-security-redteam/aFcFA3Lw0bA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 138 · yp5cOu1q68U | 200 | 11128 | thumbnails/ai-security-redteam/yp5cOu1q68U.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 139 · -uFTS5A0YL4 | 200 | 15420 | thumbnails/ai-security-redteam/-uFTS5A0YL4.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 140 · qros-rVzp3E | 200 | 14578 | thumbnails/ai-security-redteam/qros-rVzp3E.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 141 · S3CZyu6WD7I | 200 | 13488 | thumbnails/ai-security-redteam/S3CZyu6WD7I.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 142 · JRgVbA_mCDQ | 200 | 17900 | thumbnails/ai-security-redteam/JRgVbA_mCDQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 143 · TPKLu4a3A4E | 200 | 15316 | thumbnails/ai-security-redteam/TPKLu4a3A4E.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 144 · o67NaMbjwaE | 200 | 20348 | thumbnails/ai-security-redteam/o67NaMbjwaE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 145 · -fR3ULmaM-c | 200 | 16180 | thumbnails/ai-security-redteam/-fR3ULmaM-c.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 146 · CcXYiFj9mBA | 200 | 13820 | thumbnails/ai-security-redteam/CcXYiFj9mBA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 147 · RSNU-aUzfgA | 200 | 17836 | thumbnails/ai-security-redteam/RSNU-aUzfgA.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 148 · XPC4lSXDfY4 | 200 | 19370 | thumbnails/ai-security-redteam/XPC4lSXDfY4.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 149 · OG8V2O-j9FE | 200 | 13320 | thumbnails/ai-security-redteam/OG8V2O-j9FE.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 150 · Vr4flc55S5c | 200 | 17190 | thumbnails/ai-security-redteam/Vr4flc55S5c.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 151 · ovUuNQsW_FQ | 200 | 13606 | thumbnails/ai-security-redteam/ovUuNQsW_FQ.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 152 · F9aCAYwP9do | 200 | 17410 | thumbnails/ai-security-redteam/F9aCAYwP9do.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 153 · YuMn02vTe5k | 200 | 17972 | thumbnails/ai-security-redteam/YuMn02vTe5k.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 154 · Fhdxk4bmJCs | 200 | 13398 | thumbnails/ai-security-redteam/Fhdxk4bmJCs.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 155 · t51xiE4MAZg | 200 | 13132 | thumbnails/ai-security-redteam/t51xiE4MAZg.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |
| 156 · jNSYinFdWAI | 200 | 10972 | thumbnails/ai-security-redteam/jNSYinFdWAI.jpg | motif UNKNOWN — Open the archived JPEG at the cited file path and perform visual inspection / OCR; record the observed motif as SEEN with a thumbnail-index citation. |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Complete thumbnail archive | ADOPT | Use as primary SEEN artefact set once visually inspected. | docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json |
| Visual motif extraction | ADAPT | Requires human/OCR inspection before motif fields become SEEN. | Unknown rows above |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 05-thumbnail-evidence.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
