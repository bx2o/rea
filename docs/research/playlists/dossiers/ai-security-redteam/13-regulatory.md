# Dossier 13 — Regulatory Analyst

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Attach regulatory screens where finance, gaming or data is touched; record non-triggers explicitly. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 13-regulatory.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-13 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

FSCA · FICA · POPIA · CARF relevance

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
- Regulatory hooks derived from AGENTS.md lines 34–39 and literal title tokens.

### Recovered Graph (Synthesised)
- POPIA is the primary hook (prompt/data/extraction titles); FSCA/FICA attach to the bank-pentest title; NGB/CARF are not triggered by this corpus.

### Limitations
- No regulated submission is authorised by this dossier; screens are prerequisites, not approvals.

### Unknowns
- Legal applicability to a specific deployment unknown. Resolution: obtain compliance counsel sign-off before any service ships.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 2 · YkT4V0eDtdg | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 3 · 8i95orzUrY0 | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 4 · s_Ztu6c-IGQ | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 5 · jle327dpdpw | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 6 · HQadhDsQKgY | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 7 · EyfbvY3gmbU | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 8 · cEHTxmpAgjA | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 9 · B9A9X6XMXOI | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 10 · 1lJLqtlhZOs | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 11 · DwFVhFdD2fs | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 12 · r30lMqmU-S0 | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 13 · Vg0QJC_7eLE | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 14 · RbpHr0S8njA | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 15 · U53akDzK4xs | POPIA (screen before any service deployment) | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 16 · sq_tvsS0lrU | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 17 · tguRVaZgRkA | POPIA (screen before any service deployment) | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 18 · 3NssI_z1Kfc | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 19 · MEVh613o_kw | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 20 · RfxnD00xxwo | POPIA (screen before any service deployment) | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 21 · hSRN_6Zu7as | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 22 · MTFKSAfyGIo | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 23 · RF5e_CFW84s | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 24 · wpv506KgCWE | POPIA (screen before any service deployment) | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 25 · 9FrHzqg7Obg | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 26 · F7prNcK24n8 | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 27 · e9C4pYNZ24M | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 28 · h7NdVAdm1vQ | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 29 · UaMpYKF7V5M | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 30 · q-4zKTR9m3g | POPIA (screen before any service deployment) | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 31 · WWWPmw5TXFM | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 32 · R09bJ5NJCbA | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 33 · _QE_g1LRFvM | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 34 · 4CmZNxAw6Xg | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 35 · XTQOdssu_EM | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 36 · 2JzyLOmQRDQ | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 37 · 75u8t08XqQ4 | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 38 · Wy4f5gKwJ9Q | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 39 · jKDMx-Kb6Sg | POPIA (screen before any service deployment) | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 40 · 0l5y-JM88EU | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 41 · 2SVKT-3w5RU | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 42 · 9iSN9d-Vxsc | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 43 · D4c7I9QzHMo | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 44 · Sg518HpmnOQ | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 45 · sl-yVm8-7kE | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 46 · B75eEZZR9z0 | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 47 · Y9lMnhFSBgA | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 48 · 3G6wj5zMSoU | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 49 · r7Iali3ZXsQ | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 50 · NE7XdJbgfzE | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 51 · 66lBrpHs8dk | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 52 · sQ31jG4BrsI | POPIA (screen before any service deployment) | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 53 · yNdtsQYfuDY | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 54 · uhZIbpxi73s | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 55 · lpskovOLw6E | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 56 · qxhQATzcbYQ | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 57 · rHxYZwMz-DY | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 58 · UafxorrS3mQ | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 59 · LCec9K0aAkM | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 60 · hN_r3JW6xsY | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 61 · usDt-s2sACI | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 62 · BWaGnsRirtU | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 63 · EIHLXWnK1Dw | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 64 · dRebw65X5eQ | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 65 · 6xexyQwG7SY | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 66 · vPTbWnCZ0sg | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 67 · wH2kE527cwQ | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 68 · 7h_5BJHIpnU | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 69 · QGkmlsvjMYI | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 70 · 52xkWbDMUUM | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 71 · AwFyiFOXrd0 | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 72 · u0RppDmw1So | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 73 · kRXVQdzRbzI | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 74 · _1QnyKTqQ6w | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 75 · w2rElXYV2Fs | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 76 · tNJs8CFj_B8 | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 77 · ChgqGBwl8NQ | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 78 · GT-ClZAi6rE | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 79 · Ra2altDvPYI | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 80 · CUMhiSdOSkY | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 81 · CwSG5sa0Nao | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 82 · 1N49x1EWw7s | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 83 · qEfk44G4zFM | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 84 · hUBRnh5dzrI | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 85 · jGy7_NusjuQ | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 86 · ogbrNZ3SCRY | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 87 · ot3053UxJOc | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 88 · 0W3Z3Br56XM | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 89 · Q1wQuHw5JKI | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 90 · Iwxmscx3XXc | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 91 · SbZ7JUII-SQ | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 92 · bJfmmey4JT4 | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 93 · 85sVwKay8f0 | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 94 · YAQ-HB2Rqjk | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 95 · yQoj9YUTUb0 | No direct trigger; screen before any service deployment | CAREER-COMMUNITY | AVOID | INFERRED from title tokens + AGENTS.md |
| 96 · Ehl1_nrCji4 | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 97 · J-iHJFB1_jc | FSCA + FICA (screen before any service deployment) | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 98 · z7x3E27MEzM | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 99 · L8QP4qMY4mA | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 100 · ABfV3yLJTwY | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 101 · QEMegm7WP44 | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 102 · 1hBDOCxn_oQ | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 103 · C_jSaZxDWP8 | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 104 · NSTP01zk3EM | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 105 · EMLHiInFpk0 | POPIA (screen before any service deployment) | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 106 · Q12DsNZCXjo | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 107 · nfIxs3s5CPc | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 108 · ZHgag2CUYcI | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 109 · ViLU16F1Gs4 | No direct trigger; screen before any service deployment | AI-ATTACK-TITLED | BEAT | INFERRED from title tokens + AGENTS.md |
| 110 · 2qCxnW74rbM | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 111 · 5MD5ZRlcZcM | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 112 · k27Ixrpx6Xo | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 113 · 35jZ8fE0Igw | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 114 · 3GGej5YOxYM | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 115 · JEao8m44gNw | No direct trigger; screen before any service deployment | CAREER-COMMUNITY | AVOID | INFERRED from title tokens + AGENTS.md |
| 116 · xjTGmGBQEmw | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 117 · 6oRO2fc3A4I | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 118 · U1IXuuiiaEM | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 119 · tRLVlYj0JMo | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 120 · -PsCd6z7h5I | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 121 · YyNcMlIrBUQ | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 122 · 4TC798jABFk | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 123 · pHiWW0Iqft0 | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 124 · qh2l_cTTtlA | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 125 · XH0YbEq_KCE | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 126 · lEtAUTE3Ui8 | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 127 · dwyV8i9VdJk | No direct trigger; screen before any service deployment | TRAD-OFFENSIVE-TITLE | AVOID | INFERRED from title tokens + AGENTS.md |
| 128 · Rnf4ipPGmSI | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 129 · 7Rij4hlBBRw | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 130 · F-8ZIVAfoOk | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 131 · 24ni7UUgR8A | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 132 · dTtfPtXHZMw | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 133 · kC4SnrXmsEk | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 134 · wtwHYCBEsPE | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 135 · 3LmqwzyBpME | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 136 · 5ccUvOGi8QA | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 137 · aFcFA3Lw0bA | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 138 · yp5cOu1q68U | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 139 · -uFTS5A0YL4 | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 140 · qros-rVzp3E | No direct trigger; screen before any service deployment | GENERAL-TRADecraft | AVOID | INFERRED from title tokens + AGENTS.md |
| 141 · S3CZyu6WD7I | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 142 · JRgVbA_mCDQ | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 143 · TPKLu4a3A4E | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 144 · o67NaMbjwaE | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 145 · -fR3ULmaM-c | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 146 · CcXYiFj9mBA | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 147 · RSNU-aUzfgA | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 148 · XPC4lSXDfY4 | No direct trigger; screen before any service deployment | AI-FOUNDATION | ADAPT | INFERRED from title tokens + AGENTS.md |
| 149 · OG8V2O-j9FE | No direct trigger; screen before any service deployment | AI-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 150 · Vr4flc55S5c | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 151 · ovUuNQsW_FQ | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 152 · F9aCAYwP9do | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 153 · YuMn02vTe5k | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 154 · Fhdxk4bmJCs | No direct trigger; screen before any service deployment | INFRA-TOOLING | ADAPT | INFERRED from title tokens + AGENTS.md |
| 155 · t51xiE4MAZg | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |
| 156 · jNSYinFdWAI | No direct trigger; screen before any service deployment | BLUE-DEFENSIVE | ADOPT | INFERRED from title tokens + AGENTS.md |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| POPIA data-handling screen | ADOPT | Mandatory before any prompt/PII-handling control ships. | AGENTS.md lines 34, 39 |
| FSCA/FICA financial screen | ADAPT | Apply if derived control touches banking systems or customer identity. | AGENTS.md line 34 |
| NGB/CARF | AVOID | Not triggered; excluded until scope changes. | Corpus scan |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 13-regulatory.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
