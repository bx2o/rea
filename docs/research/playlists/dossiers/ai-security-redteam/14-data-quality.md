# Dossier 14 — Data-Quality Auditor

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Audit field completeness, duplicate keys and count-axis mismatches across the packet and thumbnail index. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 14-data-quality.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-14 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

duplicates · missing fields · count mismatches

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
- 156/156 video rows have all 9 fields; 156/156 thumbnail entries have HTTP 200 and a file on disk.
- Sum of extractedCount = 156 equals packet totalLinks = 156.
- Exact duplicate video IDs: 0; exact duplicate normalised titles: 0.

### Recovered Graph (Synthesised)
- Playlist-level advertisedCount=0 for all six playlists while extractedCount>0 — a source inconsistency registered, not harmonised.
- Academy lesson numbers present: 1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 15, 16, 17, 18, 20, 21, 23, 24, 25, 27, 28, 30; gaps: 8, 9, 14, 19, 22, 26, 29.

### Limitations
- No caption/description/upload-date fields exist in the packet; absence is a boundary, not a data error.

### Unknowns
- Whether the missing lesson numbers correspond to deleted/unlisted videos unknown. Resolution: query the channel with authenticated access.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 2 · YkT4V0eDtdg | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 3 · 8i95orzUrY0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 4 · s_Ztu6c-IGQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 5 · jle327dpdpw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 6 · HQadhDsQKgY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 7 · EyfbvY3gmbU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 8 · cEHTxmpAgjA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 9 · B9A9X6XMXOI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 10 · 1lJLqtlhZOs | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 11 extracted |
| 11 · DwFVhFdD2fs | 9/9 fields | thumb OK | full-course overlaps Ep1–10 (semantic duplicate) | 0 advertised vs 11 extracted |
| 12 · r30lMqmU-S0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 13 · Vg0QJC_7eLE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 14 · RbpHr0S8njA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 15 · U53akDzK4xs | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 16 · sq_tvsS0lrU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 17 · tguRVaZgRkA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 18 · 3NssI_z1Kfc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 19 · MEVh613o_kw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 20 · RfxnD00xxwo | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 21 · hSRN_6Zu7as | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 22 · MTFKSAfyGIo | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 23 · RF5e_CFW84s | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 24 · wpv506KgCWE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 25 · 9FrHzqg7Obg | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 26 · F7prNcK24n8 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 27 · e9C4pYNZ24M | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 28 · h7NdVAdm1vQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 29 · UaMpYKF7V5M | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 30 · q-4zKTR9m3g | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 31 · WWWPmw5TXFM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 32 · R09bJ5NJCbA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 33 · _QE_g1LRFvM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 22 extracted |
| 34 · 4CmZNxAw6Xg | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 35 · XTQOdssu_EM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 36 · 2JzyLOmQRDQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 37 · 75u8t08XqQ4 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 38 · Wy4f5gKwJ9Q | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 39 · jKDMx-Kb6Sg | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 40 · 0l5y-JM88EU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 41 · 2SVKT-3w5RU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 42 · 9iSN9d-Vxsc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 43 · D4c7I9QzHMo | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 44 · Sg518HpmnOQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 45 · sl-yVm8-7kE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 46 · B75eEZZR9z0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 47 · Y9lMnhFSBgA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 48 · 3G6wj5zMSoU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 49 · r7Iali3ZXsQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 50 · NE7XdJbgfzE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 51 · 66lBrpHs8dk | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 52 · sQ31jG4BrsI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 53 · yNdtsQYfuDY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 54 · uhZIbpxi73s | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 55 · lpskovOLw6E | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 56 · qxhQATzcbYQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 23 extracted |
| 57 · rHxYZwMz-DY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 58 · UafxorrS3mQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 59 · LCec9K0aAkM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 60 · hN_r3JW6xsY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 61 · usDt-s2sACI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 62 · BWaGnsRirtU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 63 · EIHLXWnK1Dw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 64 · dRebw65X5eQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 65 · 6xexyQwG7SY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 66 · vPTbWnCZ0sg | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 67 · wH2kE527cwQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 68 · 7h_5BJHIpnU | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 69 · QGkmlsvjMYI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 70 · 52xkWbDMUUM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 71 · AwFyiFOXrd0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 72 · u0RppDmw1So | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 73 · kRXVQdzRbzI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 74 · _1QnyKTqQ6w | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 75 · w2rElXYV2Fs | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 76 · tNJs8CFj_B8 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 77 · ChgqGBwl8NQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 78 · GT-ClZAi6rE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 79 · Ra2altDvPYI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 80 · CUMhiSdOSkY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 81 · CwSG5sa0Nao | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 82 · 1N49x1EWw7s | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 83 · qEfk44G4zFM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 84 · hUBRnh5dzrI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 85 · jGy7_NusjuQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 86 · ogbrNZ3SCRY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 87 · ot3053UxJOc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 88 · 0W3Z3Br56XM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 89 · Q1wQuHw5JKI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 90 · Iwxmscx3XXc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 91 · SbZ7JUII-SQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 35 extracted |
| 92 · bJfmmey4JT4 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 93 · 85sVwKay8f0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 94 · YAQ-HB2Rqjk | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 95 · yQoj9YUTUb0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 96 · Ehl1_nrCji4 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 97 · J-iHJFB1_jc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 98 · z7x3E27MEzM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 99 · L8QP4qMY4mA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 100 · ABfV3yLJTwY | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 101 · QEMegm7WP44 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 102 · 1hBDOCxn_oQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 103 · C_jSaZxDWP8 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 104 · NSTP01zk3EM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 105 · EMLHiInFpk0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 106 · Q12DsNZCXjo | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 107 · nfIxs3s5CPc | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 108 · ZHgag2CUYcI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 109 · ViLU16F1Gs4 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 110 · 2qCxnW74rbM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 111 · 5MD5ZRlcZcM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 112 · k27Ixrpx6Xo | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 113 · 35jZ8fE0Igw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 114 · 3GGej5YOxYM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 115 · JEao8m44gNw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 116 · xjTGmGBQEmw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 117 · 6oRO2fc3A4I | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 118 · U1IXuuiiaEM | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 119 · tRLVlYj0JMo | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 120 · -PsCd6z7h5I | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 121 · YyNcMlIrBUQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 122 · 4TC798jABFk | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 123 · pHiWW0Iqft0 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 124 · qh2l_cTTtlA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 125 · XH0YbEq_KCE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 126 · lEtAUTE3Ui8 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 127 · dwyV8i9VdJk | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 128 · Rnf4ipPGmSI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 129 · 7Rij4hlBBRw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 130 · F-8ZIVAfoOk | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 131 · 24ni7UUgR8A | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 132 · dTtfPtXHZMw | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 133 · kC4SnrXmsEk | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 134 · wtwHYCBEsPE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 135 · 3LmqwzyBpME | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 136 · 5ccUvOGi8QA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 137 · aFcFA3Lw0bA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 138 · yp5cOu1q68U | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 139 · -uFTS5A0YL4 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 140 · qros-rVzp3E | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 49 extracted |
| 141 · S3CZyu6WD7I | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 142 · JRgVbA_mCDQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 143 · TPKLu4a3A4E | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 144 · o67NaMbjwaE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 145 · -fR3ULmaM-c | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 146 · CcXYiFj9mBA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 147 · RSNU-aUzfgA | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 148 · XPC4lSXDfY4 | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 149 · OG8V2O-j9FE | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 150 · Vr4flc55S5c | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 151 · ovUuNQsW_FQ | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 152 · F9aCAYwP9do | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 153 · YuMn02vTe5k | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 154 · Fhdxk4bmJCs | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 155 · t51xiE4MAZg | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |
| 156 · jNSYinFdWAI | 9/9 fields | thumb OK | no duplicate key | 0 advertised vs 16 extracted |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Field completeness | ADOPT | Packet is structurally sound. | Item rows 9/9 |
| advertisedCount=0 mismatch | ADAPT | Use extracted rows as canonical; register contradiction. | docs/research/playlists/ai-security-redteam.json playlists[*] |
| Lesson numbering gaps | ADAPT | Flag curriculum gaps without assuming missing content. | lessonGaps |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 14-data-quality.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
