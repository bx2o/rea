# T7 — Architecture ↔ Dossier Traceability Matrix

**Program:** `SC-REA-NEOBANK-5.0` · **Task:** T7.0 Unified Blueprint  
**Owner:** C00 Sparkling Curious (`SC-MASTER-001`) · **Compiled:** 2026-12-03  
**Scope:** every target-system design decision is linked to a numbered dossier finding or to an explicit programme-brief §8 anchor. Decisions with no upstream finding are listed in the **orphan register** (§4) with a resolution step; they are not silently treated as evidenced.

**Evidence notation:** `[S]` SEEN (public/citable or in-repo artefact) · `[I]` INFERRED (synthesis) · `[U]` UNKNOWN (unresolved, resolution named). No target APK/ASAR was supplied and REA's five external engines are unconfigured (`Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-contract.md` §5), so no row claims artefact-derived `SEEN`.

---

## 1. Method

1. Enumerate the prescription from `docs/architecture/target-system/` and `docs/architecture/platform-design/`.
2. Find the dossier finding that justifies it (file + line), or record it as a brief anchor.
3. Classify both sides; mark the link strength (`DIRECT`, `PRINCIPLE`, `BRIEF-ONLY`).
4. Record orphans (design without source) and upstream gaps (finding without consumer).
5. Do not award `SEEN` to an artefact we do not possess.

Citation convention: `AD:<file>:<line>` = architecture document line; `DOS:<entity>/<file>:<line>` = dossier line under `docs/research/dossiers/dossiers/`; `PARITY:<section>` = `docs/research/dossiers/dossiers/PARITY-MATRIX.md`.

## 2. Decision-to-finding matrix

