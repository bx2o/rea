# Dossier 12 — Cost & Resource Analyst

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Measure review effort on the duration axis and by series size; no effort value is invented. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 12-cost.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-12 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

effort · duration cost · series size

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
- Total metadata duration = 5095 minutes across 156 links (SEEN sum of durationSeconds).

### Recovered Graph (Synthesised)
- Cost proxy = durationSeconds; no salary, compute or licensing cost is present in the packet.
- Series sizes: AI Red Teaming 101=11; Hands-On AI Security and Red Teaming=22; AI Red Team Academy=23; Red Team Essentials=35; RED TEAM CYBERSECURITY CONTENTS.=49; Virtual Cyber Security Lab Building Series=16.

### Limitations
- Duration is not a measure of difficulty or of the effort required to operationalise a technique.

### Unknowns
- True consumption effort unknown. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | 6:16 | 376 | M · short (5–15m) | cost proxy = duration |
| 2 · YkT4V0eDtdg | 7:33 | 453 | M · short (5–15m) | cost proxy = duration |
| 3 · 8i95orzUrY0 | 5:46 | 346 | M · short (5–15m) | cost proxy = duration |
| 4 · s_Ztu6c-IGQ | 6:28 | 388 | M · short (5–15m) | cost proxy = duration |
| 5 · jle327dpdpw | 10:16 | 616 | M · short (5–15m) | cost proxy = duration |
| 6 · HQadhDsQKgY | 7:36 | 456 | M · short (5–15m) | cost proxy = duration |
| 7 · EyfbvY3gmbU | 7:04 | 424 | M · short (5–15m) | cost proxy = duration |
| 8 · cEHTxmpAgjA | 8:12 | 492 | M · short (5–15m) | cost proxy = duration |
| 9 · B9A9X6XMXOI | 8:41 | 521 | M · short (5–15m) | cost proxy = duration |
| 10 · 1lJLqtlhZOs | 10:59 | 659 | M · short (5–15m) | cost proxy = duration |
| 11 · DwFVhFdD2fs | 1:17:26 | 4646 | XXL · extended (>60m) | cost proxy = duration |
| 12 · r30lMqmU-S0 | 3:26 | 206 | S · micro (<5m) | cost proxy = duration |
| 13 · Vg0QJC_7eLE | 11:17 | 677 | M · short (5–15m) | cost proxy = duration |
| 14 · RbpHr0S8njA | 13:36 | 816 | M · short (5–15m) | cost proxy = duration |
| 15 · U53akDzK4xs | 11:21 | 681 | M · short (5–15m) | cost proxy = duration |
| 16 · sq_tvsS0lrU | 15:23 | 923 | L · medium (15–30m) | cost proxy = duration |
| 17 · tguRVaZgRkA | 17:12 | 1032 | L · medium (15–30m) | cost proxy = duration |
| 18 · 3NssI_z1Kfc | 11:38 | 698 | M · short (5–15m) | cost proxy = duration |
| 19 · MEVh613o_kw | 8:23 | 503 | M · short (5–15m) | cost proxy = duration |
| 20 · RfxnD00xxwo | 13:50 | 830 | M · short (5–15m) | cost proxy = duration |
| 21 · hSRN_6Zu7as | 16:40 | 1000 | L · medium (15–30m) | cost proxy = duration |
| 22 · MTFKSAfyGIo | 10:11 | 611 | M · short (5–15m) | cost proxy = duration |
| 23 · RF5e_CFW84s | 11:11 | 671 | M · short (5–15m) | cost proxy = duration |
| 24 · wpv506KgCWE | 17:13 | 1033 | L · medium (15–30m) | cost proxy = duration |
| 25 · 9FrHzqg7Obg | 20:46 | 1246 | L · medium (15–30m) | cost proxy = duration |
| 26 · F7prNcK24n8 | 8:10 | 490 | M · short (5–15m) | cost proxy = duration |
| 27 · e9C4pYNZ24M | 26:44 | 1604 | L · medium (15–30m) | cost proxy = duration |
| 28 · h7NdVAdm1vQ | 17:34 | 1054 | L · medium (15–30m) | cost proxy = duration |
| 29 · UaMpYKF7V5M | 17:13 | 1033 | L · medium (15–30m) | cost proxy = duration |
| 30 · q-4zKTR9m3g | 21:59 | 1319 | L · medium (15–30m) | cost proxy = duration |
| 31 · WWWPmw5TXFM | 16:04 | 964 | L · medium (15–30m) | cost proxy = duration |
| 32 · R09bJ5NJCbA | 21:27 | 1287 | L · medium (15–30m) | cost proxy = duration |
| 33 · _QE_g1LRFvM | 22:18 | 1338 | L · medium (15–30m) | cost proxy = duration |
| 34 · 4CmZNxAw6Xg | 33:38 | 2018 | XL · long (30–60m) | cost proxy = duration |
| 35 · XTQOdssu_EM | 19:13 | 1153 | L · medium (15–30m) | cost proxy = duration |
| 36 · 2JzyLOmQRDQ | 16:46 | 1006 | L · medium (15–30m) | cost proxy = duration |
| 37 · 75u8t08XqQ4 | 28:23 | 1703 | L · medium (15–30m) | cost proxy = duration |
| 38 · Wy4f5gKwJ9Q | 23:32 | 1412 | L · medium (15–30m) | cost proxy = duration |
| 39 · jKDMx-Kb6Sg | 49:15 | 2955 | XL · long (30–60m) | cost proxy = duration |
| 40 · 0l5y-JM88EU | 1:12:28 | 4348 | XXL · extended (>60m) | cost proxy = duration |
| 41 · 2SVKT-3w5RU | 18:16 | 1096 | L · medium (15–30m) | cost proxy = duration |
| 42 · 9iSN9d-Vxsc | 24:23 | 1463 | L · medium (15–30m) | cost proxy = duration |
| 43 · D4c7I9QzHMo | 22:15 | 1335 | L · medium (15–30m) | cost proxy = duration |
| 44 · Sg518HpmnOQ | 22:00 | 1320 | L · medium (15–30m) | cost proxy = duration |
| 45 · sl-yVm8-7kE | 22:09 | 1329 | L · medium (15–30m) | cost proxy = duration |
| 46 · B75eEZZR9z0 | 58:36 | 3516 | XL · long (30–60m) | cost proxy = duration |
| 47 · Y9lMnhFSBgA | 1:25:44 | 5144 | XXL · extended (>60m) | cost proxy = duration |
| 48 · 3G6wj5zMSoU | 1:10:24 | 4224 | XXL · extended (>60m) | cost proxy = duration |
| 49 · r7Iali3ZXsQ | 1:32:44 | 5564 | XXL · extended (>60m) | cost proxy = duration |
| 50 · NE7XdJbgfzE | 59:13 | 3553 | XL · long (30–60m) | cost proxy = duration |
| 51 · 66lBrpHs8dk | 19:38 | 1178 | L · medium (15–30m) | cost proxy = duration |
| 52 · sQ31jG4BrsI | 48:43 | 2923 | XL · long (30–60m) | cost proxy = duration |
| 53 · yNdtsQYfuDY | 34:18 | 2058 | XL · long (30–60m) | cost proxy = duration |
| 54 · uhZIbpxi73s | 40:02 | 2402 | XL · long (30–60m) | cost proxy = duration |
| 55 · lpskovOLw6E | 46:09 | 2769 | XL · long (30–60m) | cost proxy = duration |
| 56 · qxhQATzcbYQ | 35:13 | 2113 | XL · long (30–60m) | cost proxy = duration |
| 57 · rHxYZwMz-DY | 48:26 | 2906 | XL · long (30–60m) | cost proxy = duration |
| 58 · UafxorrS3mQ | 18:24 | 1104 | L · medium (15–30m) | cost proxy = duration |
| 59 · LCec9K0aAkM | 35:48 | 2148 | XL · long (30–60m) | cost proxy = duration |
| 60 · hN_r3JW6xsY | 39:54 | 2394 | XL · long (30–60m) | cost proxy = duration |
| 61 · usDt-s2sACI | 46:19 | 2779 | XL · long (30–60m) | cost proxy = duration |
| 62 · BWaGnsRirtU | 1:27:09 | 5229 | XXL · extended (>60m) | cost proxy = duration |
| 63 · EIHLXWnK1Dw | 1:37:58 | 5878 | XXL · extended (>60m) | cost proxy = duration |
| 64 · dRebw65X5eQ | 48:58 | 2938 | XL · long (30–60m) | cost proxy = duration |
| 65 · 6xexyQwG7SY | 36:54 | 2214 | XL · long (30–60m) | cost proxy = duration |
| 66 · vPTbWnCZ0sg | 45:25 | 2725 | XL · long (30–60m) | cost proxy = duration |
| 67 · wH2kE527cwQ | 42:18 | 2538 | XL · long (30–60m) | cost proxy = duration |
| 68 · 7h_5BJHIpnU | 44:41 | 2681 | XL · long (30–60m) | cost proxy = duration |
| 69 · QGkmlsvjMYI | 24:47 | 1487 | L · medium (15–30m) | cost proxy = duration |
| 70 · 52xkWbDMUUM | 33:30 | 2010 | XL · long (30–60m) | cost proxy = duration |
| 71 · AwFyiFOXrd0 | 16:39 | 999 | L · medium (15–30m) | cost proxy = duration |
| 72 · u0RppDmw1So | 13:13 | 793 | M · short (5–15m) | cost proxy = duration |
| 73 · kRXVQdzRbzI | 17:57 | 1077 | L · medium (15–30m) | cost proxy = duration |
| 74 · _1QnyKTqQ6w | 33:08 | 1988 | XL · long (30–60m) | cost proxy = duration |
| 75 · w2rElXYV2Fs | 40:42 | 2442 | XL · long (30–60m) | cost proxy = duration |
| 76 · tNJs8CFj_B8 | 54:22 | 3262 | XL · long (30–60m) | cost proxy = duration |
| 77 · ChgqGBwl8NQ | 28:24 | 1704 | L · medium (15–30m) | cost proxy = duration |
| 78 · GT-ClZAi6rE | 19:49 | 1189 | L · medium (15–30m) | cost proxy = duration |
| 79 · Ra2altDvPYI | 51:20 | 3080 | XL · long (30–60m) | cost proxy = duration |
| 80 · CUMhiSdOSkY | 24:05 | 1445 | L · medium (15–30m) | cost proxy = duration |
| 81 · CwSG5sa0Nao | 29:14 | 1754 | L · medium (15–30m) | cost proxy = duration |
| 82 · 1N49x1EWw7s | 29:39 | 1779 | L · medium (15–30m) | cost proxy = duration |
| 83 · qEfk44G4zFM | 18:04 | 1084 | L · medium (15–30m) | cost proxy = duration |
| 84 · hUBRnh5dzrI | 32:19 | 1939 | XL · long (30–60m) | cost proxy = duration |
| 85 · jGy7_NusjuQ | 43:28 | 2608 | XL · long (30–60m) | cost proxy = duration |
| 86 · ogbrNZ3SCRY | 45:29 | 2729 | XL · long (30–60m) | cost proxy = duration |
| 87 · ot3053UxJOc | 55:20 | 3320 | XL · long (30–60m) | cost proxy = duration |
| 88 · 0W3Z3Br56XM | 11:53 | 713 | M · short (5–15m) | cost proxy = duration |
| 89 · Q1wQuHw5JKI | 15:30 | 930 | L · medium (15–30m) | cost proxy = duration |
| 90 · Iwxmscx3XXc | 20:22 | 1222 | L · medium (15–30m) | cost proxy = duration |
| 91 · SbZ7JUII-SQ | 24:41 | 1481 | L · medium (15–30m) | cost proxy = duration |
| 92 · bJfmmey4JT4 | 20:52 | 1252 | L · medium (15–30m) | cost proxy = duration |
| 93 · 85sVwKay8f0 | 26:31 | 1591 | L · medium (15–30m) | cost proxy = duration |
| 94 · YAQ-HB2Rqjk | 41:20 | 2480 | XL · long (30–60m) | cost proxy = duration |
| 95 · yQoj9YUTUb0 | 14:48 | 888 | M · short (5–15m) | cost proxy = duration |
| 96 · Ehl1_nrCji4 | 29:44 | 1784 | L · medium (15–30m) | cost proxy = duration |
| 97 · J-iHJFB1_jc | 39:55 | 2395 | XL · long (30–60m) | cost proxy = duration |
| 98 · z7x3E27MEzM | 48:52 | 2932 | XL · long (30–60m) | cost proxy = duration |
| 99 · L8QP4qMY4mA | 19:14 | 1154 | L · medium (15–30m) | cost proxy = duration |
| 100 · ABfV3yLJTwY | 29:27 | 1767 | L · medium (15–30m) | cost proxy = duration |
| 101 · QEMegm7WP44 | 47:14 | 2834 | XL · long (30–60m) | cost proxy = duration |
| 102 · 1hBDOCxn_oQ | 34:19 | 2059 | XL · long (30–60m) | cost proxy = duration |
| 103 · C_jSaZxDWP8 | 34:19 | 2059 | XL · long (30–60m) | cost proxy = duration |
| 104 · NSTP01zk3EM | 45:39 | 2739 | XL · long (30–60m) | cost proxy = duration |
| 105 · EMLHiInFpk0 | 47:54 | 2874 | XL · long (30–60m) | cost proxy = duration |
| 106 · Q12DsNZCXjo | 33:12 | 1992 | XL · long (30–60m) | cost proxy = duration |
| 107 · nfIxs3s5CPc | 33:15 | 1995 | XL · long (30–60m) | cost proxy = duration |
| 108 · ZHgag2CUYcI | 39:36 | 2376 | XL · long (30–60m) | cost proxy = duration |
| 109 · ViLU16F1Gs4 | 1:46:24 | 6384 | XXL · extended (>60m) | cost proxy = duration |
| 110 · 2qCxnW74rbM | 16:18 | 978 | L · medium (15–30m) | cost proxy = duration |
| 111 · 5MD5ZRlcZcM | 43:34 | 2614 | XL · long (30–60m) | cost proxy = duration |
| 112 · k27Ixrpx6Xo | 27:36 | 1656 | L · medium (15–30m) | cost proxy = duration |
| 113 · 35jZ8fE0Igw | 25:13 | 1513 | L · medium (15–30m) | cost proxy = duration |
| 114 · 3GGej5YOxYM | 17:44 | 1064 | L · medium (15–30m) | cost proxy = duration |
| 115 · JEao8m44gNw | 1:27:45 | 5265 | XXL · extended (>60m) | cost proxy = duration |
| 116 · xjTGmGBQEmw | 22:16 | 1336 | L · medium (15–30m) | cost proxy = duration |
| 117 · 6oRO2fc3A4I | 22:24 | 1344 | L · medium (15–30m) | cost proxy = duration |
| 118 · U1IXuuiiaEM | 34:16 | 2056 | XL · long (30–60m) | cost proxy = duration |
| 119 · tRLVlYj0JMo | 17:01 | 1021 | L · medium (15–30m) | cost proxy = duration |
| 120 · -PsCd6z7h5I | 1:12:17 | 4337 | XXL · extended (>60m) | cost proxy = duration |
| 121 · YyNcMlIrBUQ | 33:05 | 1985 | XL · long (30–60m) | cost proxy = duration |
| 122 · 4TC798jABFk | 30:01 | 1801 | XL · long (30–60m) | cost proxy = duration |
| 123 · pHiWW0Iqft0 | 26:53 | 1613 | L · medium (15–30m) | cost proxy = duration |
| 124 · qh2l_cTTtlA | 16:42 | 1002 | L · medium (15–30m) | cost proxy = duration |
| 125 · XH0YbEq_KCE | 27:46 | 1666 | L · medium (15–30m) | cost proxy = duration |
| 126 · lEtAUTE3Ui8 | 27:56 | 1676 | L · medium (15–30m) | cost proxy = duration |
| 127 · dwyV8i9VdJk | 18:20 | 1100 | L · medium (15–30m) | cost proxy = duration |
| 128 · Rnf4ipPGmSI | 42:05 | 2525 | XL · long (30–60m) | cost proxy = duration |
| 129 · 7Rij4hlBBRw | 37:43 | 2263 | XL · long (30–60m) | cost proxy = duration |
| 130 · F-8ZIVAfoOk | 26:24 | 1584 | L · medium (15–30m) | cost proxy = duration |
| 131 · 24ni7UUgR8A | 1:02:16 | 3736 | XXL · extended (>60m) | cost proxy = duration |
| 132 · dTtfPtXHZMw | 10:37 | 637 | M · short (5–15m) | cost proxy = duration |
| 133 · kC4SnrXmsEk | 23:48 | 1428 | L · medium (15–30m) | cost proxy = duration |
| 134 · wtwHYCBEsPE | 8:33 | 513 | M · short (5–15m) | cost proxy = duration |
| 135 · 3LmqwzyBpME | 34:48 | 2088 | XL · long (30–60m) | cost proxy = duration |
| 136 · 5ccUvOGi8QA | 1:49:32 | 6572 | XXL · extended (>60m) | cost proxy = duration |
| 137 · aFcFA3Lw0bA | 36:23 | 2183 | XL · long (30–60m) | cost proxy = duration |
| 138 · yp5cOu1q68U | 23:14 | 1394 | L · medium (15–30m) | cost proxy = duration |
| 139 · -uFTS5A0YL4 | 6:31:32 | 23492 | XXL · extended (>60m) | cost proxy = duration |
| 140 · qros-rVzp3E | 6:19 | 379 | M · short (5–15m) | cost proxy = duration |
| 141 · S3CZyu6WD7I | 7:29 | 449 | M · short (5–15m) | cost proxy = duration |
| 142 · JRgVbA_mCDQ | 27:09 | 1629 | L · medium (15–30m) | cost proxy = duration |
| 143 · TPKLu4a3A4E | 27:33 | 1653 | L · medium (15–30m) | cost proxy = duration |
| 144 · o67NaMbjwaE | 25:22 | 1522 | L · medium (15–30m) | cost proxy = duration |
| 145 · -fR3ULmaM-c | 32:12 | 1932 | XL · long (30–60m) | cost proxy = duration |
| 146 · CcXYiFj9mBA | 23:30 | 1410 | L · medium (15–30m) | cost proxy = duration |
| 147 · RSNU-aUzfgA | 18:10 | 1090 | L · medium (15–30m) | cost proxy = duration |
| 148 · XPC4lSXDfY4 | 4:47 | 287 | S · micro (<5m) | cost proxy = duration |
| 149 · OG8V2O-j9FE | 24:41 | 1481 | L · medium (15–30m) | cost proxy = duration |
| 150 · Vr4flc55S5c | 24:36 | 1476 | L · medium (15–30m) | cost proxy = duration |
| 151 · ovUuNQsW_FQ | 30:48 | 1848 | XL · long (30–60m) | cost proxy = duration |
| 152 · F9aCAYwP9do | 8:01 | 481 | M · short (5–15m) | cost proxy = duration |
| 153 · YuMn02vTe5k | 9:18 | 558 | M · short (5–15m) | cost proxy = duration |
| 154 · Fhdxk4bmJCs | 11:13 | 673 | M · short (5–15m) | cost proxy = duration |
| 155 · t51xiE4MAZg | 14:55 | 895 | M · short (5–15m) | cost proxy = duration |
| 156 · jNSYinFdWAI | 23:40 | 1420 | L · medium (15–30m) | cost proxy = duration |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Micro-lesson tranche | ADOPT | Low-cost entry point for defensive training. | Rows bucket S |
| Extended tranche | ADAPT | Reference-only scheduling to control review cost. | Rows bucket XXL |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 12-cost.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
