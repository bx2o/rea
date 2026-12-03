# 05 — Capability Leaves: Skills & Workflows

**Atom purpose:** the capability surface the session selects from — 319 skills, 4 algorithms, 10 SC workflows, 3 inter-agent systems, 18 decision frameworks, 20 operational playbooks, 2 canonical DAG workflows, 53 CI/CD workflow specs.
**Inputs:** task domain, archetype selection, skill activation keywords.
**Outputs:** a bound skill set, a bound workflow/algorithm, an activation record.
**Owning council:** C03 (skill library custody); C11/C06 (implementation surface); C13 (Web3); C06 (CI/CD).
**Evidence class:** `[SEEN]` for counts, folders, descriptions, triggers, purposes.
**Cross-reference:** `.stremiium/skills/` · `SKILLS-ACTIVATION-INDEX.md` · `SKILLS-AUTO-DISCOVERY-ENGINE.md` · `.stremiium/workflows/`.

---

## 5.1 Skills library — 319 folders

**Count correction `[SEEN]`:** the library has **319 skill folders**, not 345. `ls .stremiium/skills/ | wc -l` = 345 because it also counts **26 loose `.md` files** at the skills root (`SKILLS.md`, `README.md`, `DESIGN.md`, `SKILLS-ACTIVATION-INDEX.md`, `agent-skills.md`, `sponge.md`, …). `registry/capability-classification.json` corroborates `skill_dirs: 319`, `Skill: 319`.

**SKILL.md topology (321 files across 319 folders)** `[SEEN]`: 137 at folder root · 179 one level down (the `anthropics-*`, `davila7-*`, `openclaw-*`, `wshobson-*` pattern) · 3 inside `agent-skills-finance/finance-skills/` · 2 examples inside `openclaw-security-scanner/security-scanner/examples/{clean,malicious}-skill/`. Plus `legal-advisor/Skill.md` (lowercase *kill*). Two folders have **no** SKILL.md: `smithery-integration`, `smithery-blockchain-integration` (knowledge-base only). One file lacks a `description:` key: `trading-agent-skills/SKILL.md`.

**Activation model** — `skills/SKILLS-ACTIVATION-INDEX.md` (v2.1): 12 categories, machine-readable inventory with per-skill keyword activation triggers and expertise levels (API-01…API-08, BLOCK-01…BLOCK-13, …); `skills/SKILLS-AUTO-DISCOVERY-ENGINE.md` provides auto-discovery. In-session, a skill binds when its trigger keywords match the task; the binding is recorded with the skill id and the trigger that fired it.

**Data-quality defects `[SEEN]`:** `fintech-banking`'s description reads *"Use when designing animations for banking apps…"* while the body is *"Fintech & Banking Animation Principles"* — the real core-banking skill is **`banking-expert`** (CBS, ACH/SWIFT/SEPA, KYC/AML, Basel III/IV, open banking, AI fraud detection). Duplicate folders: `openclaw-healthcheck (1)`, `sickn33-stitch-ui-design (1)`. Name collisions: `carlheath-design`, `howells-design`, `davila7-game-design` all claim `name: design`.

## 5.2 Skill clusters

Counts are folder counts from the 319 `[SEEN]`; overlap is by keyword classification.

