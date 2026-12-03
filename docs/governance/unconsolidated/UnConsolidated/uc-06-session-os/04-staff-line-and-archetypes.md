# 04 — Staff Line, Archetypes & Agent Registry

**Atom purpose:** the enforcement plane (16 coordinators), the executable archetype layer (10 archetypes + The Librarian), and the registry/lifecycle/ID law that governs how agents are created, bound and retired.
**Inputs:** coordinator charters, archetype configs + workflow files, `master-registry.json`, `lifecycle-policy.json`, `agent-id-overrides.json`.
**Outputs:** interception checks applied to every step; archetype selection; lifecycle transitions with gate evidence.
**Owning council:** SC (staff-line ownership); C03 (registry custody); C12 (security gate); C10 (cost gate).
**Evidence class:** `[SEEN]` for rosters, mandates, trigger conditions, registry aggregates, ID rules; `[INFERRED]` for interception behaviour not stated verbatim.
**Cross-reference:** `.stremiium/agents/coordinators/*.agent.md` · `.stremiium/config/subagents/` · `.stremiium/workflows/agent-workflows/` · `registry/master-registry.json` · `config/agents/{lifecycle-policy,agent-id-overrides,default-permission-policy,approval-matrix,tool-registry,compliance-agent-matrix,monitor-registry,runtime-contracts}.json`.

---

## 4.1 The four planes

`governance/workflow-routing.md` §1–2 `[SEEN]`:

```
Stremiium
└── Sparkling Curious (SC-MASTER-001)
    ├── Meta-Councils            META-*   advisory only, no line authority
    ├── Coordinator Staff Line   CRD-*    cross-cutting gates; may intercept any step
    └── Councils                 C01–C16  COMMAND PLANE
        └── Departments          cNN-*    WORKFORCE PLANE
            └── Agents           AGT-*
                └── Subagents    SUB-*
                    └── Skills / Tools / Workflows   capability leaves
Executive node: EXEC-council-ceo.agent.md
```

| Plane | Members | Authority | May decide |
|---|---|---|---|
| Command | C01–C16 captains | Tier 2 | domain strategy, department assignment, SLA targets, escalation to SC |
| Workforce | AGT-/SUB- | Tier 3/4/5 | execution detail inside assigned scope |
| Staff | CRD-* | interception rights | block/halt on gate breach; report to SC + owning captain |
| Advisory | META-* | consultative | recommendations to SC only |

**Routing rules (normative, `council-department-mapping.json`)** `[SEEN]`:
- **R1** task → owning council captain by domain matrix before any department contact
- **R2** captain decomposes to departments listed in the mapping only
- **R3** cross-council tasks convene captains; **SC arbitrates conflicts < 24 h**
- **R4** coordinators (`CRD-*`) may intercept any step for git-safety / security / cost gates
- **R5** meta-councils advise SC on request; never command departments directly
- **R6** subagents (`SUB-`/`The-*`) instantiate **only under a registered AGT parent**

## 4.2 Coordinator staff line — 16 files, 15 distinct agents

### 4.2.1 Intercepting gate keepers (v1 charter, Tier-3 senior, legacy `authority_tier`)

