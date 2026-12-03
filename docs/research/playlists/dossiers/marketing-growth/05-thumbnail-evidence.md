# 05 — Thumbnail Evidence (RND-05)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** thumbnail URL, downloaded artefact and visual motif

## Six-field record

| Field | Value |
|---|---|
| Purpose | Grade thumbnail artefacts as the only directly observed images in the corpus. |
| Inputs | docs/research/playlists/thumbnails/marketing-growth/thumbnail-index.json + 110 files on disk |
| Outputs | 110 thumbnail rows + six SEEN motif descriptions |
| Owning council | C08 Design-Creative (visual) / C09 |
| Evidence class | SEEN artefact for all 110; SEEN motif for six; UNKNOWN motif for 104 |
| Cross-reference | thumbnails/, evidence-ledger.json |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — thumbnail URL, downloaded artefact and visual motif.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only thumbnail URL, downloaded artefact and visual motif fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.
11. BYTE PARSE — RIFF/WEBP and JPEG SOF inspection: 99 WebP/VP8 336x188 + 11 JPEG 480x360 [SEEN].

## Four evidentiary buckets

### Evidence (Seen)

- All 110 archive entries report http 200 with byte sizes; files exist on disk [SEEN: docs/research/playlists/thumbnails/marketing-growth/thumbnail-index.json].
- Byte-level parse: 99 files are WebP/VP8 336x188 and 11 are JPEG 480x360 despite the .jpg extension [SEEN].
- Six thumbnails were opened with the read tool and their visible text/layout is cited in the motif column [SEEN].

### Recovered Graph (Synthesised)

- Recurring visual grammar: face + large stacked text (Elena, GrowthGrad, Simplilearn) vs logo + boxed question (StoryChief, Fightclub) [INFERRED from six inspected samples].
- AI/automation cohort uses gradient backgrounds and tool names as visual proof [INFERRED from four inspected/packet titles].

### Limitations

- 104 motifs are UNINSPECTED; artefact existence is SEEN but content is not claimed.
- No OCR pipeline was run; text quoted in motifs comes from direct visual inspection of six files only.
- Extension mismatch recorded in CRD-MG-003; files were not renamed.

### Unknowns

- Visual content of 104 thumbnails: UNKNOWN. Resolution: open the cited file and grade observed content SEEN.
- Whether thumbnail text matches spoken content: UNKNOWN. Resolution: transcript extraction.

## Item-level table — 110 rows, one row per link

