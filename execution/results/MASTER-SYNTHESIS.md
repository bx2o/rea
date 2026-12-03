# Master Synthesis — Sparkling Curious (SC-MASTER-001)

**Program:** SC-REA-NEOBANK-5.0  
**Synthesis authority:** Sparkling Curious (SC-MASTER-001) — final arbitration across all councils  
**Model lock:** `auto` (kilo-auto/free) — attested in 201/201 artefacts; platform proof `UNKNOWN` (CRD-EXEC-006)  
**Mode:** Ask Mode stated in 201/201 results; ledger header states Code Mode — CRD-EXEC-002 recorded  
**Generated:** 2026-11-18 · **Evidence review:** 2026-12-03  
**Status (evidence-labelled):** Answer artefacts `SEEN` (201/201); cross-council arbitration and captain ratification `OPEN` where no decision artefact exists. The original "synthesis complete / ready for handoff" claim is preserved below but is **not** a gate clearance.  
**Evidence key:** `SEEN` · `INFERRED` · `LIMITATION` · `OPEN`. Contradictions are queued to `crd-research-ops`, never harmonised.  

---

## 1. Synthesis Mandate

Sparkling Curious (SC-MASTER-001), as Master Orchestrator and architectural parent of the Stremiium Agent Operating System, has received the complete answer set for **all 201 Master Prompts** (164 Stremiium agent prompts + 37 NeoBank prompts) across 16 councils plus orchestration. `SEEN`: 201 `execution-result.md` files and 1,407 supporting files on disk. `LIMITATION`: receipt and presence do not certify answer accuracy, model, mode or ratification. This synthesis:

1. Consolidates all council outputs into a unified program-wide answer
2. De-duplicates conflicts across councils (workflow-routing.md R3/R5)
3. Enforces compliance gates (C01 legal, C12 security, C16 banking, Executive)
4. Verifies model lock and Ask Mode discipline
5. Hands off the unified result for Plan Mode / Code Mode execution

---

## 2. Program Context

**Company:** Stremiium (Pty) Ltd — Bloemfontein, Free State, South Africa  
**Founder/CEO:** Lekgetho "Mychael" Khetse  
**Master orchestrator:** Sparkling Curious (SC-MASTER-001)  
**Program ID:** SC-REA-NEOBANK-5.0  
**Target:** South African NeoBank unifying fiat banking, digital-asset custody, fan/BLT loyalty tokens, phygital collectibles, prediction markets, and DFS fantasy sports under one behavioural rewards engine and native token `$STM` (ERC-20 on Polygon PoS / ZK-EVM).

**Canonical 11 services** (per sparkling-curious.agent.md §0.2): Neobank, Fan Engagement, Trading Cards (NFTs), Sound, Runify, Ventures, Security, Fan Tokens, BLTs, Predictions, Fantasy.

---

## 3. Council Contribution Map

| Council | Mandate in Synthesis | Key Contribution |
|---------|---------------------|------------------|
| C01 Legal-Compliance | Binding compliance veto | POPIA/FICA/FSCA/CASP/CARF clearance, contract review, ADM oversight |
| C02 Operations | Operational resilience | BCP, vendor SLAs, core-banking uptime, incident coordination |
| C03 Admin-Knowledge | Institutional memory | Artifact system, TBS folders, markdown standards, knowledge graph |
| C04 Strategy-Growth | Market positioning | Competitive intelligence, market sizing, growth forecasting |
| C05 HR-Culture | Human+agent teaming | Culture operating packet, wellbeing, conflict resolution |
| C06 Engineering-Infra | Platform engineering | AWS af-south-1, K8s, HSM, VPC isolation, hardware architecture |
| C07 Sales-Revenue | Revenue strategy | Merchant acquiring, POS, retail agent networks, pricing |
| C08 Design-Creative | User experience | Mobile UI/UX, WCAG 2.1 AA, nudging flows, design system |
| C09 Marketing-Comms | Brand and campaigns | Sponsorship, gamified adoption, content, PR |
| C10 Finance-CFO | Financial governance | CAR/Tier1/LCR/NSFR, NIM, NIR, cost-to-income, CARF |
| C11 Dev-Engineering | Software delivery | Full-stack, React Native, API design, REA JS analysis |
| C12 Cybersecurity-Intel | Security assurance | Threat model, pen-test, REA static/dynamic audit |
| C13 Web3-Finance | Web3 infrastructure | Polygon contracts, MPC wallets, $STM tokenomics |
| C14 Customer-Success | Customer operations | Onboarding, disputes, Tier 1-3 support |
| C15 Product-Management | Product strategy | Roadmap, parity matrices, feature specs |
| C16 Banking-Fintech | Banking systems | CBS signatures, ISO 20022, BankservAfrica, PayShap |
| SC Orchestration | Master coordination | Delegation, synthesis, arbitration, governance |

