# Dossier 19 — Contradiction Registrar

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Register contradictions between sources and keep both sides visible; queue cross-council conflicts to SC. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 19-contradictions.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-19 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

conflicts between sources · never harmonised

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
- Seven contradictions registered from packet, skills and generated dossiers (SEEN source fields; INFERRED interpretation).

### Recovered Graph (Synthesised)
- Each contradiction names both sides, the citation and the handling decision; none is silently resolved.

### Limitations
- No arbitration decision has been issued by SC; items remain open.
- Cross-council conflict routing: SC arbitration inside 24 h (R3) if a captain disputes a handling decision.

### Unknowns
- Whether a contradiction is a genuine data error or an intentional scope choice unknown. Resolution: query the packet producer.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 2 · YkT4V0eDtdg | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 3 · 8i95orzUrY0 | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 4 · s_Ztu6c-IGQ | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 5 · jle327dpdpw | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 6 · HQadhDsQKgY | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 7 · EyfbvY3gmbU | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 8 · cEHTxmpAgjA | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 9 · B9A9X6XMXOI | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 10 · 1lJLqtlhZOs | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 11 · DwFVhFdD2fs | C-06 semantic overlap | AI-FOUNDATION | ADAPT | registered globally below |
| 12 · r30lMqmU-S0 | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 13 · Vg0QJC_7eLE | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 14 · RbpHr0S8njA | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 15 · U53akDzK4xs | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 16 · sq_tvsS0lrU | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 17 · tguRVaZgRkA | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 18 · 3NssI_z1Kfc | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 19 · MEVh613o_kw | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 20 · RfxnD00xxwo | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 21 · hSRN_6Zu7as | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 22 · MTFKSAfyGIo | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 23 · RF5e_CFW84s | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 24 · wpv506KgCWE | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 25 · 9FrHzqg7Obg | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 26 · F7prNcK24n8 | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 27 · e9C4pYNZ24M | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 28 · h7NdVAdm1vQ | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 29 · UaMpYKF7V5M | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 30 · q-4zKTR9m3g | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 31 · WWWPmw5TXFM | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 32 · R09bJ5NJCbA | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 33 · _QE_g1LRFvM | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 34 · 4CmZNxAw6Xg | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 35 · XTQOdssu_EM | C-05 numbering gap possible | AI-ATTACK-TITLED | BEAT | registered globally below |
| 36 · 2JzyLOmQRDQ | C-05 numbering gap possible | AI-DEFENSIVE | ADOPT | registered globally below |
| 37 · 75u8t08XqQ4 | C-05 numbering gap possible | AI-ATTACK-TITLED | BEAT | registered globally below |
| 38 · Wy4f5gKwJ9Q | C-05 numbering gap possible | AI-ATTACK-TITLED | BEAT | registered globally below |
| 39 · jKDMx-Kb6Sg | C-05 numbering gap possible | AI-DEFENSIVE | ADOPT | registered globally below |
| 40 · 0l5y-JM88EU | C-05 numbering gap possible | AI-ATTACK-TITLED | BEAT | registered globally below |
| 41 · 2SVKT-3w5RU | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 42 · 9iSN9d-Vxsc | C-05 numbering gap possible | AI-DEFENSIVE | ADOPT | registered globally below |
| 43 · D4c7I9QzHMo | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 44 · Sg518HpmnOQ | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 45 · sl-yVm8-7kE | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 46 · B75eEZZR9z0 | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 47 · Y9lMnhFSBgA | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 48 · 3G6wj5zMSoU | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 49 · r7Iali3ZXsQ | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 50 · NE7XdJbgfzE | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 51 · 66lBrpHs8dk | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 52 · sQ31jG4BrsI | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 53 · yNdtsQYfuDY | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 54 · uhZIbpxi73s | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 55 · lpskovOLw6E | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 56 · qxhQATzcbYQ | C-05 numbering gap possible | AI-FOUNDATION | ADAPT | registered globally below |
| 57 · rHxYZwMz-DY | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 58 · UafxorrS3mQ | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 59 · LCec9K0aAkM | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 60 · hN_r3JW6xsY | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 61 · usDt-s2sACI | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 62 · BWaGnsRirtU | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 63 · EIHLXWnK1Dw | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 64 · dRebw65X5eQ | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 65 · 6xexyQwG7SY | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 66 · vPTbWnCZ0sg | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 67 · wH2kE527cwQ | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 68 · 7h_5BJHIpnU | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 69 · QGkmlsvjMYI | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 70 · 52xkWbDMUUM | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 71 · AwFyiFOXrd0 | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 72 · u0RppDmw1So | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 73 · kRXVQdzRbzI | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 74 · _1QnyKTqQ6w | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 75 · w2rElXYV2Fs | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 76 · tNJs8CFj_B8 | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 77 · ChgqGBwl8NQ | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 78 · GT-ClZAi6rE | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 79 · Ra2altDvPYI | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 80 · CUMhiSdOSkY | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 81 · CwSG5sa0Nao | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 82 · 1N49x1EWw7s | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 83 · qEfk44G4zFM | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 84 · hUBRnh5dzrI | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 85 · jGy7_NusjuQ | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 86 · ogbrNZ3SCRY | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 87 · ot3053UxJOc | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 88 · 0W3Z3Br56XM | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 89 · Q1wQuHw5JKI | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 90 · Iwxmscx3XXc | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 91 · SbZ7JUII-SQ | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 92 · bJfmmey4JT4 | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 93 · 85sVwKay8f0 | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 94 · YAQ-HB2Rqjk | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 95 · yQoj9YUTUb0 | no link-specific contradiction | CAREER-COMMUNITY | AVOID | registered globally below |
| 96 · Ehl1_nrCji4 | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 97 · J-iHJFB1_jc | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 98 · z7x3E27MEzM | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 99 · L8QP4qMY4mA | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 100 · ABfV3yLJTwY | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 101 · QEMegm7WP44 | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 102 · 1hBDOCxn_oQ | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 103 · C_jSaZxDWP8 | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 104 · NSTP01zk3EM | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 105 · EMLHiInFpk0 | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 106 · Q12DsNZCXjo | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 107 · nfIxs3s5CPc | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 108 · ZHgag2CUYcI | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 109 · ViLU16F1Gs4 | no link-specific contradiction | AI-ATTACK-TITLED | BEAT | registered globally below |
| 110 · 2qCxnW74rbM | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 111 · 5MD5ZRlcZcM | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 112 · k27Ixrpx6Xo | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 113 · 35jZ8fE0Igw | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 114 · 3GGej5YOxYM | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 115 · JEao8m44gNw | no link-specific contradiction | CAREER-COMMUNITY | AVOID | registered globally below |
| 116 · xjTGmGBQEmw | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 117 · 6oRO2fc3A4I | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 118 · U1IXuuiiaEM | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 119 · tRLVlYj0JMo | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 120 · -PsCd6z7h5I | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 121 · YyNcMlIrBUQ | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 122 · 4TC798jABFk | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 123 · pHiWW0Iqft0 | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 124 · qh2l_cTTtlA | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 125 · XH0YbEq_KCE | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 126 · lEtAUTE3Ui8 | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 127 · dwyV8i9VdJk | no link-specific contradiction | TRAD-OFFENSIVE-TITLE | AVOID | registered globally below |
| 128 · Rnf4ipPGmSI | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 129 · 7Rij4hlBBRw | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 130 · F-8ZIVAfoOk | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 131 · 24ni7UUgR8A | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 132 · dTtfPtXHZMw | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 133 · kC4SnrXmsEk | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 134 · wtwHYCBEsPE | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 135 · 3LmqwzyBpME | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 136 · 5ccUvOGi8QA | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 137 · aFcFA3Lw0bA | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 138 · yp5cOu1q68U | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 139 · -uFTS5A0YL4 | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 140 · qros-rVzp3E | no link-specific contradiction | GENERAL-TRADecraft | AVOID | registered globally below |
| 141 · S3CZyu6WD7I | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 142 · JRgVbA_mCDQ | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 143 · TPKLu4a3A4E | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 144 · o67NaMbjwaE | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 145 · -fR3ULmaM-c | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 146 · CcXYiFj9mBA | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 147 · RSNU-aUzfgA | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 148 · XPC4lSXDfY4 | no link-specific contradiction | AI-FOUNDATION | ADAPT | registered globally below |
| 149 · OG8V2O-j9FE | no link-specific contradiction | AI-DEFENSIVE | ADOPT | registered globally below |
| 150 · Vr4flc55S5c | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 151 · ovUuNQsW_FQ | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 152 · F9aCAYwP9do | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 153 · YuMn02vTe5k | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 154 · Fhdxk4bmJCs | no link-specific contradiction | INFRA-TOOLING | ADAPT | registered globally below |
| 155 · t51xiE4MAZg | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |
| 156 · jNSYinFdWAI | no link-specific contradiction | BLUE-DEFENSIVE | ADOPT | registered globally below |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Category-scope tension | BEAT | Treat breadth as threat-surface input, not as licence to author procedures. | C-02/C-07 |
| Count/provenance mismatches | ADAPT | Physical rows authoritative; discrepancies queued. | C-01/C-03 |