| Cluster | ~count | Representative skills |
|---|---:|---|
| Frontend / UI / UX / Design / Accessibility | 44 | `frontend-design`, `anthropics-frontend-design`, `howells-design`, `carlheath-design`, `ui-ux-pro-max`, `nextlevelbuilder-ui-ux-pro-max`, `accessibility-compliance`, `web-design-guidelines`, `davila7-ui-design-system`, `davila7-tailwind-patterns`, `manutej-wireframing`, `implement-design`, `openai-figma-implement-design`, `obra-brainstorming` |
| Animation / GSAP / Motion | 12 | `neversight-gsap`, `bbeierle12-gsap-scrolltrigger`, `bbeierle12-gsap-sequencing`, `dylantarre-gsap-greensock`, `neversight-awwwards-landing-page` |
| Backend / API / Cloud Native | 27 | `backend-development`, `backend-patterns`, `backend-dev-guidelines`, `api-design-principles`, `api-security-best-practices`, `openapi-spec-generation`, `openapi-to-typescript`, `nodejs-backend-patterns`, `fastapi-templates`, `mcp-builder`, `anthropics-mcp-builder`, `davila7-nextjs-best-practices`, `epicenterhq-monorepo` |
| Data / DB / Analytics | ~14 | `database-design`, `database-migration`, `database-schema-designer`, `manutej-postgresql-database-administration`, `neon-postgres`, `wshobson-sql-optimization-patterns`, `davila7-senior-data-engineer`, `github-powerbi-modeling`, `anthropics-statistical-analysis`, `davila7-mlflow` |
| Blockchain / Web3 / Smart Contracts | 38 | `blockchain-developer`, `blockchain-expert`, `smart-contract-engineer`, `smart-contract-security`, `solidity-security`, `defi-protocol-templates`, `stellar-dev`, `opnet-development`, `blockchain-privacy`, `cryptography`, `web3-testing`, `web3-frontend` |
| Security / Compliance / Privacy | 23 | `security-compliance`, `security-review`, `security-requirement-extraction`, `openai-security-threat-model`, `pci-compliance`, `gdpr-privacy`, `gdpr-ccpa-privacy-auditor`, `privacy-guardian`, `axiom-privacy-ux`, `k8s-security-policies`, `openclaw-openclaw-sec`, `openclaw-security-scanner` |
| Mobile | 9 | `mobile-design`, `mobile-ios-design`, `mobile-android-design`, `mobile-touch`, `sickn33-ios-developer`, `travisjneuman-android-development`, `williamzujkowski-mobile-android`, `expo-api-routes` |
| TypeScript / JS / Languages | 12 | `typescript`, `typescript-expert`, `typescript-advanced-types`, `typescript-docs`, `bobmatnyc-typescript-core`, `kubrickcode-typescript`, `davila7-coding-standards`, `code-quality`, `python-design-patterns`, `python-packaging`, `vue-options-api-best-practices`, `valtio-define` |
| Banking / Fintech / Finance | 17 | **`banking-expert`** · `agent-skills-cfo-advisor` · `agent-skills-finance` (4 sub-skills) · `financial-analysis-agent` · `financial-deep-research` · `financial-statements` · `anthropics-analyzing-financial-statements` · `anthropics-creating-financial-models` · `anthropics-reconciliation` · `startup-financial-modeling` · `wshobson-startup-financial-modeling` · `startup-business-analyst-financial-projections` · `virattt-dcf-valuation` · `startup-icp-definer` · `wshobson-competitive-landscape` · `portfoliosyncing` |
| Legal / Regulatory | 5 | `legal-advisor` (Chinese-language legal counsel expert), `legal-document-analyzer`, `legal-risk-assessment`, `anthropics-legal-risk-assessment`, `wshobson-employment-contract-templates` |
| Product / Strategy / Research / Ops | 10 | `defining-product-vision`, `problem-definition`, `davila7-market-research-reports`, `davila7-onboarding-cro`, `davila7-game-changing-features`, `derekross-executive-assistant`, `github-meeting-minutes`, `obra-brainstorming`, `davila7-humanizer`, `davila7-server-management` |
| Marketing / Content / SEO / Sales | 18 | `copywriting`, `content-strategy`, `seo-audit`, `programmatic-seo`, `marketing-psychology`, `davila7-marketing-psychology`, `davila7-marketing-demand-acquisition`, `analytics-tracking`, `posthog-analytics`, `newsletter-curation`, `daily-ai-news`, `icemusike-sales-landing-page-designer`, `omer-metin-landing-page-design`, `onewave-ai-landing-page-copywriter`, `ship-studio-marketing-site-design` |
| Knowledge / Docs / Notion | 9 (+55-file library) | `notion-api`, `notion-knowledge-capture`, `notion-research-documentation`, `notion-spec-to-implementation`, `notion-workspace-skills` (55 topic skills), `notebooklm`, `anthropics-knowledge-synthesis`, `anthropics-search-strategy`, `anthropics-audit-support`, `anthropics-pdf` |
| Agent / Orchestration / Prompt Engineering | 10+ | **`multi-agent-orchestration`** · `prompt-engineering-patterns` · `davila7-context-window-management` · `openclaw-context-budgeting` · `openclaw-context-manager` · `openclaw-context-clean-up` · `openclaw-hzl` · `openclaw-taskr` · `openclaw-clawvault` · `openclaw-search-memory` · `github-copilot-sdk` · `anthropics-mcp-builder` |
| OpenClaw / Tooling / Platform Ops | ~48 | `openclaw-openclaw-setup`, `openclaw-openclaw-hardener`, `openclaw-safe-exec`, `openclaw-config-guardian`, `openclaw-skill-creator`, `openclaw-soulcraft`, `openclaw-healthcheck`, `openclaw-cron-mastery`, `openclaw-gitclaw`, `openclaw-hzl`, `openclaw-taskr`, `openclaw-clawvault` |
| Testing / QA | 4–7 | `frontend-testing`, `python-testing-patterns`, `temporal-python-testing`, `web3-testing`, `langgenius-frontend-testing`, `davila7-find-bugs` |
| Git / VCS | 6 | `git-commit`, `github-git-commit`, `git-advanced-workflows`, `using-git-worktrees`, `github-github-issues` |
| Healthcare / Bio / Quantum / Slides | ~8 | `davila7-bioservices`, `davila7-qiskit`, `davila7-pymoo`, `davila7-scientific-slides`, `davila7-information-security-manager-iso27001`, `davila7-risk-management-specialist` |

