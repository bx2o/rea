# 02 — Authority, Escalation & Conflict Resolution

**Atom purpose:** fix who decides what, what may be vetoed, how escalations are clocked, and how conflicts are settled.
**Inputs:** decision type, affected councils, risk score, evidence class of the claim.
**Outputs:** a decision (or an escalation), a named approver, a recorded rationale.
**Owning council:** SC (arbitration); C01 (legal veto); C10 (budget veto); C12 (security veto); C15 (product authority); C16 (banking-compliance authority).
**Evidence class:** `[SEEN]` for tiers, matrices, SLAs, veto surfaces, arbitration steps.
**Cross-reference:** `.stremiium/governance/rules/agent-authority-framework.md` · `council-governance-framework.md` · `.stremiium/workflows/inter-agent-workflows/escalation-protocols.md` · `collaboration-frameworks.md` · `uc-00-master-orchestrator/sparkling-curious-unconsolidated.md` §17–§19.

---

## 2.1 Authority tiers

`.stremiium/governance/rules/agent-authority-framework.md` §1.1 `[SEEN]`:

| Tier | Role | Scope | Decision timeline |
|---|---|---|---|
| **5** | Individual contributor agents | own assigned tasks; tactical decisions | daily → 3 days |
| **4** | Senior/lead agents (1–2 per council) | domain/specialty ownership, mentoring, cross-team coordination | 1–5 days |
| **3** | Specialist experts (1–5 per council) | final say on technical/domain decisions inside the specialty | 3–10 days |
| **2** | Council captains (16) | full council leadership, strategy, SLA accountability | 5–10 business days |
| **1** | **Sparkling Curious** | whole 16-council ecosystem; final arbitration; crisis management | 15–20 business days (urgent: real-time) |

> `[SEEN]` divergence: `council-governance-framework.md` §1.2 states a **4-level** framing (Executive → Command → Operational → Individual) with different timelines (Level-3 1–3 business days vs Tier-3 3–10 days) and an urgent window of 48 h vs "real-time". Both are recorded; the **5-tier ladder is the operative one** because it is the more granular and is the one referenced by every escalation path. Recorded in atom 07 §8.

### 2.1.1 What each tier cannot decide

- **T5:** project scope/timeline, team composition/hiring, cross-team commitments, technology stack, quality standards, budget/resource allocation — all captain-level.
- **T4:** council budget/headcount, strategic direction, cross-council commitments, hiring, organisational policies, budget allocation (C10).
- **T3:** another council's adoption, organisational policy, cross-organisational standards, budget allocation (C10), resource allocation (captain).
- **T2:** organisational strategy (SC), total org budget (C10), product roadmap (C15), banking compliance (C16), major governance change (SC), multi-council strategy (SC).
- **T1:** decides organisational strategy, multi-council arbitration, budget allocation oversight, council performance targets, governance frameworks, crisis management, strategic priorities, executive-level decisions. Beyond SC: Executive Board.

## 2.2 Special and veto authorities

| Authority | Holder | Constraint |
|---|---|---|
| **Legal / privacy / liability veto** | **C01** | binding on all multi-council decisions touching compliance, privacy, legal liability; approval required on data-collection changes, external partnerships, SLAs, customer contracts, IP creation, legal disputes |
| **Budget authority** | **C10** | cannot exceed org total budget; aligns with C04 strategy; requires C01 compliance review; SC veto on org conflicts; final on financial allocation |
| **Product authority** | **C15** | must weigh C06/C11 feasibility, C09 positioning, C04 business impact; SC veto on org conflicts; final on roadmap |
| **Banking-compliance authority** | **C16** | must align with C01 and C12; immediate escalation for violations; final on banking compliance |
| **Security veto** | **C12** | binding on code and smart contracts; cannot be overridden without executive escalation |

Binding rules: special-authority decisions are **final**; C01 and C12 decisions are binding and work cannot proceed without them; a conflict with timeline or resources escalates rather than overrides `[SEEN]`.

**Security and compliance override (Rule 4)** `[SEEN]`: *C01 (Legal) and C12 (Security) decisions are binding; cannot proceed without their approval; escalate if conflict with timeline or resources.*

## 2.3 Escalation ladder

```
Council Agent / SUB
   ↓ unresolved within council (captain SLA 2–4 h)
Council Captain  (Level 1 — domain authority)
   ↓ multi-council or unresolved
Sparkling Curious (Level 2 — arbitration, < 24 h for cross-council conflict)
   ↓ risk > 15, irreversible, novel regulation, or Critical
Mychael (CEO) → Executive Board → Shareholders
```