## Contradiction register

| ID | Contradiction | Sources (both sides retained) | Handling (not harmonisation) | Filter |
| --- | --- | --- | --- | --- |
| C-01 | Playlist advertisedCount=0 vs extractedCount>0 (all six playlists) | docs/research/playlists/ai-security-redteam.json playlists[*] | Physical video rows are authoritative; advertised discrepancy recorded, not harmonised. | ADAPT |
| C-02 | Category name "AI Security & Red Teaming" vs playlists 4–5 dominated by traditional pentest titles | docs/research/playlists/ai-security-redteam.json category/focus vs playlists[3..4] | Both statements retained; corpus is broader than the category label. | ADAPT |
| C-03 | Playlist-level channel="" vs populated video-level channel on every row | docs/research/playlists/ai-security-redteam.json playlists[*].channel vs videos[*].channel | Use video-level channel for provenance; record the blank at playlist level. | ADAPT |
| C-04 | Skill states thumbnails are SEEN artefacts vs visual motif not inspected in this loop | .stremiium/skills/video-metadata-forensics vs 05-thumbnail-evidence.md | Artefact presence is SEEN; motif is UNKNOWN until the JPEG is opened. | ADAPT |
| C-05 | Academy lessons numbered to 30 vs only 23 lessons harvested | docs/research/playlists/ai-security-redteam.json playlists[2] | Gaps recorded; no assumption that missing lessons exist or were watched. | ADAPT |
| C-06 | Full-course item (1:17:26) vs Episodes 1–10 as separate items | docs/research/playlists/ai-security-redteam.json playlists[0] | Semantic overlap recorded as duplication signal; both rows retained. | ADAPT |
| C-07 | Category focus "defensive guardrails/disclosure" vs many offensive-titled links | docs/research/playlists/ai-security-redteam.json focus vs item rows | Offensive titles retained as threat data; proposals remain defensive-only under C12. | BEAT |


Queue for SC arbitration (R3, 24 h) and `crd-research-ops`: C-01, C-02, C-03, C-05, C-06, C-07.
## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 19-contradictions.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
