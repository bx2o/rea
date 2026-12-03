# Dossier 09 — Code / Artifact Hunt

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Catalogue tool and repository names that appear literally in titles; do not claim the artefacts were inspected. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 09-artifact-hunt.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-09 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

code · repos · diagrams · graphs named in titles/thumbnails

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
- Named tools detected by literal dictionary match on title strings (SEEN strings, INFERRED relevance).

### Recovered Graph (Synthesised)
- Examples present as title tokens: PyRIT, LlamaGuard, llamafirewall, NeMo Guardrails, Presidio, FAISS, Chroma, Milvus, HuggingFace, MITRE ATT&CK, Caldera, Wazuh, TheHive, MISP, OPNsense, Suricata.
- No repository URL or diagram image is present in the packet.

### Limitations
- Tool names in titles are labels only; no code, configuration or diagram content was retrieved.

### Unknowns
- Existence/contents of any linked repository unknown. Resolution: fetch repository with human authorisation and inspect in an isolated lab.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | — | General security education | artifact existence UNKNOWN | title token only |
| 2 · YkT4V0eDtdg | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 3 · 8i95orzUrY0 | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 4 · s_Ztu6c-IGQ | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 5 · jle327dpdpw | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 6 · HQadhDsQKgY | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 7 · EyfbvY3gmbU | — | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 8 · cEHTxmpAgjA | PyRIT | General security education | artifact existence UNKNOWN | title token only |
| 9 · B9A9X6XMXOI | PyRIT | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 10 · 1lJLqtlhZOs | PyRIT | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 11 · DwFVhFdD2fs | — | General security education | artifact existence UNKNOWN | title token only |
| 12 · r30lMqmU-S0 | — | General security education | artifact existence UNKNOWN | title token only |
| 13 · Vg0QJC_7eLE | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 14 · RbpHr0S8njA | Crescendo | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 15 · U53akDzK4xs | — | General security education | artifact existence UNKNOWN | title token only |
| 16 · sq_tvsS0lrU | — | General security education | artifact existence UNKNOWN | title token only |
| 17 · tguRVaZgRkA | — | AI data, privacy & model abuse | artifact existence UNKNOWN | title token only |
| 18 · 3NssI_z1Kfc | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 19 · MEVh613o_kw | — | AI data, privacy & model abuse | artifact existence UNKNOWN | title token only |
| 20 · RfxnD00xxwo | Microsoft, Presidio | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 21 · hSRN_6Zu7as | Lorem Ipsum | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 22 · MTFKSAfyGIo | LlamaGuard | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 23 · RF5e_CFW84s | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 24 · wpv506KgCWE | — | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 25 · 9FrHzqg7Obg | — | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 26 · F7prNcK24n8 | — | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 27 · e9C4pYNZ24M | LlamaGuard | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 28 · h7NdVAdm1vQ | — | AI data, privacy & model abuse | artifact existence UNKNOWN | title token only |
| 29 · UaMpYKF7V5M | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 30 · q-4zKTR9m3g | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 31 · WWWPmw5TXFM | Qwen | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 32 · R09bJ5NJCbA | Meta, llamafirewall | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 33 · _QE_g1LRFvM | NeMo | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 34 · 4CmZNxAw6Xg | — | Career, community & reporting | artifact existence UNKNOWN | title token only |
| 35 · XTQOdssu_EM | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 36 · 2JzyLOmQRDQ | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 37 · 75u8t08XqQ4 | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 38 · Wy4f5gKwJ9Q | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 39 · jKDMx-Kb6Sg | — | AI data, privacy & model abuse | artifact existence UNKNOWN | title token only |
| 40 · 0l5y-JM88EU | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 41 · 2SVKT-3w5RU | — | General security education | artifact existence UNKNOWN | title token only |
| 42 · 9iSN9d-Vxsc | — | Guardrails, mitigation & redaction | artifact existence UNKNOWN | title token only |
| 43 · D4c7I9QzHMo | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 44 · Sg518HpmnOQ | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 45 · sl-yVm8-7kE | — | AI data, privacy & model abuse | artifact existence UNKNOWN | title token only |
| 46 · B75eEZZR9z0 | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 47 · Y9lMnhFSBgA | FAISS, Chroma, Milvus | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 48 · 3G6wj5zMSoU | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 49 · r7Iali3ZXsQ | HuggingFace | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 50 · NE7XdJbgfzE | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 51 · 66lBrpHs8dk | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 52 · sQ31jG4BrsI | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 53 · yNdtsQYfuDY | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 54 · uhZIbpxi73s | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 55 · lpskovOLw6E | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 56 · qxhQATzcbYQ | — | AI/LLM foundations & terminology | artifact existence UNKNOWN | title token only |
| 57 · rHxYZwMz-DY | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 58 · UafxorrS3mQ | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 59 · LCec9K0aAkM | MITRE, ATT&CK | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 60 · hN_r3JW6xsY | MITRE, ATT&CK | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 61 · usDt-s2sACI | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 62 · BWaGnsRirtU | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 63 · EIHLXWnK1Dw | Caldera | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 64 · dRebw65X5eQ | PowerShell, Empire | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 65 · 6xexyQwG7SY | PowerShell | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 66 · vPTbWnCZ0sg | — | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 67 · wH2kE527cwQ | Mimikatz | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 68 · 7h_5BJHIpnU | PowerShell, Empire | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 69 · QGkmlsvjMYI | — | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 70 · 52xkWbDMUUM | Mimikatz, PowerShell, Empire | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 71 · AwFyiFOXrd0 | Empire | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 72 · u0RppDmw1So | — | General security education | artifact existence UNKNOWN | title token only |
| 73 · kRXVQdzRbzI | — | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 74 · _1QnyKTqQ6w | WordPress, MySQL | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 75 · w2rElXYV2Fs | — | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 76 · tNJs8CFj_B8 | — | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 77 · ChgqGBwl8NQ | Apache | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 78 · GT-ClZAi6rE | — | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 79 · Ra2altDvPYI | Apache | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 80 · CUMhiSdOSkY | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 81 · CwSG5sa0Nao | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 82 · 1N49x1EWw7s | — | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 83 · qEfk44G4zFM | FIN6 | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 84 · hUBRnh5dzrI | FIN6 | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 85 · jGy7_NusjuQ | VBA | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 86 · ogbrNZ3SCRY | VBA | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 87 · ot3053UxJOc | PowerShell, VBA | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 88 · 0W3Z3Br56XM | VBA | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 89 · Q1wQuHw5JKI | Meta, Metasploit, VBA | Traditional Windows/Linux tradecraft (title-only) | artifact existence UNKNOWN | title token only |
| 90 · Iwxmscx3XXc | FIN6 | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 91 · SbZ7JUII-SQ | FIN6 | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 92 · bJfmmey4JT4 | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 93 · 85sVwKay8f0 | Shodan | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 94 · YAQ-HB2Rqjk | — | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 95 · yQoj9YUTUb0 | — | Career, community & reporting | artifact existence UNKNOWN | title token only |
| 96 · Ehl1_nrCji4 | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 97 · J-iHJFB1_jc | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 98 · z7x3E27MEzM | — | Career, community & reporting | artifact existence UNKNOWN | title token only |
| 99 · L8QP4qMY4mA | WSL | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 100 · ABfV3yLJTwY | OWASP | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 101 · QEMegm7WP44 | BBOT | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 102 · 1hBDOCxn_oQ | — | Career, community & reporting | artifact existence UNKNOWN | title token only |
| 103 · C_jSaZxDWP8 | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 104 · NSTP01zk3EM | Shodan | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 105 · EMLHiInFpk0 | — | Prompt injection & jailbreak | artifact existence UNKNOWN | title token only |
| 106 · Q12DsNZCXjo | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 107 · nfIxs3s5CPc | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 108 · ZHgag2CUYcI | — | General security education | artifact existence UNKNOWN | title token only |
| 109 · ViLU16F1Gs4 | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 110 · 2qCxnW74rbM | — | General security education | artifact existence UNKNOWN | title token only |
| 111 · 5MD5ZRlcZcM | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 112 · k27Ixrpx6Xo | Raccoon | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 113 · 35jZ8fE0Igw | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 114 · 3GGej5YOxYM | — | General security education | artifact existence UNKNOWN | title token only |
| 115 · JEao8m44gNw | — | Career, community & reporting | artifact existence UNKNOWN | title token only |
| 116 · xjTGmGBQEmw | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 117 · 6oRO2fc3A4I | Google Dorking | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 118 · U1IXuuiiaEM | Kali, VirtualBox | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 119 · tRLVlYj0JMo | BlackWidow | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 120 · -PsCd6z7h5I | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 121 · YyNcMlIrBUQ | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 122 · 4TC798jABFk | Microsoft, Kali | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 123 · pHiWW0Iqft0 | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 124 · qh2l_cTTtlA | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 125 · XH0YbEq_KCE | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 126 · lEtAUTE3Ui8 | — | General security education | artifact existence UNKNOWN | title token only |
| 127 · dwyV8i9VdJk | OWASP | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 128 · Rnf4ipPGmSI | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 129 · 7Rij4hlBBRw | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 130 · F-8ZIVAfoOk | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 131 · 24ni7UUgR8A | — | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 132 · dTtfPtXHZMw | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 133 · kC4SnrXmsEk | — | Recon & scanning tooling | artifact existence UNKNOWN | title token only |
| 134 · wtwHYCBEsPE | Kali, VirtualBox | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 135 · 3LmqwzyBpME | OWASP, Kali, VirtualBox | Web/app vulnerability & bug bounty | artifact existence UNKNOWN | title token only |
| 136 · 5ccUvOGi8QA | — | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 137 · aFcFA3Lw0bA | — | Career, community & reporting | artifact existence UNKNOWN | title token only |
| 138 · yp5cOu1q68U | — | General security education | artifact existence UNKNOWN | title token only |
| 139 · -uFTS5A0YL4 | — | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 140 · qros-rVzp3E | — | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 141 · S3CZyu6WD7I | — | Virtual lab & platform setup | artifact existence UNKNOWN | title token only |
| 142 · JRgVbA_mCDQ | — | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 143 · TPKLu4a3A4E | Suricata | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 144 · o67NaMbjwaE | OPNsense | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 145 · -fR3ULmaM-c | — | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 146 · CcXYiFj9mBA | — | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 147 · RSNU-aUzfgA | Zenarmor | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 148 · XPC4lSXDfY4 | — | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 149 · OG8V2O-j9FE | Wazuh | Agent, MCP & tool security | artifact existence UNKNOWN | title token only |
| 150 · Vr4flc55S5c | Docker, TheHive, Cortex, MISP | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 151 · ovUuNQsW_FQ | TheHive, Cortex, MISP | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 152 · F9aCAYwP9do | TheHive, Cortex, MISP | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 153 · YuMn02vTe5k | Cortex | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 154 · Fhdxk4bmJCs | VirtualBox | Adversary emulation & methodology | artifact existence UNKNOWN | title token only |
| 155 · t51xiE4MAZg | Wazuh, TheHive | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |
| 156 · jNSYinFdWAI | Zenarmor, Wazuh | Blue-team SOC & detection infra | artifact existence UNKNOWN | title token only |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Defensive tooling candidates | ADOPT | Guardrail/evaluation tools map to defensive skills (dossier 16). | Rows containing guardrail tool names |
| Offensive tooling labels | AVOID | Catalogue only; no reproduction or command examples. | Rows containing offensive tool names |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 09-artifact-hunt.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