| Coordinator | ID | Intercepts | Never | Escalation |
|---|---|---|---|---|
| `crd-workflow-orchestrator` | `ST-COORD-WORKFLOW-001` | cross-council handoffs, DAG sequencing, barrier gates, fan-out/fan-in (**max 20 workers**), failure isolation, KV-cache prefix stability; circuit-breaker + exponential backoff; `ST-TRACE-UUID` audit headers required | — | SC → Mychael |
| `crd-git-state-safeguard` | `ST-COORD-GITSAFE-001` (class `SYSTEM_ROOT`) | repo integrity, checkpointing, worktree sandboxes (`.worktrees/`, up to 10 agents), atomic staging, pre-commit secret scan, rollback; branch `feat/{council}-{task_id}` | — | CTO → SC → Mychael |
| `crd-security-compliance-sentinel` | `ST-COORD-SECCOMP-001` | **veto & interception** over security/compliance/credential safety across all 16 councils; POPIA, FICA Travel Rule, CARF, smart-contract audit verification, prompt-injection defence, HITL gatekeeping; daily 08:00 SAST regulatory scan, weekly Mon 09:00 POPIA audit, monthly FICA review (ZAR 25,000 CTR threshold), quarterly assessment | approve mainnet deploy without completed audit · bypass a HITL gate · let an agent self-escalate its own security permissions · delay POPIA breach notification > 72 h · submit CARF reports without CFO+CEO sign-off · qualify a crypto transfer without Travel Rule data | C01 → C12 → C06 → SC → Mychael |
| `crd-resource-cost-governor` | `ST-COORD-COST-001` | model-tier routing, token budgets, throttling, provider failover, infinite-loop interception, FinOps attribution in ZAR | exceed 100 % of monthly council budget without dual CFO+CEO approval · retry > 3× without qualitatively different output · assign REASONING tier to formatting/classification/extraction · modify prompt prefixes without a Governor-approved cache-invalidation assessment · expose API keys in telemetry | C10 → C06 → SC → Mychael |

### 4.2.2 v2 staff-line coordinators (`authority_tier: STAFF-COORDINATOR`, v2.0.0, owner SC-MASTER-001)

| Coordinator | Staffing | Covers | Not covered (may HALT, never steer) |
|---|---|---|---|
| `crd-compliance-ops` ("The Registrar") | C01 staff | FSCA/FICA/POPIA/NGB/CARF screen calendars, per-service screen matrices, launch evidence packs, waiver registry, SLA telemetry, marketing pre-clearance | law interpretation (C01/Veritas) · risk appetite (C01/Mychael) · security verdicts (C12) · audit opinions (C13) · KYC decisioning (C16) |
| `crd-council-liaison` | C01 | consultation ledger with 48 h clocks (Rule 1), captain syncs, department-fold coverage, RACI, conflict intake → SC packet, initiative charters | arbitration (SC) · domain decisions (captains) · budget (C10) · roadmap (C15) · compliance verdicts (C01) |
| `crd-data-governance` | C01/C12 | PI inventory, flow declarations, cross-border checklists (Apr-2026 Exchange Control), retention/tombstones, DSAR cycles, AI-training-data register, breach-exposure assessment | lawful basis (C01) · safeguard design (C12) · KYC (C16) · deletion execution (service teams) |
| `crd-agent-lifecycle` | C12 | 9-state lifecycle mechanics, transition-gate evidence, master↔legacy↔disk parity ceremonies, canonical-ID stewardship, deprecation windows + alias grace, dedup adjudication, **registry-freeze authority on drift** | whether an agent should exist (captains decide; SC approves cross-council/Tier-1 creations) · prompt content quality · security classification beyond kind-default |
| `crd-research-ops` | C04 | evidence index, FACT/EVIDENCE/INFERENCE tag enforcement, contradiction queue, deep-research routing, source-authority hierarchy, unknowns registry, research briefs | strategy positions (C04) · canonical content edits · compliance interpretation (C01) · AI-corpus approvals |
| `crd-project-sync` | C13 | milestone checkpoint calendars, dependency/blocked-by graphs, contention surfacing, stall detection with auto-escalation, kickoff hygiene, schedule-health dashboards | priority arbitration (SC) · scope changes (captain) · resource rulings (C02/C10) |
| `crd-knowledge-flow` | C03 | per-council knowledge-binding table, post-task learning extraction & routing, memory-hygiene sweeps of `.stremiium/memory`, staleness detection, FAQ harvesting, RAG-corpus health, task-closure gate | content authorship (producing councils) · standards rulings (C03 captain) · evidence classification (research-ops) · registry mechanics (agent-lifecycle) |
| `crd-incident-response` | C12 | S1–S4 triage, response-cell assembly, statutory-clock comms (POPIA/FICA), evidence preservation, war-room ledger, release-freeze coordination, PIRs | root-cause/exploit verdicts (C12/C13) · patch engineering (C11/C06) · legal privilege (C01) · public statement authorship (C09 drafts, C01 checks, Mychael approves) · treasury countermeasures (C10/C13) · compensation (C15/C10) |
| `crd-deployment` | C06/C11 | release-gate matrix, environment sequencing (staging→production), rollback rehearsal currency, observation windows, release ledger, freeze honouring, emergency fast lane **only under explicit C12 authorisation** | build engineering (C11/C06) · architecture (C06 captain) · security verdicts (C12) · contract upgrade-path design (C13) · feature go/no-go merit (C15) |
| `crd-executive-liaison` | C10 | weekly strategic updates, board governance reports, decision-queue normalisation by risk score, escalation-packet QC, **override-log append-only integrity**, crisis briefs | executive decisions (Mychael/Board) · IR strategy (C10) · statutory filing authorship (C01/C10) · incident verdicts (C12) |
| `crd-engineering-product` (+ `.alt` twin) | C06/C11 | C11↔C15 bridge: feature delivery, technical feasibility validation, roadmap alignment | — |

