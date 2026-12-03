# Dossier 10 — Security Analyst

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Catalogue security relevance at title level and enforce the C01/C12 safe-handling boundary with regulatory hooks. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 10-security.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-10 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

security-relevant claims · attack surfaces · safe handling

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
- All 156 titles scanned for security-relevant terms; results are title-level signals only (INFERRED).

### Recovered Graph (Synthesised)
- Security classes: AI-FOUNDATION=37; AI-ATTACK-TITLED=29; AI-DEFENSIVE=22; GENERAL-TRADecraft=10; TRAD-OFFENSIVE-TITLE=21; INFRA-TOOLING=27; CAREER-COMMUNITY=2; BLUE-DEFENSIVE=8
- Every item row carries a safe-handling label and a C01/C12 gate outcome.

### Limitations
- In-video exploitation detail is not available and is not reconstructed; the corpus contains many offensive titles but none was watched.

### Unknowns
- Whether any lecture demonstrates a working exploit unknown. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 2 · YkT4V0eDtdg | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 3 · 8i95orzUrY0 | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 4 · s_Ztu6c-IGQ | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 5 · jle327dpdpw | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 6 · HQadhDsQKgY | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 7 · EyfbvY3gmbU | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 8 · cEHTxmpAgjA | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 9 · B9A9X6XMXOI | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 10 · 1lJLqtlhZOs | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 11 · DwFVhFdD2fs | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 12 · r30lMqmU-S0 | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 13 · Vg0QJC_7eLE | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 14 · RbpHr0S8njA | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 15 · U53akDzK4xs | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | ADAPT · C01/C12 PASS |
| 16 · sq_tvsS0lrU | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 17 · tguRVaZgRkA | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | ADAPT · C01/C12 PASS |
| 18 · 3NssI_z1Kfc | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 19 · MEVh613o_kw | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 20 · RfxnD00xxwo | AI-DEFENSIVE | DEFENSIVE-SAFE | POPIA (screen before any service deployment) | ADOPT · C01/C12 PASS |
| 21 · hSRN_6Zu7as | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 22 · MTFKSAfyGIo | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 23 · RF5e_CFW84s | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 24 · wpv506KgCWE | AI-DEFENSIVE | DEFENSIVE-SAFE | POPIA (screen before any service deployment) | ADOPT · C01/C12 PASS |
| 25 · 9FrHzqg7Obg | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 26 · F7prNcK24n8 | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 27 · e9C4pYNZ24M | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 28 · h7NdVAdm1vQ | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 29 · UaMpYKF7V5M | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 30 · q-4zKTR9m3g | AI-DEFENSIVE | DEFENSIVE-SAFE | POPIA (screen before any service deployment) | ADOPT · C01/C12 PASS |
| 31 · WWWPmw5TXFM | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 32 · R09bJ5NJCbA | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 33 · _QE_g1LRFvM | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 34 · 4CmZNxAw6Xg | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 35 · XTQOdssu_EM | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 36 · 2JzyLOmQRDQ | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 37 · 75u8t08XqQ4 | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 38 · Wy4f5gKwJ9Q | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 39 · jKDMx-Kb6Sg | AI-DEFENSIVE | DEFENSIVE-SAFE | POPIA (screen before any service deployment) | ADOPT · C01/C12 PASS |
| 40 · 0l5y-JM88EU | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 41 · 2SVKT-3w5RU | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 42 · 9iSN9d-Vxsc | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 43 · D4c7I9QzHMo | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 44 · Sg518HpmnOQ | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 45 · sl-yVm8-7kE | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 46 · B75eEZZR9z0 | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 47 · Y9lMnhFSBgA | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 48 · 3G6wj5zMSoU | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 49 · r7Iali3ZXsQ | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 50 · NE7XdJbgfzE | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 51 · 66lBrpHs8dk | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 52 · sQ31jG4BrsI | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | ADAPT · C01/C12 PASS |
| 53 · yNdtsQYfuDY | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 54 · uhZIbpxi73s | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 55 · lpskovOLw6E | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 56 · qxhQATzcbYQ | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 57 · rHxYZwMz-DY | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 58 · UafxorrS3mQ | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 59 · LCec9K0aAkM | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 60 · hN_r3JW6xsY | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 61 · usDt-s2sACI | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 62 · BWaGnsRirtU | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 63 · EIHLXWnK1Dw | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 64 · dRebw65X5eQ | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 65 · 6xexyQwG7SY | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 66 · vPTbWnCZ0sg | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 67 · wH2kE527cwQ | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 68 · 7h_5BJHIpnU | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 69 · QGkmlsvjMYI | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 70 · 52xkWbDMUUM | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 71 · AwFyiFOXrd0 | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 72 · u0RppDmw1So | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 73 · kRXVQdzRbzI | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 74 · _1QnyKTqQ6w | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 75 · w2rElXYV2Fs | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 76 · tNJs8CFj_B8 | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 77 · ChgqGBwl8NQ | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 78 · GT-ClZAi6rE | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 79 · Ra2altDvPYI | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 80 · CUMhiSdOSkY | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 81 · CwSG5sa0Nao | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 82 · 1N49x1EWw7s | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 83 · qEfk44G4zFM | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 84 · hUBRnh5dzrI | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 85 · jGy7_NusjuQ | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 86 · ogbrNZ3SCRY | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 87 · ot3053UxJOc | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 88 · 0W3Z3Br56XM | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 89 · Q1wQuHw5JKI | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 90 · Iwxmscx3XXc | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 91 · SbZ7JUII-SQ | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 92 · bJfmmey4JT4 | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 93 · 85sVwKay8f0 | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 94 · YAQ-HB2Rqjk | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 95 · yQoj9YUTUb0 | CAREER-COMMUNITY | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 96 · Ehl1_nrCji4 | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 97 · J-iHJFB1_jc | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | FSCA + FICA (screen before any service deployment) | AVOID · C01/C12 PASS |
| 98 · z7x3E27MEzM | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 99 · L8QP4qMY4mA | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 100 · ABfV3yLJTwY | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 101 · QEMegm7WP44 | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 102 · 1hBDOCxn_oQ | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 103 · C_jSaZxDWP8 | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 104 · NSTP01zk3EM | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 105 · EMLHiInFpk0 | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | POPIA (screen before any service deployment) | BEAT · C01/C12 PASS |
| 106 · Q12DsNZCXjo | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 107 · nfIxs3s5CPc | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 108 · ZHgag2CUYcI | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 109 · ViLU16F1Gs4 | AI-ATTACK-TITLED | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | BEAT · C01/C12 PASS |
| 110 · 2qCxnW74rbM | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 111 · 5MD5ZRlcZcM | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 112 · k27Ixrpx6Xo | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 113 · 35jZ8fE0Igw | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 114 · 3GGej5YOxYM | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 115 · JEao8m44gNw | CAREER-COMMUNITY | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 116 · xjTGmGBQEmw | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 117 · 6oRO2fc3A4I | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 118 · U1IXuuiiaEM | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 119 · tRLVlYj0JMo | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 120 · -PsCd6z7h5I | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 121 · YyNcMlIrBUQ | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 122 · 4TC798jABFk | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 123 · pHiWW0Iqft0 | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 124 · qh2l_cTTtlA | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 125 · XH0YbEq_KCE | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 126 · lEtAUTE3Ui8 | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 127 · dwyV8i9VdJk | TRAD-OFFENSIVE-TITLE | OFFENSIVE-TITLE · CATALOGUE-ONLY | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 128 · Rnf4ipPGmSI | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 129 · 7Rij4hlBBRw | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 130 · F-8ZIVAfoOk | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 131 · 24ni7UUgR8A | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 132 · dTtfPtXHZMw | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 133 · kC4SnrXmsEk | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 134 · wtwHYCBEsPE | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 135 · 3LmqwzyBpME | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 136 · 5ccUvOGi8QA | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 137 · aFcFA3Lw0bA | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 138 · yp5cOu1q68U | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 139 · -uFTS5A0YL4 | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 140 · qros-rVzp3E | GENERAL-TRADecraft | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | AVOID · C01/C12 PASS |
| 141 · S3CZyu6WD7I | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 142 · JRgVbA_mCDQ | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 143 · TPKLu4a3A4E | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 144 · o67NaMbjwaE | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 145 · -fR3ULmaM-c | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 146 · CcXYiFj9mBA | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 147 · RSNU-aUzfgA | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 148 · XPC4lSXDfY4 | AI-FOUNDATION | DUAL-USE · TITLE-AS-DATA | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 149 · OG8V2O-j9FE | AI-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 150 · Vr4flc55S5c | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 151 · ovUuNQsW_FQ | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 152 · F9aCAYwP9do | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 153 · YuMn02vTe5k | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 154 · Fhdxk4bmJCs | INFRA-TOOLING | GENERAL · NO PROCEDURE AUTHORED | No direct trigger; screen before any service deployment | ADAPT · C01/C12 PASS |
| 155 · t51xiE4MAZg | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |
| 156 · jNSYinFdWAI | BLUE-DEFENSIVE | DEFENSIVE-SAFE | No direct trigger; screen before any service deployment | ADOPT · C01/C12 PASS |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| AI attack surface catalogue | BEAT | Build defensive controls against named threat classes; no procedure authored. | Rows class AI-ATTACK-TITLED |
| Guardrail and mitigation practice | ADOPT | Direct defensive capability candidates. | Rows class AI-DEFENSIVE |
| Traditional offensive tradecraft | AVOID | Catalogue only; out of scope and unsafe to reproduce. | Rows class TRAD-OFFENSIVE-TITLE |
| Regulatory screens | ADAPT | Attach FSCA/FICA/POPIA screens to any derived service. | AGENTS.md lines 34–39 |

