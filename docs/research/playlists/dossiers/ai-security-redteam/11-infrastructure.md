# Dossier 11 — Infrastructure Analyst

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Record infrastructure and tooling signals literally present in titles; propose only isolated defensive lab use. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 11-infrastructure.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-11 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

infra/tooling signals · deployment topics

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
- Tool/platform names present as title tokens are copied verbatim (SEEN strings).

### Recovered Graph (Synthesised)
- Clusters: OPNsense/Suricata/Zenarmor network defence; Wazuh/TheHive/Cortex/MISP SOC stack; Docker/VirtualBox/WSL/Kali lab platform.
- Deployment topics are title-level signals; no configuration was inspected.

### Limitations
- No architecture diagram, manifest or configuration file is present in the packet.

### Unknowns
- Actual deployment topology inside any video unknown. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 2 · YkT4V0eDtdg | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 3 · 8i95orzUrY0 | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 4 · s_Ztu6c-IGQ | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 5 · jle327dpdpw | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 6 · HQadhDsQKgY | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 7 · EyfbvY3gmbU | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 8 · cEHTxmpAgjA | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 9 · B9A9X6XMXOI | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 10 · 1lJLqtlhZOs | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 11 · DwFVhFdD2fs | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 12 · r30lMqmU-S0 | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 13 · Vg0QJC_7eLE | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 14 · RbpHr0S8njA | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 15 · U53akDzK4xs | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 16 · sq_tvsS0lrU | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 17 · tguRVaZgRkA | — | AI data, privacy & model abuse | isolated lab only | SEEN token / INFERRED relevance |
| 18 · 3NssI_z1Kfc | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 19 · MEVh613o_kw | — | AI data, privacy & model abuse | isolated lab only | SEEN token / INFERRED relevance |
| 20 · RfxnD00xxwo | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 21 · hSRN_6Zu7as | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 22 · MTFKSAfyGIo | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 23 · RF5e_CFW84s | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 24 · wpv506KgCWE | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 25 · 9FrHzqg7Obg | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 26 · F7prNcK24n8 | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 27 · e9C4pYNZ24M | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 28 · h7NdVAdm1vQ | — | AI data, privacy & model abuse | isolated lab only | SEEN token / INFERRED relevance |
| 29 · UaMpYKF7V5M | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 30 · q-4zKTR9m3g | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 31 · WWWPmw5TXFM | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 32 · R09bJ5NJCbA | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 33 · _QE_g1LRFvM | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 34 · 4CmZNxAw6Xg | — | Career, community & reporting | isolated lab only | SEEN token / INFERRED relevance |
| 35 · XTQOdssu_EM | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 36 · 2JzyLOmQRDQ | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 37 · 75u8t08XqQ4 | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 38 · Wy4f5gKwJ9Q | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 39 · jKDMx-Kb6Sg | — | AI data, privacy & model abuse | isolated lab only | SEEN token / INFERRED relevance |
| 40 · 0l5y-JM88EU | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 41 · 2SVKT-3w5RU | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 42 · 9iSN9d-Vxsc | — | Guardrails, mitigation & redaction | isolated lab only | SEEN token / INFERRED relevance |
| 43 · D4c7I9QzHMo | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 44 · Sg518HpmnOQ | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 45 · sl-yVm8-7kE | — | AI data, privacy & model abuse | isolated lab only | SEEN token / INFERRED relevance |
| 46 · B75eEZZR9z0 | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 47 · Y9lMnhFSBgA | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 48 · 3G6wj5zMSoU | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 49 · r7Iali3ZXsQ | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 50 · NE7XdJbgfzE | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 51 · 66lBrpHs8dk | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 52 · sQ31jG4BrsI | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 53 · yNdtsQYfuDY | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 54 · uhZIbpxi73s | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 55 · lpskovOLw6E | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 56 · qxhQATzcbYQ | — | AI/LLM foundations & terminology | isolated lab only | SEEN token / INFERRED relevance |
| 57 · rHxYZwMz-DY | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 58 · UafxorrS3mQ | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 59 · LCec9K0aAkM | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 60 · hN_r3JW6xsY | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 61 · usDt-s2sACI | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 62 · BWaGnsRirtU | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 63 · EIHLXWnK1Dw | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 64 · dRebw65X5eQ | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 65 · 6xexyQwG7SY | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 66 · vPTbWnCZ0sg | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 67 · wH2kE527cwQ | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 68 · 7h_5BJHIpnU | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 69 · QGkmlsvjMYI | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 70 · 52xkWbDMUUM | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 71 · AwFyiFOXrd0 | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 72 · u0RppDmw1So | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 73 · kRXVQdzRbzI | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 74 · _1QnyKTqQ6w | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 75 · w2rElXYV2Fs | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 76 · tNJs8CFj_B8 | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 77 · ChgqGBwl8NQ | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 78 · GT-ClZAi6rE | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 79 · Ra2altDvPYI | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 80 · CUMhiSdOSkY | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 81 · CwSG5sa0Nao | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 82 · 1N49x1EWw7s | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 83 · qEfk44G4zFM | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 84 · hUBRnh5dzrI | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 85 · jGy7_NusjuQ | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 86 · ogbrNZ3SCRY | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 87 · ot3053UxJOc | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 88 · 0W3Z3Br56XM | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 89 · Q1wQuHw5JKI | — | Traditional Windows/Linux tradecraft (title-only) | isolated lab only | SEEN token / INFERRED relevance |
| 90 · Iwxmscx3XXc | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 91 · SbZ7JUII-SQ | — | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 92 · bJfmmey4JT4 | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 93 · 85sVwKay8f0 | Shodan | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 94 · YAQ-HB2Rqjk | — | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 95 · yQoj9YUTUb0 | — | Career, community & reporting | isolated lab only | SEEN token / INFERRED relevance |
| 96 · Ehl1_nrCji4 | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 97 · J-iHJFB1_jc | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 98 · z7x3E27MEzM | — | Career, community & reporting | isolated lab only | SEEN token / INFERRED relevance |
| 99 · L8QP4qMY4mA | WSL | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 100 · ABfV3yLJTwY | OWASP | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 101 · QEMegm7WP44 | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 102 · 1hBDOCxn_oQ | — | Career, community & reporting | isolated lab only | SEEN token / INFERRED relevance |
| 103 · C_jSaZxDWP8 | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 104 · NSTP01zk3EM | Shodan | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 105 · EMLHiInFpk0 | — | Prompt injection & jailbreak | isolated lab only | SEEN token / INFERRED relevance |
| 106 · Q12DsNZCXjo | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 107 · nfIxs3s5CPc | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 108 · ZHgag2CUYcI | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 109 · ViLU16F1Gs4 | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 110 · 2qCxnW74rbM | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 111 · 5MD5ZRlcZcM | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 112 · k27Ixrpx6Xo | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 113 · 35jZ8fE0Igw | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 114 · 3GGej5YOxYM | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 115 · JEao8m44gNw | — | Career, community & reporting | isolated lab only | SEEN token / INFERRED relevance |
| 116 · xjTGmGBQEmw | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 117 · 6oRO2fc3A4I | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 118 · U1IXuuiiaEM | Kali, VirtualBox | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 119 · tRLVlYj0JMo | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 120 · -PsCd6z7h5I | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 121 · YyNcMlIrBUQ | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 122 · 4TC798jABFk | Kali | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 123 · pHiWW0Iqft0 | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 124 · qh2l_cTTtlA | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 125 · XH0YbEq_KCE | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 126 · lEtAUTE3Ui8 | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 127 · dwyV8i9VdJk | OWASP | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 128 · Rnf4ipPGmSI | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 129 · 7Rij4hlBBRw | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 130 · F-8ZIVAfoOk | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 131 · 24ni7UUgR8A | — | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 132 · dTtfPtXHZMw | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 133 · kC4SnrXmsEk | — | Recon & scanning tooling | isolated lab only | SEEN token / INFERRED relevance |
| 134 · wtwHYCBEsPE | Kali, VirtualBox | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 135 · 3LmqwzyBpME | OWASP, Kali, VirtualBox | Web/app vulnerability & bug bounty | isolated lab only | SEEN token / INFERRED relevance |
| 136 · 5ccUvOGi8QA | — | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 137 · aFcFA3Lw0bA | — | Career, community & reporting | isolated lab only | SEEN token / INFERRED relevance |
| 138 · yp5cOu1q68U | — | General security education | isolated lab only | SEEN token / INFERRED relevance |
| 139 · -uFTS5A0YL4 | — | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 140 · qros-rVzp3E | — | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 141 · S3CZyu6WD7I | — | Virtual lab & platform setup | isolated lab only | SEEN token / INFERRED relevance |
| 142 · JRgVbA_mCDQ | — | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 143 · TPKLu4a3A4E | Suricata | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 144 · o67NaMbjwaE | OPNsense | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 145 · -fR3ULmaM-c | — | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 146 · CcXYiFj9mBA | — | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 147 · RSNU-aUzfgA | Zenarmor | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 148 · XPC4lSXDfY4 | — | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 149 · OG8V2O-j9FE | Wazuh | Agent, MCP & tool security | isolated lab only | SEEN token / INFERRED relevance |
| 150 · Vr4flc55S5c | Docker, TheHive, Cortex, MISP | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 151 · ovUuNQsW_FQ | TheHive, Cortex, MISP | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 152 · F9aCAYwP9do | TheHive, Cortex, MISP | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 153 · YuMn02vTe5k | Cortex | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 154 · Fhdxk4bmJCs | VirtualBox | Adversary emulation & methodology | isolated lab only | SEEN token / INFERRED relevance |
| 155 · t51xiE4MAZg | Wazuh, TheHive | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |
| 156 · jNSYinFdWAI | Zenarmor, Wazuh | Blue-team SOC & detection infra | isolated lab only | SEEN token / INFERRED relevance |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Defensive SOC lab stack | ADOPT | Rebuild as an isolated, instrumented blue-team range. | Playlist 6 rows |
| Offensive tooling titles | AVOID | No installation or execution guidance authored. | Playlist 4/5 offensive rows |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 11-infrastructure.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