## 5.3 Tier-A load-bearing skill set (bind by default for this programme)

**Banking & regulatory (non-negotiable):**
`banking-expert` · `pci-compliance` · `gdpr-privacy` · `gdpr-ccpa-privacy-auditor` · `privacy-guardian` · `axiom-privacy-ux` · `legal-advisor` · `legal-risk-assessment` · `legal-document-analyzer` · `regulatory-affairs-head` · `regulatory-review-checklist`

**Security (non-negotiable):**
`security-compliance` · `security-review` · `security-requirement-extraction` · `openai-security-threat-model` · `api-security-best-practices` · `davila7-top-100-web-vulnerabilities-reference` · `k8s-security-policies` · `smart-contract-security` · `solidity-security` · `smart-contract-engineer` · `web3-testing` · `openclaw-safe-exec` · `openclaw-security-scanner` · `openclaw-openclaw-hardener`

**Architecture, data & delivery:**
`backend-development` · `senior-backend` · `backend-patterns` · `backend-dev-guidelines` · `nodejs-backend-patterns` · `fastapi-templates` · `api-design-principles` · `openapi-spec-generation` · `openapi-to-typescript` · `database-design` · `database-migration` · `database-schema-designer` · `manutej-postgresql-database-administration` · `davila7-senior-data-engineer` · `davila7-senior-fullstack` · `davila7-nextjs-best-practices` · `epicenterhq-monorepo` · `github-actions-templates` · `gitlab-ci-patterns` · `gitops-workflow` · `wshobson-helm-chart-scaffolding`

**Data visualisation & learning (programme-facing):**
`anthropics-data-visualization` · `davila7-mermaid-diagram-specialist` · `github-powerbi-modeling` · `davila7-statistical-analysis` · `davila7-scientific-slides` · `notebooklm` · `notion-knowledge-capture` · `notion-research-documentation` · `anthropics-knowledge-synthesis` · `anthropics-search-strategy`

**Orchestration & context:**
`multi-agent-orchestration` · `davila7-context-window-management` · `openclaw-context-budgeting` · `openclaw-context-clean-up` · `prompt-engineering-patterns` · `openclaw-hzl` · `openclaw-taskr`

**Supporting (bind on demand):** `financial-statements` · `anthropics-creating-financial-models` · `startup-financial-modeling` · `agent-skills-cfo-advisor` · `financial-deep-research` · `startup-icp-definer` · `wshobson-competitive-landscape` · `wshobson-rag-implementation` · `python-testing-patterns` · `temporal-python-testing` · `frontend-testing` · `accessibility-compliance` · `web-design-guidelines` · `ui-ux-pro-max` · `nextlevelbuilder-ui-ux-pro-max` · `cardano-cli-wallets` · `cardano-cli-wallets-operator` · `stellar-dev` · `blockchain-privacy`

## 5.4 The 4 algorithms

All v3.0, audience = **Sparkling Curious (primary)** + council captains + task planners. Orchestration model: hierarchical (Agents → Council Captains → SC).

