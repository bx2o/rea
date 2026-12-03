# Dossier 17 — Workflow-Mining Engineer

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Mine only defensive, reviewable sequences; include a disclosure workflow that stops at human sign-off. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 17-workflow-candidates.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-17 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

reusable sequences → defensive workflow candidates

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
- Workflow candidates derived from the sequenced curriculum and defensive clusters (INFERRED).

### Recovered Graph (Synthesised)
- Five defensive workflows proposed, including disclosure handling and evaluation loops.
- Every workflow terminates at a human-authorisation boundary where it would affect a real system or external party.

### Limitations
- No workflow step performs exploitation, credential use or unauthorised external communication.

### Unknowns
- Workflow efficacy unknown until executed in an isolated lab with approval. Resolution: run a supervised trial and record outcomes.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | 1 | General security education | ADAPT | maps to defensive workflow |
| 2 · YkT4V0eDtdg | 2 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 3 · 8i95orzUrY0 | 3 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 4 · s_Ztu6c-IGQ | 4 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 5 · jle327dpdpw | 5 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 6 · HQadhDsQKgY | 6 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 7 · EyfbvY3gmbU | 7 | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 8 · cEHTxmpAgjA | 8 | General security education | ADAPT | maps to defensive workflow |
| 9 · B9A9X6XMXOI | 9 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 10 · 1lJLqtlhZOs | 10 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 11 · DwFVhFdD2fs | — | General security education | ADAPT | maps to defensive workflow |
| 12 · r30lMqmU-S0 | — | General security education | ADAPT | maps to defensive workflow |
| 13 · Vg0QJC_7eLE | — | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 14 · RbpHr0S8njA | — | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 15 · U53akDzK4xs | — | General security education | ADAPT | maps to defensive workflow |
| 16 · sq_tvsS0lrU | — | General security education | ADAPT | maps to defensive workflow |
| 17 · tguRVaZgRkA | — | AI data, privacy & model abuse | ADAPT | maps to defensive workflow |
| 18 · 3NssI_z1Kfc | — | Adversary emulation & methodology | ADOPT | maps to defensive workflow |
| 19 · MEVh613o_kw | — | AI data, privacy & model abuse | BEAT | maps to defensive workflow |
| 20 · RfxnD00xxwo | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 21 · hSRN_6Zu7as | — | Prompt injection & jailbreak | ADOPT | maps to defensive workflow |
| 22 · MTFKSAfyGIo | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 23 · RF5e_CFW84s | — | Agent, MCP & tool security | ADOPT | maps to defensive workflow |
| 24 · wpv506KgCWE | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 25 · 9FrHzqg7Obg | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 26 · F7prNcK24n8 | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 27 · e9C4pYNZ24M | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 28 · h7NdVAdm1vQ | — | AI data, privacy & model abuse | BEAT | maps to defensive workflow |
| 29 · UaMpYKF7V5M | — | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 30 · q-4zKTR9m3g | — | Prompt injection & jailbreak | ADOPT | maps to defensive workflow |
| 31 · WWWPmw5TXFM | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 32 · R09bJ5NJCbA | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 33 · _QE_g1LRFvM | — | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 34 · 4CmZNxAw6Xg | 30 | Career, community & reporting | ADAPT | maps to defensive workflow |
| 35 · XTQOdssu_EM | 28 | Agent, MCP & tool security | BEAT | maps to defensive workflow |
| 36 · 2JzyLOmQRDQ | 27 | Agent, MCP & tool security | ADOPT | maps to defensive workflow |
| 37 · 75u8t08XqQ4 | 25 | Agent, MCP & tool security | BEAT | maps to defensive workflow |
| 38 · Wy4f5gKwJ9Q | 24 | Agent, MCP & tool security | BEAT | maps to defensive workflow |
| 39 · jKDMx-Kb6Sg | 23 | AI data, privacy & model abuse | ADOPT | maps to defensive workflow |
| 40 · 0l5y-JM88EU | 21 | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 41 · 2SVKT-3w5RU | 20 | General security education | ADAPT | maps to defensive workflow |
| 42 · 9iSN9d-Vxsc | 18 | Guardrails, mitigation & redaction | ADOPT | maps to defensive workflow |
| 43 · D4c7I9QzHMo | 17 | Agent, MCP & tool security | ADAPT | maps to defensive workflow |
| 44 · Sg518HpmnOQ | 16 | Agent, MCP & tool security | ADAPT | maps to defensive workflow |
| 45 · sl-yVm8-7kE | 15 | AI data, privacy & model abuse | ADAPT | maps to defensive workflow |
| 46 · B75eEZZR9z0 | 13 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 47 · Y9lMnhFSBgA | 12 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 48 · 3G6wj5zMSoU | 11 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 49 · r7Iali3ZXsQ | 10 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 50 · NE7XdJbgfzE | 7 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 51 · 66lBrpHs8dk | 6 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 52 · sQ31jG4BrsI | 5 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 53 · yNdtsQYfuDY | 4 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 54 · uhZIbpxi73s | 3 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 55 · lpskovOLw6E | 2 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 56 · qxhQATzcbYQ | 1 | AI/LLM foundations & terminology | ADAPT | maps to defensive workflow |
| 57 · rHxYZwMz-DY | — | Adversary emulation & methodology | ADAPT | maps to defensive workflow |
| 58 · UafxorrS3mQ | — | Adversary emulation & methodology | ADAPT | maps to defensive workflow |
| 59 · LCec9K0aAkM | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 60 · hN_r3JW6xsY | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 61 · usDt-s2sACI | — | Adversary emulation & methodology | ADAPT | maps to defensive workflow |
| 62 · BWaGnsRirtU | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 63 · EIHLXWnK1Dw | — | Adversary emulation & methodology | ADAPT | maps to defensive workflow |
| 64 · dRebw65X5eQ | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 65 · 6xexyQwG7SY | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 66 · vPTbWnCZ0sg | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 67 · wH2kE527cwQ | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 68 · 7h_5BJHIpnU | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 69 · QGkmlsvjMYI | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 70 · 52xkWbDMUUM | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 71 · AwFyiFOXrd0 | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 72 · u0RppDmw1So | — | General security education | AVOID | no workflow mined |
| 73 · kRXVQdzRbzI | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 74 · _1QnyKTqQ6w | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 75 · w2rElXYV2Fs | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 76 · tNJs8CFj_B8 | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 77 · ChgqGBwl8NQ | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 78 · GT-ClZAi6rE | — | Traditional Windows/Linux tradecraft (title-only) | ADOPT | maps to defensive workflow |
| 79 · Ra2altDvPYI | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 80 · CUMhiSdOSkY | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 81 · CwSG5sa0Nao | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 82 · 1N49x1EWw7s | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 83 · qEfk44G4zFM | — | Adversary emulation & methodology | ADAPT | maps to defensive workflow |
| 84 · hUBRnh5dzrI | — | Adversary emulation & methodology | BEAT | maps to defensive workflow |
| 85 · jGy7_NusjuQ | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 86 · ogbrNZ3SCRY | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 87 · ot3053UxJOc | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 88 · 0W3Z3Br56XM | — | Traditional Windows/Linux tradecraft (title-only) | AVOID | no workflow mined |
| 89 · Q1wQuHw5JKI | — | Traditional Windows/Linux tradecraft (title-only) | BEAT | maps to defensive workflow |
| 90 · Iwxmscx3XXc | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 91 · SbZ7JUII-SQ | — | Adversary emulation & methodology | AVOID | no workflow mined |
| 92 · bJfmmey4JT4 | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 93 · 85sVwKay8f0 | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 94 · YAQ-HB2Rqjk | — | Agent, MCP & tool security | ADAPT | maps to defensive workflow |
| 95 · yQoj9YUTUb0 | — | Career, community & reporting | AVOID | no workflow mined |
| 96 · Ehl1_nrCji4 | — | Web/app vulnerability & bug bounty | BEAT | maps to defensive workflow |
| 97 · J-iHJFB1_jc | — | Web/app vulnerability & bug bounty | AVOID | no workflow mined |
| 98 · z7x3E27MEzM | — | Career, community & reporting | ADAPT | maps to defensive workflow |
| 99 · L8QP4qMY4mA | — | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 100 · ABfV3yLJTwY | — | Web/app vulnerability & bug bounty | ADOPT | maps to defensive workflow |
| 101 · QEMegm7WP44 | — | Recon & scanning tooling | AVOID | no workflow mined |
| 102 · 1hBDOCxn_oQ | — | Career, community & reporting | AVOID | no workflow mined |
| 103 · C_jSaZxDWP8 | — | Recon & scanning tooling | AVOID | no workflow mined |
| 104 · NSTP01zk3EM | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 105 · EMLHiInFpk0 | — | Prompt injection & jailbreak | BEAT | maps to defensive workflow |
| 106 · Q12DsNZCXjo | — | Web/app vulnerability & bug bounty | ADAPT | maps to defensive workflow |
| 107 · nfIxs3s5CPc | — | Web/app vulnerability & bug bounty | AVOID | no workflow mined |
| 108 · ZHgag2CUYcI | — | General security education | AVOID | no workflow mined |
| 109 · ViLU16F1Gs4 | — | Web/app vulnerability & bug bounty | BEAT | maps to defensive workflow |
| 110 · 2qCxnW74rbM | 00 | General security education | ADOPT | maps to defensive workflow |
| 111 · 5MD5ZRlcZcM | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 112 · k27Ixrpx6Xo | — | Recon & scanning tooling | AVOID | no workflow mined |
| 113 · 35jZ8fE0Igw | — | Web/app vulnerability & bug bounty | ADAPT | maps to defensive workflow |
| 114 · 3GGej5YOxYM | — | General security education | ADAPT | maps to defensive workflow |
| 115 · JEao8m44gNw | — | Career, community & reporting | AVOID | no workflow mined |
| 116 · xjTGmGBQEmw | — | Recon & scanning tooling | AVOID | no workflow mined |
| 117 · 6oRO2fc3A4I | — | Web/app vulnerability & bug bounty | AVOID | no workflow mined |
| 118 · U1IXuuiiaEM | — | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 119 · tRLVlYj0JMo | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 120 · -PsCd6z7h5I | — | Web/app vulnerability & bug bounty | ADOPT | maps to defensive workflow |
| 121 · YyNcMlIrBUQ | — | Web/app vulnerability & bug bounty | AVOID | no workflow mined |
| 122 · 4TC798jABFk | — | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 123 · pHiWW0Iqft0 | — | Recon & scanning tooling | AVOID | no workflow mined |
| 124 · qh2l_cTTtlA | — | Web/app vulnerability & bug bounty | AVOID | no workflow mined |
| 125 · XH0YbEq_KCE | — | Web/app vulnerability & bug bounty | ADAPT | maps to defensive workflow |
| 126 · lEtAUTE3Ui8 | — | General security education | ADAPT | maps to defensive workflow |
| 127 · dwyV8i9VdJk | — | Web/app vulnerability & bug bounty | AVOID | no workflow mined |
| 128 · Rnf4ipPGmSI | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 129 · 7Rij4hlBBRw | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 130 · F-8ZIVAfoOk | — | Web/app vulnerability & bug bounty | ADAPT | maps to defensive workflow |
| 131 · 24ni7UUgR8A | — | Web/app vulnerability & bug bounty | ADAPT | maps to defensive workflow |
| 132 · dTtfPtXHZMw | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 133 · kC4SnrXmsEk | — | Recon & scanning tooling | ADAPT | maps to defensive workflow |
| 134 · wtwHYCBEsPE | — | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 135 · 3LmqwzyBpME | — | Web/app vulnerability & bug bounty | ADOPT | maps to defensive workflow |
| 136 · 5ccUvOGi8QA | 03 | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 137 · aFcFA3Lw0bA | 02 | Career, community & reporting | ADAPT | maps to defensive workflow |
| 138 · yp5cOu1q68U | 01 | General security education | ADAPT | maps to defensive workflow |
| 139 · -uFTS5A0YL4 | — | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 140 · qros-rVzp3E | — | Virtual lab & platform setup | AVOID | no workflow mined |
| 141 · S3CZyu6WD7I | 1 | Virtual lab & platform setup | ADAPT | maps to defensive workflow |
| 142 · JRgVbA_mCDQ | 2 | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |
| 143 · TPKLu4a3A4E | 3 | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |
| 144 · o67NaMbjwaE | 4 | Blue-team SOC & detection infra | ADAPT | maps to defensive workflow |
| 145 · -fR3ULmaM-c | 5 | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |
| 146 · CcXYiFj9mBA | 6 | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |
| 147 · RSNU-aUzfgA | 7 | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |
| 148 · XPC4lSXDfY4 | 8 | Blue-team SOC & detection infra | ADAPT | maps to defensive workflow |
| 149 · OG8V2O-j9FE | 9 | Agent, MCP & tool security | ADOPT | maps to defensive workflow |
| 150 · Vr4flc55S5c | 10 | Blue-team SOC & detection infra | ADAPT | maps to defensive workflow |
| 151 · ovUuNQsW_FQ | 11 | Blue-team SOC & detection infra | ADAPT | maps to defensive workflow |
| 152 · F9aCAYwP9do | 11.5 | Blue-team SOC & detection infra | ADAPT | maps to defensive workflow |
| 153 · YuMn02vTe5k | 12 | Blue-team SOC & detection infra | ADAPT | maps to defensive workflow |
| 154 · Fhdxk4bmJCs | — | Adversary emulation & methodology | ADAPT | maps to defensive workflow |
| 155 · t51xiE4MAZg | — | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |
| 156 · jNSYinFdWAI | — | Blue-team SOC & detection infra | ADOPT | maps to defensive workflow |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Intake-to-control pipeline | ADOPT | Turns title-level threats into defensive work items safely. | 10-security.md gates |
| Disclosure workflow | ADOPT | Handles reports without unauthorised external comms. | AGENTS.md line 37 |
| Attack-chain workflows | AVOID | Not authored under C12. | TRAD-OFFENSIVE-TITLE rows |

## Defensive workflow candidates (proposals only)

| Candidate | Defensive sequence | Gate |
| --- | --- | --- |
| workflow:threat-intake-to-control | Catalogue threat title as data → classify capability → select defensive control → human approval → implement → re-evaluate. | C01/C12 + human authorisation |
| workflow:prompt-pii-gate | Ingest prompt → mask PII → scan for injection patterns → produce verdict → log masked evidence only. | POPIA mandatory |
| workflow:guardrail-regression | Define acceptance cases → run evaluation → record pass/fail matrix → change one guardrail dimension → repeat. | C01/C12 |
| workflow:disclosure-handling | Receive report → verify reporter scope → triage severity → prepare disclosure summary → human sign-off before external communication. | C01/C12 + human authorisation for external comms |
| workflow:soc-coverage-review | Map capability → map detection → identify gap → propose detection rule → approve → deploy in lab. | C01/C12 + POPIA if PII in logs |

Disclosure and external-communication steps require explicit human authorisation (AGENTS.md line 37). No workflow executes an attack step.
## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 17-workflow-candidates.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
