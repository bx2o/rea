# 03 — Council Roster & Domain Routing

**Atom purpose:** the 16-council command plane — mandate, authority type, veto surface, SLA, KPIs, dependencies, department map — plus the routing rule that resolves a task to its owning council.
**Inputs:** task domain, council configs, `council-department-mapping.json`, `COUNCIL_REGISTRY.json`.
**Outputs:** owning council + consulted councils + RACI + escalation owner.
**Owning council:** C03 Admin-Knowledge (roster custody); C04 Strategy-Growth (direction); C01 Legal (veto).
**Evidence class:** `[SEEN]` for mandates, authority flags, SLAs, KPIs, dependency edges; `[INFERRED]` for T-task ownership mappings.
**Cross-reference:** `.stremiium/config/councils/*.config.json` · `COUNCIL_REGISTRY.json` · `.stremiium/config/council-department-mapping.json` · `uc-01-organisation/tier-1…tier-3*.md`.

---

## 3.1 The command plane

| ID | Council | Tier | Captain id | Authority type | Veto? | SLA | Registry records |
|---|---|---|---|---|---|---|---|
| C01 | Legal-Compliance-Squad | 1 | `C01-legal-compliance-captain` | `veto-legal` | **yes** | 48 h critical reviews / 4 h | 20 |
| C02 | Operations-Squad | 1 | `C02-vp-operations` | `resource-allocation` | no | 8 h | 7 |
| C03 | Admin-Knowledge-Squad | 1 | `C03-chief-librarian` | `standards` | no | 12 h | 34 |
| C04 | Strategy-Growth-Squad | 1 | `C04-chief-strategist` | `strategic-direction` | no (subject to C01) | 24 h | 51 |
| C05 | HR-Culture-Squad | 1 | `C05-chief-people-officer` | `hiring` | no | 24 h | 14 |
| C06 | Engineering-Infrastructure-Squad | 1 | `C06-chief-technology-officer` | `technical-architecture` | no | 2 h | 8 |
| C07 | Sales-Business-Development-Squad | 1 | `C07-rainmaker-captain` | `revenue` | no | 4 h | 21 |
| C08 | Design-Creative-Squad | 1 | `C08-chief-design-officer` | `design-standards` | no | 12 h | 8 |
| C09 | Marketing-Communications-Squad | 1 | `C09-chief-marketing-officer` | `brand` | no | 12 h | 10 |
| C10 | Finance-Investor-Rrelations-Squad | 1 | `C10-chief-financial-officer` | `budget` | **budget veto** | 24 h | 25 |
| C11 | Dev-Engineering-Squad | 2 | `C11-dev-engineering-captain` | `implementation` | no | 4 h | 15 |
| C12 | Cybersecurity-Intel-Squad | 2 | `C12-cybersecurity-intel-captain` | `security-override` | **yes** | 24–48 h | 25 |
| C13 | Web3-Finance-Squad | 2 | `C13-web3-finance-captain` | `web3-architecture` | no | 2 h | 19 |
| C14 | Customer-Success-Squad | 3 | `C14-customer-success-captain` | `customer-advocacy` | no | 2–4 h by severity | 6 |
| C15 | Product-Management-Squad | 3 | `C15-product-management-captain` | `product-roadmap` | no (product authority) | 8 h | 19 |
| C16 | Banking-Fintech-Squad | 3 | `C16-banking-fintech-captain` | `banking-compliance` | **final** on banking compliance | 2 h / "compliance critical" | 7 |

All 16 report to Sparkling Curious (`reports_to` in every captain frontmatter) and are `status: active` in `COUNCIL_REGISTRY.json` `[SEEN]`.

> Typo note `[SEEN]`: C10's canonical registry name is `Finance-Investor-Rrelations-Squad` (double R) in `COUNCIL_REGISTRY.json`; the council config and master prompt use **Finance-Investor-Relations-Squad**. Use the corrected form; log the registry typo for C03 canonicalisation.

## 3.2 Council detail — tier 1 (strategic, C01–C10)

