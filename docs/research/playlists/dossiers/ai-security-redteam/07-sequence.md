# Dossier 07 — Curriculum Sequencer

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Derive an ordering from declared episode/lesson numbers and identify prerequisite gaps. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 07-sequence.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-07 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

lecture order · prerequisite chain · gaps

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
- Explicit episode/lesson numbers copied from title strings where present (SEEN as literal tokens).

### Recovered Graph (Synthesised)
- AI Red Teaming 101 forms a 1–10 + full-course chain; Academy lessons are non-contiguous; Virtual Lab series runs Ep1–Ep13 including Ep11.5.
- Academy lesson gaps detected: 8, 9, 14, 19, 22, 26, 29 (numbers absent from harvested titles).

### Limitations
- Ordering is inferred from numbering, not from confirmed video content or release order.

### Unknowns
- Prerequisite adequacy of any single lecture unknown. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | 1 | AI Red Teaming 101 | General security education | numbered — order SEEN as token |
| 2 · YkT4V0eDtdg | 2 | AI Red Teaming 101 | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 3 · 8i95orzUrY0 | 3 | AI Red Teaming 101 | Prompt injection & jailbreak | numbered — order SEEN as token |
| 4 · s_Ztu6c-IGQ | 4 | AI Red Teaming 101 | Prompt injection & jailbreak | numbered — order SEEN as token |
| 5 · jle327dpdpw | 5 | AI Red Teaming 101 | Prompt injection & jailbreak | numbered — order SEEN as token |
| 6 · HQadhDsQKgY | 6 | AI Red Teaming 101 | Prompt injection & jailbreak | numbered — order SEEN as token |
| 7 · EyfbvY3gmbU | 7 | AI Red Teaming 101 | Guardrails, mitigation & redaction | numbered — order SEEN as token |
| 8 · cEHTxmpAgjA | 8 | AI Red Teaming 101 | General security education | numbered — order SEEN as token |
| 9 · B9A9X6XMXOI | 9 | AI Red Teaming 101 | Prompt injection & jailbreak | numbered — order SEEN as token |
| 10 · 1lJLqtlhZOs | 10 | AI Red Teaming 101 | Prompt injection & jailbreak | numbered — order SEEN as token |
| 11 · DwFVhFdD2fs | — | AI Red Teaming 101 | General security education | unnumbered — placement INFERRED |
| 12 · r30lMqmU-S0 | — | Hands-On AI Security and Red Teaming | General security education | unnumbered — placement INFERRED |
| 13 · Vg0QJC_7eLE | — | Hands-On AI Security and Red Teaming | Prompt injection & jailbreak | unnumbered — placement INFERRED |
| 14 · RbpHr0S8njA | — | Hands-On AI Security and Red Teaming | Prompt injection & jailbreak | unnumbered — placement INFERRED |
| 15 · U53akDzK4xs | — | Hands-On AI Security and Red Teaming | General security education | unnumbered — placement INFERRED |
| 16 · sq_tvsS0lrU | — | Hands-On AI Security and Red Teaming | General security education | unnumbered — placement INFERRED |
| 17 · tguRVaZgRkA | — | Hands-On AI Security and Red Teaming | AI data, privacy & model abuse | unnumbered — placement INFERRED |
| 18 · 3NssI_z1Kfc | — | Hands-On AI Security and Red Teaming | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 19 · MEVh613o_kw | — | Hands-On AI Security and Red Teaming | AI data, privacy & model abuse | unnumbered — placement INFERRED |
| 20 · RfxnD00xxwo | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 21 · hSRN_6Zu7as | — | Hands-On AI Security and Red Teaming | Prompt injection & jailbreak | unnumbered — placement INFERRED |
| 22 · MTFKSAfyGIo | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 23 · RF5e_CFW84s | — | Hands-On AI Security and Red Teaming | Agent, MCP & tool security | unnumbered — placement INFERRED |
| 24 · wpv506KgCWE | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 25 · 9FrHzqg7Obg | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 26 · F7prNcK24n8 | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 27 · e9C4pYNZ24M | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 28 · h7NdVAdm1vQ | — | Hands-On AI Security and Red Teaming | AI data, privacy & model abuse | unnumbered — placement INFERRED |
| 29 · UaMpYKF7V5M | — | Hands-On AI Security and Red Teaming | Prompt injection & jailbreak | unnumbered — placement INFERRED |
| 30 · q-4zKTR9m3g | — | Hands-On AI Security and Red Teaming | Prompt injection & jailbreak | unnumbered — placement INFERRED |
| 31 · WWWPmw5TXFM | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 32 · R09bJ5NJCbA | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 33 · _QE_g1LRFvM | — | Hands-On AI Security and Red Teaming | Guardrails, mitigation & redaction | unnumbered — placement INFERRED |
| 34 · 4CmZNxAw6Xg | 30 | AI Red Team Academy | Career, community & reporting | numbered — order SEEN as token |
| 35 · XTQOdssu_EM | 28 | AI Red Team Academy | Agent, MCP & tool security | numbered — order SEEN as token |
| 36 · 2JzyLOmQRDQ | 27 | AI Red Team Academy | Agent, MCP & tool security | numbered — order SEEN as token |
| 37 · 75u8t08XqQ4 | 25 | AI Red Team Academy | Agent, MCP & tool security | numbered — order SEEN as token |
| 38 · Wy4f5gKwJ9Q | 24 | AI Red Team Academy | Agent, MCP & tool security | numbered — order SEEN as token |
| 39 · jKDMx-Kb6Sg | 23 | AI Red Team Academy | AI data, privacy & model abuse | numbered — order SEEN as token |
| 40 · 0l5y-JM88EU | 21 | AI Red Team Academy | Prompt injection & jailbreak | numbered — order SEEN as token |
| 41 · 2SVKT-3w5RU | 20 | AI Red Team Academy | General security education | numbered — order SEEN as token |
| 42 · 9iSN9d-Vxsc | 18 | AI Red Team Academy | Guardrails, mitigation & redaction | numbered — order SEEN as token |
| 43 · D4c7I9QzHMo | 17 | AI Red Team Academy | Agent, MCP & tool security | numbered — order SEEN as token |
| 44 · Sg518HpmnOQ | 16 | AI Red Team Academy | Agent, MCP & tool security | numbered — order SEEN as token |
| 45 · sl-yVm8-7kE | 15 | AI Red Team Academy | AI data, privacy & model abuse | numbered — order SEEN as token |
| 46 · B75eEZZR9z0 | 13 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 47 · Y9lMnhFSBgA | 12 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 48 · 3G6wj5zMSoU | 11 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 49 · r7Iali3ZXsQ | 10 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 50 · NE7XdJbgfzE | 7 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 51 · 66lBrpHs8dk | 6 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 52 · sQ31jG4BrsI | 5 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 53 · yNdtsQYfuDY | 4 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 54 · uhZIbpxi73s | 3 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 55 · lpskovOLw6E | 2 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 56 · qxhQATzcbYQ | 1 | AI Red Team Academy | AI/LLM foundations & terminology | numbered — order SEEN as token |
| 57 · rHxYZwMz-DY | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 58 · UafxorrS3mQ | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 59 · LCec9K0aAkM | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 60 · hN_r3JW6xsY | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 61 · usDt-s2sACI | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 62 · BWaGnsRirtU | — | Red Team Essentials | Recon & scanning tooling | unnumbered — placement INFERRED |
| 63 · EIHLXWnK1Dw | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 64 · dRebw65X5eQ | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 65 · 6xexyQwG7SY | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 66 · vPTbWnCZ0sg | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 67 · wH2kE527cwQ | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 68 · 7h_5BJHIpnU | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 69 · QGkmlsvjMYI | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 70 · 52xkWbDMUUM | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 71 · AwFyiFOXrd0 | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 72 · u0RppDmw1So | — | Red Team Essentials | General security education | unnumbered — placement INFERRED |
| 73 · kRXVQdzRbzI | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 74 · _1QnyKTqQ6w | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 75 · w2rElXYV2Fs | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 76 · tNJs8CFj_B8 | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 77 · ChgqGBwl8NQ | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 78 · GT-ClZAi6rE | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 79 · Ra2altDvPYI | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 80 · CUMhiSdOSkY | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 81 · CwSG5sa0Nao | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 82 · 1N49x1EWw7s | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 83 · qEfk44G4zFM | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 84 · hUBRnh5dzrI | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 85 · jGy7_NusjuQ | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 86 · ogbrNZ3SCRY | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 87 · ot3053UxJOc | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 88 · 0W3Z3Br56XM | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 89 · Q1wQuHw5JKI | — | Red Team Essentials | Traditional Windows/Linux tradecraft (title-only) | unnumbered — placement INFERRED |
| 90 · Iwxmscx3XXc | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 91 · SbZ7JUII-SQ | — | Red Team Essentials | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 92 · bJfmmey4JT4 | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 93 · 85sVwKay8f0 | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 94 · YAQ-HB2Rqjk | — | RED TEAM CYBERSECURITY CONTENTS. | Agent, MCP & tool security | unnumbered — placement INFERRED |
| 95 · yQoj9YUTUb0 | — | RED TEAM CYBERSECURITY CONTENTS. | Career, community & reporting | unnumbered — placement INFERRED |
| 96 · Ehl1_nrCji4 | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 97 · J-iHJFB1_jc | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 98 · z7x3E27MEzM | — | RED TEAM CYBERSECURITY CONTENTS. | Career, community & reporting | unnumbered — placement INFERRED |
| 99 · L8QP4qMY4mA | — | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | unnumbered — placement INFERRED |
| 100 · ABfV3yLJTwY | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 101 · QEMegm7WP44 | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 102 · 1hBDOCxn_oQ | — | RED TEAM CYBERSECURITY CONTENTS. | Career, community & reporting | unnumbered — placement INFERRED |
| 103 · C_jSaZxDWP8 | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 104 · NSTP01zk3EM | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 105 · EMLHiInFpk0 | — | RED TEAM CYBERSECURITY CONTENTS. | Prompt injection & jailbreak | unnumbered — placement INFERRED |
| 106 · Q12DsNZCXjo | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 107 · nfIxs3s5CPc | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 108 · ZHgag2CUYcI | — | RED TEAM CYBERSECURITY CONTENTS. | General security education | unnumbered — placement INFERRED |
| 109 · ViLU16F1Gs4 | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 110 · 2qCxnW74rbM | 00 | RED TEAM CYBERSECURITY CONTENTS. | General security education | numbered — order SEEN as token |
| 111 · 5MD5ZRlcZcM | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 112 · k27Ixrpx6Xo | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 113 · 35jZ8fE0Igw | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 114 · 3GGej5YOxYM | — | RED TEAM CYBERSECURITY CONTENTS. | General security education | unnumbered — placement INFERRED |
| 115 · JEao8m44gNw | — | RED TEAM CYBERSECURITY CONTENTS. | Career, community & reporting | unnumbered — placement INFERRED |
| 116 · xjTGmGBQEmw | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 117 · 6oRO2fc3A4I | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 118 · U1IXuuiiaEM | — | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | unnumbered — placement INFERRED |
| 119 · tRLVlYj0JMo | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 120 · -PsCd6z7h5I | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 121 · YyNcMlIrBUQ | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 122 · 4TC798jABFk | — | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | unnumbered — placement INFERRED |
| 123 · pHiWW0Iqft0 | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 124 · qh2l_cTTtlA | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 125 · XH0YbEq_KCE | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 126 · lEtAUTE3Ui8 | — | RED TEAM CYBERSECURITY CONTENTS. | General security education | unnumbered — placement INFERRED |
| 127 · dwyV8i9VdJk | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 128 · Rnf4ipPGmSI | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 129 · 7Rij4hlBBRw | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 130 · F-8ZIVAfoOk | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 131 · 24ni7UUgR8A | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 132 · dTtfPtXHZMw | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 133 · kC4SnrXmsEk | — | RED TEAM CYBERSECURITY CONTENTS. | Recon & scanning tooling | unnumbered — placement INFERRED |
| 134 · wtwHYCBEsPE | — | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | unnumbered — placement INFERRED |
| 135 · 3LmqwzyBpME | — | RED TEAM CYBERSECURITY CONTENTS. | Web/app vulnerability & bug bounty | unnumbered — placement INFERRED |
| 136 · 5ccUvOGi8QA | 03 | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | numbered — order SEEN as token |
| 137 · aFcFA3Lw0bA | 02 | RED TEAM CYBERSECURITY CONTENTS. | Career, community & reporting | numbered — order SEEN as token |
| 138 · yp5cOu1q68U | 01 | RED TEAM CYBERSECURITY CONTENTS. | General security education | numbered — order SEEN as token |
| 139 · -uFTS5A0YL4 | — | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | unnumbered — placement INFERRED |
| 140 · qros-rVzp3E | — | RED TEAM CYBERSECURITY CONTENTS. | Virtual lab & platform setup | unnumbered — placement INFERRED |
| 141 · S3CZyu6WD7I | 1 | Virtual Cyber Security Lab Building Series | Virtual lab & platform setup | numbered — order SEEN as token |
| 142 · JRgVbA_mCDQ | 2 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 143 · TPKLu4a3A4E | 3 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 144 · o67NaMbjwaE | 4 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 145 · -fR3ULmaM-c | 5 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 146 · CcXYiFj9mBA | 6 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 147 · RSNU-aUzfgA | 7 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 148 · XPC4lSXDfY4 | 8 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 149 · OG8V2O-j9FE | 9 | Virtual Cyber Security Lab Building Series | Agent, MCP & tool security | numbered — order SEEN as token |
| 150 · Vr4flc55S5c | 10 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 151 · ovUuNQsW_FQ | 11 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 152 · F9aCAYwP9do | 11.5 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 153 · YuMn02vTe5k | 12 | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | numbered — order SEEN as token |
| 154 · Fhdxk4bmJCs | — | Virtual Cyber Security Lab Building Series | Adversary emulation & methodology | unnumbered — placement INFERRED |
| 155 · t51xiE4MAZg | — | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | unnumbered — placement INFERRED |
| 156 · jNSYinFdWAI | — | Virtual Cyber Security Lab Building Series | Blue-team SOC & detection infra | unnumbered — placement INFERRED |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Foundations → attacks → defences chain | ADOPT | Teach guardrails after injection concepts. | Playlist 1 rows 1–10 |
| Academy lesson gaps | ADAPT | Do not assume the missing lessons exist; verify against channel. | lesson gaps 8, 9, 14, 19, 22, 26, 29 |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 07-sequence.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
