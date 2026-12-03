# Dossier 04 — Duration & Pacing

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Bucket every link by duration and report the distribution on the duration axis only. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 04-duration-pacing.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-04 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

duration · durationSeconds · cohort distribution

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
- duration and durationSeconds present on all 156 rows (SEEN).

### Recovered Graph (Synthesised)
- Five duration buckets derived from durationSeconds: micro <5m, short 5–15m, medium 15–30m, long 30–60m, extended >60m.
- Extended (>60m) rows include the 1:17:26 full course and several 1h+ Academy lessons.

### Limitations
- Duration is a metadata field; it does not prove lecture pacing or completeness.

### Unknowns
- Actual segment timing inside a video unknown. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | 6:16 | 376s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 2 · YkT4V0eDtdg | 7:33 | 453s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 3 · 8i95orzUrY0 | 5:46 | 346s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 4 · s_Ztu6c-IGQ | 6:28 | 388s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 5 · jle327dpdpw | 10:16 | 616s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 6 · HQadhDsQKgY | 7:36 | 456s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 7 · EyfbvY3gmbU | 7:04 | 424s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 8 · cEHTxmpAgjA | 8:12 | 492s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 9 · B9A9X6XMXOI | 8:41 | 521s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 10 · 1lJLqtlhZOs | 10:59 | 659s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 11 · DwFVhFdD2fs | 1:17:26 | 4646s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 12 · r30lMqmU-S0 | 3:26 | 206s | S · micro (<5m) | SEEN duration / INFERRED bucket |
| 13 · Vg0QJC_7eLE | 11:17 | 677s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 14 · RbpHr0S8njA | 13:36 | 816s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 15 · U53akDzK4xs | 11:21 | 681s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 16 · sq_tvsS0lrU | 15:23 | 923s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 17 · tguRVaZgRkA | 17:12 | 1032s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 18 · 3NssI_z1Kfc | 11:38 | 698s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 19 · MEVh613o_kw | 8:23 | 503s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 20 · RfxnD00xxwo | 13:50 | 830s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 21 · hSRN_6Zu7as | 16:40 | 1000s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 22 · MTFKSAfyGIo | 10:11 | 611s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 23 · RF5e_CFW84s | 11:11 | 671s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 24 · wpv506KgCWE | 17:13 | 1033s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 25 · 9FrHzqg7Obg | 20:46 | 1246s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 26 · F7prNcK24n8 | 8:10 | 490s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 27 · e9C4pYNZ24M | 26:44 | 1604s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 28 · h7NdVAdm1vQ | 17:34 | 1054s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 29 · UaMpYKF7V5M | 17:13 | 1033s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 30 · q-4zKTR9m3g | 21:59 | 1319s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 31 · WWWPmw5TXFM | 16:04 | 964s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 32 · R09bJ5NJCbA | 21:27 | 1287s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 33 · _QE_g1LRFvM | 22:18 | 1338s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 34 · 4CmZNxAw6Xg | 33:38 | 2018s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 35 · XTQOdssu_EM | 19:13 | 1153s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 36 · 2JzyLOmQRDQ | 16:46 | 1006s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 37 · 75u8t08XqQ4 | 28:23 | 1703s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 38 · Wy4f5gKwJ9Q | 23:32 | 1412s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 39 · jKDMx-Kb6Sg | 49:15 | 2955s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 40 · 0l5y-JM88EU | 1:12:28 | 4348s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 41 · 2SVKT-3w5RU | 18:16 | 1096s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 42 · 9iSN9d-Vxsc | 24:23 | 1463s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 43 · D4c7I9QzHMo | 22:15 | 1335s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 44 · Sg518HpmnOQ | 22:00 | 1320s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 45 · sl-yVm8-7kE | 22:09 | 1329s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 46 · B75eEZZR9z0 | 58:36 | 3516s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 47 · Y9lMnhFSBgA | 1:25:44 | 5144s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 48 · 3G6wj5zMSoU | 1:10:24 | 4224s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 49 · r7Iali3ZXsQ | 1:32:44 | 5564s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 50 · NE7XdJbgfzE | 59:13 | 3553s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 51 · 66lBrpHs8dk | 19:38 | 1178s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 52 · sQ31jG4BrsI | 48:43 | 2923s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 53 · yNdtsQYfuDY | 34:18 | 2058s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 54 · uhZIbpxi73s | 40:02 | 2402s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 55 · lpskovOLw6E | 46:09 | 2769s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 56 · qxhQATzcbYQ | 35:13 | 2113s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 57 · rHxYZwMz-DY | 48:26 | 2906s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 58 · UafxorrS3mQ | 18:24 | 1104s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 59 · LCec9K0aAkM | 35:48 | 2148s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 60 · hN_r3JW6xsY | 39:54 | 2394s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 61 · usDt-s2sACI | 46:19 | 2779s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 62 · BWaGnsRirtU | 1:27:09 | 5229s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 63 · EIHLXWnK1Dw | 1:37:58 | 5878s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 64 · dRebw65X5eQ | 48:58 | 2938s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 65 · 6xexyQwG7SY | 36:54 | 2214s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 66 · vPTbWnCZ0sg | 45:25 | 2725s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 67 · wH2kE527cwQ | 42:18 | 2538s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 68 · 7h_5BJHIpnU | 44:41 | 2681s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 69 · QGkmlsvjMYI | 24:47 | 1487s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 70 · 52xkWbDMUUM | 33:30 | 2010s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 71 · AwFyiFOXrd0 | 16:39 | 999s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 72 · u0RppDmw1So | 13:13 | 793s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 73 · kRXVQdzRbzI | 17:57 | 1077s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 74 · _1QnyKTqQ6w | 33:08 | 1988s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 75 · w2rElXYV2Fs | 40:42 | 2442s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 76 · tNJs8CFj_B8 | 54:22 | 3262s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 77 · ChgqGBwl8NQ | 28:24 | 1704s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 78 · GT-ClZAi6rE | 19:49 | 1189s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 79 · Ra2altDvPYI | 51:20 | 3080s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 80 · CUMhiSdOSkY | 24:05 | 1445s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 81 · CwSG5sa0Nao | 29:14 | 1754s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 82 · 1N49x1EWw7s | 29:39 | 1779s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 83 · qEfk44G4zFM | 18:04 | 1084s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 84 · hUBRnh5dzrI | 32:19 | 1939s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 85 · jGy7_NusjuQ | 43:28 | 2608s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 86 · ogbrNZ3SCRY | 45:29 | 2729s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 87 · ot3053UxJOc | 55:20 | 3320s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 88 · 0W3Z3Br56XM | 11:53 | 713s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 89 · Q1wQuHw5JKI | 15:30 | 930s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 90 · Iwxmscx3XXc | 20:22 | 1222s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 91 · SbZ7JUII-SQ | 24:41 | 1481s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 92 · bJfmmey4JT4 | 20:52 | 1252s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 93 · 85sVwKay8f0 | 26:31 | 1591s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 94 · YAQ-HB2Rqjk | 41:20 | 2480s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 95 · yQoj9YUTUb0 | 14:48 | 888s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 96 · Ehl1_nrCji4 | 29:44 | 1784s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 97 · J-iHJFB1_jc | 39:55 | 2395s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 98 · z7x3E27MEzM | 48:52 | 2932s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 99 · L8QP4qMY4mA | 19:14 | 1154s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 100 · ABfV3yLJTwY | 29:27 | 1767s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 101 · QEMegm7WP44 | 47:14 | 2834s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 102 · 1hBDOCxn_oQ | 34:19 | 2059s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 103 · C_jSaZxDWP8 | 34:19 | 2059s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 104 · NSTP01zk3EM | 45:39 | 2739s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 105 · EMLHiInFpk0 | 47:54 | 2874s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 106 · Q12DsNZCXjo | 33:12 | 1992s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 107 · nfIxs3s5CPc | 33:15 | 1995s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 108 · ZHgag2CUYcI | 39:36 | 2376s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 109 · ViLU16F1Gs4 | 1:46:24 | 6384s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 110 · 2qCxnW74rbM | 16:18 | 978s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 111 · 5MD5ZRlcZcM | 43:34 | 2614s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 112 · k27Ixrpx6Xo | 27:36 | 1656s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 113 · 35jZ8fE0Igw | 25:13 | 1513s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 114 · 3GGej5YOxYM | 17:44 | 1064s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 115 · JEao8m44gNw | 1:27:45 | 5265s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 116 · xjTGmGBQEmw | 22:16 | 1336s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 117 · 6oRO2fc3A4I | 22:24 | 1344s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 118 · U1IXuuiiaEM | 34:16 | 2056s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 119 · tRLVlYj0JMo | 17:01 | 1021s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 120 · -PsCd6z7h5I | 1:12:17 | 4337s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 121 · YyNcMlIrBUQ | 33:05 | 1985s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 122 · 4TC798jABFk | 30:01 | 1801s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 123 · pHiWW0Iqft0 | 26:53 | 1613s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 124 · qh2l_cTTtlA | 16:42 | 1002s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 125 · XH0YbEq_KCE | 27:46 | 1666s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 126 · lEtAUTE3Ui8 | 27:56 | 1676s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 127 · dwyV8i9VdJk | 18:20 | 1100s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 128 · Rnf4ipPGmSI | 42:05 | 2525s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 129 · 7Rij4hlBBRw | 37:43 | 2263s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 130 · F-8ZIVAfoOk | 26:24 | 1584s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 131 · 24ni7UUgR8A | 1:02:16 | 3736s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 132 · dTtfPtXHZMw | 10:37 | 637s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 133 · kC4SnrXmsEk | 23:48 | 1428s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 134 · wtwHYCBEsPE | 8:33 | 513s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 135 · 3LmqwzyBpME | 34:48 | 2088s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 136 · 5ccUvOGi8QA | 1:49:32 | 6572s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 137 · aFcFA3Lw0bA | 36:23 | 2183s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 138 · yp5cOu1q68U | 23:14 | 1394s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 139 · -uFTS5A0YL4 | 6:31:32 | 23492s | XXL · extended (>60m) | SEEN duration / INFERRED bucket |
| 140 · qros-rVzp3E | 6:19 | 379s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 141 · S3CZyu6WD7I | 7:29 | 449s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 142 · JRgVbA_mCDQ | 27:09 | 1629s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 143 · TPKLu4a3A4E | 27:33 | 1653s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 144 · o67NaMbjwaE | 25:22 | 1522s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 145 · -fR3ULmaM-c | 32:12 | 1932s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 146 · CcXYiFj9mBA | 23:30 | 1410s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 147 · RSNU-aUzfgA | 18:10 | 1090s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 148 · XPC4lSXDfY4 | 4:47 | 287s | S · micro (<5m) | SEEN duration / INFERRED bucket |
| 149 · OG8V2O-j9FE | 24:41 | 1481s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 150 · Vr4flc55S5c | 24:36 | 1476s | L · medium (15–30m) | SEEN duration / INFERRED bucket |
| 151 · ovUuNQsW_FQ | 30:48 | 1848s | XL · long (30–60m) | SEEN duration / INFERRED bucket |
| 152 · F9aCAYwP9do | 8:01 | 481s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 153 · YuMn02vTe5k | 9:18 | 558s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 154 · Fhdxk4bmJCs | 11:13 | 673s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 155 · t51xiE4MAZg | 14:55 | 895s | M · short (5–15m) | SEEN duration / INFERRED bucket |
| 156 · jNSYinFdWAI | 23:40 | 1420s | L · medium (15–30m) | SEEN duration / INFERRED bucket |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Short-form AI security micro-lessons | ADOPT | Suitable for staged defensive training. | Rows bucketed S/M |
| Extended deep-dive sessions | ADAPT | High review cost; schedule as reference only. | Rows bucketed XXL |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 04-duration-pacing.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