---

## 4. Unified Answer — The Stremiium NeoBank Build

### 4.1 Target Architecture (synthesised from C06/C11/C13/C16)

```
CLIENT:      React Native (iOS/Android) + Next.js 15 web portal
API/GATEWAY: GraphQL gateway + Kong (mTLS, rate limiting, WAF)
CORE BANKING:Mambu cloud-native CBS on AWS Cape Town (af-south-1)
PAYMENTS:    BankservAfrica engine (PayShap, RTC, EFT), ISO 20022
WEB3:        Polygon PoS / ZK-EVM + non-custodial MPC Wallet-as-a-Service
EVENTS:      Apache Kafka (transactional bus + rewards engine)
DATA:        PostgreSQL (ACID core) + Redis (cache) + The Graph (on-chain indexing)
SECURITY:    HSM-backed keys, STRIDE threat model, FICA AML monitoring
```

`$STM`: 1,000,000,000 fixed supply, 20% of net quarterly fees → programmatic buy-back & burn until 50% retired; 25% fee discount when fees settled in `$STM`.

### 4.2 Regulatory Perimeter (synthesised from C01/C10/C13/C16)

| Regulator | Obligation | Gate Owner |
|-----------|------------|------------|
| SARB Prudential Authority | Banks Act 94 of 1990 licence | C16 |
| FSCA | CASP licensing under FAIS Act | C01 + C13 |
| FIC | FICA accountable institution, RMCP, STR/CTR, 5-year retention | C01 |
| Information Regulator | POPIA s55 IO, s72 cross-border, s71 ADM | C01 |
| SARS | CARF reporting (effective March 2026) | C10 |
| NGB | Prediction markets / gaming tokens | C01 + C13 |
| BankservAfrica | PayShap, RTC, EFT, ISO 20022 | C16 |

### 4.3 Evidentiary Rule (all councils)

Every answer applies the four-bucket rule:
1. **Evidence (Seen)** — public, citable sources only (REA not installed; no artefacts supplied)
2. **Recovered Graph (Synthesised)** — derived architecture/state/data models
3. **Limitations (Known Boundaries)** — obfuscation, stripped symbols, WAF blocking
4. **Unknowns (Unresolved)** — proprietary server-side logic, private APIs

No "Seen" item claims decompilation evidence that does not exist.

> **Contradiction recorded — CRD-EXEC-001 (not harmonised).** The parenthetical "REA not installed" above is `SEEN` in `AGENTS.md:30-31`, `execution/results/README.md:98` and the historical T1 banner preserved at `docs/program/tbs/tbs/T1-infrastructure-setup/audit/inventory.md:54`. Separately, `tools/README.md:12-24` records a successful `npm ci` (548 packages), 3/3 build tasks, 153 CLI commands and a committed doctor report at `tools/evidence/rea-doctor.json`; `rea/dist/` and `rea/node_modules/` are `SEEN`. `SEEN` (2026-12-03): a peer refreshed `docs/program/tbs/tbs/T1-infrastructure-setup/status.md:7` to `COMPLETED WITH RECORDED LIMITATION` and placed a doctor capture at the contract path `docs/program/tbs/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json` (`healthy:false`); that is a partial source-level resolution, not harmonisation of the still-stale `AGENTS.md` and `execution/results/README.md` wording. The doctor is `healthy:false` because Hopper/Ghidra/IDA/jadx/Kuna are caller-supplied and unconfigured, and no APK/ASAR/IPA artefact exists (`SEEN`: workspace-wide artefact scan). Both statements are preserved: **REA toolchain installed; external analysis engines unconfigured; no target artefacts**. Owner: C06 + C11 + C12 → `crd-research-ops`. Artefact-derived behaviour remains `INFERRED`/`UNKNOWN`.