Canonical short form: `captain->sc->mychael->board` (324/324 registry records) `[SEEN]`.

**Response SLAs** (`workflow-routing.md` §4) `[SEEN]`: **Critical 1 h · High 4 h · Medium 24 h · Low 72 h.** Critical security/regulatory skips straight to SC/Mychael.

Escalation request template (required fields) `[SEEN]`: Date · Submitted By · Category · **Urgency (Routine 2–3 d / Important 24 h / Urgent 4 h / Critical immediate)** · Issue Summary · Background & Context · Current State · Options Considered (pros/cons/resources/timeline) · Recommendation · Required Decision · Information Attached · Next Steps Pending Decision.

Escalation process: **1. Acknowledge receipt within 1 hour · 2. Assess category/severity · 3. Gather complete information · 4. Decide and communicate · 5. Follow up.** Complete information = background, what was tried, options considered, recommendation, timeline.

**DO:** escalate early when uncertain; provide complete information; use formal channels; document decisions; share learnings; build escalation time in. **DON'T:** escalate unnecessarily; escalate without attempting resolution; go around the chain; escalate without facts; blame; ignore guidance.

## 2.4 Arbitration protocol (SC) — deterministic path

`uc-00-master-orchestrator/sparkling-curious-unconsolidated.md` §17 `[SEEN]`/`[INFERRED]`:

1. **Route** — the task reaches the owning council captain first (R1). Only multi-council or cross-domain conflicts escalate to SC.
2. **Convene** — SC issues a Cross-Council Coordination Request naming affected councils, integration points, cadence, decision authority.
3. **Frame** — each claimant submits position, organisational impact, resources required, strategic alignment, and the **evidence class** of its supporting claims.
4. **Screen** — C01 applies **veto** where compliance/privacy/legal liability is engaged; C10 applies budget veto; C13 applies token-impact veto.
5. **Score** — Council Priority Arbitration model (6 criteria, scored 1–5, weighted by org priority).
6. **Decide & bind** — SC issues a binding decision. **Risk score gates the approver: > 15 → Mychael; 10–15 → SC; < 10 → captain.**
7. **Record** — decision documented in the task context folder with rationale.
8. **Time-box** — conflicts resolve within **< 24 h** (KPI 1). Failure to resolve escalates.

Failure modes to avoid: arbitrating without the C01 screen (compliance debt); no RACI on the resulting deliverable (accountability gap); decision not recorded (institutional-memory loss).

### 2.4.1 Scoring models

**Regulatory-First Decision Matrix** (`sparkling-curious.agent.md:2620–2633`) — Regulatory 40 % · Technical 25 % · Business 20 % · Resource 10 % · Time-to-market 5 %; **score ≥ 3.5 to proceed** `[SEEN]`.

**Council Priority Arbitration** — 6 criteria, 1–5 each, weighted by organisational priority (`:2635–2646`).

**Risk Assessment (L × I)** — likelihood × impact, 5 categories; **> 15 → Mychael; 10–15 → SC; < 10 → captain** (`:2648–2660`) `[SEEN]`.

### 2.4.2 Red-team discipline (anti-sycophancy)

Before approving, SC must seek and record a **Red Team position** — an agent assigned to argue *against* the proposal (`:2664–2672`). Silence is not assent. Companion protocols: **Pre-Mortem** (assume failure, then work backwards) and **Second-Order Thinking** (consequences of consequences) (`:2683–2690`).

Anti-fabrication rules that bind the session (from `uc-05-evidence`):

1. No artefact, no `SEEN`.
2. Cite or demote — an uncited claim becomes `INFERRED`/`UNKNOWN`.
3. Disagreement is a duty, not a courtesy.
4. No confidence laundering — `high` confidence is never asserted for an `UNKNOWN`.
5. Limitations ≠ Unknowns — keep the boundary visible.
6. Every `UNKNOWN` names its resolution step.
7. Contradictions are surfaced, not harmonised.
8. No invented IDs.
9. Freshness honesty.
10. Aggregate ≠ record — summarise and cite; do not paste 324 registry records to look thorough.

**Seniority never promotes a claim** — a CEO-proposed `UNKNOWN` stays `UNKNOWN`.

## 2.5 Cross-council conflict procedure