| # | Architecture decision (source) | Dossier / brief finding (source) | Link | Classes | Gate note |
|---:|---|---|---|---|---|
| D01 | **Mambu cloud-native CBS** on AWS `af-south-1`; Mambu is system of record (`AD:target-system/core-banking/README.md:1,10-23`) | TymeBank: "Mambu — cloud-native SaaS core banking" `[S]`; ~85% on AWS `[S]` (`DOS:03-sa-neobanks-digital/tymebank/02-technology-and-systems.md:7-8`) | DIRECT | arch `[S]` spec / finding `[S]` public | Public-source confirmation only; no artefact |
| D02 | Why Mambu: ledger model, product primitives, region pinning (`AD:core-banking/README.md:17-23`) | TymeBank kiosk + card issuance in ~5 minutes with SA ID only `[S]` (`DOS:tymebank/02-technology-and-systems.md:12-14`) | PRINCIPLE | `[I]` synthesis | Efficiency claim from public case material |
| D03 | Ledger posting map: PayShap inbound → nostro/settlement → customer transactional (`AD:core-banking/README.md:58-62`) | Big Four dossiers document PayShap launch Mar 2023 `[S]` (`DOS:01-sa-traditional-banking/{fnb,absa,nedbank,standard-bank}/02-technology-and-systems.md:47`) | DIRECT | `[S]` both | Public rail fact |
| D04 | Event-driven CBS projections (`cbs.account.events`, `cbs.transaction.events`) to Kafka/PostgreSQL (`AD:core-banking/README.md:111-112`) | Kinexys "dual-ledger bridge … synced via high-speed event-driven APIs" `[S]` and Stremiium ADAPT "Mambu CBS ∥ Polygon ledger synced via Kafka" (`DOS:02-global-banking-wealth/jpmorgan-chase/02-technology-and-systems.md:15`, `08-stremiium-implications.md:13`) | PRINCIPLE | `[S]` finding / `[I]` transfer | Benchmark principle, not a local artefact |
| D05 | PayShap / RTC / EFT via BankservAfrica; SWIFT cross-border (`AD:target-system/payment-rails/README.md:11-24`) | Big Four rail tables `[S]` (`DOS:fnb/02-technology-and-systems.md:47`); ABSA/Nedbank API-first rail layer `[S]` (`DOS:absa/02...,nedbank/02...:11`) | DIRECT | `[S]` both | Domestic rail set evidenced |
| D06 | ISO 20022 `pacs.008`/`pacs.002` mapping into `StremiiumTransaction` (`AD:payment-rails/README.md:45-65`) | Luno custody/records show off-chain ledger reconciliation `[I]`; no local ISO artefact (`DOS:04-sa-casps-crypto-exchanges/luno/02-technology-and-systems.md:35`) | PRINCIPLE | `[I]` | Field-level mapping remains UNKNOWN (doctor contract L1–L5) |
| D07 | Data/keys/cache pinned to `af-south-1`; no cross-region replica; KMS/HSM no key export (`AD:core-banking/README.md:165-175`) | POPIA/data-residency beat lever versus EU/US platforms `[I]` (`PARITY:§2`, `DOS:sorare/08-stremiium-implications.md:37`) | PRINCIPLE | `[I]` | Compliance design, not a legal clearance |
| D08 | Polygon PoS settlement + ZK-EVM scaling; The Graph indexing (`AD:target-system/web3-bridge/README.md:11-13,51-56`) | Sorare Validium scaling ADAPTed to Polygon (`DOS:sorare/08-stremiium-implications.md:19`); Polymarket settlement on Polygon PoS `[S]` (`DOS:polymarket/02-technology-and-systems.md:10`) | PRINCIPLE | `[S]` finding / `[I]` choice | Chain choice is a design decision, not a benchmark copy |
| D09 | **Non-custodial MPC WaaS**, 2-of-3 TSS, customer retains keys (`AD:web3-bridge/README.md:64-82`) | Luno is custodial with BitGo/Fireblocks multisig `[S]` (`DOS:luno/02-technology-and-systems.md:10-14`); AVOID custodial single-key concentration (`DOS:luno/08-stremiium-implications.md` AVOID) | DIRECT (contrast) | `[S]` finding / `[S]` decision | Deliberate differentiation from CASP custody |
| D10 | `$STM` fixed 1bn supply; 20% net fees → buy-back & burn to 50%; 25% fee discount (`AD:web3-bridge/README.md:96-100`) | Chiliz fan-token utility/FTO model `[S]` and ADAPT to single utility token (`DOS:socios-chiliz/02-technology-and-systems.md:11`, `08-stremiium-implications.md:14-22`); brief §8 | PRINCIPLE | `[S]` finding / `[S]` brief anchor | `$STM` security classification **OPEN (C01)** |
| D11 | Quarterly treasury buy-back/burn with circuit breaker (`AD:web3-bridge/README.md:59,103-109`) | FanCash centralised currency `[S]` (`DOS:fanatics/02-technology-and-systems.md:57`) + BEAT on on-chain transparency (`DOS:fanatics/08-stremiium-implications.md:33`) | PRINCIPLE | `[I]` | Mechanism design, no live contract audit |
| D12 | FSCA / SARB / FICA Dir.9 / POPIA / NCA / NGB hierarchy + council RACI (`AD:regulatory-compliance/south-africa-regulatory-hierarchy.md:24-49,80-110,132-138`) | FSCA CASP + FAIS `[S]` (`DOS:luno/06-regulatory-and-risk.md:11`); FICA Dir.9 Travel Rule ≥R5,000 `[S]` (`DOS:luno/06-regulatory-and-risk.md:27-30`); Flex.one partner-bank structure `[S]` (`DOS:flex-one/06-regulatory-and-risk.md:11-18`) | DIRECT | `[S]` both | Design dossier only; no regulator submission |
| D13 | TravelRulePayload on qualifying transfers (`AD:regulatory-compliance/south-africa-regulatory-hierarchy.md:81`) | Luno Travel-Rule scope and threshold `[S]` (`DOS:luno/06-regulatory-and-risk.md:27-30`) | DIRECT | `[S]` | C01 + C16 sign-off required |
| D14 | FSCA CASP posture for crypto settlement (`AD:regulatory-compliance/south-africa-regulatory-hierarchy.md:69-79`) | VALR/Flex.one CASP licensing and Travel Rule posture `[S]` (`DOS:valr/06-regulatory-and-risk.md`, `DOS:flex-one/06-regulatory-and-risk.md:31-40`) | DIRECT | `[S]` | Licence application is human-gated |
| D15 | Responsible-gaming / provincial-board gating in product design (`AD:platform-design/security/fraud-risk-engine.md`, `AD:regulatory-compliance/south-africa-regulatory-hierarchy.md:110`) | Polymarket CFTC settlement + AVOID unlicensed launch (`DOS:polymarket/06-regulatory-and-risk.md:7-9`, `08-stremiium-implications.md:23`); Sorare ANJ/UK GC scrutiny (`DOS:sorare/06-regulatory-and-risk.md:7-8`); FanDuel per-state licences (`DOS:fanduel/06-regulatory-and-risk.md:7`) | DIRECT | `[S-as-reported]` / `[I]` | C01 legal ruling outstanding |
| D16 | Platform threat model / STRIDE controls (`AD:platform-design/security/threat-model-stride.md:1-220`) | Luno custody concentration + insolvency risk `[S]` (`DOS:luno/06-regulatory-and-risk.md:38-43`); C12 T1 tooling review | PRINCIPLE | `[S]`/`[I]` | Role-based C12 review, not a pen-test |
| D17 | Ledger model / domain events (`AD:platform-design/domain-model/ledger-model.md:1-240`, `domain-events.md:1-235`) | Mambu account/GL abstraction + Kinexys dual-ledger principle (`DOS:jpmorgan-chase/02-technology-and-systems.md:15`) | PRINCIPLE | `[S]`/`[I]` | Field-level CBS mapping UNKNOWN |
| D18 | Banking adapter `stremiium.rea.banking-plugin` (`AD:target-system/core-banking/stremiium-rea-banking-plugin.ts:45-54,1043-1113`) | REA doctor catalogue 153 CLI / 207 MCP tools `[S]` (`tools/evidence/rea-doctor.json`); compile + synthetic contract test `[S]` (`Done/tbs/T1-infrastructure-setup/implementation/plugin-compile-contract-evidence.md`) | DIRECT | `[S]` | Not registered in a live REA loader (U1) |
| D19 | React Native + Next.js client, GraphQL + Kong gateway, Kafka bus, PostgreSQL/Redis/The Graph (brief §8; `AD:target-system/00-SYSTEM-OVERVIEW.md`) | Big Four API-first layers `[S]` (`DOS:absa/02-technology-and-systems.md:11`, `DOS:nedbank/02-technology-and-systems.md:11`) | BRIEF-ONLY + PRINCIPLE | `[S]` brief anchor | Target choice; not derivable from dossiers alone |
| D20 | Deployment topology / DevOps / observability (`AD:platform-design/platform/{deployment-topology,devops-and-sdlc,observability}.md`) | No direct dossier finding; T8 commit/scan evidence (`tools/README.md` §4–§6) | BRIEF-ONLY | `[S]` repo evidence | Operational design, not benchmark-derived |

