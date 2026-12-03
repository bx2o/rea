# T7 — Stremiium NeoBank Unified Blueprint · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T7.0 Stremiium NeoBank Unified Blueprint (T7.1 core banking + rails, T7.2 token + MPC wallet, T7.3 regulatory)  
**Owner council:** C00 Sparkling Curious (`SC-MASTER-001`, master orchestrator)  
**Supporting councils:** C16 Banking-Fintech, C13 Web3-Finance, C01 Legal-Compliance, C06 Engineering-Infra, C10 Finance-IR  
**Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Last updated:** 2026-12-03 · **Shelf path:** `Done/tbs/T7-stremiium-neobank-synthesis/`

---

## 1. Mission (unchanged)

Synthesise T2–T6 findings into the single authoritative blueprint: target architecture, payment rails,
token/MPC wallet system, and the regulatory dossier for FSCA + SARB standing. This is where
reverse-engineering becomes a build decision.

## 2. Delivered artefacts — physical verification

| Sub-task | Deliverable path | Measured lines | State |
|---|---|---:|---|
| T7.0 | `docs/architecture/target-system/00-SYSTEM-OVERVIEW.md` · `README.md` · `DATA-MODEL-CONTRACTS.md` · `REA-Tooling-Analysis.md` | 130 / 115 / — / 194 | SEEN |
| T7.1 | `docs/architecture/target-system/core-banking/README.md` · `payment-rails/README.md` | 186 / 169 | SEEN |
| T7.2 | `docs/architecture/target-system/web3-bridge/README.md` | 201 | SEEN |
| T7.3 | `docs/architecture/target-system/regulatory-compliance/README.md` · `south-africa-regulatory-hierarchy.md` | 98 / 157 | SEEN |
| T7.x | `docs/architecture/platform-design/` (system-design, security, data, integrations, platform, domain-model) | 7,442 lines across 41 files (all `docs/architecture/`: 52 files / 8,936 lines) | SEEN |
| T7 trace | `docs/architecture/TRACEABILITY-MATRIX.md` | created 2026-12-03 | SEEN |
| T1.2 input | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` | 1,113 | SEEN |

> §4.0 requires 400–900 lines **per** `architecture/**/*.md` file. Observed maximum is 334 lines
> (`platform-design/security/aml-transaction-monitoring.md`); all 52 files are below the floor
> (8,936 lines total). This is a recorded shortfall (S2), not hidden by aggregation.

## 3. Evidence-based design findings

| # | Decision | Evidence class | Citation |
|---|---|---|---|
| F1 | Core = **Mambu** cloud-native CBS on AWS `af-south-1`, mirroring the TymeBank pattern; Mambu owns system of record. | SEEN (spec) / INFERRED (benchmark link) | `core-banking/README.md:1,10-23`; dossier `tymebank/02-technology-and-systems.md:7-14` |
| F2 | Ledger posting maps PayShap inbound → settlement/nostro → customer transactional; webhooks drive `cbs.account.events` and `cbs.transaction.events`. | SEEN (spec) | `core-banking/README.md:58-62,111-112` |
| F3 | Domestic rails via BankservAfrica: PayShap, RTC, EFT; SWIFT cross-border; ISO 20022 `pacs.008`/`pacs.002` mapping into `StremiiumTransaction`. | SEEN (spec) | `payment-rails/README.md:11-24,45-65` |
| F4 | Web3 = Polygon PoS (settlement) + ZK-EVM (high-volume rewards), non-custodial MPC WaaS with 2-of-3 TSS. | SEEN (spec) | `web3-bridge/README.md:11-13,51-56,74-82` |
| F5 | `$STM`: fixed 1,000,000,000 supply; 20% net quarterly fees → buy-back & burn until 50% retired; 25% fee discount when settled in `$STM`. | SEEN (spec) | `web3-bridge/README.md:96-100` |
| F6 | Regulatory hierarchy covers SARB/PA/FinSurv, FSCA, FICA (Dir.9 Travel Rule), POPIA, NCA, NGB/NGP; RACI assigns C01/C06/C13/C15. | SEEN (spec) | `regulatory-compliance/south-africa-regulatory-hierarchy.md:24-49,80-110,132-138` |
| F7 | PII, ledger, objects, keys and cache are region-pinned to `af-south-1`; HSM/KMS with no key export. | SEEN (spec) | `core-banking/README.md:165-175` |
| F8 | Every architecture decision now traces to a dossier finding or an explicitly marked programme-brief anchor (see traceability matrix). | SEEN (matrix) / INFERRED (link quality) | `docs/architecture/TRACEABILITY-MATRIX.md` |

## 4. Exit criteria — 2026-12-03

| Gate | Criterion | State | Evidence |
|---|---|---|---|
| Entrance | T1 scaffold + public-source evidence | ✅ met | T1 closed with limitation |
| Entrance | Draft T2–T6 dossiers | ✅ met | 17 dossiers exist |
| Exit | Core-banking spec complete; PayShap flow defined | ✅ met | F1–F2 |
| Exit | Payment rails mapped (BankservAfrica/RTC/EFT/SWIFT) | ✅ met | F3 |
| Exit | `$STM` utility + MPC wallet design | ✅ met | F4–F5 |
| Exit | FSCA/SARB regulatory dossier | ✅ met at design level | F6; legal submission not made (gate) |
| Exit | Traceability: every decision cites a source finding | ✅ met with orphan register | `TRACEABILITY-MATRIX.md` |
| Exit | §4.0 architecture depth (400–900 lines/file) | ⚠️ FAIL — S2 | max 334 lines/file |

## 5. Risk register — final state

| # | Risk | Final state | Evidence / mitigation |
|---|---|---|---|
| R1 | Upstream dossiers incomplete → weak evidence | MITIGATED | traceability matrix; orphan and upstream-gap registers |
| R2 | REA absent → CBS assumptions | PARTIAL | T1 installed; no artefact; provider gaps (S3/S4) |
| R3 | `$STM` security classification | OPEN (C01) | legal-first design; utility framing; no submission made |
| R4 | SARB FinSurv exchange control | OPEN (C01) | design within controls; sign-off required before launch |
| R5 | Regulatory dossier incomplete | OPEN at submission level | design dossier complete; regulated submission is human-gated |
| R6 | Over-engineering vs launch scope | MITIGATED | C15/C10 scope discipline recorded in matrix |

## 6. Shortfalls with named resolution steps

| ID | Shortfall | Measured | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Ledger depth in source dossiers | 10–13 entries | §4.0 ≥20 | Ledger hygiene owner adds citable entries; re-measure | C03/C12 |
| S2 | Architecture file depth | 52/52 files <400 lines; max 334 (8,936 lines total) | §4.0 400–900 lines/file | Expand each spec with worked examples, numeric models, clause-level citation — no padding | C00/C16/C13/C01 |
| S3 | No target artefacts | 0 | For artefact SEEN claims | Executive artefact drop + REA run | C00/C06 |
| S4 | Five external engines unconfigured | 5 missing | Full readiness | doctor contract §5 env vars + re-run | C06 |
| S5 | Legal gating | `$STM` classification + FinSurv sign-off outstanding | Human authorisation before regulated submission | C01 legal review; SC arbitration if cross-council conflict | C01/C00 |

## 7. Completion record

- Target-system and platform-design specs exist; T7.1/T7.2/T7.3 deliverables are physically present.
- Traceability matrix created with orphan and upstream-gap registers.
- Shortfalls S1–S5 carried to `AAA-TBS-REVIEW.md` with named resolution steps.
- This closure is a **design** completion; it does not authorise production deployment or a
  regulator submission (human authorisation gate).
- Folder on completion shelf: `Done/tbs/T7-stremiium-neobank-synthesis/`.