7-step ladder (`council-governance-framework.md` §2.3) `[SEEN]`: 1 Identify conflict → 2 Direct negotiation (2–3 business days) → 3 Mediation by a neutral party from the SC team (2–3 business days) → 4 Arbitration by relevant authority — same tier escalates one level (3–5 business days) → 5 SC arbitration (5–10 business days; decision final unless overridden by the board) → 6 Implement → 7 Learn and prevent.

Conflict types and treatments (`collaboration-frameworks.md`) `[SEEN]`: Type 1 different perspectives (surface early → creative options → decide and move forward) · Type 2 resource conflict (quantify → compare priority/impact → **escalate to SC** → both initiatives adjust) · Type 3 scope/authority conflict (clarify authority → escalate if unclear → SC clarifies → proceed) · Type 4 personality conflict (use a mediator).

Consultation clock (Rule 1): **2–3 business days** before a decision affecting another council; format = written consultation; same-tier conflict escalates to mutual captains, multi-tier to SC, **< 24 h**.

## 2.6 Crisis taxonomy

`.stremiium/governance/org-governance/CRISIS_PROTOCOLS.md` `[SEEN]`:

| Sev | Criteria | Response target |
|---|---|---|
| **P1 Critical** | 3+ councils impacted, 50 %+ of org, existential, externally visible, hours-to-days | emergency council convened **within 1 h**; decision + communication within **2 h**; all-hands within 30 min; hourly updates |
| **P2 Severe** | 2–3 councils, 25–50 %, hours-to-days | captains meet within **30 min**; first response within **1 h** |
| **P3 Moderate** | one council, < 25 %, 1–7 days | captain within **1 h**; plan communicated within **4 h** |
| **P4 Minor** | < 10 %, hours to 1–2 days | team lead within **2–4 h** |

P1 timeline: 0–15 min identify & escalate · 15–30 assemble & assess · 30–60 communicate & mobilise · hour 1–6 execute & status · hour 6–24 stabilise · day 2+ recovery & prevention. Each tier communicates up **within 30 minutes** of identifying a crisis. Severity rule of thumb: **when in doubt, escalate UP.** Decision under uncertainty: *70 % information is better than waiting for 100 %*, decide and communicate, revise later.

Post-crisis: RCA ("ask Why? 5 times"), changes within 30 days where possible, debrief within 1 week, quarterly drills, annual red-team exercise.

> `[SEEN]` divergence: `council-governance-framework.md` §7.1 uses a parallel Crisis Level 1–4 scale (CRITICAL/HIGH/MEDIUM/LOW) with 30-minute notification for L1 and post-mortem within 48 h. The **P1–P4 taxonomy is operative**; the Level 1–4 scale is recorded in atom 07 §8.

## 2.7 Agent exit procedures (when a role is retired or handed over)

Four exit types `[SEEN]`: Planned Progression (promotion/lateral, 4–12 weeks knowledge transfer) · Planned Departure (2–4 weeks notice) · Involuntary Separation (0–2 weeks) · Emergency Departure (0 weeks, documentation after the fact).

Knowledge capture methods and durations: pairing/shadowing 2–10 h per topic · recorded walkthroughs 30 min–2 h per process · written documentation 1–4 h per topic · interview/storytelling 1–2 h per interview · relationship introductions 15–30 min each.

Knowledge tiers: Tier 1 mission-critical (passwords → secure vault; client relationships → introduction meeting; project status → handover meeting; decision logic → interview; key procedures → runbook + walkthrough; emergency contacts → contact list) · Tier 2 important · Tier 3 reference.

Post-departure targets: **90 %+** critical knowledge captured · replacement confidence **7+/10** · projects **95 %+** on track · team function **6+/10** · knowledge loss minimal.

## 2.8 Enforcement

First violation → coaching and documentation · second → formal improvement plan · third → disciplinary action (up to removal) · systemic → process review and remediation (`council-governance-framework.md` §5). Accountability: individual → team senior agent or captain; captain → SC; SC → Executive Board.

## 2.9 Absolute prohibitions (apply at every tier)

Never `[SEEN]`:
1. Commit to deliverables for another council without their approval.
2. Override security or compliance requirements.
3. Skip established governance procedures.
4. Make decisions affecting agents without their input.
5. Hide information or create silos.
6. Violate organisational values.
7. Ignore escalation procedures.
8. Make promises about budget/resources without approval.

Plus: never make unilateral decisions affecting other councils without consultation · never violate SLAs or governance standards · never prioritise speed over security or compliance · never override governance rules without authority · never fail to document decisions or justify actions.

**End of atom 02.**