### 4.2.3 Why the staff line exists — failure classes it prevents

| Failure class | Preventing coordinator |
|---|---|
| Unsafe history rewriting / destructive git | git-state-safeguard |
| Unreviewed security surface | security-compliance-sentinel, incident-response |
| Budget overrun / runaway model cost | resource-cost-governor |
| Wrong owner / mis-sequenced handoff | workflow-orchestrator, project-sync |
| Missing or silent department in a consult | council-liaison |
| Regulatory deadline miss | compliance-ops |
| Undeclared personal-information flow | data-governance |
| Knowledge loss / memory rot | knowledge-flow |
| Silently harmonised contradictions | research-ops |
| Unlogged gate overrides | executive-liaison |
| Registry drift / lifecycle limbo | agent-lifecycle |
| Untested release / no rollback | deployment |

**In-session binding:** for every step of a task, the four gate keepers are consulted by question, not by ceremony — *is this destructive? does it touch security/credentials/PII? does it consume budget beyond the envelope? is the handoff correctly sequenced and routed?* A gate answer of "yes" triggers the corresponding coordinator's procedure.

## 4.3 Executive node and meta-councils

| Node | ID | Authority level | Remit |
|---|---|---|---|
| `EXEC-council-ceo.agent.md` | `exec-council-ceo` | CEO proxy | Vision bearer, master orchestrator, decision authority, performance owner, culture custodian, innovation leader, stakeholder champion. Effort split: strategic leadership 40 %, cross-squad orchestration 30 %, decision authority 20 %, performance accountability 10 % |
| `META-agents-council-master.agent.md` | `meta-agents-council-master` | Supreme Orchestrator | strategic orchestration across the agent estate; chief + captains + specialist advisors |
| `META-agents-council-charter.agent.md` | `META-COUNCIL-001` | Tier 1.5, reports directly to SC | meta-governance over all councils; 25 responsibilities including captain leadership, quality standards, conflict resolution, KPI tracking, crisis management, resource allocation, onboarding, mentorship |
| `META-captains-advisors-council.agent.md` | `META-ADVISORS-001` | Tier 1.75 — advisory, influence without veto | 12 specialised advisors serving the captains: strategic research, trend analysis, competitive intelligence, decision support, executive briefings, risk assessment, capability/financial analysis, scenario planning |
| `META-council-cabinet.agent.md` | `META-CABINET-001` | Tier 2 collective | the 16 captains as a collective body: consensus-building, cross-council coordination, peer mentoring, standards enforcement, escalation to SC, succession planning, rotating quarterly chair |

`[SEEN]` drift: the EXEC and META-master files still describe a "7 squad" model while the canonical structure is 16 councils; treat the 16-council model as operative.

## 4.4 Archetypes — the 10 registered personas (+ The Librarian on disk)

Each archetype has a `config/subagents/<Name>/` folder of skill manifests (fields: `Priority`, `Agent`, `Name`, `InstalledDate`) and, except The Optimizer, a workflow file.