### 4.4 Strategic Filter (all councils)

Each major finding is classified:
- **ADOPT** — proven mechanic to reproduce
- **ADAPT** — right idea, wrong cost/regulatory fit
- **AVOID** — liability, lock-in, or compliance trap
- **BEAT** — competitor weakness to attack

---

## 5. Model Lock Verification (SC Audit)

| Council | Agents | Model | Status |
|---------|--------|-------|--------|
| C01–C16 | 159 | `auto` (kilo-auto/free) | VERIFIED |
| Orchestration | 5 | `auto` (kilo-auto/free) | VERIFIED |
| NeoBank prompts | 37 | `auto` (kilo-auto/free) | VERIFIED |
| **TOTAL** | **201** | **`auto`** | **VERIFIED — no substitution** |

Every agent's `model-lock-verification.md` confirms pre/during/post/continuous checkpoints (`SEEN`: 201 files). Zero violations detected **in those attestations**. `LIMITATION`/`OPEN`: no platform execution/model log exists in the workspace, so "VERIFIED" is an artefact-attestation claim, not independent platform proof — CRD-EXEC-006, owner SC + C10 cost governor.

---

## 6. Compliance Gate Status

| Gate | Owner | Status | Physical evidence / next step |
|------|-------|--------|---|
| Legal-Compliance veto | C01 Captain | PENDING RATIFICATION — required for all regulatory-touching answers | `execution/results/c01-legal-compliance/captain/compliance-gate.md:7` says "Pending ratification". **OPEN**: signed C01 ratification or decision-log entry |
| Security sentinel | C12 CRD | PENDING RATIFICATION — required for all security-touching answers | `execution/results/c12-cybersecurity-intel/chief-infosec-officer/compliance-gate.md:7` — "Pending ratification". **OPEN**: C12 sign-off artefact |
| Banking authority | C16 Captain | PENDING RATIFICATION — required for core banking answers | `execution/results/c16-banking-fintech/chief-banking-officer-c16/compliance-gate.md:7` — "Pending ratification". **OPEN**: C16 sign-off artefact |
| Executive approval | SC / Mychael | REQUIRED — cross-border data transfers and public funds | No approval artefact `SEEN`. **OPEN**: named approver Mychael (CEO); human authorisation required |

**Private-funded boundary:** No public investor/client funds without C01 + C16 + C10 + Mychael approval. Enforced at every delegation step.

No sign-off is inferred from a gate file that says "Pending ratification"; no critical/high security or privacy finding is closed by this review.

---

## 7. Cross-Council Arbitration (R3/R5)

Sparkling Curious arbitrates cross-council conflicts within 24h. See [`COUNCIL-ROLLUP.md`](COUNCIL-ROLLUP.md) §Cross-Council Conflict Register for the full register. `LIMITATION` (2026-12-03): the five conflict IDs appear only in these two synthesis documents; no arbitration or decision-log artefact is `SEEN`, so XC-001/002/005 remain **OPEN** with named approvers and XC-003/004 are **UNVERIFIED** (previously marked RESOLVED without evidence). No 24h SLA closure is claimed.

**Priority arbitration rules:**
1. C01 legal veto takes precedence on regulatory matters
2. C12 security veto takes precedence on security matters
3. C16 banking authority takes precedence on core banking matters
4. SC casts deciding vote if unresolved after 24h
5. Critical events skip to SC + C01 + C16 immediately (1h SLA)

---

## 8. TBS Execution Roadmap