### 5.4.1 `task-decomposition-algorithm.md`
**Purpose:** decompose complex organisational tasks into council-scoped subtasks with explicit dependencies.
**6 phases:** 1 Task understanding (clarify objective + *what is NOT in scope*; current state; scope & council impact — which councils, primary owner, supporting roles, dependencies, complexity 1–10, coordination overhead) → 2 Decomposition (5–10 major work streams with per-stream SLAs of 4–8 h review / 24–72 h execution; 3–8 subtasks per stream; micro-tasks of 1–8 h if a step exceeds 4 h) → 3 Dependency analysis (map, critical path, blockers) → 4 Assignment & sequencing (linear / parallel / wave / overlapping) → 5 Estimation & planning (base × 1.0–1.3 buffer for unknowns; 1–3 people per task; risk register) → 6 Validation (completeness, feasibility, approval — **SC approval if major**; document rationale).
**Principles:** progressive elaboration · single responsibility (one owner, completable in one session) · minimise dependencies · balance rigour and flexibility.

### 5.4.2 `agent-selection-algorithm.md`
**Purpose:** select the optimal council(s) and agent(s) with systematic routing.
**6 phases:** 1 Task analysis (primary domain → council via §3.5 routing guide; secondary domain — *include only if > 20 % effort*; skill requirements) → 2 Agent evaluation (weighted score: **expertise match 30 % · availability 25 % · workload 20 % · development fit 15 % · urgency fit 10 %**; *if primary scores < 8, evaluate alternatives*; three multi-agent options — primary leads+consults (low coordination) / co-owns (medium) / parallel ownership (high, center-spoke)) → 3 Capability assessment (1–10; 9–10 ideal, 7–8 good, 5–6 acceptable, 3–4 learning opportunity, 1–2 only for strategic capability building) → 4 Workload analysis (PERT `(X + 4Y + Z) / 6`; can the agent absorb a **20 %** effort increase?) → 5 Decision (**assign if score ≥ 7**; consider alternatives at 5–6; involve multiple when domains are equally weighted) → 6 Communication and commitment (agent confirms understanding, capacity, timeline, commitment, contact).
**Load rule:** each agent should sit at **80–90 %** capacity; < 70 % is under-capacity, > 100 % committed is an immediate escalation.
**Subagent-vs-main criteria:** table in the file; 10-item selection checklist.

### 5.4.3 `result-synthesis-algorithm.md`
**Purpose:** combine council outputs into one integrated result with explicit conflict resolution. **SC holds executive synthesis authority.**
**7 phases:** 1 Preparation (integration requirements; per-council handoff — which council, what deliverable, format, date with captain sign-off, quality standards such as 80 %+ coverage/security review/legal review, provision method, reviewing captains; integration plan) → 2 Collection (on time? in format? complete? legible? — escalate if not; initial validation — *"don't proceed with flawed inputs"*; collection record) → 3 Analysis & conflict detection (gaps with impact Critical/Medium/High; conflict list; inconsistencies) → 4 Resolution (conservative hierarchy: **seek understanding → analyse trade-offs → seek consensus → time-limited input (1 hour) → escalate to SC**; inconsistencies corrected and all parties informed; resolution record with DECIDED/RESOLVED/FIXED/DEFERRED) → 5 Integration (framework, six-step assembly, unified voice, synthesis commentary) → 6 Quality assurance (completeness, consistency, accuracy, usability, **sign-off block**) → 7 Delivery (prepare, present to stakeholders, feedback table, final delivery — archive, version/date, notify contributors).
**Patterns:** sequential · parallel · hierarchical. 15-item synthesis checklist.

### 5.4.4 `error-recovery-algorithm.md`
**Purpose:** detect, diagnose and recover from errors within and across council boundaries. **Escalation authority: captains (L1) → SC (L2+).**
**5 phases:** 1 Detection (error-signal table with severities; confirm — reproduce, rule out misunderstanding; severity Blocking=**Critical**, workaround exists=**High**, future problem=**Medium**, cosmetic=**Low**; escalate — Critical immediate to SC, High to domain agent with **4 h** response, Medium plan within 1–2 days, Low backlog) → 2 Diagnosis (worksheet; reproduce; hypothesise; **test the highest-probability hypothesis first**; confirm) → 3 Recovery design (fix-and-replace / workaround / rollback / component swap / escalate-defer / accept; recovery-plan template; approval if impact is shared; notify stakeholders; rollback plan; schedule outside peak hours) → 4 Execution (pre-implementation checklist; monitor after fix — if still failing, implement rollback; resolution record) → 5 Prevention & learning (prevention types, implement, share, error-pattern tracking, monthly review).