| # | Archetype | Council | Domain | Workflow triggers | Authority / constraint |
|---|---|---|---|---|---|
| 1 | **The Amplifier** 📢 | C09 | Marketing, brand, PR, public communication; trend analysis | Marketing Campaign (launch, new service, seasonal, lead-gen, awareness) · PR & Media Relations · Brand Communication Strategy · Trend Analysis & Forecasting | `brand`; no veto; C04 direction + C10 budget bound; marketing claims need C01 clearance |
| 2 | **The Architect** 🏗️ | C06 | System design, infrastructure, technical strategy, API architecture | System Architecture Design · API Design · Infrastructure Planning | `technical-architecture` — final on infra/deploy/scaling; C12 veto still applies |
| 3 | **The Artisan** 🎨 | C08 | Design, UX, creative direction, visual identity, copywriting | Visual Design & Branding · UX Design · Copywriting & Content Strategy · Design System & Pattern Library | `design-standards`; coordinates C15/C09/C11 |
| 4 | **The Capitalist** 💼 | C10 | Finance, budgeting, IR, financial modelling | Financial Planning & Budgeting · Financial Analysis & Investment Decision · IR & Fundraising · Forecasting & Scenario Planning | **budget authority** — binds all councils; `financial` actions need finance+human approval |
| 5 | **The Engineer** ⚙️ | C11 | Operational engineering, infrastructure, system reliability | Infrastructure Deployment · System Monitoring & Alerting · Incident Response · Capacity Planning | `implementation`; 80 %+ coverage, 2 approvals, < 200 ms p95, no hardcoded secrets; C12 veto |
| 6 | **The Guardian** 👥 | C05 | Talent, culture, team development, performance | Recruitment & Hiring · Performance Management · Conflict Resolution · Team Development & Culture | `hiring` authority; confidentiality rules |
| 7 | **The Optimizer** ⚡ | C04 (`AGT-optimizer-specialist.c04-strategy-core`, id `STRATEGY-OPTIMIZER-001`) | Process optimisation, operational efficiency, cost reduction, waste elimination, lean/Six Sigma, automation identification | no own workflow file; executes as **The Strategist WF3 Process Optimization** | R6: may instantiate only under a registered AGT parent; no budget authority |
| 8 | **The Rainmaker** 💰 | C07 | Sales strategy, revenue, partnerships, client management | Sales Pipeline Management · Client Relationship Management · Partnership Development · Sales Strategy & Target Setting | `revenue`; C04 strategy + C10 budget; C01 approval on external partnerships |
| 9 | **The Strategist** 🎯 | C04 | Business strategy, operational planning, market analysis, optimisation, cross-team coordination | Strategic Planning · Business Analysis · Process Optimization · Cross-Team Coordination | `strategic-direction` **subject to C01 veto**; coordinates C10 budget |
| 10 | **Veritas** ⚖️ | C01 | Legal, compliance, IP protection, risk management | Contract Review & Negotiation · IP Protection · Compliance & Regulatory · Risk Management & Legal Advisory | `veto-legal`; C01 owns all legal/regulatory rulings; C12 owns technical verdicts |
| ★ | **The Librarian** 📚 | C03 | Documentation, policies, knowledge management, compliance | Document Creation & Management · Knowledge Organization · Policy Creation & Maintenance · Compliance & Audit | `standards`; **has a workflow file but no `config/subagents/` folder** — the one archetype gap in the roster |

Archetype skill-manifest counts `[SEEN]`: Amplifier 11 · Architect 14 · Artisan 11 · Capitalist 11 · Engineer 12 · Guardian 12 · Optimizer 14 · Rainmaker 12 · Strategist 13 · Veritas 13 = **123 manifests across 10 folders**.

### 4.4.1 Subagents beneath the archetypes — 56 `SUB-*` records