## 3. Upstream gaps — dossier findings not yet consumed

| # | Finding | Why unconsumed | Resolution step | Owner |
|---:|---|---|---|---|
| UG1 | Nanopayments / inclusive-products findings in SA banking dossiers | No target-system spec section yet | C16 to add an inclusive-products section to `core-banking/README.md` | C16 |
| UG2 | UCount / Greenbacks reward-tier specifics (T2) | Behavioural engine spec currently generic | C09/C15 to add a tier-math appendix to platform design | C09/C15 |
| UG3 | Vitality shared-value score ladder (`DOS:discovery-bank/04-rewards-and-behaviour.md:11-14`) | Not mapped into the rewards engine spec | C04 to add a behaviour-score model | C04 |
| UG4 | LayerZero/Wormhole bridge patterns (`PARITY:§2`) | No bridge spec beyond Polygon | C13 to add or explicitly AVOID with rationale | C13 |
| UG5 | Fanatics physical-inventory liability (`DOS:fanatics/08-stremiium-implications.md:24`) | No risk-control section for physical goods | C15/C01 to document AVOID control | C15/C01 |

## 4. Orphan register — design without a cited source finding

| # | Orphan decision | Source | Resolution step | Owner |
|---:|---|---|---|---|
| O1 | Region-pinned S3/KMS/Redis detail (`AD:core-banking/README.md:165-169`) | Design detail beyond POPIA beat lever | Add explicit POPIA clause citation or mark as engineering convention | C06/C01 |
| O2 | Circuit-breaker on `$STM` burn (`AD:web3-bridge/README.md:59`) | Novel control, no competitor analogue | Cite internal treasury-risk decision record or mark as design choice | C13/C10 |
| O3 | 2-of-3 threshold specifically (vs other MPC quorums) (`AD:web3-bridge/README.md:80`) | Luno multisig is SEEN but quorum is not | Add vendor/threat-model rationale or mark as assumption | C13/C12 |
| O4 | Platform-design DevOps/observability specs | BRIEF-ONLY | Attach T8 commit/scan evidence as operational trace | C06/C11 |
| O5 | `$STM` security classification | No dossier resolves SA classification | C01 legal opinion before any launch; SC arbitration if conflict | C01/C00 |

O1–O5 are recorded, not hidden. They do not invalidate the matrix; they bound what the architecture can honestly claim.

## 5. Depth and evidence shortfalls

| ID | Shortfall | Measurement | Required (brief §4.0) | Resolution step | Owner |
|---|---|---|---|---|---|
| T1 | Architecture file depth | 52/52 files <400 lines (max 334; 8,936 total) | 400–900 lines/file | Expand with worked examples, numeric models, clause-level citations — no padding | C00/C16/C13/C01 |
| T2 | Dossier file depth | 23–114 lines/file across 17 dossiers | 400–900 lines/file | Re-author with decision-useful content | C03/C16/C13 |
| T3 | Ledger depth | 10–13 entries per ledger | ≥20 entries | Add distinct source-cited entries | C03/C12 |
| T4 | No artefacts / providers | 0 artefacts; 5 engines missing | For artefact `SEEN` | Executive drop + env-var configuration + REA run | C00/C06 |

## 6. Gate statement

- Every numbered decision D01–D20 has a linked source or an explicit BRIEF-ONLY tag. **PASS** with orphan register.
- No design decision claims artefact-derived `SEEN`. **PASS**.
- Orphans O1–O5 and upstream gaps UG1–UG5 have named resolution steps. **PASS (recorded, not closed)**.
- §4.0 depth targets not met (T1–T4). **FAIL — recorded with owners**.
- Human gates: `$STM` classification, FSCA/SARB submission, production deployment. **NOT AUTHORISED** by this matrix.