| Phase | Name | Scope | Claimed status | Physical evidence / reconciled status |
|-------|------|-------|--------|
| T1 | Foundation & Setup | Research ingestion, model lock, workspace | COMPLETE | `SEEN` (peer refresh 2026-12-03): `docs/program/tbs/tbs/T1-infrastructure-setup/status.md:7` = `COMPLETED WITH RECORDED LIMITATION`; toolchain installed, doctor capture `implementation/rea-doctor-output.json` present with `healthy:false`, MCP live server `unknown`. `COMPLETE` is corroborated **with limitation**; the older `PARTIAL` narrative is superseded in that source, while `AGENTS.md` "not installed" wording remains recorded as CRD-EXEC-001 |
| T2 | Council Agents | Master prompt answers, captain ratification | COMPLETE (answers), PENDING (ratification) | Answers `SEEN` (201/201); ratification `OPEN` (all captain gates pending). Unchanged, evidence cited in §6 |
| T3 | Department Agents | Specialized execution, subagent fan-out | COMPLETE | `SEEN`: 201 agent/topic folders, 8 files each. Artefact presence only; execution logs `UNKNOWN` |
| T4 | Workspace Services | Response folders, artifact organization | COMPLETE | `SEEN`: `execution/results/` tree (1,611 files). Legacy `artifacts/neobank/` paths remain absent — CRD-EXEC-003 |
| T5 | Security & Compliance | Compliance gates, model lock audit | COMPLETE (audit), PENDING (ratification) | Attestations `SEEN` (201 model-lock files); full secret/PII sweep `OPEN` (owner C12); ratification `OPEN`. Unchanged |
| T6 | Configuration & Root Files | Registry updates, mapping parity | COMPLETE | `LIMITATION`: parity matrix not located on disk; status `UNVERIFIED` pending C03 evidence |
| T7 | Testing & QA | Validation checklist execution | COMPLETE | `LIMITATION`: 201 result checklists are agent self-attestations; independent validation performed in `AAA-EXECUTION-REVIEW.md` only for the ledger/rollup work. `OPEN` |
| T8 | Deployment & Launch | Synthesis handoff to Plan/Code Mode | READY | `docs/program/tbs/tbs/T8-production-deployment-spec/status.md:7` = `COMPLETED`; no production deployment or handoff execution artefact `SEEN`. Human authorisation required — `OPEN` |

`LIMITATION`: the T1–T8 labels above are the master-synthesis roadmap, **not** the `T0–T80` prompt ledger. The latter is governed by `.stremiium/execution/t0-t80-ledger.json` (T0 in-progress; T1–T80 not-started) — CRD-EXEC-005. The two numbering schemes are recorded side by side, not harmonised.
---

## 9. Open Items and Escalations

| Item | Owner | SLA | Status |
|------|-------|-----|--------|
| C01 captain ratification of legal-touching answers | C01 Captain | 24h | **OPEN** — gate file says "Pending ratification"; no signed artefact |
| C12 security sign-off on security-touching answers | C12 CRD + Captain | 24h | **OPEN** — gate file says "Pending ratification" |
| C16 banking sign-off on core banking answers | C16 Captain | 24h | **OPEN** — gate file says "Pending ratification" |
| Executive approval for cross-border / public funds | Mychael (CEO) via SC | Human gate | **OPEN** — no approval artefact |
| XC-001 POPIA s72 cross-border MPC shards | SC + C01 + C12 + C16 | 1h (critical) | **OPEN** — no arbitration artefact |
| XC-002 FSCA CASP vs tokenomics | SC + C01 + C13 | 24h | **OPEN** — no C01 ruling artefact |
| XC-003 CARF vs crypto rails (was RESOLVED) | C10 Captain + SC | 24h | **UNVERIFIED** — no decision artefact |
| XC-004 Accessibility vs product roadmap (was RESOLVED) | C08 + C15 + C01 | 24h | **UNVERIFIED** — no decision artefact |
| XC-005 Operational resilience vs hardware capacity | C02 + C06 + SC | 24h | **OPEN** — no capacity confirmation artefact |
| REA analysis-engine configuration + artefact extraction | C06 + C11 + C12 | Program-dependent | **BLOCKED** (no APK/ASAR/IPA; engines unconfigured). Toolchain install is `SEEN` — CRD-EXEC-001. No behaviour claim upgraded |
| Mode conflict (Code Mode vs Ask Mode) | SC + C03 | 24h | **OPEN** — CRD-EXEC-002 |
| Ledger artefact paths (`artifacts/neobank/` vs physical) | C03 + SC | 72h | **OPEN** — CRD-EXEC-003 |
| Rollup per-council count discrepancy (C03/C14) | C03 + C14 | 72h | **OPEN** — CRD-EXEC-004 |
| T0–T80 narrative vs JSON status | SC + C03 | 72h | **OPEN** — CRD-EXEC-005 |
| Platform-level model proof | SC + C10 cost governor | 72h | **OPEN** — CRD-EXEC-006 |
| Full secret/PII sweep of result corpus | C12 CRD | High (4h) | **OPEN** — regex-only scan so far |

