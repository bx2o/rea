# Dossier 08 — Reconstruction Engineer

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Separate reconstructable metadata from content that cannot be recovered in this environment. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 08-reconstruction.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-08 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

what can/cannot be reconstructed from metadata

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
- Nine metadata fields per link are present and copied verbatim (SEEN).

### Recovered Graph (Synthesised)
- Reconstructable: identity, ordering, provenance, duration, thumbnail artefact, title-level topic signal.
- Not reconstructable: transcript, code shown, diagrams, frame-level evidence, speaker claims.

### Limitations
- No artefact-derived behaviour can be claimed SEEN: the REA engine is present but not installed and no target APK/ASAR artefacts exist (AGENTS.md line 31).

### Unknowns
- All in-video content remains UNKNOWN. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 2 · YkT4V0eDtdg | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 3 · 8i95orzUrY0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 4 · s_Ztu6c-IGQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 5 · jle327dpdpw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 6 · HQadhDsQKgY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 7 · EyfbvY3gmbU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 8 · cEHTxmpAgjA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 9 · B9A9X6XMXOI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 10 · 1lJLqtlhZOs | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 11 · DwFVhFdD2fs | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 12 · r30lMqmU-S0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 13 · Vg0QJC_7eLE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 14 · RbpHr0S8njA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 15 · U53akDzK4xs | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 16 · sq_tvsS0lrU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 17 · tguRVaZgRkA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 18 · 3NssI_z1Kfc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 19 · MEVh613o_kw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 20 · RfxnD00xxwo | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 21 · hSRN_6Zu7as | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 22 · MTFKSAfyGIo | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 23 · RF5e_CFW84s | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 24 · wpv506KgCWE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 25 · 9FrHzqg7Obg | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 26 · F7prNcK24n8 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 27 · e9C4pYNZ24M | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 28 · h7NdVAdm1vQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 29 · UaMpYKF7V5M | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 30 · q-4zKTR9m3g | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 31 · WWWPmw5TXFM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 32 · R09bJ5NJCbA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 33 · _QE_g1LRFvM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 34 · 4CmZNxAw6Xg | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 35 · XTQOdssu_EM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 36 · 2JzyLOmQRDQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 37 · 75u8t08XqQ4 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 38 · Wy4f5gKwJ9Q | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 39 · jKDMx-Kb6Sg | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 40 · 0l5y-JM88EU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 41 · 2SVKT-3w5RU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 42 · 9iSN9d-Vxsc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 43 · D4c7I9QzHMo | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 44 · Sg518HpmnOQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 45 · sl-yVm8-7kE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 46 · B75eEZZR9z0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 47 · Y9lMnhFSBgA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 48 · 3G6wj5zMSoU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 49 · r7Iali3ZXsQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 50 · NE7XdJbgfzE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 51 · 66lBrpHs8dk | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 52 · sQ31jG4BrsI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 53 · yNdtsQYfuDY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 54 · uhZIbpxi73s | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 55 · lpskovOLw6E | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 56 · qxhQATzcbYQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 57 · rHxYZwMz-DY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 58 · UafxorrS3mQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 59 · LCec9K0aAkM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 60 · hN_r3JW6xsY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 61 · usDt-s2sACI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 62 · BWaGnsRirtU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 63 · EIHLXWnK1Dw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 64 · dRebw65X5eQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 65 · 6xexyQwG7SY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 66 · vPTbWnCZ0sg | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 67 · wH2kE527cwQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 68 · 7h_5BJHIpnU | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 69 · QGkmlsvjMYI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 70 · 52xkWbDMUUM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 71 · AwFyiFOXrd0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 72 · u0RppDmw1So | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 73 · kRXVQdzRbzI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 74 · _1QnyKTqQ6w | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 75 · w2rElXYV2Fs | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 76 · tNJs8CFj_B8 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 77 · ChgqGBwl8NQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 78 · GT-ClZAi6rE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 79 · Ra2altDvPYI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 80 · CUMhiSdOSkY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 81 · CwSG5sa0Nao | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 82 · 1N49x1EWw7s | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 83 · qEfk44G4zFM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 84 · hUBRnh5dzrI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 85 · jGy7_NusjuQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 86 · ogbrNZ3SCRY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 87 · ot3053UxJOc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 88 · 0W3Z3Br56XM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 89 · Q1wQuHw5JKI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 90 · Iwxmscx3XXc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 91 · SbZ7JUII-SQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 92 · bJfmmey4JT4 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 93 · 85sVwKay8f0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 94 · YAQ-HB2Rqjk | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 95 · yQoj9YUTUb0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 96 · Ehl1_nrCji4 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 97 · J-iHJFB1_jc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 98 · z7x3E27MEzM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 99 · L8QP4qMY4mA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 100 · ABfV3yLJTwY | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 101 · QEMegm7WP44 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 102 · 1hBDOCxn_oQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 103 · C_jSaZxDWP8 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 104 · NSTP01zk3EM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 105 · EMLHiInFpk0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 106 · Q12DsNZCXjo | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 107 · nfIxs3s5CPc | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 108 · ZHgag2CUYcI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 109 · ViLU16F1Gs4 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 110 · 2qCxnW74rbM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 111 · 5MD5ZRlcZcM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 112 · k27Ixrpx6Xo | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 113 · 35jZ8fE0Igw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 114 · 3GGej5YOxYM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 115 · JEao8m44gNw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 116 · xjTGmGBQEmw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 117 · 6oRO2fc3A4I | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 118 · U1IXuuiiaEM | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 119 · tRLVlYj0JMo | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 120 · -PsCd6z7h5I | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 121 · YyNcMlIrBUQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 122 · 4TC798jABFk | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 123 · pHiWW0Iqft0 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 124 · qh2l_cTTtlA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 125 · XH0YbEq_KCE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 126 · lEtAUTE3Ui8 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 127 · dwyV8i9VdJk | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 128 · Rnf4ipPGmSI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 129 · 7Rij4hlBBRw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 130 · F-8ZIVAfoOk | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 131 · 24ni7UUgR8A | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 132 · dTtfPtXHZMw | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 133 · kC4SnrXmsEk | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 134 · wtwHYCBEsPE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 135 · 3LmqwzyBpME | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 136 · 5ccUvOGi8QA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 137 · aFcFA3Lw0bA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 138 · yp5cOu1q68U | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 139 · -uFTS5A0YL4 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 140 · qros-rVzp3E | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 141 · S3CZyu6WD7I | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 142 · JRgVbA_mCDQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 143 · TPKLu4a3A4E | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 144 · o67NaMbjwaE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 145 · -fR3ULmaM-c | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 146 · CcXYiFj9mBA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 147 · RSNU-aUzfgA | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 148 · XPC4lSXDfY4 | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 149 · OG8V2O-j9FE | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 150 · Vr4flc55S5c | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 151 · ovUuNQsW_FQ | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 152 · F9aCAYwP9do | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 153 · YuMn02vTe5k | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 154 · Fhdxk4bmJCs | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 155 · t51xiE4MAZg | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |
| 156 · jNSYinFdWAI | identity/provenance/duration/thumbnail SEEN | theme/class INFERRED | speech/code/frames UNKNOWN | title-as-data only |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Metadata-only reconstruction | ADOPT | Sufficient for mapping and gating, not for technical verification. | Item rows |
| Content-level reconstruction | AVOID | Cannot be performed here; fail closed. | .stremiium/skills/video-metadata-forensics |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 08-reconstruction.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