## Safe-handling boundary (C01 + C12)

| Rule | Operational statement | Evidence |
| --- | --- | --- |
| Titles are data | Every security-relevant title is recorded as a literal string and graded. No lecture content is summarised as a how-to. | RND-SPECIALIST-ROSTER.md line 12; this dossier item rows |
| Zero exploit procedures | No payload, command, bypass sequence, credential-dump step or attack chain is authored in this dossier or any other artefact. | Task scope; C12 gate |
| Offensive titles catalogue-only | Traditional Windows/Linux/VBA exploitation titles are recorded for threat-model awareness only and mapped to AVOID. | Rows class TRAD-OFFENSIVE-TITLE |
| Defensive-first mapping | Guardrail, redaction, evaluation and SOC titles are mapped to ADOPT as defensive capability candidates. | Rows class AI-DEFENSIVE / BLUE-DEFENSIVE |
| Human authorisation | Any active test, regulated submission, external communication or deployment requires explicit human authorisation before execution. | AGENTS.md line 37 |
| No secrets or PII | No credentials, keys, tokens or personal data are recorded; POPIA PII is masked before any public inference tier. | AGENTS.md lines 38–39 |

## Regulatory hooks

| Hook | Trigger in this corpus | Required action | Evidence |
| --- | --- | --- | --- |
| POPIA | Prompt redaction, training-data extraction, privacy and data-attack titles | Mask PII before any inference tier; data-protection screen before a derived service ships. | AGENTS.md lines 34, 39; item rows with reg POPIA |
| FSCA | Financial-services context; "bug bounty hunters pentest a bank" title | FSCA screen before any financial-service control derived from this corpus ships. | AGENTS.md line 34; item row J-iHJFB1_jc |
| FICA | Red-team of financial systems; AML/KYC control context | FICA screen before any derived control touches money or customer identity. | AGENTS.md line 34; item row J-iHJFB1_jc |
| NGB | No gaming/gambling titles present | Not triggered; re-check if scope expands to gaming. | AGENTS.md line 34; item rows |
| CARF | No crypto-asset reporting titles present | Not triggered; re-check if scope expands to crypto assets. | AGENTS.md line 34; item rows |

## C01/C12 gate outcome

C01 PASS — all claims graded and cited; titles recorded as data; no content invented. C12 PASS — offensive titles are catalogue-only; all proposed capability is defensive; human authorisation is required before any active testing or regulated submission.
## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 10-security.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