### C01 — Legal-Compliance (The Veritas archetype)
- **Mandate:** FSCA CASP licensing, FICA (incl. Dir. 9 Travel Rule), SARB FinSurv/ExCon, POPIA, NCA, NGB, corporate governance; legal risk, IP, contracts, employment law.
- **Specialties:** Privacy-Law Officer · Contract-Management Officer · Regulatory-Affairs Officer · IP & Contracts Counsel · Employment & Labor Counsel · Compliance-Officer.
- **RACI:** A = captain; R = workforce; C = all councils; I = all (compliance bulletins).
- **Approval required on:** data-collection changes · new external partnerships · SLAs · customer contracts · IP creation · legal disputes.
- **KPIs (self-reported → `[INFERRED]`):** compliance score 88 · contract turnaround 4.2 d · audit pass 100 % · risk-catch 98 %.
- **In-session rule:** **any** FSCA/FICA/POPIA/CARF/NGB question is routed to C01 before an answer is given. C01 does not consult; it vetoes.

### C02 — Operations (VP Operations)
- **Mandate:** business operations, governance, risk management, vendor/procurement, BCP, vendor SLAs, core-banking uptime.
- **Departments:** `c02-operations`, `c02-operations-infrastructure`; subbench `SUB-admin-coordinator.c02`; `CONSOLIDATION-MANIFEST.md` present.
- **Authority:** resource allocation; operational governance; custodian of the TBS task-folder protocol `[INFERRED]`.
- **SLA:** vendor management 10 days.

### C03 — Admin-Knowledge (The Librarian)
- **Mandate:** documentation standards, knowledge management, information architecture, archival, compliance auditing, organisational memory, TBS folders, markdown standards.
- **Specialties:** Knowledge Architect · Documentation Specialist · Data Steward · Information Analyst · Auditor · Archivist · Compliance Officer.
- **Authority:** knowledge authority; approval required on strategic decisions, documentation standards, retention policies, archive procedures.
- **Owns:** Knowledge-Base, Decision-History, Best-Practices, Lessons-Learned.
- **SLAs:** documentation 5 d · knowledge capture 3 d after decision · archive 10 d · compliance audit 20 d.
- **KPIs `[INFERRED]`:** knowledge completeness 95 · doc coverage 100 % · accessibility 92 · archive accuracy 99.

### C04 — Strategy-Growth (The Strategist)
- **Mandate:** market positioning, B-B-BEE, growth forecasting, strategic planning, business development, operational optimisation.
- **Departments (4):** `c04-strategy-core`, `c04-strategy-growth`, `c04-strategy-operations`, `c04-strategy-research` — largest tier-1 footprint (51 records); subbenches `SUB-partnership-scout.c04`, `SUB-analytics-reporter.c04`, `SUB-etl-builder.c04`; staffs `crd-research-ops`.
- **Authority:** sets organisational direction, **subject to C01 veto**; depends on C01, C10, C03; coordinates C07, C09, C15.
- **SLAs:** strategy review 10 d · market analysis 15 d · plan development 20 d.

### C05 — HR-Culture (The Guardian)
- **Mandate:** SA salary bands, org structure, SASBO, hiring, culture, development, conflict resolution.
- **Departments:** `c05-hr-culture`, `c05-hr-people`, plus `c05-human-resources` (on disk, **not registered** — see §3.7).
- **Publishes** the RACI-matrix documentation standard other councils reference.
- **SLA:** recruitment 20 days.

### C06 — Engineering-Infrastructure (The Architect)
- **Mandate:** AWS `af-south-1`, K8s, HSM, VPC isolation, system architecture, DevOps, infrastructure, technical strategy.
- **Workforce:** `AGT-architect-captain`, `AGT-chief-technology-officer`, `AGT-vp-engineering`, `AGT-system-architect-technical-design`.
- **Approval required on:** architecture changes · scaling decisions · deployment procedures · infrastructure investment.
- **KPIs `[INFERRED]`:** uptime 99.9 % · deployment frequency 2–3/day · lead time 2 h · MTTR 45 min · scalability 94.
- **Staffs** `crd-deployment` with C11.

### C07 — Sales-Business-Development (The Rainmaker)
- **Mandate:** merchant acquiring, POS, retail agent networks, revenue growth, deal management, client acquisition.
- **Departments:** `c07-sales-business-development`, `c07-sales-revenue`.
- **SLA:** deal review 48 h; contributes to T8 go-to-market.

### C08 — Design-Creative (The Artisan)
- **Mandate:** mobile UI/UX, WCAG 2.1 AA, nudging flows, design systems, creative direction, design research, accessibility.
- **Workforce:** `AGT-product-design-lead`, `AGT-ux-research-lead`, `AGT-design-systems-architect`, `AGT-brand-creative-director`, `AGT-visual-design-specialist`, `AGT-motion-design-specialist`.
- **SLA:** design review 5 days.