| # | videoId | file | http | index bytes | container | dims | visual motif | motif class | ledger |
|---|---|---|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | thumbnails/marketing-growth/TkbD0Jds5Pk.jpg | 200 | 26271 | JPEG | 480x360 | Orange/white split frame; StoryChief Academy wordmark; "Growth Marketing Fundamentals"; presenter at laptop; blue "Watch now" button [SEEN: visual inspection of thumbnails/marketing-growth/TkbD0Jds5Pk.jpg, 2026-12-03] | SEEN | MG-001 |
| 2 | _JcYeN0dgt0 | thumbnails/marketing-growth/_JcYeN0dgt0.jpg | 200 | 26227 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/_JcYeN0dgt0.jpg and grade observed content SEEN | UNKNOWN | MG-002 |
| 3 | F-bexPxacnc | thumbnails/marketing-growth/F-bexPxacnc.jpg | 200 | 25436 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/F-bexPxacnc.jpg and grade observed content SEEN | UNKNOWN | MG-003 |
| 4 | EgcMpCMYAcg | thumbnails/marketing-growth/EgcMpCMYAcg.jpg | 200 | 25474 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/EgcMpCMYAcg.jpg and grade observed content SEEN | UNKNOWN | MG-004 |
| 5 | MQxsOUXrMm0 | thumbnails/marketing-growth/MQxsOUXrMm0.jpg | 200 | 25367 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/MQxsOUXrMm0.jpg and grade observed content SEEN | UNKNOWN | MG-005 |
| 6 | _Sp_iRIK_Io | thumbnails/marketing-growth/_Sp_iRIK_Io.jpg | 200 | 25321 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/_Sp_iRIK_Io.jpg and grade observed content SEEN | UNKNOWN | MG-006 |
| 7 | kaoAxf_ctTw | thumbnails/marketing-growth/kaoAxf_ctTw.jpg | 200 | 25069 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/kaoAxf_ctTw.jpg and grade observed content SEEN | UNKNOWN | MG-007 |
| 8 | A9ol2cgke64 | thumbnails/marketing-growth/A9ol2cgke64.jpg | 200 | 25104 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/A9ol2cgke64.jpg and grade observed content SEEN | UNKNOWN | MG-008 |
| 9 | e7GTK3oU3tI | thumbnails/marketing-growth/e7GTK3oU3tI.jpg | 200 | 25438 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/e7GTK3oU3tI.jpg and grade observed content SEEN | UNKNOWN | MG-009 |
| 10 | 8Ea4j7PqW2s | thumbnails/marketing-growth/8Ea4j7PqW2s.jpg | 200 | 25704 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/8Ea4j7PqW2s.jpg and grade observed content SEEN | UNKNOWN | MG-010 |
| 11 | hq5-HV0vZ5M | thumbnails/marketing-growth/hq5-HV0vZ5M.jpg | 200 | 23406 | JPEG | 480x360 | UNINSPECTED — resolution: open thumbnails/marketing-growth/hq5-HV0vZ5M.jpg and grade observed content SEEN | UNKNOWN | MG-011 |
| 12 | qqwPF5c6QPQ | thumbnails/marketing-growth/qqwPF5c6QPQ.jpg | 200 | 7850 | WebP/VP8 | 336x188 | Red Uptrust panel with large white "U"; white boxed text "What is Growth Marketing?"; presenter partially behind panel [SEEN: visual inspection of thumbnails/marketing-growth/qqwPF5c6QPQ.jpg, 2026-12-03] | SEEN | MG-012 |
| 13 | y7wm7GaThpk | thumbnails/marketing-growth/y7wm7GaThpk.jpg | 200 | 7490 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/y7wm7GaThpk.jpg and grade observed content SEEN | UNKNOWN | MG-013 |
| 14 | 4hWKC0k7v2k | thumbnails/marketing-growth/4hWKC0k7v2k.jpg | 200 | 7796 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/4hWKC0k7v2k.jpg and grade observed content SEEN | UNKNOWN | MG-014 |
| 15 | CiOjmMKtDuA | thumbnails/marketing-growth/CiOjmMKtDuA.jpg | 200 | 7058 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/CiOjmMKtDuA.jpg and grade observed content SEEN | UNKNOWN | MG-015 |
| 16 | 2yJtm16KOF8 | thumbnails/marketing-growth/2yJtm16KOF8.jpg | 200 | 6964 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/2yJtm16KOF8.jpg and grade observed content SEEN | UNKNOWN | MG-016 |
| 17 | 6Zr08bDfdDE | thumbnails/marketing-growth/6Zr08bDfdDE.jpg | 200 | 7000 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/6Zr08bDfdDE.jpg and grade observed content SEEN | UNKNOWN | MG-017 |
| 18 | bbN6_k8SJOE | thumbnails/marketing-growth/bbN6_k8SJOE.jpg | 200 | 6824 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/bbN6_k8SJOE.jpg and grade observed content SEEN | UNKNOWN | MG-018 |
| 19 | -flpdJkQDe8 | thumbnails/marketing-growth/-flpdJkQDe8.jpg | 200 | 6832 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/-flpdJkQDe8.jpg and grade observed content SEEN | UNKNOWN | MG-019 |
| 20 | a7udH3zk2yc | thumbnails/marketing-growth/a7udH3zk2yc.jpg | 200 | 8042 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/a7udH3zk2yc.jpg and grade observed content SEEN | UNKNOWN | MG-020 |
| 21 | y-vZssVN6F8 | thumbnails/marketing-growth/y-vZssVN6F8.jpg | 200 | 7046 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/y-vZssVN6F8.jpg and grade observed content SEEN | UNKNOWN | MG-021 |
| 22 | M3LDp1KjCto | thumbnails/marketing-growth/M3LDp1KjCto.jpg | 200 | 11360 | WebP/VP8 | 336x188 | Teal background; stacked red/white blocks reading "DO NOT BECOME A GROWTH MARKETER"; female presenter with crossed arms [SEEN: visual inspection of thumbnails/marketing-growth/M3LDp1KjCto.jpg, 2026-12-03] | SEEN | MG-022 |
| 23 | -ge8FP8fgiU | thumbnails/marketing-growth/-ge8FP8fgiU.jpg | 200 | 12664 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/-ge8FP8fgiU.jpg and grade observed content SEEN | UNKNOWN | MG-023 |
| 24 | KoAG0aHxiE0 | thumbnails/marketing-growth/KoAG0aHxiE0.jpg | 200 | 12542 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/KoAG0aHxiE0.jpg and grade observed content SEEN | UNKNOWN | MG-024 |
| 25 | kVC9ukHpa7A | thumbnails/marketing-growth/kVC9ukHpa7A.jpg | 200 | 12262 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/kVC9ukHpa7A.jpg and grade observed content SEEN | UNKNOWN | MG-025 |
| 26 | B277La5WTdI | thumbnails/marketing-growth/B277La5WTdI.jpg | 200 | 10250 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/B277La5WTdI.jpg and grade observed content SEEN | UNKNOWN | MG-026 |
| 27 | ziPtzH-5-vw | thumbnails/marketing-growth/ziPtzH-5-vw.jpg | 200 | 11628 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/ziPtzH-5-vw.jpg and grade observed content SEEN | UNKNOWN | MG-027 |
| 28 | jgJXyEy1RHQ | thumbnails/marketing-growth/jgJXyEy1RHQ.jpg | 200 | 14210 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/jgJXyEy1RHQ.jpg and grade observed content SEEN | UNKNOWN | MG-028 |
| 29 | xnUrwCL_v3o | thumbnails/marketing-growth/xnUrwCL_v3o.jpg | 200 | 11720 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/xnUrwCL_v3o.jpg and grade observed content SEEN | UNKNOWN | MG-029 |
| 30 | NFvxRYOZaQI | thumbnails/marketing-growth/NFvxRYOZaQI.jpg | 200 | 9996 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/NFvxRYOZaQI.jpg and grade observed content SEEN | UNKNOWN | MG-030 |
| 31 | Ss640ZCVXNk | thumbnails/marketing-growth/Ss640ZCVXNk.jpg | 200 | 10760 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Ss640ZCVXNk.jpg and grade observed content SEEN | UNKNOWN | MG-031 |
| 32 | YfkIQ40SMpQ | thumbnails/marketing-growth/YfkIQ40SMpQ.jpg | 200 | 15298 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/YfkIQ40SMpQ.jpg and grade observed content SEEN | UNKNOWN | MG-032 |
| 33 | Zfnnu3pPgGY | thumbnails/marketing-growth/Zfnnu3pPgGY.jpg | 200 | 14962 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Zfnnu3pPgGY.jpg and grade observed content SEEN | UNKNOWN | MG-033 |
| 34 | 0UURl21dwAs | thumbnails/marketing-growth/0UURl21dwAs.jpg | 200 | 12552 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/0UURl21dwAs.jpg and grade observed content SEEN | UNKNOWN | MG-034 |
| 35 | XmAIS4I6q1Y | thumbnails/marketing-growth/XmAIS4I6q1Y.jpg | 200 | 12306 | WebP/VP8 | 336x188 | Black/dark-green gradient; green headline "STEAL COMPETITOR ADS LIKE THIS"; footer "LIVE EXAMPLE + AI PROMPTS"; presenter on right [SEEN: visual inspection of thumbnails/marketing-growth/XmAIS4I6q1Y.jpg, 2026-12-03] | SEEN | MG-035 |
| 36 | -qSQHU7pwSk | thumbnails/marketing-growth/-qSQHU7pwSk.jpg | 200 | 14012 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/-qSQHU7pwSk.jpg and grade observed content SEEN | UNKNOWN | MG-036 |
| 37 | H1kXVVKw0Jc | thumbnails/marketing-growth/H1kXVVKw0Jc.jpg | 200 | 13936 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/H1kXVVKw0Jc.jpg and grade observed content SEEN | UNKNOWN | MG-037 |
| 38 | xVjucfwS93s | thumbnails/marketing-growth/xVjucfwS93s.jpg | 200 | 12454 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/xVjucfwS93s.jpg and grade observed content SEEN | UNKNOWN | MG-038 |
| 39 | bXEtQgNcZB0 | thumbnails/marketing-growth/bXEtQgNcZB0.jpg | 200 | 12324 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/bXEtQgNcZB0.jpg and grade observed content SEEN | UNKNOWN | MG-039 |
| 40 | CfvL_Wrouj0 | thumbnails/marketing-growth/CfvL_Wrouj0.jpg | 200 | 12782 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/CfvL_Wrouj0.jpg and grade observed content SEEN | UNKNOWN | MG-040 |
| 41 | Rd0e8XRQezE | thumbnails/marketing-growth/Rd0e8XRQezE.jpg | 200 | 12934 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Rd0e8XRQezE.jpg and grade observed content SEEN | UNKNOWN | MG-041 |
| 42 | PUyIBwEXDZA | thumbnails/marketing-growth/PUyIBwEXDZA.jpg | 200 | 15716 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/PUyIBwEXDZA.jpg and grade observed content SEEN | UNKNOWN | MG-042 |
| 43 | DaOr3GYlFHs | thumbnails/marketing-growth/DaOr3GYlFHs.jpg | 200 | 13166 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/DaOr3GYlFHs.jpg and grade observed content SEEN | UNKNOWN | MG-043 |
| 44 | YFYldYpwAPY | thumbnails/marketing-growth/YFYldYpwAPY.jpg | 200 | 11254 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/YFYldYpwAPY.jpg and grade observed content SEEN | UNKNOWN | MG-044 |
| 45 | 4fPlIDEmQfE | thumbnails/marketing-growth/4fPlIDEmQfE.jpg | 200 | 11950 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/4fPlIDEmQfE.jpg and grade observed content SEEN | UNKNOWN | MG-045 |
| 46 | XWaEkxyhU0w | thumbnails/marketing-growth/XWaEkxyhU0w.jpg | 200 | 16772 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/XWaEkxyhU0w.jpg and grade observed content SEEN | UNKNOWN | MG-046 |
| 47 | ONKvSSRYggo | thumbnails/marketing-growth/ONKvSSRYggo.jpg | 200 | 12060 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/ONKvSSRYggo.jpg and grade observed content SEEN | UNKNOWN | MG-047 |
| 48 | T_xGal71aws | thumbnails/marketing-growth/T_xGal71aws.jpg | 200 | 16620 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/T_xGal71aws.jpg and grade observed content SEEN | UNKNOWN | MG-048 |
| 49 | KEimFcoRLeE | thumbnails/marketing-growth/KEimFcoRLeE.jpg | 200 | 17882 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/KEimFcoRLeE.jpg and grade observed content SEEN | UNKNOWN | MG-049 |
| 50 | _2xtMmlaLW0 | thumbnails/marketing-growth/_2xtMmlaLW0.jpg | 200 | 13220 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/_2xtMmlaLW0.jpg and grade observed content SEEN | UNKNOWN | MG-050 |
| 51 | QSNU1_71nLo | thumbnails/marketing-growth/QSNU1_71nLo.jpg | 200 | 17530 | WebP/VP8 | 336x188 | Handwritten "carousel maxxing"; Instagram glyph; floating carousel cards in a grid; male portrait with coloured rim-light [SEEN: visual inspection of thumbnails/marketing-growth/QSNU1_71nLo.jpg, 2026-12-03] | SEEN | MG-051 |
| 52 | 03BNd8ygnq8 | thumbnails/marketing-growth/03BNd8ygnq8.jpg | 200 | 19414 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/03BNd8ygnq8.jpg and grade observed content SEEN | UNKNOWN | MG-052 |
| 53 | vKPeVDiEkhQ | thumbnails/marketing-growth/vKPeVDiEkhQ.jpg | 200 | 21216 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/vKPeVDiEkhQ.jpg and grade observed content SEEN | UNKNOWN | MG-053 |
| 54 | N5dFu0wKqEs | thumbnails/marketing-growth/N5dFu0wKqEs.jpg | 200 | 22904 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/N5dFu0wKqEs.jpg and grade observed content SEEN | UNKNOWN | MG-054 |
| 55 | NBEQl-4euUo | thumbnails/marketing-growth/NBEQl-4euUo.jpg | 200 | 16952 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/NBEQl-4euUo.jpg and grade observed content SEEN | UNKNOWN | MG-055 |
| 56 | Ddn_xrtCxEE | thumbnails/marketing-growth/Ddn_xrtCxEE.jpg | 200 | 14842 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Ddn_xrtCxEE.jpg and grade observed content SEEN | UNKNOWN | MG-056 |
| 57 | hoVC2W0p0Zg | thumbnails/marketing-growth/hoVC2W0p0Zg.jpg | 200 | 19252 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/hoVC2W0p0Zg.jpg and grade observed content SEEN | UNKNOWN | MG-057 |
| 58 | b9yqzV4YOoI | thumbnails/marketing-growth/b9yqzV4YOoI.jpg | 200 | 18406 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/b9yqzV4YOoI.jpg and grade observed content SEEN | UNKNOWN | MG-058 |
| 59 | Ebai7KoxndQ | thumbnails/marketing-growth/Ebai7KoxndQ.jpg | 200 | 13374 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Ebai7KoxndQ.jpg and grade observed content SEEN | UNKNOWN | MG-059 |
| 60 | Iyku0LS8m4w | thumbnails/marketing-growth/Iyku0LS8m4w.jpg | 200 | 16024 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Iyku0LS8m4w.jpg and grade observed content SEEN | UNKNOWN | MG-060 |
| 61 | xVe8t33lEjc | thumbnails/marketing-growth/xVe8t33lEjc.jpg | 200 | 16150 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/xVe8t33lEjc.jpg and grade observed content SEEN | UNKNOWN | MG-061 |
| 62 | uhbeDrdmCoI | thumbnails/marketing-growth/uhbeDrdmCoI.jpg | 200 | 17750 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/uhbeDrdmCoI.jpg and grade observed content SEEN | UNKNOWN | MG-062 |
| 63 | -wXGAL67yL8 | thumbnails/marketing-growth/-wXGAL67yL8.jpg | 200 | 15888 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/-wXGAL67yL8.jpg and grade observed content SEEN | UNKNOWN | MG-063 |
| 64 | vuaxy1NLAQ8 | thumbnails/marketing-growth/vuaxy1NLAQ8.jpg | 200 | 16088 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/vuaxy1NLAQ8.jpg and grade observed content SEEN | UNKNOWN | MG-064 |
| 65 | VwlrLFQwaNc | thumbnails/marketing-growth/VwlrLFQwaNc.jpg | 200 | 18226 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/VwlrLFQwaNc.jpg and grade observed content SEEN | UNKNOWN | MG-065 |
| 66 | 1fexs1c2BcY | thumbnails/marketing-growth/1fexs1c2BcY.jpg | 200 | 19028 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/1fexs1c2BcY.jpg and grade observed content SEEN | UNKNOWN | MG-066 |
| 67 | DqouVa368SI | thumbnails/marketing-growth/DqouVa368SI.jpg | 200 | 17872 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/DqouVa368SI.jpg and grade observed content SEEN | UNKNOWN | MG-067 |
| 68 | 82TZs0_ofGA | thumbnails/marketing-growth/82TZs0_ofGA.jpg | 200 | 9574 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/82TZs0_ofGA.jpg and grade observed content SEEN | UNKNOWN | MG-068 |
| 69 | _usX3A8zFJE | thumbnails/marketing-growth/_usX3A8zFJE.jpg | 200 | 16514 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/_usX3A8zFJE.jpg and grade observed content SEEN | UNKNOWN | MG-069 |
| 70 | WwSyTBjQos8 | thumbnails/marketing-growth/WwSyTBjQos8.jpg | 200 | 13650 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/WwSyTBjQos8.jpg and grade observed content SEEN | UNKNOWN | MG-070 |
| 71 | 5SrHR3bZRIc | thumbnails/marketing-growth/5SrHR3bZRIc.jpg | 200 | 19242 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/5SrHR3bZRIc.jpg and grade observed content SEEN | UNKNOWN | MG-071 |
| 72 | MaobG2FlARU | thumbnails/marketing-growth/MaobG2FlARU.jpg | 200 | 16224 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/MaobG2FlARU.jpg and grade observed content SEEN | UNKNOWN | MG-072 |
| 73 | MbHHTI0MDqk | thumbnails/marketing-growth/MbHHTI0MDqk.jpg | 200 | 16822 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/MbHHTI0MDqk.jpg and grade observed content SEEN | UNKNOWN | MG-073 |
| 74 | g0ltgWeVQmE | thumbnails/marketing-growth/g0ltgWeVQmE.jpg | 200 | 16314 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/g0ltgWeVQmE.jpg and grade observed content SEEN | UNKNOWN | MG-074 |
| 75 | Xz9K8itXDJU | thumbnails/marketing-growth/Xz9K8itXDJU.jpg | 200 | 14186 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Xz9K8itXDJU.jpg and grade observed content SEEN | UNKNOWN | MG-075 |
| 76 | lEXW6o8m21M | thumbnails/marketing-growth/lEXW6o8m21M.jpg | 200 | 18660 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/lEXW6o8m21M.jpg and grade observed content SEEN | UNKNOWN | MG-076 |
| 77 | DLezXjpQosA | thumbnails/marketing-growth/DLezXjpQosA.jpg | 200 | 22678 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/DLezXjpQosA.jpg and grade observed content SEEN | UNKNOWN | MG-077 |
| 78 | acvfHzIs8lM | thumbnails/marketing-growth/acvfHzIs8lM.jpg | 200 | 15918 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/acvfHzIs8lM.jpg and grade observed content SEEN | UNKNOWN | MG-078 |
| 79 | qnBhOVH1QQ8 | thumbnails/marketing-growth/qnBhOVH1QQ8.jpg | 200 | 15030 | WebP/VP8 | 336x188 | Simplilearn navy gradient; stacked copy "Full Course / Learn Digital Marketing / In 24 Hours"; female presenter; platform glyphs (YouTube, Meta, Instagram, Google Ads); clock motif [SEEN: visual inspection of thumbnails/marketing-growth/qnBhOVH1QQ8.jpg, 2026-12-03] | SEEN | MG-079 |
| 80 | 5altc8xTzBg | thumbnails/marketing-growth/5altc8xTzBg.jpg | 200 | 16064 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/5altc8xTzBg.jpg and grade observed content SEEN | UNKNOWN | MG-080 |
| 81 | HJIwjXf9YFs | thumbnails/marketing-growth/HJIwjXf9YFs.jpg | 200 | 8748 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/HJIwjXf9YFs.jpg and grade observed content SEEN | UNKNOWN | MG-081 |
| 82 | Vrh-ZgbWdhc | thumbnails/marketing-growth/Vrh-ZgbWdhc.jpg | 200 | 10428 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Vrh-ZgbWdhc.jpg and grade observed content SEEN | UNKNOWN | MG-082 |
| 83 | yPzHibZF1Yk | thumbnails/marketing-growth/yPzHibZF1Yk.jpg | 200 | 10130 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/yPzHibZF1Yk.jpg and grade observed content SEEN | UNKNOWN | MG-083 |
| 84 | 1p2XsiocYcM | thumbnails/marketing-growth/1p2XsiocYcM.jpg | 200 | 9930 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/1p2XsiocYcM.jpg and grade observed content SEEN | UNKNOWN | MG-084 |
| 85 | mHWL_Vt0tEo | thumbnails/marketing-growth/mHWL_Vt0tEo.jpg | 200 | 10290 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/mHWL_Vt0tEo.jpg and grade observed content SEEN | UNKNOWN | MG-085 |
| 86 | zswJO8jxyuw | thumbnails/marketing-growth/zswJO8jxyuw.jpg | 200 | 9548 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/zswJO8jxyuw.jpg and grade observed content SEEN | UNKNOWN | MG-086 |
| 87 | j7gXepN1nJI | thumbnails/marketing-growth/j7gXepN1nJI.jpg | 200 | 9960 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/j7gXepN1nJI.jpg and grade observed content SEEN | UNKNOWN | MG-087 |
| 88 | 6L3X-9RW3MM | thumbnails/marketing-growth/6L3X-9RW3MM.jpg | 200 | 10660 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/6L3X-9RW3MM.jpg and grade observed content SEEN | UNKNOWN | MG-088 |
| 89 | Ci_qMjf8JRg | thumbnails/marketing-growth/Ci_qMjf8JRg.jpg | 200 | 12820 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Ci_qMjf8JRg.jpg and grade observed content SEEN | UNKNOWN | MG-089 |
| 90 | bixR-KIJKYM | thumbnails/marketing-growth/bixR-KIJKYM.jpg | 200 | 10756 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/bixR-KIJKYM.jpg and grade observed content SEEN | UNKNOWN | MG-090 |
| 91 | gNBXwFsNm-8 | thumbnails/marketing-growth/gNBXwFsNm-8.jpg | 200 | 9410 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/gNBXwFsNm-8.jpg and grade observed content SEEN | UNKNOWN | MG-091 |
| 92 | fsDwHJa_xcE | thumbnails/marketing-growth/fsDwHJa_xcE.jpg | 200 | 9388 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/fsDwHJa_xcE.jpg and grade observed content SEEN | UNKNOWN | MG-092 |
| 93 | nU-IIXBWlS4 | thumbnails/marketing-growth/nU-IIXBWlS4.jpg | 200 | 11662 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/nU-IIXBWlS4.jpg and grade observed content SEEN | UNKNOWN | MG-093 |
| 94 | zieh2hr1toQ | thumbnails/marketing-growth/zieh2hr1toQ.jpg | 200 | 8338 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/zieh2hr1toQ.jpg and grade observed content SEEN | UNKNOWN | MG-094 |
| 95 | 44trTB16YV4 | thumbnails/marketing-growth/44trTB16YV4.jpg | 200 | 9232 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/44trTB16YV4.jpg and grade observed content SEEN | UNKNOWN | MG-095 |
| 96 | RkiX6zcjJBk | thumbnails/marketing-growth/RkiX6zcjJBk.jpg | 200 | 10188 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/RkiX6zcjJBk.jpg and grade observed content SEEN | UNKNOWN | MG-096 |
| 97 | mHnN_dhCVt4 | thumbnails/marketing-growth/mHnN_dhCVt4.jpg | 200 | 8192 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/mHnN_dhCVt4.jpg and grade observed content SEEN | UNKNOWN | MG-097 |
| 98 | YkDXgJLpLVI | thumbnails/marketing-growth/YkDXgJLpLVI.jpg | 200 | 8908 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/YkDXgJLpLVI.jpg and grade observed content SEEN | UNKNOWN | MG-098 |
| 99 | 4PMlwLmSKNU | thumbnails/marketing-growth/4PMlwLmSKNU.jpg | 200 | 8090 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/4PMlwLmSKNU.jpg and grade observed content SEEN | UNKNOWN | MG-099 |
| 100 | KEirK5QWgrA | thumbnails/marketing-growth/KEirK5QWgrA.jpg | 200 | 10634 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/KEirK5QWgrA.jpg and grade observed content SEEN | UNKNOWN | MG-100 |
| 101 | mMvoA1k_qHA | thumbnails/marketing-growth/mMvoA1k_qHA.jpg | 200 | 9450 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/mMvoA1k_qHA.jpg and grade observed content SEEN | UNKNOWN | MG-101 |
| 102 | RRPuWPtT7YY | thumbnails/marketing-growth/RRPuWPtT7YY.jpg | 200 | 9556 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/RRPuWPtT7YY.jpg and grade observed content SEEN | UNKNOWN | MG-102 |
| 103 | Qs0_Qu22v4M | thumbnails/marketing-growth/Qs0_Qu22v4M.jpg | 200 | 8300 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/Qs0_Qu22v4M.jpg and grade observed content SEEN | UNKNOWN | MG-103 |
| 104 | SGZr1da5tH8 | thumbnails/marketing-growth/SGZr1da5tH8.jpg | 200 | 8634 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/SGZr1da5tH8.jpg and grade observed content SEEN | UNKNOWN | MG-104 |
| 105 | 5qEbCaEWju0 | thumbnails/marketing-growth/5qEbCaEWju0.jpg | 200 | 8300 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/5qEbCaEWju0.jpg and grade observed content SEEN | UNKNOWN | MG-105 |
| 106 | 6McePZz4XZM | thumbnails/marketing-growth/6McePZz4XZM.jpg | 200 | 8802 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/6McePZz4XZM.jpg and grade observed content SEEN | UNKNOWN | MG-106 |
| 107 | LRM2wZ3BLG0 | thumbnails/marketing-growth/LRM2wZ3BLG0.jpg | 200 | 9760 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/LRM2wZ3BLG0.jpg and grade observed content SEEN | UNKNOWN | MG-107 |
| 108 | z3CEHPsxkwQ | thumbnails/marketing-growth/z3CEHPsxkwQ.jpg | 200 | 9852 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/z3CEHPsxkwQ.jpg and grade observed content SEEN | UNKNOWN | MG-108 |
| 109 | qbH8jH1gg-g | thumbnails/marketing-growth/qbH8jH1gg-g.jpg | 200 | 9360 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/qbH8jH1gg-g.jpg and grade observed content SEEN | UNKNOWN | MG-109 |
| 110 | OJ7D66gUACU | thumbnails/marketing-growth/OJ7D66gUACU.jpg | 200 | 10704 | WebP/VP8 | 336x188 | UNINSPECTED — resolution: open thumbnails/marketing-growth/OJ7D66gUACU.jpg and grade observed content SEEN | UNKNOWN | MG-110 |