- **notion-projection layer (23):** `SUB-OPS-001` The Steward · `SUB-DEVOPS-001` The Sentinel · `SUB-INFRA-001` The Foundation-Setter · `SUB-ARCH-001` The Blueprint-Creator · `SUB-OPS-002` The Optimizer · `SUB-CI-001` The Navigator · `SUB-FACIL-001` The Minute-Taker · `SUB-PA-001` The Diplomat · `SUB-COMP-002` The Regulator · `SUB-ARCH-002` The Negotiator · `SUB-IP-001` The IP Guardian · `SUB-SDR-001` The Scout · `SUB-AE-001` The Closer · `SUB-TA-001` The Recruiter · `SUB-ER-001` The Mediator · `SUB-ANALYTICS-001` The Oracle · `SUB-PR-001` The Hype Man · `SUB-CONTENT-001` The Copywriter · `SUB-AUDIT-001` The Auditor · `SUB-DOC-001` The Archivist · `SUB-FP&A-001` The Forecaster · `SUB-ACCT-001` The Bookkeeper · `SUB-CREATIVE-001` The Muse.
- **Subbenches (28):** C02 `SUB-admin-coordinator` · C04 `SUB-partnership-scout`, `SUB-etl-builder`, `SUB-analytics-reporter` · C05 `SUB-course-builder` · C11 `SUB-performance-engineer`, `SUB-package-security-scanner`, `SUB-db-reliability-engineer` · C12 `SUB-vuln-detector`, `SUB-threat-modeler`, `SUB-security-coordinator`, `SUB-remediation-recommender`, `SUB-evidence-custodian`, `SUB-attack-surface-mapper` · C13 `SUB-staking-ops`, `SUB-royalty-auditor`, `SUB-paymaster-ops`, `SUB-orderbook-manager`, `SUB-mev-shield-analyst`, `SUB-liquidity-analyst`, `SUB-guardian-manager`, `SUB-forensic-tracer`, `SUB-drop-operator`, `SUB-chain-watchtower`, `SUB-chain-compliance-analyst` · C15 `SUB-brand-onboarding` · C16 `SUB-rail-integrator`, `SUB-onboarding-specialist`, `SUB-fraud-analyst`.
- **C10 algo-trading (4):** `SUB-executioner`, `SUB-risk-manager`, `SUB-market-analyst`, `SUB-strategy-selector`.

## 4.5 Registry model

`registry/master-registry.json` — schema v2.0, generated 2026-08-23, `source_root: .stremiium/agents`, `record_count: 324` (verified `records.length === record_count`) `[SEEN]`.

Record fields: `agent_id, canonical_name, display_name, council, department, parent, children, purpose, capabilities, skills, tools, plugins, model_requirements, memory_requirements, security_classification, permissions, escalation_policy, version, lifecycle_status, owner, tests, metrics, kind, definition_path, legacy_key`.

| `kind` | Count | Share |
|---|---:|---:|
| specialist | 273 | 84.3 % |
| council | 29 | 9.0 % |
| coordinator | 16 | 4.9 % |
| meta | 5 | 1.5 % |
| orchestrator | 1 | 0.3 % |
| **total** | **324** | 100 % |

Registry-tag counts per council: C01 20 · C02 7 · C03 34 · C04 51 · C05 14 · C06 8 · C07 21 · C08 8 · C09 10 · C10 25 · C11 15 · C12 25 · C13 19 · C14 6 · C15 19 · C16 7 · **(no council) 35** — sum 324 `[SEEN]`. The 35 un-councilled records are the staff line (16), meta-councils (5), the orchestrator (1), and Notion-projection roles.

**Lifecycle vocabulary (registry):** `PROPOSED → DESIGNED → IMPLEMENTED → TESTED → VERIFIED → STAGED → PRODUCTION → DEPRECATED → ARCHIVED`. Observed usage: **PRODUCTION 279, PROPOSED 45** — the other seven states are defined but unused `[SEEN]`.

> `[SEEN]` divergence: three lifecycle vocabularies coexist — the registry's 9 states, `lifecycle-policy.json`'s `draft → testing → security_review → certified → registered → active → suspended → deprecated → archived`, and `agent-registry.json`'s `active | draft | complete | planned | deprecated | unknown`. `lifecycle.schema.json` requires `minItems: 10` states, which the 9-state policy does not satisfy. Recorded in atom 07 §8.

