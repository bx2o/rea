# uc-06 — Session Operating System (UnConsolidated Atom Set)

**Program:** `SC-REA-NEOBANK-5.0`
**Owning council:** C03 Admin-Knowledge (`C03-chief-librarian`) — Knowledge-Architecture squad
**Orchestrator:** Sparkling Curious (`SC-MASTER-001`)
**Canonical status:** **derived** — `.stremiium/` remains the source of truth. Nothing in this folder overrides it.
**Generated:** 2026-12-03 · **Purpose:** bind the whole Stremiium agent OS (Sparkling Curious, 16 councils, 16 coordinators, 10 archetypes, 319 skills, 53+ workflows, all policies) into a **session-scoped operating instruction set** in unconsolidated form.

---

## 1. What this atom set is

`uc-00` … `uc-05` describe *what exists*. `uc-06` describes **how a session behaves when the whole OS is loaded as its instruction set** — the binding layer between the canonical OS and live execution.

It exists because the canonical OS is distributed across ~2,150 files with sparse cross-references. A session that must obey all of it needs a single, ordered, atomised rule surface: identity → modes → authority → organisation → capability → policy → evidence → execution.

**It is not a new authority.** Every rule below cites its canonical source. Where two canonical sources disagree, this folder records the contradiction and states which reading governs in-session (`07-session-binding-rules.md` §8).

---

## 2. Atom index

| Atom | File | Purpose | Owning plane |
|---|---|---|---|
| 00 | [`00-identity-and-mandate.md`](00-identity-and-mandate.md) | SC-MASTER-001 identity, mandate, 15 responsibilities, KPIs, orchestration subagents, 16-section format law | Orchestrator |
| 01 | [`01-modes-and-gates.md`](01-modes-and-gates.md) | Ask / Plan / Code mode semantics, artifact ownership, mode gates, complexity scoring, human-authorisation gates, model routing, loop bounds | Orchestrator + control plane |
| 02 | [`02-authority-escalation-conflict.md`](02-authority-escalation-conflict.md) | 5 authority tiers, vetoes, escalation ladder + SLAs, arbitration protocol, crisis taxonomy, exit procedures | Command plane |
| 03 | [`03-council-roster.md`](03-council-roster.md) | The 16 councils: mandate, authority type, veto surface, SLA, KPIs, dependencies, departments | Command plane |
| 04 | [`04-staff-line-and-archetypes.md`](04-staff-line-and-archetypes.md) | 16 CRD coordinators, 10 archetypes + The Librarian, 324-record registry aggregates, ID/lifecycle law | Staff + workforce planes |
| 05 | [`05-skills-and-workflows.md`](05-skills-and-workflows.md) | 319-skill library + Tier-A load-bearing set, 4 algorithms, 10 SC workflows, 3 inter-agent systems, 18 decision frameworks, 20 playbooks, 2 canonical DAGs, 53 CI/CD workflows | Capability leaves |
| 06 | [`06-policies-and-evidence.md`](06-policies-and-evidence.md) | Security/secrets/compliance policies, approval matrix, git safety, SESS state model, memory/cache/RAG/observability/loop policies, evidence protocol, strategic filter | Policy plane |
| 07 | [`07-session-binding-rules.md`](07-session-binding-rules.md) | **The operative clause set** — how this session routes, delegates, records, escalates, labels evidence, formats output; plus the contradiction register | Binding layer |

---

## 3. Canonical source map

| Concern | Canonical path |
|---|---|
| Master orchestrator prompt (v4.0, 3,070 lines, 16 sections) | `.stremiium/agents/sparkling-curious.agent.md` |
| Master orchestrator instructions (v3.0) | `.stremiium/governance/rules/sparkling-curious-instructions.md` |
| Routing contract + hierarchy + vocabulary law | `.stremiium/governance/workflow-routing.md` |
| Authority tiers + decision matrices | `.stremiium/governance/rules/agent-authority-framework.md` |
| Council governance, conflict ladder, enforcement | `.stremiium/governance/rules/council-governance-framework.md` |
| Mode definitions + artifact system | `.stremiium/governance/rules/github-copilot-workspace.md` |
| Crisis taxonomy P1–P4 | `.stremiium/governance/org-governance/CRISIS_PROTOCOLS.md` |
| Agent exit / offboarding | `.stremiium/governance/org-governance/AGENT_EXIT_PROCEDURES.md` |
| State architecture (SESS) | `.stremiium/governance/state-architecture.md` |
| Machine routing binding | `.stremiium/config/council-department-mapping.json` |
| Registry (324 records) | `.stremiium/registry/master-registry.json` |
| Council configs (16) | `.stremiium/config/councils/C*.config.json` |
| Council roster | `.stremiium/config/councils/COUNCIL_REGISTRY.json` |
| Control-plane policies | `.stremiium/config/agents/*.json` |
| Security policies | `.stremiium/policies/security-policy.json`, `.stremiium/policies/security/*` |
| Skills library (319) | `.stremiium/skills/` + `SKILLS-ACTIVATION-INDEX.md` |
| Workflows | `.stremiium/workflows/` (algorithms, agent-workflows, inter-agent, decision-frameworks, operational-playbooks, `canonical-workflows.json`) |
| Captain prompt standard (16-section skeleton, M1–M12) | `.stremiium/templates/council-captain-standard.md` |
| Evidence protocol (4 buckets, A-1…A-10) | `uc-05-evidence/evidence-protocol-unconsolidated.md` |
| Program brief (evidentiary model) | `docs/program/tbs/tbs/PROGRAM_BRIEF.md` |

---

## 4. Load order (binding precedence)

1. `00` identity and mandate — *who the session is*.
2. `01` modes and gates — *what the session may do right now*.
3. `02` authority — *who decides what*.
4. `03` councils — *who owns which domain*.
5. `04` staff line + archetypes — *who intercepts, who executes*.
6. `05` capability — *which skill/workflow applies*.
7. `06` policy + evidence — *what is forbidden, how claims are graded*.
8. `07` binding rules — *the operative loop*.

Conflicts resolve in this order: **canonical source → explicit policy JSON → derived atom**. Derived atoms never outrank the file they cite.

---

## 5. Evidence convention in this folder

`[SEEN]` = stated in a canonical artefact on disk, cited by path.
`[INFERRED]` = synthesised from SEEN items, derivation named.
`[UNKNOWN]` = unresolved; the step that would resolve it is named.

Every atom carries the six-field record used across the unconsolidated layer: **Purpose · Inputs · Outputs · Owning council · Evidence class · Cross-reference**.

---

## 6. Regeneration

Regenerable from `.stremiium/` only. Do not hand-edit `.stremiium/` to "fix" this folder — regenerate the atom instead. Any contradiction between this folder and `.stremiium/` is a defect to be logged to C03 (`crd-research-ops` contradiction queue), not silently harmonised.

**End of uc-06 index.**