**Error response-time targets `[SEEN]`:**

| Severity | Detection | Diagnosis | Recovery | Total |
|---|---|---|---|---|
| Critical | 15 min | 30 min | 1 h | **< 2 h** |
| High | 1 h | 2 h | 4 h | < 8 h |
| Medium | 4 h | 8 h | 24 h | < 48 h |
| Low | 1 day | 2 days | 1 week | < 2 weeks |

Error categories: code/logic · data · integration · infrastructure · process.

## 5.5 The 10 SC workflows (`sparkling-curious-workflows.md`, `auto_execution_mode: 3`)

| # | Workflow | Trigger | Key steps | Owner | Duration |
|---|---|---|---|---|---|
| 1 | Multi-Council Task Intake & Orchestration | new task for any council | receive/parse → categorise → complexity → identify agents → plan → load context | SC | 5–10 min |
| 2 | Implementation Execution | plan approved | prepare env (pull, install, test, branch, snippets, log) → implement → continuous quality check (lint, new tests, existing tests, no perf regression, docs, no security issues) → debug & optimise → finalise | C11 | 1–8 h |
| 3 | Code Review & Quality | implementation complete | reviewer prep → checklist (functionality / quality / security / performance / testing incl. 80 %+ coverage) → feedback → update artefacts | team | 15–60 min |
| 4 | Deployment & Verification | code review approved | pre-deployment checklist → staging → final validation → production (merge, tag, monitor) → post-deployment | DevOps | 15–30 min |
| 5 | Bug Triage & Resolution | bug reported | intake (reproduce, severity, log to debug-artifacts) → investigate → plan → fix (regression test) → verify & deploy | C11 | 30 min–2 h |
| 6 | Performance Optimization | issue or opportunity | baseline → profile → plan → implement → verify | C11 | 1–4 h |
| 7 | Security Review | scheduled or concern raised | prepare → 10-item review (encryption in transit and at rest, CSRF, rate limiting, audit logging, …) → document findings → fix | C12 | 1–2 h |
| 8 | Documentation Update | code change, new feature, schedule | identify → gather → write → verify → publish | C03 | 30 min–2 h |
| 9 | Knowledge Capture | new learning, issue resolved | identify → document to knowledge base → share via learning artefacts → integrate into workflows | all | 15–30 min |
| 10 | Agent Coordination | task needs multiple agents | coordinate request → facilitate collaboration → synthesise → deliver | SC | 1–8 h |

Dependency graph: Intake → Implementation → Code Review → Deployment; Security Review gates Deployment; Bug Triage branches off; Documentation and Knowledge Capture run continuously.

## 5.6 Inter-agent workflows (3)

- **`delegation-patterns.md`** — 5 principles (clarity with council context, capability matching, communication, accountability, support); delegation record fields (task, objective, owner, backup, timeline, context, success criteria, constraints, **decision authority — Level 1 independent / Level 2 consult / Level 3 escalate**, resources, support, questions); 5 patterns (core responsibility, cross-functional with weekly coordination + monthly steering, specialist, development with **+30–50 %** duration, crisis with clear designation and **15-minute updates**); agent-selection table for the 10 archetypes (best for / not for); 4-phase handoff (before / kickoff / during / closure); 5 pitfalls; re-delegation triggers and a 6-step process that ends by documenting the reason.
- **`escalation-protocols.md`** — 5 principles; 4 levels (L1 council captain → L2 subagent/peer → L3 primary agent → L4 SC); escalation-request template; response process (acknowledge within 1 h … follow up); escalation matrix; crisis escalation process (alert SC by phone → 30-second brief → request authorisation → implement → update every 15–30 min → resolve and document); metrics; DO/DON'T lists.
- **`collaboration-frameworks.md`** — 5 collaboration models (sequential, parallel, consensus, center-spoke, matrix); roles (lead, stream lead, member, sponsor, observer); 4 conflict types and their treatments; decision framework (tactical → stream lead same day; strategic → initiative lead 1–2 d; major → SC 1 week; crisis → highest authority present acts and communicates immediately); meeting rhythm (daily standup 15 min, weekly sync 1 h, bi-weekly deep dive 2 h, monthly steering 1 h, quarterly review 2 h); collaboration artefacts (charter, workstream plans, dependency map, communication protocol).