## Analysis

Thumbnail evidence is the only place in this packet where an artefact can genuinely be SEEN. All 110 downloads succeeded, but the archive has a format defect: 99 files are WebP/VP8 served under a .jpg name, which is why a naive JPEG parser would reject them. I inspected six files spanning all five content eras. StoryChief uses a branded two-colour frame with a "Watch now" button; Fightclub/Uptrust uses a large logo and a boxed question; GrowthGrad uses a dark gradient with an imperative "STEAL COMPETITOR ADS LIKE THIS" and a "LIVE EXAMPLE + AI PROMPTS" promise; the Instagram AI cohort uses handwritten "carousel maxxing" with floating carousel cards; Simplilearn uses a presenter plus platform glyphs; Elena uses stacked anti-advice text. These observations are cited per file. For the remaining 104 links the row records artefact existence, container, dimensions and byte size as SEEN and explicitly marks the motif UNKNOWN with the inspection step — no motif is inferred from a title.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT cited visual motifs for the six inspected files. ADAPT the grammar into internal design checks. AVOID claiming "winning" creative from a thumbnail alone. BEAT the source with a full 110-file visual audit and correct extensions.

## Closing report

Done: 110 artefact rows, six SEEN motifs, 104 gated UNKNOWN motifs. Not done: full visual inspection and OCR. Open gates: C09 for visual reuse, C01 for public claims. Next action: inspect the remaining 104 files and repair extensions.