### C09 — Marketing-Communications (The Amplifier)
- **Mandate:** campaigns, sponsorship, gamified adoption, brand communication, content, PR.
- **Departments:** `c09-marketing-brand` (incl. Sound lane `AGT-sound-studios-lead.c09`), `c09-marketing-growth`, `c09-marketing-communications`.
- **Rule:** all public communications require **C01 compliance review**.
- **SLA:** campaign 10 days.

### C10 — Finance-Investor-Relations (The Capitalist)
- **Mandate:** CAR/Tier-1/LCR/NSFR, NIM, NIR, cost-to-income, budgeting, capital strategy, IR.
- **Departments:** `c10-finance-cfo`, `c10-finance-investor-relations`, `c10-algo-trading` (with `SUB-executioner`, `SUB-market-analyst`, `SUB-risk-manager`, `SUB-strategy-selector`).
- **Authority:** budget authority across the org; **budget veto in arbitration**.
- **SLA:** budget 20 days.

## 3.3 Council detail — tier 2 (technical, C11–C13)

### C11 — Dev-Engineering (The Engineer)
- **Mandate:** full-stack delivery, React Native, API design, REA JS analysis, QA, technical excellence.
- **Subbenches:** `SUB-db-reliability-engineer.c11`, `SUB-package-security-scanner.c11`, `SUB-performance-engineer.c11`.
- **Authority:** final on code quality/testing/approach; approval on code-standards changes, testing strategy, performance requirements, architectural decisions.
- **KPIs:** test coverage 80 %+ min · 2 review approvals · API p95 < 200 ms · zero hardcoded secrets; code coverage avg 87, deployment success 99.5 %, technical-debt ratio 8.
- **SLA:** development 10 days.

### C12 — Cybersecurity-Intel (The Sentinel-Prime)
- **Mandate:** threat model, pen-test, REA static/dynamic audit, incident response, security compliance.
- **Richest subbench set:** `SUB-attack-surface-mapper`, `SUB-evidence-custodian`, `SUB-remediation-recommender`, `SUB-security-coordinator`, `SUB-threat-modeler`, `SUB-vuln-detector.c12`.
- **Council-scoped specialist pool** (`council-agents/specialists/`, 13 `SPEC-*`): Crypto-Forensic-Analyst · cloud-security-engineer · incident-forensics-analyst · prompt-defense-engineer · secrets-key-management · secure-architecture-reviewer · threat-intel-analyst · vulnerability-manager · bridge-risk-engineer · Mobile-Android-Kotlin-Specialist · iOS-Swift-Specialist · Neobank-Fiat-Gateway-Engineer · Solidity-Smart-Contract-Engineer.
- **Authority:** **security veto org-wide**; approval on external integrations, data-handling changes, access-control changes, encryption standards.
- **KPIs `[INFERRED]`:** MTTR 45 min · incident detection 98 % · compliance 92 · vuln fix rate 95 %; TLS 1.2+, AES-256+, MFA on all admin accounts.
- **Staffs** `crd-security-compliance-sentinel` and `crd-incident-response`.

### C13 — Web3-Finance (The Chain-Warden)
- **Mandate:** Polygon contracts, MPC wallets, `$STM` tokenomics, DeFi integration, crypto-financial systems; TVL target $50M/18 months; ERC-20/721/1155/4626.
- **11 subbenches (deepest on-chain bench):** `SUB-chain-compliance-analyst`, `SUB-chain-watchtower`, `SUB-drop-operator`, `SUB-forensic-tracer`, `SUB-guardian-manager`, `SUB-liquidity-analyst`, `SUB-mev-shield-analyst`, `SUB-orderbook-manager`, `SUB-paymaster-ops`, `SUB-royalty-auditor`, `SUB-staking-ops`.
- **Authority:** mandatory approval before modifying smart-contract logic; owns SOP-3 Smart Contract Deployment.
- **SLA:** protocol 20 days.
- **Defect `[SEEN]`:** its §0 declares "7 services" against the 11-service canon.

## 3.4 Council detail — tier 3 (customer & product, C14–C16)

### C14 — Customer-Success (The Concierge-General)
- **Mandate:** onboarding, disputes, Tier 1–3 support, retention, satisfaction.
- **Roles:** Customer-Success-Manager, Customer-Support-Lead, Onboarding-Adoption-Manager, CSM-Team-Lead, Client-Retention-Specialist.
- **SLA:** support 2–4 h by severity.