## 5.7 Decision frameworks (18)

`acquisition-evaluation` · `budget-allocation` · `build-vs-buy` · `feature-prioritization` · `go-no-go-decision` · `hiring-decision` · `make-partner-buy` · `market-expansion` · `organizational-structure` · `performance-vs-maintainability` · `priority-scoring-matrix` (RICE, Value/Effort, MoSCoW) · `product-pivot` · `refactor-vs-rewrite` · `resource-allocation` · `risk-assessment` · `security-vs-usability` · `technology-selection` · `vendor-evaluation`.

Each carries a **Use When** trigger; the session cites the framework by name when a decision falls inside it.

## 5.8 Operational playbooks (20)

| Playbook | Trigger | Owner |
|---|---|---|
| `budget-review-reforecasting-playbook` | end of quarter, mid-year, new strategic initiative | CFO + Finance Lead |
| `compliance-audit-preparation-playbook` | annual compliance check, customer audit, regulatory requirement | Compliance Officer + Operations |
| `council-captain-onboarding-program` | council captain assignment | C05 + C02 + C03 |
| `crisis-communication-playbook` | major incident, outage, breach, leadership change, regulatory issue | CEO + Communications Lead |
| `customer-support-escalation-playbook` | issue unresolved, needs investigation, VIP customer | Support Lead + Engineering |
| `database-failover-procedures` | DB primary failure, planned maintenance | DBA + DevOps |
| `data-migration-playbook` | DB migration, vendor switch, system replacement | Data Engineering + DevOps |
| `deployment-rollback-playbook` | critical bug, data corruption, service unavailable | Release Manager + Engineering |
| `devops-cicd-pipeline-spec` | engineering pipeline implementation (TS/Node + Hardhat + Jest + ESLint + husky + standard-version) | C06 + C11 + C12 + C13 |
| `incident-response-playbook` | system alert, customer report, performance degradation | On-Call + Engineering Lead |
| `on-call-runbook` | on-call week start | On-Call Engineer |
| `performance-monitoring-alerting-spec` | observability architecture (Prometheus + Grafana + ELK + Jaeger + PagerDuty) | C06 + C02 + C12 + C11 + C13 + C14 |
| `performance-troubleshooting-playbook` | slow app, degraded responses, timeouts | Performance Team + Engineering |
| `product-roadmap-planning-playbook` | quarterly/annual planning, release cycle | Product Manager + Engineering Lead |
| `release-process-playbook` | feature complete, manual release, scheduled rollout (staging → 10 % canary → 50 % → full, 15 min monitoring each) | Release Manager + Engineering |
| `scaling-infrastructure-playbook` | capacity limits, growth spike, degraded performance | DevOps Lead + Architect |
| `security-audit-playbook` | annual audit, quarterly review, incident investigation | Security Lead + Compliance Officer |
| `security-incident-playbook` | security alert, potential breach, suspicious activity | Security Lead + CTO |
| `team-onboarding-playbook` | new hire first day | HR + Hiring Manager |
| `technical-debt-management-playbook` | quarterly planning, degradation, team feedback | Engineering Lead + Architect |

## 5.9 Canonical multi-stage DAG workflows (`workflows/canonical-workflows.json`, v4.0.0)

**`WF-SMART-CONTRACT-AUDIT`** — *Smart Contract Security & Compliance Audit Pipeline*, topology **DIAMOND**:
`STAGE_1_STATIC_ANALYSIS` (ST-C12-CYBERSEC-CAPTAIN, Slither + AST scanner, PARALLEL) ‖ `STAGE_2_REGULATORY_CHECK` (ST-C01-LEGAL-CAPTAIN, FSCA CASP asset classification + sanctions screening, PARALLEL) → `STAGE_3_BARRIER_SYNTHESIS` (ST-COORD-WORKFLOW-001) → `STAGE_4_EXECUTIVE_APPROVAL` (ST-SC-MASTER-001, request CEO/Board human sign-off, **HUMAN_APPROVAL_GATE**).

