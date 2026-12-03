# Dossier 15 — Evidence Registrar

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Certify that the machine-readable ledger has one entry per link and uses classes and citations consistently. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 15-evidence-ledger.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-15 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

ledger schema validity · class discipline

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
- evidence-ledger.json contains 156 entries for 156 links.
- Claims by class: {"SEEN":936,"INFERRED":312,"LIMITATION":156,"UNKNOWN":312}.

### Recovered Graph (Synthesised)
- Each entry carries a six-field record, four buckets, graded claims, strategic filter, gate outcome and named UNKNOWN resolution.

### Limitations
- Ledger validity is structural; it does not upgrade an UNKNOWN claim to SEEN.

### Unknowns
- No external validation service was run against the ledger; validation is by the generator and AAA pass.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| EV-001 | DabrWAKNQZc | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-002 | YkT4V0eDtdg | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-003 | 8i95orzUrY0 | 11 claims | 4 grades present | BEAT | schema valid |
| EV-004 | s_Ztu6c-IGQ | 11 claims | 4 grades present | BEAT | schema valid |
| EV-005 | jle327dpdpw | 11 claims | 4 grades present | BEAT | schema valid |
| EV-006 | HQadhDsQKgY | 11 claims | 4 grades present | BEAT | schema valid |
| EV-007 | EyfbvY3gmbU | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-008 | cEHTxmpAgjA | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-009 | B9A9X6XMXOI | 11 claims | 4 grades present | BEAT | schema valid |
| EV-010 | 1lJLqtlhZOs | 11 claims | 4 grades present | BEAT | schema valid |
| EV-011 | DwFVhFdD2fs | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-012 | r30lMqmU-S0 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-013 | Vg0QJC_7eLE | 11 claims | 4 grades present | BEAT | schema valid |
| EV-014 | RbpHr0S8njA | 11 claims | 4 grades present | BEAT | schema valid |
| EV-015 | U53akDzK4xs | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-016 | sq_tvsS0lrU | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-017 | tguRVaZgRkA | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-018 | 3NssI_z1Kfc | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-019 | MEVh613o_kw | 11 claims | 4 grades present | BEAT | schema valid |
| EV-020 | RfxnD00xxwo | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-021 | hSRN_6Zu7as | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-022 | MTFKSAfyGIo | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-023 | RF5e_CFW84s | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-024 | wpv506KgCWE | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-025 | 9FrHzqg7Obg | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-026 | F7prNcK24n8 | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-027 | e9C4pYNZ24M | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-028 | h7NdVAdm1vQ | 11 claims | 4 grades present | BEAT | schema valid |
| EV-029 | UaMpYKF7V5M | 11 claims | 4 grades present | BEAT | schema valid |
| EV-030 | q-4zKTR9m3g | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-031 | WWWPmw5TXFM | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-032 | R09bJ5NJCbA | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-033 | _QE_g1LRFvM | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-034 | 4CmZNxAw6Xg | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-035 | XTQOdssu_EM | 11 claims | 4 grades present | BEAT | schema valid |
| EV-036 | 2JzyLOmQRDQ | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-037 | 75u8t08XqQ4 | 11 claims | 4 grades present | BEAT | schema valid |
| EV-038 | Wy4f5gKwJ9Q | 11 claims | 4 grades present | BEAT | schema valid |
| EV-039 | jKDMx-Kb6Sg | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-040 | 0l5y-JM88EU | 11 claims | 4 grades present | BEAT | schema valid |
| EV-041 | 2SVKT-3w5RU | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-042 | 9iSN9d-Vxsc | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-043 | D4c7I9QzHMo | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-044 | Sg518HpmnOQ | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-045 | sl-yVm8-7kE | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-046 | B75eEZZR9z0 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-047 | Y9lMnhFSBgA | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-048 | 3G6wj5zMSoU | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-049 | r7Iali3ZXsQ | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-050 | NE7XdJbgfzE | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-051 | 66lBrpHs8dk | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-052 | sQ31jG4BrsI | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-053 | yNdtsQYfuDY | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-054 | uhZIbpxi73s | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-055 | lpskovOLw6E | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-056 | qxhQATzcbYQ | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-057 | rHxYZwMz-DY | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-058 | UafxorrS3mQ | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-059 | LCec9K0aAkM | 11 claims | 4 grades present | AVOID | schema valid |
| EV-060 | hN_r3JW6xsY | 11 claims | 4 grades present | AVOID | schema valid |
| EV-061 | usDt-s2sACI | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-062 | BWaGnsRirtU | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-063 | EIHLXWnK1Dw | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-064 | dRebw65X5eQ | 11 claims | 4 grades present | BEAT | schema valid |
| EV-065 | 6xexyQwG7SY | 11 claims | 4 grades present | BEAT | schema valid |
| EV-066 | vPTbWnCZ0sg | 11 claims | 4 grades present | BEAT | schema valid |
| EV-067 | wH2kE527cwQ | 11 claims | 4 grades present | BEAT | schema valid |
| EV-068 | 7h_5BJHIpnU | 11 claims | 4 grades present | BEAT | schema valid |
| EV-069 | QGkmlsvjMYI | 11 claims | 4 grades present | BEAT | schema valid |
| EV-070 | 52xkWbDMUUM | 11 claims | 4 grades present | AVOID | schema valid |
| EV-071 | AwFyiFOXrd0 | 11 claims | 4 grades present | AVOID | schema valid |
| EV-072 | u0RppDmw1So | 11 claims | 4 grades present | AVOID | schema valid |
| EV-073 | kRXVQdzRbzI | 11 claims | 4 grades present | AVOID | schema valid |
| EV-074 | _1QnyKTqQ6w | 11 claims | 4 grades present | BEAT | schema valid |
| EV-075 | w2rElXYV2Fs | 11 claims | 4 grades present | BEAT | schema valid |
| EV-076 | tNJs8CFj_B8 | 11 claims | 4 grades present | BEAT | schema valid |
| EV-077 | ChgqGBwl8NQ | 11 claims | 4 grades present | AVOID | schema valid |
| EV-078 | GT-ClZAi6rE | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-079 | Ra2altDvPYI | 11 claims | 4 grades present | AVOID | schema valid |
| EV-080 | CUMhiSdOSkY | 11 claims | 4 grades present | AVOID | schema valid |
| EV-081 | CwSG5sa0Nao | 11 claims | 4 grades present | AVOID | schema valid |
| EV-082 | 1N49x1EWw7s | 11 claims | 4 grades present | AVOID | schema valid |
| EV-083 | qEfk44G4zFM | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-084 | hUBRnh5dzrI | 11 claims | 4 grades present | BEAT | schema valid |
| EV-085 | jGy7_NusjuQ | 11 claims | 4 grades present | AVOID | schema valid |
| EV-086 | ogbrNZ3SCRY | 11 claims | 4 grades present | AVOID | schema valid |
| EV-087 | ot3053UxJOc | 11 claims | 4 grades present | AVOID | schema valid |
| EV-088 | 0W3Z3Br56XM | 11 claims | 4 grades present | AVOID | schema valid |
| EV-089 | Q1wQuHw5JKI | 11 claims | 4 grades present | BEAT | schema valid |
| EV-090 | Iwxmscx3XXc | 11 claims | 4 grades present | AVOID | schema valid |
| EV-091 | SbZ7JUII-SQ | 11 claims | 4 grades present | AVOID | schema valid |
| EV-092 | bJfmmey4JT4 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-093 | 85sVwKay8f0 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-094 | YAQ-HB2Rqjk | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-095 | yQoj9YUTUb0 | 11 claims | 4 grades present | AVOID | schema valid |
| EV-096 | Ehl1_nrCji4 | 11 claims | 4 grades present | BEAT | schema valid |
| EV-097 | J-iHJFB1_jc | 11 claims | 4 grades present | AVOID | schema valid |
| EV-098 | z7x3E27MEzM | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-099 | L8QP4qMY4mA | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-100 | ABfV3yLJTwY | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-101 | QEMegm7WP44 | 11 claims | 4 grades present | AVOID | schema valid |
| EV-102 | 1hBDOCxn_oQ | 11 claims | 4 grades present | AVOID | schema valid |
| EV-103 | C_jSaZxDWP8 | 11 claims | 4 grades present | AVOID | schema valid |
| EV-104 | NSTP01zk3EM | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-105 | EMLHiInFpk0 | 11 claims | 4 grades present | BEAT | schema valid |
| EV-106 | Q12DsNZCXjo | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-107 | nfIxs3s5CPc | 11 claims | 4 grades present | AVOID | schema valid |
| EV-108 | ZHgag2CUYcI | 11 claims | 4 grades present | AVOID | schema valid |
| EV-109 | ViLU16F1Gs4 | 11 claims | 4 grades present | BEAT | schema valid |
| EV-110 | 2qCxnW74rbM | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-111 | 5MD5ZRlcZcM | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-112 | k27Ixrpx6Xo | 11 claims | 4 grades present | AVOID | schema valid |
| EV-113 | 35jZ8fE0Igw | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-114 | 3GGej5YOxYM | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-115 | JEao8m44gNw | 11 claims | 4 grades present | AVOID | schema valid |
| EV-116 | xjTGmGBQEmw | 11 claims | 4 grades present | AVOID | schema valid |
| EV-117 | 6oRO2fc3A4I | 11 claims | 4 grades present | AVOID | schema valid |
| EV-118 | U1IXuuiiaEM | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-119 | tRLVlYj0JMo | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-120 | -PsCd6z7h5I | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-121 | YyNcMlIrBUQ | 11 claims | 4 grades present | AVOID | schema valid |
| EV-122 | 4TC798jABFk | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-123 | pHiWW0Iqft0 | 11 claims | 4 grades present | AVOID | schema valid |
| EV-124 | qh2l_cTTtlA | 11 claims | 4 grades present | AVOID | schema valid |
| EV-125 | XH0YbEq_KCE | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-126 | lEtAUTE3Ui8 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-127 | dwyV8i9VdJk | 11 claims | 4 grades present | AVOID | schema valid |
| EV-128 | Rnf4ipPGmSI | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-129 | 7Rij4hlBBRw | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-130 | F-8ZIVAfoOk | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-131 | 24ni7UUgR8A | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-132 | dTtfPtXHZMw | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-133 | kC4SnrXmsEk | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-134 | wtwHYCBEsPE | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-135 | 3LmqwzyBpME | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-136 | 5ccUvOGi8QA | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-137 | aFcFA3Lw0bA | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-138 | yp5cOu1q68U | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-139 | -uFTS5A0YL4 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-140 | qros-rVzp3E | 11 claims | 4 grades present | AVOID | schema valid |
| EV-141 | S3CZyu6WD7I | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-142 | JRgVbA_mCDQ | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-143 | TPKLu4a3A4E | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-144 | o67NaMbjwaE | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-145 | -fR3ULmaM-c | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-146 | CcXYiFj9mBA | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-147 | RSNU-aUzfgA | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-148 | XPC4lSXDfY4 | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-149 | OG8V2O-j9FE | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-150 | Vr4flc55S5c | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-151 | ovUuNQsW_FQ | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-152 | F9aCAYwP9do | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-153 | YuMn02vTe5k | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-154 | Fhdxk4bmJCs | 11 claims | 4 grades present | ADAPT | schema valid |
| EV-155 | t51xiE4MAZg | 11 claims | 4 grades present | ADOPT | schema valid |
| EV-156 | jNSYinFdWAI | 11 claims | 4 grades present | ADOPT | schema valid |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| One-entry-per-link ledger | ADOPT | Canonical evidence register. | evidence-ledger.json |
| UNKNOWN discipline | ADOPT | Every content UNKNOWN has a named resolution step. | entries[*].videoContent |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 15-evidence-ledger.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
