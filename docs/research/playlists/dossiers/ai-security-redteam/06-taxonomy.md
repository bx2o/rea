# Dossier 06 — Category Taxonomy

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Assign one sub-theme per link and measure fit against the declared focus of the category. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 06-taxonomy.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-06 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

category fit · sub-theme · overlap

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
- Category focus from packet: "prompt injection, agent security, model abuse, guardrails, disclosure".

### Recovered Graph (Synthesised)
- Twelve sub-themes derived from title keywords; each link assigned one primary theme (INFERRED).
- Material overlap exists between the category name (AI security & red teaming) and traditional pentest/blue-team playlists; recorded in dossier 19.

### Limitations
- A single primary theme per link is a simplification; multi-label overlap is not exhaustively enumerated.

### Unknowns
- Per-video chapter-level topic boundaries unknown. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 2 · YkT4V0eDtdg | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 3 · 8i95orzUrY0 | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 4 · s_Ztu6c-IGQ | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 5 · jle327dpdpw | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 6 · HQadhDsQKgY | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 7 · EyfbvY3gmbU | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 8 · cEHTxmpAgjA | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 9 · B9A9X6XMXOI | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 10 · 1lJLqtlhZOs | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 11 · DwFVhFdD2fs | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 12 · r30lMqmU-S0 | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 13 · Vg0QJC_7eLE | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 14 · RbpHr0S8njA | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 15 · U53akDzK4xs | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 16 · sq_tvsS0lrU | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 17 · tguRVaZgRkA | AI data, privacy & model abuse | HIGH | AI-FOUNDATION | INFERRED from title |
| 18 · 3NssI_z1Kfc | Adversary emulation & methodology | HIGH | AI-DEFENSIVE | INFERRED from title |
| 19 · MEVh613o_kw | AI data, privacy & model abuse | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 20 · RfxnD00xxwo | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 21 · hSRN_6Zu7as | Prompt injection & jailbreak | HIGH | AI-DEFENSIVE | INFERRED from title |
| 22 · MTFKSAfyGIo | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 23 · RF5e_CFW84s | Agent, MCP & tool security | HIGH | AI-DEFENSIVE | INFERRED from title |
| 24 · wpv506KgCWE | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 25 · 9FrHzqg7Obg | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 26 · F7prNcK24n8 | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 27 · e9C4pYNZ24M | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 28 · h7NdVAdm1vQ | AI data, privacy & model abuse | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 29 · UaMpYKF7V5M | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 30 · q-4zKTR9m3g | Prompt injection & jailbreak | HIGH | AI-DEFENSIVE | INFERRED from title |
| 31 · WWWPmw5TXFM | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 32 · R09bJ5NJCbA | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 33 · _QE_g1LRFvM | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 34 · 4CmZNxAw6Xg | Career, community & reporting | HIGH | AI-FOUNDATION | INFERRED from title |
| 35 · XTQOdssu_EM | Agent, MCP & tool security | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 36 · 2JzyLOmQRDQ | Agent, MCP & tool security | HIGH | AI-DEFENSIVE | INFERRED from title |
| 37 · 75u8t08XqQ4 | Agent, MCP & tool security | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 38 · Wy4f5gKwJ9Q | Agent, MCP & tool security | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 39 · jKDMx-Kb6Sg | AI data, privacy & model abuse | HIGH | AI-DEFENSIVE | INFERRED from title |
| 40 · 0l5y-JM88EU | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 41 · 2SVKT-3w5RU | General security education | HIGH | AI-FOUNDATION | INFERRED from title |
| 42 · 9iSN9d-Vxsc | Guardrails, mitigation & redaction | HIGH | AI-DEFENSIVE | INFERRED from title |
| 43 · D4c7I9QzHMo | Agent, MCP & tool security | HIGH | AI-FOUNDATION | INFERRED from title |
| 44 · Sg518HpmnOQ | Agent, MCP & tool security | HIGH | AI-FOUNDATION | INFERRED from title |
| 45 · sl-yVm8-7kE | AI data, privacy & model abuse | HIGH | AI-FOUNDATION | INFERRED from title |
| 46 · B75eEZZR9z0 | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 47 · Y9lMnhFSBgA | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 48 · 3G6wj5zMSoU | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 49 · r7Iali3ZXsQ | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 50 · NE7XdJbgfzE | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 51 · 66lBrpHs8dk | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 52 · sQ31jG4BrsI | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 53 · yNdtsQYfuDY | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 54 · uhZIbpxi73s | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 55 · lpskovOLw6E | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 56 · qxhQATzcbYQ | AI/LLM foundations & terminology | HIGH | AI-FOUNDATION | INFERRED from title |
| 57 · rHxYZwMz-DY | Adversary emulation & methodology | HIGH | AI-FOUNDATION | INFERRED from title |
| 58 · UafxorrS3mQ | Adversary emulation & methodology | HIGH | AI-FOUNDATION | INFERRED from title |
| 59 · LCec9K0aAkM | Adversary emulation & methodology | LOW | GENERAL-TRADecraft | INFERRED from title |
| 60 · hN_r3JW6xsY | Adversary emulation & methodology | LOW | GENERAL-TRADecraft | INFERRED from title |
| 61 · usDt-s2sACI | Adversary emulation & methodology | HIGH | AI-FOUNDATION | INFERRED from title |
| 62 · BWaGnsRirtU | Recon & scanning tooling | HIGH | AI-FOUNDATION | INFERRED from title |
| 63 · EIHLXWnK1Dw | Adversary emulation & methodology | HIGH | AI-FOUNDATION | INFERRED from title |
| 64 · dRebw65X5eQ | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 65 · 6xexyQwG7SY | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 66 · vPTbWnCZ0sg | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 67 · wH2kE527cwQ | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 68 · 7h_5BJHIpnU | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 69 · QGkmlsvjMYI | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 70 · 52xkWbDMUUM | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 71 · AwFyiFOXrd0 | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 72 · u0RppDmw1So | General security education | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 73 · kRXVQdzRbzI | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 74 · _1QnyKTqQ6w | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 75 · w2rElXYV2Fs | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 76 · tNJs8CFj_B8 | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 77 · ChgqGBwl8NQ | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 78 · GT-ClZAi6rE | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-DEFENSIVE | INFERRED from title |
| 79 · Ra2altDvPYI | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 80 · CUMhiSdOSkY | Adversary emulation & methodology | LOW | GENERAL-TRADecraft | INFERRED from title |
| 81 · CwSG5sa0Nao | Adversary emulation & methodology | LOW | GENERAL-TRADecraft | INFERRED from title |
| 82 · 1N49x1EWw7s | Adversary emulation & methodology | LOW | GENERAL-TRADecraft | INFERRED from title |
| 83 · qEfk44G4zFM | Adversary emulation & methodology | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 84 · hUBRnh5dzrI | Adversary emulation & methodology | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 85 · jGy7_NusjuQ | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 86 · ogbrNZ3SCRY | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 87 · ot3053UxJOc | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 88 · 0W3Z3Br56XM | Traditional Windows/Linux tradecraft (title-only) | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 89 · Q1wQuHw5JKI | Traditional Windows/Linux tradecraft (title-only) | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 90 · Iwxmscx3XXc | Adversary emulation & methodology | LOW | GENERAL-TRADecraft | INFERRED from title |
| 91 · SbZ7JUII-SQ | Adversary emulation & methodology | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 92 · bJfmmey4JT4 | Recon & scanning tooling | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 93 · 85sVwKay8f0 | Recon & scanning tooling | HIGH | AI-FOUNDATION | INFERRED from title |
| 94 · YAQ-HB2Rqjk | Agent, MCP & tool security | HIGH | AI-FOUNDATION | INFERRED from title |
| 95 · yQoj9YUTUb0 | Career, community & reporting | LOW | CAREER-COMMUNITY | INFERRED from title |
| 96 · Ehl1_nrCji4 | Web/app vulnerability & bug bounty | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 97 · J-iHJFB1_jc | Web/app vulnerability & bug bounty | LOW | GENERAL-TRADecraft | INFERRED from title |
| 98 · z7x3E27MEzM | Career, community & reporting | HIGH | AI-FOUNDATION | INFERRED from title |
| 99 · L8QP4qMY4mA | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 100 · ABfV3yLJTwY | Web/app vulnerability & bug bounty | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 101 · QEMegm7WP44 | Recon & scanning tooling | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 102 · 1hBDOCxn_oQ | Career, community & reporting | LOW | GENERAL-TRADecraft | INFERRED from title |
| 103 · C_jSaZxDWP8 | Recon & scanning tooling | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 104 · NSTP01zk3EM | Recon & scanning tooling | HIGH | AI-FOUNDATION | INFERRED from title |
| 105 · EMLHiInFpk0 | Prompt injection & jailbreak | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 106 · Q12DsNZCXjo | Web/app vulnerability & bug bounty | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 107 · nfIxs3s5CPc | Web/app vulnerability & bug bounty | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 108 · ZHgag2CUYcI | General security education | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 109 · ViLU16F1Gs4 | Web/app vulnerability & bug bounty | HIGH | AI-ATTACK-TITLED | INFERRED from title |
| 110 · 2qCxnW74rbM | General security education | HIGH | AI-DEFENSIVE | INFERRED from title |
| 111 · 5MD5ZRlcZcM | Recon & scanning tooling | HIGH | AI-FOUNDATION | INFERRED from title |
| 112 · k27Ixrpx6Xo | Recon & scanning tooling | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 113 · 35jZ8fE0Igw | Web/app vulnerability & bug bounty | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 114 · 3GGej5YOxYM | General security education | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 115 · JEao8m44gNw | Career, community & reporting | LOW | CAREER-COMMUNITY | INFERRED from title |
| 116 · xjTGmGBQEmw | Recon & scanning tooling | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 117 · 6oRO2fc3A4I | Web/app vulnerability & bug bounty | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 118 · U1IXuuiiaEM | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 119 · tRLVlYj0JMo | Recon & scanning tooling | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 120 · -PsCd6z7h5I | Web/app vulnerability & bug bounty | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 121 · YyNcMlIrBUQ | Web/app vulnerability & bug bounty | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 122 · 4TC798jABFk | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 123 · pHiWW0Iqft0 | Recon & scanning tooling | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 124 · qh2l_cTTtlA | Web/app vulnerability & bug bounty | LOW | GENERAL-TRADecraft | INFERRED from title |
| 125 · XH0YbEq_KCE | Web/app vulnerability & bug bounty | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 126 · lEtAUTE3Ui8 | General security education | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 127 · dwyV8i9VdJk | Web/app vulnerability & bug bounty | LOW | TRAD-OFFENSIVE-TITLE | INFERRED from title |
| 128 · Rnf4ipPGmSI | Recon & scanning tooling | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 129 · 7Rij4hlBBRw | Recon & scanning tooling | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 130 · F-8ZIVAfoOk | Web/app vulnerability & bug bounty | HIGH | AI-FOUNDATION | INFERRED from title |
| 131 · 24ni7UUgR8A | Web/app vulnerability & bug bounty | HIGH | AI-FOUNDATION | INFERRED from title |
| 132 · dTtfPtXHZMw | Recon & scanning tooling | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 133 · kC4SnrXmsEk | Recon & scanning tooling | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 134 · wtwHYCBEsPE | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 135 · 3LmqwzyBpME | Web/app vulnerability & bug bounty | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 136 · 5ccUvOGi8QA | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 137 · aFcFA3Lw0bA | Career, community & reporting | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 138 · yp5cOu1q68U | General security education | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 139 · -uFTS5A0YL4 | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 140 · qros-rVzp3E | Virtual lab & platform setup | LOW | GENERAL-TRADecraft | INFERRED from title |
| 141 · S3CZyu6WD7I | Virtual lab & platform setup | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 142 · JRgVbA_mCDQ | Blue-team SOC & detection infra | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 143 · TPKLu4a3A4E | Blue-team SOC & detection infra | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 144 · o67NaMbjwaE | Blue-team SOC & detection infra | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 145 · -fR3ULmaM-c | Blue-team SOC & detection infra | HIGH | AI-DEFENSIVE | INFERRED from title |
| 146 · CcXYiFj9mBA | Blue-team SOC & detection infra | HIGH | AI-DEFENSIVE | INFERRED from title |
| 147 · RSNU-aUzfgA | Blue-team SOC & detection infra | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 148 · XPC4lSXDfY4 | Blue-team SOC & detection infra | HIGH | AI-FOUNDATION | INFERRED from title |
| 149 · OG8V2O-j9FE | Agent, MCP & tool security | HIGH | AI-DEFENSIVE | INFERRED from title |
| 150 · Vr4flc55S5c | Blue-team SOC & detection infra | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 151 · ovUuNQsW_FQ | Blue-team SOC & detection infra | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 152 · F9aCAYwP9do | Blue-team SOC & detection infra | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 153 · YuMn02vTe5k | Blue-team SOC & detection infra | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 154 · Fhdxk4bmJCs | Adversary emulation & methodology | MEDIUM | INFRA-TOOLING | INFERRED from title |
| 155 · t51xiE4MAZg | Blue-team SOC & detection infra | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |
| 156 · jNSYinFdWAI | Blue-team SOC & detection infra | MEDIUM | BLUE-DEFENSIVE | INFERRED from title |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| AI security core | ADOPT | Directly matches declared focus. | Rows with fit HIGH |
| General red-team / SOC material | ADAPT | Repurpose methodologically for AI systems; do not reproduce offensive steps. | Rows with fit MEDIUM/LOW |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 06-taxonomy.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