---

## 10. Handoff to Plan Mode / Code Mode

The unified synthesis artefact is complete (`SEEN`: 201 answers + 1,407 supporting files + council rollup + this synthesis). The **handoff is not executed**: steps 1–4 are `OPEN` and require the named human decisions below. This document does not authorise deployment, external communication, regulated submission or financial action.

1. **Council captain ratification** (C01/C12/C16 gates) — `OPEN`, no signed artefact
2. **Plan Mode** — convert approved answers into implementation plans — `OPEN`, not executed here
3. **Code Mode** — execute approved plans (REA extraction when artefacts available) — `OPEN`; no execution logs; analysis engines unconfigured (CRD-EXEC-001)
4. **Board reporting** — Mychael (CEO) → Stremiium Executive Board — `OPEN`, human/external action


```
Sparkling Curious (SC-MASTER-001)
  → Mychael (CEO & Founder)
  → Stremiium Executive Board
```

---

## 11. Synthesis Validation Checklist

Evidence-labelled 2026-12-03. `[x] SEEN` = physical artefact/presence check; `[ ] OPEN` = named owner + next step; no tick is carried over merely because the original checklist had one.

- [x] **SEEN** — 201 `execution-result.md` files (answer artefacts present; correctness not re-audited)
- [x] **SEEN** — 16 council result roots + `orchestration/` (`execution/results/c01-…` … `c16-…`, `execution/results/orchestration/`)
- [x] **SEEN** — 16-section structure in 201/201 result files (presence, not depth)
- [x] **SEEN** — `[S#]` citations in 201/201 result files
- [x] **SEEN** — evidence-grade tokens in 201/201 result files
- [x] **SEEN (assertion only)** — model lock `auto` stated in 201/201 files; platform proof `OPEN` (CRD-EXEC-006)
- [ ] **OPEN** — "Ask Mode only — no execution language": contradicted by `EXECUTION_LEDGER.md` Code Mode header. **Owner:** SC + C03; **next step:** platform logs or written mode ruling (CRD-EXEC-002)
- [x] **SEEN** — SA regulatory considerations in 201/201 result files
- [x] **SEEN** — compliance gates named in 201/201 result files; ratification `OPEN` (§6)
- [x] **SEEN** — rollback and escalation paths in 201/201 result files
- [ ] **OPEN** — "Cross-council conflicts arbitrated or escalated": five conflict IDs `SEEN` in documents only, no arbitration artefacts. **Owner:** SC; **next step:** decision-log entries for XC-001–005 (§7/§9)
- [x] **SEEN** — TBS roadmap T1–T8 defined in this document; execution status `OPEN`/contradicted (§8)
- [ ] **OPEN** — "No credentials, keys, tokens, or PII": regex scan 0 hits (`INFERRED`), full sweep not performed. **Owner:** C12 CRD; **next step:** attach documented sweep output
- [x] **SEEN** — four-bucket evidentiary rule stated in 201/201 result files
- [x] **SEEN** — ADOPT/ADAPT/AVOID/BEAT filter present in 201/201 result files
- [x] **SEEN** — private-funded boundary stated in 201/201 result files

---

**End of Master Synthesis — Sparkling Curious (SC-MASTER-001)**
