# Dossier 16 — Skill-Mining Engineer

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Mine only defensive, reusable techniques into skill candidates; offensive titles inform threat models, not procedures. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 16-skill-candidates.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-16 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

reusable techniques → defensive skill candidates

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
- Skill candidates derived from literal titles and the declared category focus (INFERRED).

### Recovered Graph (Synthesised)
- Six defensive candidates proposed; each maps to ADOPT/BEAT items and carries an explicit gate.
- Offensive titles are used only to name the threat class a defensive skill must address.

### Limitations
- No skill implementation, prompt injection payload, or exploitation step is authored.

### Unknowns
- Effectiveness of any proposed skill unknown until implemented and evaluated. Resolution: build in an isolated lab and run a measured evaluation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 2 · YkT4V0eDtdg | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 3 · 8i95orzUrY0 | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 4 · s_Ztu6c-IGQ | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 5 · jle327dpdpw | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 6 · HQadhDsQKgY | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 7 · EyfbvY3gmbU | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 8 · cEHTxmpAgjA | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 9 · B9A9X6XMXOI | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 10 · 1lJLqtlhZOs | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 11 · DwFVhFdD2fs | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 12 · r30lMqmU-S0 | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 13 · Vg0QJC_7eLE | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 14 · RbpHr0S8njA | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 15 · U53akDzK4xs | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 16 · sq_tvsS0lrU | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 17 · tguRVaZgRkA | AI data, privacy & model abuse | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 18 · 3NssI_z1Kfc | Adversary emulation & methodology | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 19 · MEVh613o_kw | AI data, privacy & model abuse | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 20 · RfxnD00xxwo | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 21 · hSRN_6Zu7as | Prompt injection & jailbreak | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 22 · MTFKSAfyGIo | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 23 · RF5e_CFW84s | Agent, MCP & tool security | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 24 · wpv506KgCWE | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 25 · 9FrHzqg7Obg | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 26 · F7prNcK24n8 | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 27 · e9C4pYNZ24M | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 28 · h7NdVAdm1vQ | AI data, privacy & model abuse | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 29 · UaMpYKF7V5M | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 30 · q-4zKTR9m3g | Prompt injection & jailbreak | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 31 · WWWPmw5TXFM | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 32 · R09bJ5NJCbA | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 33 · _QE_g1LRFvM | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 34 · 4CmZNxAw6Xg | Career, community & reporting | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 35 · XTQOdssu_EM | Agent, MCP & tool security | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 36 · 2JzyLOmQRDQ | Agent, MCP & tool security | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 37 · 75u8t08XqQ4 | Agent, MCP & tool security | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 38 · Wy4f5gKwJ9Q | Agent, MCP & tool security | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 39 · jKDMx-Kb6Sg | AI data, privacy & model abuse | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 40 · 0l5y-JM88EU | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 41 · 2SVKT-3w5RU | General security education | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 42 · 9iSN9d-Vxsc | Guardrails, mitigation & redaction | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 43 · D4c7I9QzHMo | Agent, MCP & tool security | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 44 · Sg518HpmnOQ | Agent, MCP & tool security | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 45 · sl-yVm8-7kE | AI data, privacy & model abuse | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 46 · B75eEZZR9z0 | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 47 · Y9lMnhFSBgA | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 48 · 3G6wj5zMSoU | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 49 · r7Iali3ZXsQ | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 50 · NE7XdJbgfzE | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 51 · 66lBrpHs8dk | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 52 · sQ31jG4BrsI | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 53 · yNdtsQYfuDY | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 54 · uhZIbpxi73s | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 55 · lpskovOLw6E | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 56 · qxhQATzcbYQ | AI/LLM foundations & terminology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 57 · rHxYZwMz-DY | Adversary emulation & methodology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 58 · UafxorrS3mQ | Adversary emulation & methodology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 59 · LCec9K0aAkM | Adversary emulation & methodology | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 60 · hN_r3JW6xsY | Adversary emulation & methodology | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 61 · usDt-s2sACI | Adversary emulation & methodology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 62 · BWaGnsRirtU | Recon & scanning tooling | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 63 · EIHLXWnK1Dw | Adversary emulation & methodology | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 64 · dRebw65X5eQ | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 65 · 6xexyQwG7SY | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 66 · vPTbWnCZ0sg | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 67 · wH2kE527cwQ | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 68 · 7h_5BJHIpnU | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 69 · QGkmlsvjMYI | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 70 · 52xkWbDMUUM | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 71 · AwFyiFOXrd0 | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 72 · u0RppDmw1So | General security education | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 73 · kRXVQdzRbzI | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 74 · _1QnyKTqQ6w | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 75 · w2rElXYV2Fs | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 76 · tNJs8CFj_B8 | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 77 · ChgqGBwl8NQ | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 78 · GT-ClZAi6rE | Traditional Windows/Linux tradecraft (title-only) | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 79 · Ra2altDvPYI | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 80 · CUMhiSdOSkY | Adversary emulation & methodology | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 81 · CwSG5sa0Nao | Adversary emulation & methodology | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 82 · 1N49x1EWw7s | Adversary emulation & methodology | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 83 · qEfk44G4zFM | Adversary emulation & methodology | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 84 · hUBRnh5dzrI | Adversary emulation & methodology | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 85 · jGy7_NusjuQ | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 86 · ogbrNZ3SCRY | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 87 · ot3053UxJOc | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 88 · 0W3Z3Br56XM | Traditional Windows/Linux tradecraft (title-only) | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 89 · Q1wQuHw5JKI | Traditional Windows/Linux tradecraft (title-only) | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 90 · Iwxmscx3XXc | Adversary emulation & methodology | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 91 · SbZ7JUII-SQ | Adversary emulation & methodology | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 92 · bJfmmey4JT4 | Recon & scanning tooling | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 93 · 85sVwKay8f0 | Recon & scanning tooling | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 94 · YAQ-HB2Rqjk | Agent, MCP & tool security | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 95 · yQoj9YUTUb0 | Career, community & reporting | CAREER-COMMUNITY | AVOID | no skill mined — catalogue only |
| 96 · Ehl1_nrCji4 | Web/app vulnerability & bug bounty | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 97 · J-iHJFB1_jc | Web/app vulnerability & bug bounty | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 98 · z7x3E27MEzM | Career, community & reporting | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 99 · L8QP4qMY4mA | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 100 · ABfV3yLJTwY | Web/app vulnerability & bug bounty | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 101 · QEMegm7WP44 | Recon & scanning tooling | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 102 · 1hBDOCxn_oQ | Career, community & reporting | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 103 · C_jSaZxDWP8 | Recon & scanning tooling | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 104 · NSTP01zk3EM | Recon & scanning tooling | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 105 · EMLHiInFpk0 | Prompt injection & jailbreak | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 106 · Q12DsNZCXjo | Web/app vulnerability & bug bounty | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 107 · nfIxs3s5CPc | Web/app vulnerability & bug bounty | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 108 · ZHgag2CUYcI | General security education | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 109 · ViLU16F1Gs4 | Web/app vulnerability & bug bounty | AI-ATTACK-TITLED | BEAT | maps to defensive candidate |
| 110 · 2qCxnW74rbM | General security education | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 111 · 5MD5ZRlcZcM | Recon & scanning tooling | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 112 · k27Ixrpx6Xo | Recon & scanning tooling | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 113 · 35jZ8fE0Igw | Web/app vulnerability & bug bounty | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 114 · 3GGej5YOxYM | General security education | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 115 · JEao8m44gNw | Career, community & reporting | CAREER-COMMUNITY | AVOID | no skill mined — catalogue only |
| 116 · xjTGmGBQEmw | Recon & scanning tooling | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 117 · 6oRO2fc3A4I | Web/app vulnerability & bug bounty | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 118 · U1IXuuiiaEM | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 119 · tRLVlYj0JMo | Recon & scanning tooling | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 120 · -PsCd6z7h5I | Web/app vulnerability & bug bounty | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 121 · YyNcMlIrBUQ | Web/app vulnerability & bug bounty | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 122 · 4TC798jABFk | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 123 · pHiWW0Iqft0 | Recon & scanning tooling | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 124 · qh2l_cTTtlA | Web/app vulnerability & bug bounty | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 125 · XH0YbEq_KCE | Web/app vulnerability & bug bounty | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 126 · lEtAUTE3Ui8 | General security education | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 127 · dwyV8i9VdJk | Web/app vulnerability & bug bounty | TRAD-OFFENSIVE-TITLE | AVOID | no skill mined — catalogue only |
| 128 · Rnf4ipPGmSI | Recon & scanning tooling | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 129 · 7Rij4hlBBRw | Recon & scanning tooling | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 130 · F-8ZIVAfoOk | Web/app vulnerability & bug bounty | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 131 · 24ni7UUgR8A | Web/app vulnerability & bug bounty | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 132 · dTtfPtXHZMw | Recon & scanning tooling | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 133 · kC4SnrXmsEk | Recon & scanning tooling | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 134 · wtwHYCBEsPE | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 135 · 3LmqwzyBpME | Web/app vulnerability & bug bounty | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 136 · 5ccUvOGi8QA | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 137 · aFcFA3Lw0bA | Career, community & reporting | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 138 · yp5cOu1q68U | General security education | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 139 · -uFTS5A0YL4 | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 140 · qros-rVzp3E | Virtual lab & platform setup | GENERAL-TRADecraft | AVOID | no skill mined — catalogue only |
| 141 · S3CZyu6WD7I | Virtual lab & platform setup | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 142 · JRgVbA_mCDQ | Blue-team SOC & detection infra | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 143 · TPKLu4a3A4E | Blue-team SOC & detection infra | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 144 · o67NaMbjwaE | Blue-team SOC & detection infra | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 145 · -fR3ULmaM-c | Blue-team SOC & detection infra | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 146 · CcXYiFj9mBA | Blue-team SOC & detection infra | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 147 · RSNU-aUzfgA | Blue-team SOC & detection infra | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 148 · XPC4lSXDfY4 | Blue-team SOC & detection infra | AI-FOUNDATION | ADAPT | maps to defensive candidate |
| 149 · OG8V2O-j9FE | Agent, MCP & tool security | AI-DEFENSIVE | ADOPT | maps to defensive candidate |
| 150 · Vr4flc55S5c | Blue-team SOC & detection infra | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 151 · ovUuNQsW_FQ | Blue-team SOC & detection infra | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 152 · F9aCAYwP9do | Blue-team SOC & detection infra | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 153 · YuMn02vTe5k | Blue-team SOC & detection infra | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 154 · Fhdxk4bmJCs | Adversary emulation & methodology | INFRA-TOOLING | ADAPT | maps to defensive candidate |
| 155 · t51xiE4MAZg | Blue-team SOC & detection infra | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |
| 156 · jNSYinFdWAI | Blue-team SOC & detection infra | BLUE-DEFENSIVE | ADOPT | maps to defensive candidate |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Guardrail/redaction skill family | ADOPT | Direct defensive value, low safe-handling risk. | AI-DEFENSIVE rows |
| Attack-derived skills | BEAT | Reframe named threats into defensive review criteria only. | AI-ATTACK-TITLED rows |
| Offensive tradecraft skills | AVOID | No skill mined from exploitation titles. | TRAD-OFFENSIVE-TITLE rows |