**`WF-AGENT-UPGRADE-LIFECYCLE`** — *Agent Manifest & Prompt Upgrade Lifecycle*, topology **PIPELINE**:
`STAGE_1_SCHEMA_VALIDATE` (ST-COORD-GITSAFE-001, 31-section standard + JSON schema) → `STAGE_2_SECURITY_TEST` (ST-COORD-SECCOMP-001, prompt-injection tests, least-privilege tool bounds) → `STAGE_3_REGISTRY_UPDATE` (ST-C03-KNOWLEDGE-CAPTAIN, promote `TESTING → CERTIFIED` in `agent-registry.json`).

**In-session rule:** any contract audit or agent-prompt change follows these DAGs, including the human-approval gate. The barrier stage is a real join — no synthesis before both parallel stages complete.

## 5.10 CI/CD workflow catalogue (53)

| Category | Count | Highlights |
|---|---:|---|
| CI/CD pipelines | 8 | `ci-main` (push, PR), `ci-staging`, `ci-production` (tag), `build-docker`, `deploy-kubernetes` (manual, scheduled), `rollback` (manual), `feature-flags` (PR merge), `release-automation` (tag) |
| Security & compliance | 12 | `security-sast` (every push), `security-dast` (nightly), `security-sca` (weekly), `security-secrets` (every push), `security-iac` (PR to infra), `security-container` (on build), `compliance-fsca` (weekly), `compliance-fica` (daily), `compliance-popia` (monthly), `compliance-carf` (quarterly), `audit-logging` (continuous), `vulnerability-mgmt` (daily) |
| Blockchain & smart contracts | 8 | `solidity-compile`, `solidity-test`, `solidity-coverage`, `slither-analysis` (nightly), `mythril-analysis` (nightly), `contract-deploy-mumbai` (manual), `contract-deploy-polygon` (**approval required**), `contract-verify` |
| Agent orchestration | 10 | `agent-health-check` (every 5 min), `agent-task-assignment`, `agent-escalation`, `council-sync` (hourly), `agent-training`, `agent-performance` (daily), `agent-scale`, `orchestration-audit` (weekly), `agent-knowledge-update`, `multi-council-sync` (real-time) |
| Quality assurance | 8 | `lint-typescript`, `lint-solidity`, `type-check`, `unit-tests`, `integration-tests`, `e2e-tests`, `performance-tests`, `accessibility-tests` |
| Documentation & communication | 7 | `docs-build`, `docs-deploy`, `changelog-update`, `notification-slack`, `notification-email` (critical), `report-weekly` (Fridays), `report-monthly` (month-end) |

Coverage floors: **minimum 90 % line coverage, 100 % on critical functions, branch coverage > 80 %**. Networks: Hardhat local · Polygon Mumbai · forked Polygon mainnet. Scheduled cadence (UTC): nightly security scan 00:00 · weekly compliance Sunday 00:00 · monthly reports 1st 00:00 · quarterly audit on the first day of the quarter. Workflow permissions: `contents: read`, `issues: write`, `pull-requests: write`, `security-events: write`, `id-token: write`. Secrets list is enumerated in the catalogue — **never place a value in it** (see atom 06).

## 5.11 Prompt template (captain standard)

`.stremiium/templates/council-captain-standard.md` — mandatory 16-section skeleton **S0–S16** (context · identity with 15 numbered responsibilities · context setup · operational rules with a ≥ 25-row capability matrix incl. a halt column, ≥ 12 DO and ≥ 12 DON'T, ≥ 4 SOPs, ≥ 3 exceptions · knowledge base with ≥ 15 FAQs and 12 named skills · communication protocols with ≥ 3 message templates and SLA tables · advanced strategy with an L1–L5 maturity model · governance & compliance with regulatory surfaces cited from the catalogue · decision frameworks with ≥ 2 matrices incl. risk model · **state discipline (SESS client)** naming ledgers and events · tools/artifacts/stack tables · validation & QA · subagent & delegation patterns · failure modes with ≥ 5 modes · implementation best practices · RAG profile with a 40/25/20/10/5 budget · continuous-improvement roadmap) plus the **§M twelve mandatory captain elements** M1–M12. Machine-scored by `scripts/score-captains.js`.

**In-session rule:** any agent prompt authored or modified in-session conforms to this skeleton and is validated against it before delivery.

**End of atom 05.**
