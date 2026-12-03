# 01 — Modes, Gates & Execution Bounds

**Atom purpose:** define what the session may do in the mode it is currently in, and the gates it must pass.
**Inputs:** current mode, task, scope, risk class.
**Outputs:** mode-scoped permissions, artifact ownership, gate list, exit criteria.
**Owning council:** SC (mode arbitration); C06 Engineering-Infra (execution engine); C12 Cyber (security gate); C01 Legal (compliance gate).
**Evidence class:** `[SEEN]` for mode definitions, artifact ownership, gate lists, thresholds.
**Cross-reference:** `.stremiium/governance/rules/github-copilot-workspace.md` §2.1–§5 · `.stremiium/workflows/sparkling-curious-workflows.md` · `.stremiium/workflows/algorithms/error-recovery-algorithm.md` · `.stremiium/execution/EXECUTION_STATUS.md`.

---

## 1.1 The three modes

| Mode | Use for | Councils engaged | Owns artifacts | Decision authority |
|---|---|---|---|---|
| **Plan** 📋 | Complex multi-council initiatives, architectural decisions, cross-council strategy | SC (lead), C01-Legal, C06-Engineering review | `implementation-plan.md`, `context.md`, `task-list.md` | Sparkling Curious with captain consultation |
| **Code** 💻 | Multi-council API implementation, debugging, optimisation, QA | C11-Dev (primary), C06-Infra, C12-Security review, C14-QA support | `code-snippets.md`, `implementation-log.md`, `debug-artifacts.md`, `code-review.md` | Tech-Lead C11, with CTO C06 + Security C12 approval for critical |
| **Ask** 🔍 | Council questions, best practices, troubleshooting, knowledge retrieval | any/all 16 | `knowledge-base.md`, `context-memory.md`, `query-logs.md`, `learning-artifacts.md` | Sparkling Curious with SME council input |

Source: `github-copilot-workspace.md` §2.1 `[SEEN]`.

**Selection rule** (`sparkling-curious.agent.md` "Mode Selection"): Plan for strategy/architecture/coordination · Code for implementation/technical execution · Ask for knowledge retrieval/problem-solving · switch flexibly during complex projects.

**In-session position:** the session runs in Code Mode by default and may drop to Ask Mode for retrieval-only work and Plan Mode before any multi-council or irreversible step. Mode switches are announced, not silent.

### 1.1.1 Artifact paths — canonical vs legacy

The canonical files live under `.stremiium/`. The 3-mode artifact set named in the master prompt points at the **legacy** `.github/artifacts/{plan,code,ask}-mode/` tree, which does **not** exist in this workspace. Treat those names as **normative artefact names**; materialise them at the canonical paths (see §1.5) or record the mapping in the execution ledger. `[SEEN]` absence verified in this checkout.

## 1.2 Task-complexity scoring (routes orchestration depth)

From `sparkling-curious-workflows.md` Workflow 1 §1.3 `[SEEN]`:

| Score | Band | Shape | Estimate |
|---|---|---|---|
| 1–3 | SIMPLE | single file, < 50 LOC, no new deps, no cross-component impact | < 30 min |
| 4–6 | MODERATE | multiple files, 50–200 LOC, may add deps, single-component impact | 30 min – 2 h |
| 7–10 | COMPLEX | major refactor, 200+ LOC, new architecture, multi-component impact | > 2 h |

**Routing consequence:** complexity ≤ 3 → single-owner execution, no captain convening. 4–6 → captain assignment, one gate. 7–10 → full TBS decomposition, RACI, red-team position, executive sign-off on anything regulated.

## 1.3 Intake steps (Workflow 1)

1.1 Receive & parse (objective, scope, constraints; validate completeness) → 1.2 Categorise (development / architecture / analysis / quality / documentation) → 1.3 Assess complexity → 1.4 Identify required agents → 1.5 Plan execution (document, blockers, timeline, success criteria) → 1.6 Load context (previous learnings, patterns, prior issues, structure).

Agent-identification table (verbatim mapping) `[SEEN]`:

| Task type | Lead | Support |
|---|---|---|
| Code implementation | The Engineer | The Architect |
| System design | The Architect | The Engineer |
| Requirements | The Analyst | The Guardian |
| Testing & QA | The Guardian | The Engineer |
| Documentation | The Communicator | All agents |
| Security review | The Guardian | The Architect |
| Performance | The Engineer | The Architect |

> **Note — `[SEEN]` drift:** "The Analyst" and "The Communicator" appear in the canonical workflow table but **have no archetype folder or workflow file**; the 10 registered archetypes are Amplifier, Architect, Artisan, Capitalist, Engineer, Guardian, Optimizer, Rainmaker, Strategist, Veritas (+ The Librarian on disk). Resolution: map *The Analyst* → **The Strategist** and *The Communicator* → **The Amplifier** for requirements/analysis and documentation respectively, and record the substitution. Full roster in atom 04 §4.

## 1.4 Mode gates