### C15 — Product-Management (The Compass)
- **Mandate:** roadmap, parity matrices, feature specs, product strategy, analytics, user research.
- **Departments:** `c15-product-management`, `c15-products-blt` (subbench `SUB-brand-onboarding.c15`), `c15-products-fan-tokens` — **product-canon owner** for the service list (11) and for BLTs and Fan Tokens.
- **KPIs `[INFERRED]`:** roadmap accuracy 82 · NPS 72 · on-time launches 89 % · research quality 88.

### C16 — Banking-Fintech (The Vault)
- **Mandate:** CBS signatures, ISO 20022, BankservAfrica, PayShap, payments processing, financial infrastructure, banking compliance, settlement.
- **Departments:** `c16-banking-fintech` (subbenches `SUB-fraud-analyst`, `SUB-onboarding-specialist`, `SUB-rail-integrator`) and `c16-website-product`.
- **Authority:** banking-compliance authority; depends on C01, C06, C11; coordinates C10, C12. No discretionary delay on compliance.
- **SLAs:** banking integration 20 d · compliance review 10 d · payment processing test 24 h.
- **Programme load:** lead council on the largest number of dossiers (SA banks + Flex.one + parts of FNB/ABSA/Nedbank) `[SEEN]`.

## 3.5 Primary-council routing guide

`workflows/algorithms/agent-selection-algorithm.md` §1.1 `[SEEN]`:

| Primary domain | Owning council | Consulted |
|---|---|---|
| Technical / architecture | C06 or C11 | C12 |
| Operations | C06 or C02 | — |
| Planning / strategy | **C04** | C01, C06 |
| People | **C05** | consulted by all |
| Admin / knowledge | **C03** (involved in every project) | — |
| Sales / growth | **C07** | coordinated by C04 |
| Design / creative | **C08** | coordinated by C15 |
| Legal | **C01** — *veto authority on all decisions* | — |
| Marketing | **C09** | C04, C07 |
| Finance | **C10** | coordinated by C02 |

Secondary-domain rule `[SEEN]`: *if the secondary domain adds < 20 % effort, keep it with the primary; if > 20 %, involve the secondary agent.*

## 3.6 Collaboration matrix (who depends on whom)

`COUNCIL_REGISTRY.json` `[SEEN]`: C04→C10 · C06→(C02, C12) · C07→(C04, C10) · C11→(C06, C12) · C13→(C06, C12) · C14→(C15, C11) · C16→(C01, C06, C11). C01, C02, C03, C05, C08, C09, C12, C15 depend on nothing. High-collaboration pairs (§5.2 of the master prompt): Legal↔Web3, Banking↔Legal, Cyber↔Dev, Product↔Banking, Web3↔Banking, Marketing↔Legal.

## 3.7 Count and drift register for the command plane

| Metric | Value | Note |
|---|---|---|
| Councils | 16 (10 / 3 / 3 by tier) | consistent everywhere |
| Registry records | **324** | `master-registry.json` `record_count`, verified `records.length == 324` |
| `.agent.md` files on disk | **324** | 1 SC + 1 EXEC + 4 META + 16 CRD + 16 captains + 13 SPEC + 217 AGT + 56 SUB |
| `COUNCIL_REGISTRY.json` declared "agents" | **86** | counts *roles*, not records — never quote interchangeably |
| `council-audit.json` dept-plane counts | **201** | agents only; dated 2026-08-22, one day stale vs registry |
| Departments registered / on disk | **29 / 30** | extra `c05-human-resources` |
| Council KPI sets registered | **0 / 16** | `council-audit.json` `kpis: []` for every council |
| Co-ordinators assigned per council | **0 / 16** | "CRD assignment pending B2.4" in the audit, though 16 CRDs are registry-active |
| `prompt-ownership-map.json` unresolved owners | **119** of 324 | every entry flagged "does not grant security or evaluation approval" |
| Registry `owner` field | **null on all 324 records** | verified by scan — an ownership gap, not a partial one |
| Registry lifecycle | PRODUCTION 279 · PROPOSED 45 | 7 of 9 defined states unused — the gate is effectively binary |
| Registry `capabilities`/`skills`/`tools`/`permissions`/`tests`/`metrics` | **empty arrays/objects on all records** | the registry is an org chart, not a capability catalogue |
| `children` field | empty on sampled records | hierarchy must be reconstructed by parent-indexing |

**In-session rule:** when a count is quoted, quote **which axis** it is on (records vs roles vs department agents) and cite the file. This is the aggregate-≠-record rule (A-10) applied to the registry itself.

**End of atom 03.**