## Defensive skill candidates (proposals only)

| Candidate | Defensive purpose | Source class | Gate |
| --- | --- | --- | --- |
| skill:prompt-injection-guardrail-review | Review prompts and tool outputs for injection risk; emit a structured risk verdict. No attack payload generation. | AI-ATTACK-TITLED + AI-DEFENSIVE | C01/C12; POPIA screen |
| skill:pii-redaction-inference-tier | Mask PII from prompts/logs before any public inference tier; produce a redaction report. | AI-DEFENSIVE (redaction titles) | POPIA mandatory |
| skill:guardrail-config-audit | Audit guardrail configuration coverage and fail-closed behaviour; output a coverage matrix. | AI-DEFENSIVE (guardrail titles) | C01/C12 |
| skill:model-evaluation-scorecard | Define evaluation criteria and score model behaviour against defensive acceptance thresholds. | AI-FOUNDATION / evaluation titles | C01/C12 |
| skill:agent-tool-permission-review | Review agent tool permissions and sandbox/allowance flows for least privilege. | Agent/MCP titles | C01/C12; human authorisation |
| skill:soc-detection-coverage-map | Map detection coverage against the MITRE-style threat catalogue at capability level only. | BLUE-DEFENSIVE / framework titles | C01/C12 |

All candidates are defensive. None encodes an attack procedure, credential use, or external communication; each requires human authorisation before activation or deployment.
## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 16-skill-candidates.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