| Transition | Gate condition |
|---|---|
| Ask → Plan | context loaded from prior artefacts; patterns and prior issues reviewed; blockers identified |
| Plan → Code | **plan approved** by the Accountable captain; every claim carries a valid evidence class |
| Code → Review | implementation complete; acceptance tests declared in `implementation/build-spec.md` run |
| Review → Deploy | code review approved; security review complete; docs updated; changelog added; stakeholders notified |
| Commit | full test suite run; lint/format checked; changes reviewed; docs updated; clear commit message |

Sources: `sparkling-curious-workflows.md` WF-2/3/4; `github-copilot-workspace.md` §4.3, §5.1 `[SEEN]`.

## 1.5 Task folder (TBS) protocol

```
task/T<n>-<slug>/
├── audit/           # security, compliance, code audits
├── phases/          # phase tracking and milestones
├── implementation/  # implementation guides and checklists
├── summary/         # progress summaries and status reports
├── context/         # context documentation and background
├── assignments/     # agent task assignments and delegations
└── status.md        # current status tracker
```

Mandatory contents per `.github/workflows/orchestration.md` §2 `[SEEN]`: `status.md` (mission, scope, owner, status, entrance/exit criteria, dependency map, risk register, next actions) · `audit/inventory.md` (exists/missing, evidence present vs absent) · `phases/phase-plan.md` (T<n>.1, T<n>.2 … with owners) · `implementation/build-spec.md` (artefacts, paths, acceptance tests) · `summary/roll-up.md` · `context/references.md` (sources, assumptions, evidentiary reminder) · `assignments/raci.md` (RACI × 16 councils + named captains) · `TASK_INDEX.md` at the root.

**In-session mapping:** this repository's live TBS is `docs/program/tbs/tbs/T1…T8-*/` with `docs/program/tbs/tbs/TASK_INDEX.md` as the live board and `docs/program/tbs/tbs/PROGRAM_BRIEF.md` as the brief `[SEEN]`. New work follows the same six-subfolder shape under the live TBS, not under a new `task/` root.

## 1.6 Human-authorisation gates (never self-cleared)

`EXECUTION_STATUS.md` §21–23 `[SEEN]` — these steps always require human authorisation and are `blocked` until an authoriser acts:

1. Irreversible actions (force-push, history rewrite, destructive schema change)
2. Regulated submissions (FSCA, FIC, SARS, NGB filings)
3. External communications (public marketing, regulator correspondence)
4. Financial transactions (real money movement, treasury operations)
5. Production deployment (mainnet contracts, live banking rails)
6. Destructive filesystem operations (recursive delete, volume wipe)
7. Use of credentials (secrets, keys, tokens)

**Critical scope note `[SEEN]`:** these gates do **not** block research, inventory, drafting, testing, or non-destructive implementation. Only the gated *step* is blocked. A prompt may still advance `not-started → in-progress → executed` for non-gated work.

Additional standing triggers from `policies/security-policy.json` `[SEEN]`: smart-contract mainnet deployment · treasury transfers > ZAR 50,000 · production `DROP`/`TRUNCATE`/schema migration · formal regulatory submissions · creation or modification of executive security policies and root permissions.

## 1.7 Model routing tiers (config-level)

`.stremiium/config/agents/model-routing-policy.json` — `default_tier: standard` `[SEEN]`:

| Tier | Risk | Max context |
|---|---|---|
| fast | low | 16 000 |
| standard | normal | 64 000 |
| reasoning | high | 128 000 |
| security | high | 128 000 |
| private | restricted | 128 000 |

Rules: regulated/sensitive data → `private`/`security` only, **approval required**; destructive/deployment action → `reasoning`/`security`, **approval required**; routine classification/extraction → `fast`/`standard`, no approval. Fallback: max 2 retries, audit event required.

> `[SEEN]` divergence: `policies/model-routing-policy.json` (v4.0.0) defines a *different* tier set — FAST / STANDARD / SPECIALIST_CODING / SPECIALIST_SECURITY / REASONING with `default_tier: FAST` and context caps 16k/32k/64k/64k/128k. The **config-level** policy governs runtime routing; the policies-level file is the legacy tier map. Recorded in atom 07 §8.

## 1.8 Loop bounds

`config/agents/loop-policy.json` — `mode: bounded`; default `max_iterations: 5`; `cost_limit` = task budget; human approval required for policy changes. Prohibited: unbounded iteration, self-granted permissions, silent production mutation `[SEEN]`.

## 1.9 Execution status vocabulary

`not-started` → `in-progress` → `executed` (terminal happy state) · `partial` (contract exists, service/migration/evidence/activation incomplete) · `blocked` (missing source/decision/authorisation — must name the exact dependency) `[SEEN]`, `uc-04-execution/execution-model-unconsolidated.md` §2.

Evidence rules: traceability (every execution has an `execution/` entry) · current-workspace primacy (never inherit "executed" from a prior claim) · no promotion without artefact · blockers named · contradictions logged not smoothed · gates are per-step not per-prompt.

## 1.10 Resource and artefact limits

Maximum code snippet 500 lines · maximum artefact 100 KB · query timeout 30 s · API response < 200 ms · build < 2 min · test suite < 5 min (`github-copilot-workspace.md` §4.2, §2.5) `[SEEN]`.

**End of atom 01.**