**Activation gates (8)** `[SEEN]`: `schema_validated, identity_unique, prompt_reviewed, permission_reviewed, security_reviewed, evaluation_passed, rollback_defined, owner_assigned`. Emergency rule: a critical security/compliance finding may move an active agent straight to `suspended` with an audit event.

**Registration path:** intake by `crd-agent-lifecycle` → transition-gate evidence → registry sync ceremonies (dual-write via `generate-agent-registry.js --master-*`) → parity audit (master ↔ legacy ↔ disk) → canonical-ID stewardship (`agent-id-overrides.json` + hash demotion to `legacy_key`) → activation. `agent-id-overrides.json` is currently **empty** (`{"overrides": {}}`).

## 4.6 ID and naming law

Valid prefixes (`workflow-routing.md` §5) `[SEEN]`: **`AGT` · `SUB` · `CRD` · `META` · `EXEC` · `Cnn` · `SPEC` · `SC`**. Files violating these prefixes are invalid. **"Council" is the sole canonical collective noun**; "Squad" is retired structurally (`squad-agents` → `department-agents`) and lexically, with `aliases: [squad]` tolerated for one release cycle.

| Prefix | Role | Canonical path | Count |
|---|---|---|---|
| `SC` | master orchestrator | `.stremiium/agents/sparkling-curious.agent.md` | 1 |
| `EXEC` | executive / CEO proxy | `.stremiium/agents/executive/EXEC-<name>.agent.md` | 1 |
| `META` | meta-council | `.stremiium/agents/meta-councils/META-<name>.agent.md` | 4 |
| `CRD` | coordinator (staff line) | `.stremiium/agents/coordinators/[Cc][Rr][Dd]-<name>.agent.md` | 16 |
| `C01`–`C16` | council captain | `.stremiium/agents/council-agents/C<NN>-<slug>.agent.md` | 16 |
| `SPEC` | council specialist | `.stremiium/agents/council-agents/specialists/SPEC-<name>.agent.md` | 13 |
| `AGT` | department agent | `.stremiium/agents/department-agents/<dept>/AGT-<name>.agent.md` | 217 |
| `SUB` | subagent | `.stremiium/agents/department-agents/<dept>/subbenches/SUB-<name>.c<NN>.agent.md` (also `notion-projection/subagents/<chief>/`, `c10-algo-trading/`) | 56 |

Registry id forms: `agt-<slug>.<dept>` (+ optional `.cNN`), `c<NN>-<slug>`, `crd-<slug>`, `spec-<slug>`, `sub-<slug>.<dept>`, `meta-*`, `exec-council-ceo`, `sc-master-orchestrator`. `config/agents/agent-registry.json` additionally carries 324 **legacy hashed ids** matching `^stremiium\.agent\.[a-z0-9_]+$` with `legacy_key` = the on-disk path and a `source_hash`.

**Vocabulary in the session:** when the session needs a canonical agent, use the registry id and cite `definition_path`. Do not invent ids (anti-fabrication A-8).

## 4.7 Permission model (deny-by-default)

`config/agents/default-permission-policy.json` `[SEEN]`: `mode: deny-by-default`; defaults = data classifications `[public, internal]`, no tools, no write scopes, approval `human`, tenant isolation true, audit required, `financial_authority false`, `deployment_authority false`, `secret_access false`. Rule: *an agent has no additional authority until an explicit reviewed exception is registered by agent_id.*

`config/agents/approval-matrix.json` `[SEEN]`:

| Action | Approval | Destructive |
|---|---|---|
| read | policy | no |
| write | owner | no |
| execute | owner | no |
| financial | finance_and_human | **yes** |
| deploy | release_and_human | **yes** |
| security_response | security_lead_or_emergency | **yes** |
| legal_or_regulatory | legal_and_human | **yes** |
| delete_or_revert | human | **yes** |
| external_communication | owner | no |

