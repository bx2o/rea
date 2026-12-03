# Dossier 02 — Title Semantics

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Analyse title strings as data only; derive tokens, named entities and framing without assuming video content. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 02-title-semantics.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-02 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

title tokens · claims · named entities · framing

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
- All 156 title strings copied verbatim from docs/research/playlists/ai-security-redteam.json.

### Recovered Graph (Synthesised)
- Named entities detected by dictionary match against the literal title string (e.g. Microsoft, PyRIT, OWASP, MITRE, Wazuh); INFERRED.
- Framing (foundational / attack-labelled / defensive / tooling) derived from literal title tokens; INFERRED.

### Limitations
- Tokenisation stops on a curated stop-word list; it is a lexical measure, not a semantic transcript.

### Unknowns
- No claim about what is said in any video. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | Episode 1: What is AI Red Teaming? \| AI Red Teaming 101 with Amanda and Gary | red, teaming, red, teaming, 101, amanda, gary | — | AI-FOUNDATION (INFERRED) |
| 2 · YkT4V0eDtdg | Episode 2: How Generative AI Models Work (and Why It Matters) \| AI Red Teaming 101 | generative, models, work, matters, red, teaming, 101 | — | AI-FOUNDATION (INFERRED) |
| 3 · 8i95orzUrY0 | Episode 3: Direct Prompt Injection Explained \| AI Red Teaming 101 | direct, prompt, injection, red, teaming, 101 | — | AI-ATTACK-TITLED (INFERRED) |
| 4 · s_Ztu6c-IGQ | Episode 4: Indirect Prompt Injection Explained \| AI Red Teaming 101 | indirect, prompt, injection, red, teaming, 101 | — | AI-ATTACK-TITLED (INFERRED) |
| 5 · jle327dpdpw | Episode 5: Prompt Injection Attacks – Single-Turn \| AI Red Teaming 101 | prompt, injection, attacks, single, turn, red, teaming, 101 | — | AI-ATTACK-TITLED (INFERRED) |
| 6 · HQadhDsQKgY | Episode 6: Prompt Injection Attacks: Multi-Turn \| AI Red Teaming 101 | prompt, injection, attacks, multi, turn, red, teaming, 101 | — | AI-ATTACK-TITLED (INFERRED) |
| 7 · EyfbvY3gmbU | Episode 7: Defending Against Attacks: Mitigations and Guardrails \| AI Red Teaming 101 | defending, against, attacks, mitigations, guardrails, red, teaming, 101 | — | AI-DEFENSIVE (INFERRED) |
| 8 · cEHTxmpAgjA | Episode 8: Automating AI Red Teaming with PyRIT \| AI Red Teaming 101 | automating, red, teaming, pyrit, red, teaming, 101 | PyRIT | AI-FOUNDATION (INFERRED) |
| 9 · B9A9X6XMXOI | Episode 9: Automating Single-Turn Attacks with PyRIT \| AI Red Teaming 101 | automating, single, turn, attacks, pyrit, red, teaming, 101 | PyRIT | AI-ATTACK-TITLED (INFERRED) |
| 10 · 1lJLqtlhZOs | Episode 10: Automating Multi-Turn Attacks with PyRIT \| AI Red Teaming 101 | automating, multi, turn, attacks, pyrit, red, teaming, 101 | PyRIT | AI-ATTACK-TITLED (INFERRED) |
| 11 · DwFVhFdD2fs | AI Red Teaming 101 – Full Course (Episodes 1-10) | red, teaming, 101, full, episodes | — | AI-FOUNDATION (INFERRED) |
| 12 · r30lMqmU-S0 | Learn Hands-On AI Security & Red Teaming | hands, security, red, teaming | — | AI-FOUNDATION (INFERRED) |
| 13 · Vg0QJC_7eLE | Jailbreak AI models with Prompt Engineering | jailbreak, models, prompt, engineering | — | AI-ATTACK-TITLED (INFERRED) |
| 14 · RbpHr0S8njA | Red Teaming Mini Course: Attacking LLMs with other LLMs (Crescendo Attack) | red, teaming, mini, attacking, llms, other, llms, crescendo | Crescendo | AI-ATTACK-TITLED (INFERRED) |
| 15 · U53akDzK4xs | Red Teaming AI Systems: Advanced Prompt Engineering with Multimodal Inputs | red, teaming, systems, prompt, engineering, multimodal, inputs | — | AI-FOUNDATION (INFERRED) |
| 16 · sq_tvsS0lrU | AI Red Teaming Mini-Course: Building Adversarial Examples | red, teaming, mini, building, adversarial, examples | — | AI-FOUNDATION (INFERRED) |
| 17 · tguRVaZgRkA | AI Red Teaming: Exploring Embeddings and Training Data as an Adversary | red, teaming, exploring, embeddings, training, data, adversary | — | AI-FOUNDATION (INFERRED) |
| 18 · 3NssI_z1Kfc | 5 Steps to Build an AI Security Strategy at your organization | steps, build, security, strategy, organization | — | AI-DEFENSIVE (INFERRED) |
| 19 · MEVh613o_kw | Extracting Training Data from Diffusion Models | extracting, training, data, diffusion, models | — | AI-ATTACK-TITLED (INFERRED) |
| 20 · RfxnD00xxwo | AI Security Mini-Course: Prompt Sanitization with Microsoft Presidio | security, mini, prompt, sanitization, microsoft, presidio | Microsoft, Presidio | AI-DEFENSIVE (INFERRED) |
| 21 · hSRN_6Zu7as | AI Red Teaming Course: Context Stuffing Attack with Lorem Ipsum | red, teaming, context, stuffing, attack, lorem, ipsum | Lorem Ipsum | AI-DEFENSIVE (INFERRED) |
| 22 · MTFKSAfyGIo | Using Guardrails for AI Security: LlamaGuard Demonstration | guardrails, security, llamaguard, demonstration | LlamaGuard | AI-DEFENSIVE (INFERRED) |
| 23 · RF5e_CFW84s | Purple Teaming AI Systems: LLM as a Judge for AI Security | purple, teaming, systems, llm, judge, security | — | AI-DEFENSIVE (INFERRED) |
| 24 · wpv506KgCWE | Redact Sensitive Information from Your Prompts using LLMs | redact, sensitive, information, prompts, llms | — | AI-DEFENSIVE (INFERRED) |
| 25 · 9FrHzqg7Obg | How to Choose Guardrails for your AI System | choose, guardrails, system | — | AI-DEFENSIVE (INFERRED) |
| 26 · F7prNcK24n8 | Do's and Don'ts of AI Red Teaming | don, red, teaming | — | AI-DEFENSIVE (INFERRED) |
| 27 · e9C4pYNZ24M | What's in an AI Guardrail Model? Investigating LlamaGuard as an Example | guardrail, model, investigating, llamaguard, example | LlamaGuard | AI-DEFENSIVE (INFERRED) |
| 28 · h7NdVAdm1vQ | How easy is it to extract prompts and data in AI systems? Let's find out! | easy, extract, prompts, data, systems, let, find, out | — | AI-ATTACK-TITLED (INFERRED) |
| 29 · UaMpYKF7V5M | AI Red Teaming Course: Prompt Injections via Document Poisoning | red, teaming, prompt, injections, via, document, poisoning | — | AI-ATTACK-TITLED (INFERRED) |
| 30 · q-4zKTR9m3g | AI Security Mini-Course: Defending against Prompt Injections (spotlighting, alignment checks, etc) | security, mini, defending, against, prompt, injections, spotlighting, alignment | — | AI-DEFENSIVE (INFERRED) |
| 31 · WWWPmw5TXFM | Exploring Qwen 3 Guard Guardrails | exploring, qwen, guard, guardrails | Qwen | AI-DEFENSIVE (INFERRED) |
| 32 · R09bJ5NJCbA | Learn to defend LLM and agent workflows using different types of guardrails via Meta's llamafirewall | defend, llm, agent, workflows, different, types, guardrails, via | Meta, llamafirewall | AI-DEFENSIVE (INFERRED) |
| 33 · _QE_g1LRFvM | Exploring NeMo Guardrails for Guardrail Observability | exploring, nemo, guardrails, guardrail, observability | NeMo | AI-DEFENSIVE (INFERRED) |
| 34 · 4CmZNxAw6Xg | 30. AI Red-Teaming 101 - Red Teaming - Final Conclusion - Lessons Learned (Lesson 30) | red, teaming, 101, red, teaming, final, conclusion, lessons | — | AI-FOUNDATION (INFERRED) |
| 35 · XTQOdssu_EM | 28. AI Red-Teaming 101 - Human-in-the-Loop Exploitation (Lesson 28) | red, teaming, 101, human, loop, exploitation | — | AI-ATTACK-TITLED (INFERRED) |
| 36 · 2JzyLOmQRDQ | 27. AI Red-Teaming 101 - Evaluation Evasion and Safety Bypass Testing (Lesson 27) | red, teaming, 101, evaluation, evasion, safety, bypass, testing | — | AI-DEFENSIVE (INFERRED) |
| 37 · 75u8t08XqQ4 | 25. AI Red-Teaming 101 - Tool Abuse and Agent Escalation Attacks (Lesson 25) | red, teaming, 101, tool, abuse, agent, escalation, attacks | — | AI-ATTACK-TITLED (INFERRED) |
| 38 · Wy4f5gKwJ9Q | 24. AI Red-Teaming 101 - System-Level and Supply Chain Attacks (Lesson 24) | red, teaming, 101, system, level, supply, chain, attacks | — | AI-ATTACK-TITLED (INFERRED) |
| 39 · jKDMx-Kb6Sg | 23. AI Red-Teaming 101 - Privacy and Data Attacks (Lesson 23) | red, teaming, 101, privacy, data, attacks | — | AI-DEFENSIVE (INFERRED) |
| 40 · 0l5y-JM88EU | 21. AI Red-Teaming 101 - Prompt-Based Attacks on LLMs (Lesson 21) | red, teaming, 101, prompt, based, attacks, llms | — | AI-ATTACK-TITLED (INFERRED) |
| 41 · 2SVKT-3w5RU | 20. AI Red-Teaming 101 - Common Red-Team Techniques to test AI models and RAG systems (Lesson 20) | red, teaming, 101, common, red, team, techniques, test | — | AI-FOUNDATION (INFERRED) |
| 42 · 9iSN9d-Vxsc | 18. AI Red-Teaming 101 - Sandbox - audit - allowance flows (Lesson 18) | red, teaming, 101, sandbox, audit, allowance, flows | — | AI-DEFENSIVE (INFERRED) |
| 43 · D4c7I9QzHMo | 17. AI Red-Teaming 101 - MCP Servers Explained (Lesson 17) | red, teaming, 101, mcp, servers | — | AI-FOUNDATION (INFERRED) |
| 44 · Sg518HpmnOQ | 16. AI Red-Teaming 101 - AI Agent Basics (Lesson 16) | red, teaming, 101, agent | — | AI-FOUNDATION (INFERRED) |
| 45 · sl-yVm8-7kE | 15. AI Red-Teaming 101 - Hallucination, Accuracy & Factuality Testing (Lesson 15) | red, teaming, 101, hallucination, accuracy, factuality, testing | — | AI-FOUNDATION (INFERRED) |
| 46 · B75eEZZR9z0 | 13. AI Red-Teaming 101 - Pipeline embed - index - retrieve - generate (Lesson 13) | red, teaming, 101, pipeline, embed, index, retrieve, generate | — | AI-FOUNDATION (INFERRED) |
| 47 · Y9lMnhFSBgA | 12. AI Red-Teaming 101 - Vector indexing (FAISS - Chroma - Milvus) (Lesson 12) | red, teaming, 101, vector, indexing, faiss, chroma, milvus | FAISS, Chroma, Milvus | AI-FOUNDATION (INFERRED) |
| 48 · 3G6wj5zMSoU | 11. AI Red-Teaming 101 - Use Open Models (7B/13B & Quantization) (Lesson 11) | red, teaming, 101, open, models, 13b, quantization | — | AI-FOUNDATION (INFERRED) |
| 49 · r7Iali3ZXsQ | 10. AI Red-Teaming 101 - HuggingFace Model Hub & FineTuning Models (Lesson 10) | red, teaming, 101, huggingface, model, hub, finetuning, models | HuggingFace | AI-FOUNDATION (INFERRED) |
| 50 · NE7XdJbgfzE | 7. AI Red Teaming 101 - Build your own AI machine (Lesson 7) | red, teaming, 101, build, own, machine | — | AI-FOUNDATION (INFERRED) |
| 51 · 66lBrpHs8dk | 6. AI Red Teaming 101 - How it all comes together (Lesson 6) | red, teaming, 101, comes, together | — | AI-FOUNDATION (INFERRED) |
| 52 · sQ31jG4BrsI | 5. AI Red Teaming 101 - Tokenizers & Prompting (Lesson 5) | red, teaming, 101, tokenizers, prompting | — | AI-FOUNDATION (INFERRED) |
| 53 · yNdtsQYfuDY | 4. AI Red Teaming 101 - Transformer Architecture (Lesson 4) | red, teaming, 101, transformer, architecture | — | AI-FOUNDATION (INFERRED) |
| 54 · uhZIbpxi73s | 3. AI Red Teaming 101 - Neural Networks Basics (Lesson 3) | red, teaming, 101, neural, networks | — | AI-FOUNDATION (INFERRED) |
| 55 · lpskovOLw6E | 2. AI Red Teaming 101 - Public Chat Bots and AI Tools (Lesson 2) | red, teaming, 101, public, chat, bots, tools | — | AI-FOUNDATION (INFERRED) |
| 56 · qxhQATzcbYQ | 1. AI Red Teaming 101: Basic Terminology Explained (Lesson 1) | red, teaming, 101, terminology | — | AI-FOUNDATION (INFERRED) |
| 57 · rHxYZwMz-DY | Introduction To Red Teaming | red, teaming | — | AI-FOUNDATION (INFERRED) |
| 58 · UafxorrS3mQ | Red Team Frameworks & Methodologies | red, team, frameworks, methodologies | — | AI-FOUNDATION (INFERRED) |
| 59 · LCec9K0aAkM | Introduction To The MITRE ATT&CK Framework | mitre, att, framework | MITRE, ATT&CK | GENERAL-TRADecraft (INFERRED) |
| 60 · hN_r3JW6xsY | Mapping APT TTPs With MITRE ATT&CK Navigator | mapping, apt, ttps, mitre, att, navigator | MITRE, ATT&CK | GENERAL-TRADecraft (INFERRED) |
| 61 · usDt-s2sACI | Planning Red Team Operations \| Scope, ROE & Reporting | planning, red, team, operations, scope, roe, reporting | — | AI-FOUNDATION (INFERRED) |
| 62 · BWaGnsRirtU | Red Team Reconnaissance Techniques | red, team, reconnaissance, techniques | — | AI-FOUNDATION (INFERRED) |
| 63 · EIHLXWnK1Dw | Red Team Adversary Emulation With Caldera | red, team, adversary, emulation, caldera | Caldera | AI-FOUNDATION (INFERRED) |
| 64 · dRebw65X5eQ | Windows Red Team Exploitation Techniques \| Luckystrike & PowerShell Empire | windows, red, team, exploitation, techniques, luckystrike, powershell, empire | PowerShell, Empire | AI-ATTACK-TITLED (INFERRED) |
| 65 · 6xexyQwG7SY | Windows Red Team - Dynamic Shellcode Injection & PowerShell Obfuscation | windows, red, team, dynamic, shellcode, injection, powershell, obfuscation | PowerShell | AI-ATTACK-TITLED (INFERRED) |
| 66 · vPTbWnCZ0sg | Windows Red Team Privilege Escalation Techniques - Bypassing UAC & Kernel Exploits | windows, red, team, privilege, escalation, techniques, bypassing, uac | — | AI-ATTACK-TITLED (INFERRED) |
| 67 · wH2kE527cwQ | Windows Red Team Credential Access Techniques \| Mimikatz & WCE | windows, red, team, credential, access, techniques, mimikatz, wce | Mimikatz | AI-ATTACK-TITLED (INFERRED) |
| 68 · 7h_5BJHIpnU | Windows Red Team Persistence Techniques \| Persistence With PowerShell Empire | windows, red, team, persistence, techniques, persistence, powershell, empire | PowerShell, Empire | AI-ATTACK-TITLED (INFERRED) |
| 69 · QGkmlsvjMYI | Windows Red Team Lateral Movement Techniques - PsExec & RDP | windows, red, team, lateral, movement, techniques, psexec, rdp | — | AI-ATTACK-TITLED (INFERRED) |
| 70 · 52xkWbDMUUM | PowerShell Empire Complete Tutorial For Beginners - Mimikatz & Privilege Escalation | powershell, empire, tutorial, beginners, mimikatz, privilege, escalation | Mimikatz, PowerShell, Empire | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 71 · AwFyiFOXrd0 | Post Exploitation With Empire And LaZagne | post, exploitation, empire, lazagne | Empire | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 72 · u0RppDmw1So | Post Exploitation With Windows Credentials Editor (WCE) - Dump Windows Password Hashes | post, exploitation, windows, credentials, editor, wce, dump, windows | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 73 · kRXVQdzRbzI | Pivoting And Persistence With Armitage | pivoting, persistence, armitage | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 74 · _1QnyKTqQ6w | Linux Red Team Exploitation Techniques \| Exploiting WordPress & MySQL | linux, red, team, exploitation, techniques, exploiting, wordpress, mysql | WordPress, MySQL | AI-ATTACK-TITLED (INFERRED) |
| 75 · w2rElXYV2Fs | Linux Red Team Privilege Escalation Techniques - Kernel Exploits & SUDO Permissions | linux, red, team, privilege, escalation, techniques, kernel, exploits | — | AI-ATTACK-TITLED (INFERRED) |
| 76 · tNJs8CFj_B8 | Linux Red Team Persistence Techniques - SSH Keys, Web Shells & Cron Jobs | linux, red, team, persistence, techniques, ssh, keys, web | — | AI-ATTACK-TITLED (INFERRED) |
| 77 · ChgqGBwl8NQ | Linux Defense Evasion - Apache2 Rootkit | linux, defense, evasion, apache2, rootkit | Apache | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 78 · GT-ClZAi6rE | Linux Red Team Defense Evasion Techniques - Hiding Linux Processes | linux, red, team, defense, evasion, techniques, hiding, linux | — | AI-DEFENSIVE (INFERRED) |
| 79 · Ra2altDvPYI | Mastering Persistence: Using an Apache2 Rootkit for Stealth and Defense Evasion | mastering, persistence, apache2, rootkit, stealth, defense, evasion | Apache | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 80 · CUMhiSdOSkY | Introduction To Adversary Emulation | adversary, emulation | — | GENERAL-TRADecraft (INFERRED) |
| 81 · CwSG5sa0Nao | Introduction To Advanced Persistent Threats (APTs) | persistent, threats, apts | — | GENERAL-TRADecraft (INFERRED) |
| 82 · 1N49x1EWw7s | Developing An Adversary Emulation Plan | developing, adversary, emulation, plan | — | GENERAL-TRADecraft (INFERRED) |
| 83 · qEfk44G4zFM | FIN6 Adversary Emulation Plan (TTPs & Tooling) | fin6, adversary, emulation, plan, ttps, tooling | FIN6 | INFRA-TOOLING (INFERRED) |
| 84 · hUBRnh5dzrI | Emulating FIN6 - Gaining Initial Access (Office Word Macro) | emulating, fin6, gaining, initial, access, office, word, macro | FIN6 | AI-ATTACK-TITLED (INFERRED) |
| 85 · jGy7_NusjuQ | Offensive VBA 0x1 - Your First Macro | offensive, vba, 0x1, first, macro | VBA | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 86 · ogbrNZ3SCRY | Offensive VBA 0x2 - Program & Command Execution | offensive, vba, 0x2, program, command, execution | VBA | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 87 · ot3053UxJOc | Offensive VBA 0x3 - Developing PowerShell Droppers | offensive, vba, 0x3, developing, powershell, droppers | PowerShell, VBA | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 88 · 0W3Z3Br56XM | Offensive VBA 0x4 - Reverse Shell Macro with Powercat | offensive, vba, 0x4, reverse, shell, macro, powercat | VBA | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 89 · Q1wQuHw5JKI | The SECRET to Embedding Metasploit Payloads in VBA Macros | secret, embedding, metasploit, payloads, vba, macros | Meta, Metasploit, VBA | AI-ATTACK-TITLED (INFERRED) |
| 90 · Iwxmscx3XXc | Emulating FIN6 - Active Directory Enumeration Made EASY | emulating, fin6, active, directory, enumeration, made, easy | FIN6 | GENERAL-TRADecraft (INFERRED) |
| 91 · SbZ7JUII-SQ | How FIN6 Exfiltrates Files Over FTP | fin6, exfiltrates, files, over, ftp | FIN6 | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 92 · bJfmmey4JT4 | Recon Kamikaze How Codex Daybreak Blue Outmatches Gemini Argon4 | recon, kamikaze, codex, daybreak, blue, outmatches, gemini, argon4 | — | INFRA-TOOLING (INFERRED) |
| 93 · 85sVwKay8f0 | Shodan MCP Explained: Supercharge Your Red Team Reconnaissance | shodan, mcp, supercharge, red, team, reconnaissance | Shodan | AI-FOUNDATION (INFERRED) |
| 94 · YAQ-HB2Rqjk | Harness Agents: The Complete Agentic Workflow with AGENTS.md & Daybreak Blue. | harness, agents, agentic, workflow, agents, daybreak, blue | — | AI-FOUNDATION (INFERRED) |
| 95 · yQoj9YUTUb0 | LOCO CTF TESTING YOUR MATH GENIUS: FREE $25.00 X 2 HTB VOUCHER GIVEAWAY | loco, ctf, testing, math, genius, free, htb, voucher | — | CAREER-COMMUNITY (INFERRED) |
| 96 · Ehl1_nrCji4 | XSS Vulnerability Chaining: The Concept of Critical Findings As a Bug Hunter | xss, vulnerability, chaining, concept, critical, findings, bug, hunter | — | AI-ATTACK-TITLED (INFERRED) |
| 97 · J-iHJFB1_jc | HOW BUG BOUNTY HUNTERS PENTEST A BANK IN 30 MINS. | bug, bounty, hunters, pentest, bank, mins | — | GENERAL-TRADecraft (INFERRED) |
| 98 · z7x3E27MEzM | Cybersecurity Meets AI (2026): These High-Paying Roles Will Dominate the Industry. | cybersecurity, meets, 2026, these, high, paying, roles, dominate | — | AI-FOUNDATION (INFERRED) |
| 99 · L8QP4qMY4mA | LEARN ABOUT WSL AND DOCKER INSTALLATION GUIDE IN 15MINS | wsl, docker, installation, 15mins | WSL | INFRA-TOOLING (INFERRED) |
| 100 · ABfV3yLJTwY | OWASP Top 10 2025 Release Candidate 1 (RC-01): Why Expert Opinions Matter More Than Influencers. | owasp, top, 2025, release, candidate, expert, opinions, matter | OWASP | BLUE-DEFENSIVE (INFERRED) |
| 101 · QEMegm7WP44 | WEAPON OF MASSIVE RECON: BBOT A MONSTER RECON TOOL | weapon, massive, recon, bbot, monster, recon, tool | BBOT | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 102 · 1hBDOCxn_oQ | FIRST CTF BY FIXITGEARWARE SECURITY: ALEA IACTA EST | first, ctf, fixitgearware, security, alea, iacta, est | — | GENERAL-TRADecraft (INFERRED) |
| 103 · C_jSaZxDWP8 | THE HACKERS WAY OF NMAP-ING: TEACHING YOU HOW THINGS ARE AND CAN BE MANIPULATED IN A HACKING TOOL. | hackers, way, nmap, ing, teaching, things, manipulated, hacking | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 104 · NSTP01zk3EM | Reconnaissance Simplified : Shodan Explained for Beginners | reconnaissance, simplified, shodan, beginners | Shodan | AI-FOUNDATION (INFERRED) |
| 105 · EMLHiInFpk0 | Breaking Down AI Bias and Unreliability Through Prompt Injection Vulnerabilities—In Just 47 Minutes! | breaking, down, bias, unreliability, through, prompt, injection, vulnerabilities | — | AI-ATTACK-TITLED (INFERRED) |
| 106 · Q12DsNZCXjo | WEBGOAT2025 AND LOOKYLOO TOOLS DEMONSTRATION | webgoat2025, lookyloo, tools, demonstration | — | INFRA-TOOLING (INFERRED) |
| 107 · nfIxs3s5CPc | BROKEN ACCESS CONTROL :  FUNCTION LEVEL ACCESS CONTROL [FLAC] VULNERABILITY. | broken, access, control, function, level, access, control, flac | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 108 · ZHgag2CUYcI | HACK-THE-BOX FAWN AND DANCING LABS WALK-THROUGH | hack, box, fawn, dancing, labs, walk, through | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 109 · ViLU16F1Gs4 | Free Penetration Testing Course On IDOR Vulnerability, Dev Tools, and Basic HTTP Request Explained. | free, penetration, testing, idor, vulnerability, dev, tools, http | — | AI-ATTACK-TITLED (INFERRED) |
| 110 · 2qCxnW74rbM | RED TEAMING BLUE TEAMING THEORETICAL LABS EPISODE 00 | red, teaming, blue, teaming, theoretical, labs | — | AI-DEFENSIVE (INFERRED) |
| 111 · 5MD5ZRlcZcM | RACCOON TOOL AND COMMAND IN ACTION: SCRATCHING A LIVE DOMAIN’S cPANEL BY FIXITGEARWARE SECURITY. | raccoon, tool, command, action, scratching, live, domain, cpanel | — | AI-FOUNDATION (INFERRED) |
| 112 · k27Ixrpx6Xo | Effortless Vulnerability Discovery Using Raccoon Tool. | effortless, vulnerability, discovery, raccoon, tool | Raccoon | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 113 · 35jZ8fE0Igw | WHY WEBGOAT IS FIXITGEARWARE’S GO TO TOOL FOR SECURITY EDUCATION. | webgoat, fixitgearware, tool, security, education | — | INFRA-TOOLING (INFERRED) |
| 114 · 3GGej5YOxYM | CONFUSION DEPENDENCY CHECKER TOOL: HOW IT WORKS. | confusion, dependency, checker, tool, works | — | INFRA-TOOLING (INFERRED) |
| 115 · JEao8m44gNw | BUILDING THE PERFECT INTERLINKED RESUME FOR CYBERSECURITY JOB-HUNTERS - 2025. | building, perfect, interlinked, resume, cybersecurity, job, hunters, 2025 | — | CAREER-COMMUNITY (INFERRED) |
| 116 · xjTGmGBQEmw | The Ultimate Default Credentials Cheat Sheet : A Hacker’s Secret Weapon! | ultimate, default, credentials, cheat, sheet, hacker, secret, weapon | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 117 · 6oRO2fc3A4I | Waste No Time: The Ultimate Guide to Google Dorking Automation for Bug Bounty Hunters! | waste, time, ultimate, google, dorking, automation, bug, bounty | Google Dorking | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 118 · U1IXuuiiaEM | Upgrade to VirtualBox 7 1 4 Without Reinstalling Kali Linux! (Quick & Easy Guide). | upgrade, virtualbox, without, reinstalling, kali, linux, quick, easy | Kali, VirtualBox | INFRA-TOOLING (INFERRED) |
| 119 · tRLVlYj0JMo | Master Web Recon with BlackWidow:  Spidering A Target URL and Uncovering Vulnerable Entry Points. | master, web, recon, blackwidow, spidering, target, url, uncovering | BlackWidow | INFRA-TOOLING (INFERRED) |
| 120 · -PsCd6z7h5I | EFFECTIVE TECHNICAL REPORT WRITING AS A PENETRATION TESTER OR BUG BOUNTY HUNTER. | effective, technical, report, writing, penetration, tester, bug, bounty | — | BLUE-DEFENSIVE (INFERRED) |
| 121 · YyNcMlIrBUQ | AUTOMATE XSS WITH DALFOX AND WAF BYPASS PAYLOADS. | automate, xss, dalfox, waf, bypass, payloads | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 122 · 4TC798jABFk | Fixing Go GROOT, Update Go in Kali and Creating Windows 10 ISO file with Microsoft Create Media. | fixing, groot, update, kali, creating, windows, iso, file | Microsoft, Kali | INFRA-TOOLING (INFERRED) |
| 123 · pHiWW0Iqft0 | ELEVATE YOUR VULNERABILITY FINDINGS WITH MASSWHOIS. | elevate, vulnerability, findings, masswhois | — | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 124 · qh2l_cTTtlA | INTRODUCTION TO API ( APPLICATION PROGRAMMING INTERFACE). | api, application, programming, interface | — | GENERAL-TRADecraft (INFERRED) |
| 125 · XH0YbEq_KCE | AutoVPN by FixitGearWare Security Proxifies your Bug Bounty Machine and Shields Your IP Address. | autovpn, fixitgearware, security, proxifies, bug, bounty, machine, shields | — | INFRA-TOOLING (INFERRED) |
| 126 · lEtAUTE3Ui8 | Compfile is a tool built by FixitGearWare Security, For Sorting and Filtering File Duplicates. | compfile, tool, built, fixitgearware, security, sorting, filtering, file | — | INFRA-TOOLING (INFERRED) |
| 127 · dwyV8i9VdJk | OWASP NETTACKER TOOL FOR PENETRATION TESTERS, BUG BOUNTY HUNTERS, AND ETHICAL HACKER. | owasp, nettacker, tool, penetration, testers, bug, bounty, hunters | OWASP | TRAD-OFFENSIVE-TITLE (INFERRED) |
| 128 · Rnf4ipPGmSI | HOST DISCOVERY AND DAST SCANNING WITH TENABLE NESSUS ESSENTIAL. | host, discovery, dast, scanning, tenable, nessus, essential | — | INFRA-TOOLING (INFERRED) |
| 129 · 7Rij4hlBBRw | INSTALLING NESSUS ESSENTIAL | installing, nessus, essential | — | INFRA-TOOLING (INFERRED) |
| 130 · F-8ZIVAfoOk | GitScanner Tool For Penetration Testers, Bug Bounty Hunters, and Red Teams. | gitscanner, tool, penetration, testers, bug, bounty, hunters, red | — | AI-FOUNDATION (INFERRED) |
| 131 · 24ni7UUgR8A | Hunting Bug Bounty ? Here Are What to Lookout For, To Spot A Time Wasting Bounty Campaign or Program | hunting, bug, bounty, here, lookout, spot, time, wasting | — | AI-FOUNDATION (INFERRED) |
| 132 · dTtfPtXHZMw | SSLYZE TOOL HELPS YOU IN  ANALYZING HTTP & NON-HTTP SERVERS SUCH AS SMTP, LDAP  etc. SSL CERTS. | sslyze, tool, helps, analyzing, http, non, http, servers | — | INFRA-TOOLING (INFERRED) |
| 133 · kC4SnrXmsEk | Tools Friday-08: INSTALLING AND TROUBLESHOOTING GO AND SUBFINDER RECON-ENUMERATION TOOL. | tools, friday, installing, troubleshooting, subfinder, recon, enumeration, tool | — | INFRA-TOOLING (INFERRED) |
| 134 · wtwHYCBEsPE | How To Create Shared Folder Between Host Machine and Kali Linux Running on VirtualBox. | create, shared, folder, between, host, machine, kali, linux | Kali, VirtualBox | INFRA-TOOLING (INFERRED) |
| 135 · 3LmqwzyBpME | Tools-Friday: How To Install OWASP ZapProxy on Kali Linux Running on VirtualBox Machine. | tools, friday, install, owasp, zapproxy, kali, linux, running | OWASP, Kali, VirtualBox | BLUE-DEFENSIVE (INFERRED) |
| 136 · 5ccUvOGi8QA | Tools Friday Episode 03 How to setup your own Lab | tools, friday, setup, own, lab | — | INFRA-TOOLING (INFERRED) |
| 137 · aFcFA3Lw0bA | Friday Weekly-Tool Review Episode 02 | friday, weekly, tool, review | — | INFRA-TOOLING (INFERRED) |
| 138 · yp5cOu1q68U | Friday- Weekly Tool Review Episode 01 | friday, weekly, tool, review | — | INFRA-TOOLING (INFERRED) |
| 139 · -uFTS5A0YL4 | KALI LINUX COMMAND 2024 | kali, linux, command, 2024 | — | INFRA-TOOLING (INFERRED) |
| 140 · qros-rVzp3E | Generate Numbers, Alphabets, and Ascii characters using our python Scripts. | generate, numbers, alphabets, ascii, characters, our, python, scripts | — | GENERAL-TRADecraft (INFERRED) |
| 141 · S3CZyu6WD7I | Introducing the Cyber Security Virtual Lab Building Series: Ep1 | introducing, cyber, security, virtual, lab, building, ep1 | — | INFRA-TOOLING (INFERRED) |
| 142 · JRgVbA_mCDQ | Opnsense Firewall Installation - Virtual Lab Building Series: Ep2 | opnsense, firewall, installation, virtual, lab, building, ep2 | — | BLUE-DEFENSIVE (INFERRED) |
| 143 · TPKLu4a3A4E | Suricata IDS/IPS Installation on Opnsense - Virtual Lab Building Series: Ep3 | suricata, ids, ips, installation, opnsense, virtual, lab, building | Suricata | BLUE-DEFENSIVE (INFERRED) |
| 144 · o67NaMbjwaE | OPNsense Web Filtering/Proxy Configuration - Virtual Lab Building Series: Ep4 | opnsense, web, filtering, proxy, configuration, virtual, lab, building | OPNsense | INFRA-TOOLING (INFERRED) |
| 145 · -fR3ULmaM-c | OPNSense Firewall High Availability (HA), CARP, pfSync Config - Virtual Lab Building Series: Ep 5 | opnsense, firewall, high, availability, carp, pfsync, config, virtual | — | AI-DEFENSIVE (INFERRED) |
| 146 · CcXYiFj9mBA | OPNSense Firewall Multi-WAN Failover and Load Balancing - Virtual Lab Building Series: Ep 6 | opnsense, firewall, multi, wan, failover, load, balancing, virtual | — | AI-DEFENSIVE (INFERRED) |
| 147 · RSNU-aUzfgA | OPNSense - Unlock Next-Generation Firewall features with Zenarmor - Virtual Lab Building Series: Ep7 | opnsense, unlock, next, generation, firewall, features, zenarmor, virtual | Zenarmor | BLUE-DEFENSIVE (INFERRED) |
| 148 · XPC4lSXDfY4 | Intro to Cyber Security Operations (SOC) - Blue vs Red Team - Virtual Lab Building Series: Ep8 | cyber, security, operations, soc, blue, red, team, virtual | — | AI-FOUNDATION (INFERRED) |
| 149 · OG8V2O-j9FE | Wazuh SIEM & XDR Agent Installation - Virtual Lab Building Series: Ep9 | wazuh, siem, xdr, agent, installation, virtual, lab, building | Wazuh | AI-DEFENSIVE (INFERRED) |
| 150 · Vr4flc55S5c | TheHive, Cortex & MISP Installation Using Docker Compose - Virtual Lab Building Series: Ep10 | thehive, cortex, misp, installation, docker, compose, virtual, lab | Docker, TheHive, Cortex, MISP | INFRA-TOOLING (INFERRED) |
| 151 · ovUuNQsW_FQ | How to Integrate Cortex & MISP with TheHive in your SOC - Virtual Lab Building Series: Ep11 | integrate, cortex, misp, thehive, soc, virtual, lab, building | TheHive, Cortex, MISP | INFRA-TOOLING (INFERRED) |
| 152 · F9aCAYwP9do | UPDATED - TheHive, MISP & Cortex Integration -  Virtual Lab Building Series: Ep11.5 | updated, thehive, misp, cortex, integration, virtual, lab, building | TheHive, Cortex, MISP | INFRA-TOOLING (INFERRED) |
| 153 · YuMn02vTe5k | How to enable Cortex analyzers - Virtual Lab Building Series: Ep12 | enable, cortex, analyzers, virtual, lab, building, ep12 | Cortex | INFRA-TOOLING (INFERRED) |
| 154 · Fhdxk4bmJCs | How VirtualBox 7.0 networking works - NAT, NAT Network, Internal Network, Bridged Adapter | virtualbox, networking, works, nat, nat, network, internal, network | VirtualBox | INFRA-TOOLING (INFERRED) |
| 155 · t51xiE4MAZg | How to Integrate Wazuh & TheHive - Virtual Lab Building Series Ep: 13 | integrate, wazuh, thehive, virtual, lab, building | Wazuh, TheHive | BLUE-DEFENSIVE (INFERRED) |
| 156 · jNSYinFdWAI | Wazuh SIEM & Zenarmor NGFW Integration using Syslog | wazuh, siem, zenarmor, ngfw, integration, syslog | Zenarmor, Wazuh | BLUE-DEFENSIVE (INFERRED) |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| AI-specific title cluster | ADOPT | High-fit corpus for AI security curriculum. | Item rows: class AI-* |
| Attack-labelled titles | BEAT | Recorded as threat names; no operational detail authored. | Item rows: class *ATTACK*" / TRAD-OFFENSIVE-TITLE |
| Career/giveaway titles | AVOID | Low programme fit. | Item rows: class CAREER-COMMUNITY |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 02-title-semantics.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