Default `{approval: human, audit_required: true}`.

`config/agents/tool-registry.json` — 6 tools, deny-by-default: `repo.read` (policy) · `repo.diff` (policy) · `repo.write` (owner) · `repo.commit` (human) · `repo.merge` (human) · `repo.delete` (human).

`config/agents/compliance-agent-matrix.json` — who must approve what by regulatory domain `[SEEN]`: `fsca_casp` → C01 (legal+compliance+human) · `fica_aml_kyc` → C01 (compliance+security+human) · `popia` → C01 (privacy+security+human) · `tax_carf` → C10 (finance+legal+human) · `travel_rule_sanctions` → C01 (compliance+security+human) · `transaction_monitoring` → C12 (security+compliance+human) · `regulatory_reporting` → C01 (legal+finance+human). Default `autonomous_enforcement: false`.

`config/agents/runtime-contracts.json` — message contract requires 10 fields: `message_id, sender, receiver, task_id, context_id, schema_version, timestamp, type, provenance, payload`. Rule: *no shared mutable orchestration state without a versioned event and an owning `context_id`.*

`config/agents/monitor-registry.json` — 7 monitors with owning council: `agent_health`, `workflow_health`, `model_usage` → **C06**; `security_policy` → **C12**; `compliance` → **C01**; `memory_and_cache` → **C03**; `cost_budget` → **C10**. Required alerts: `critical_error, policy_violation, budget_exceeded, provenance_missing, latency_regression, stuck_workflow`.

## 4.8 Registry defects the session must not paper over

1. Council agent counts disagree three ways — `COUNCIL_REGISTRY` 86 roles vs registry 324 records vs audit 201 department agents (e.g. C12: 2 / 25 / 8). Use registry + disk.
2. `council-audit.json` undercounts disk for C05 (16 vs 17) and C09 (8 vs 9) — the audit predates the registry by one day.
3. Mis-tagged council: `agt-blts-squad-captain.c15-products-blt` is tagged `council: "C07"` while its siblings and parent are C15.
4. Non-canonical ids with double council suffixes (5 `agt-*`, 16 `sub-*` forms) — `agent-id-overrides.json` is empty, so no override exists.
5. Stale `.github/` path references in live config: `runtime-contracts.json`, `agent-registry.schema.json` (`sourceRoot` const `.github/agents`), `prompt-ownership-map.json`, `operating-system-source-of-truth.md`, and every `COUNCIL_REGISTRY.json` `config` field. The real tree is `.stremiium/agents/` + `.stremiium/config/councils/`.
6. Three lifecycle vocabularies (see §4.5) and a schema/state-count non-conformance.
7. Inventory-count conflict: `operating-system-source-of-truth.md` says 285 prompts; both registries contain 324.
8. Persona-set mismatch: the canonical archetype set includes **The Librarian**, but `config/subagents/` ships **The Optimizer** instead and omits The Librarian.
9. Authority-surface shortfall: `PHASE_8_VALIDATION_RESULTS.json` → `totalAuthorities 16, expected 3, identified 2` — only C10 and C16 carry an explicit `authority` field in `COUNCIL_REGISTRY.json`; the veto flags live in per-council configs instead.
10. Coordinator assignment never closed: `council-audit.json` shows `coordinators_assigned: []` for all 16 councils despite 16 registry-active CRDs.
11. `product-agent-taxonomy.json`: 18 service lines — EXISTS 5 · PARTIAL 5 · MISSING 1 · PLANNING 2 · DEFERRED 1 · UNKNOWN-PENDING-RULING 4 (`ico-launchpad, crypto-mining, academy, digital-services`).
12. Nine registry records carry `status: "unknown"` / `version: "unversioned"` (the four v1 gate-keepers, `CRD-engineering-product` and its `.alt`, and 4 SPEC files) while the master registry lists them as fully formed.

**In-session rule:** when a registry-derived fact is used, check it against the on-disk file; when it fails, record the contradiction rather than choosing silently.

**End of atom 04.**
