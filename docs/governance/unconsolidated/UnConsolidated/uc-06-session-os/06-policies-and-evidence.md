# 06 — Policies, State & Evidence

**Atom purpose:** the enforceable control layer — security and secret handling, approval and permission policy, git safety, SA regulatory gates, the SESS state model, memory/cache/RAG/observability/loop policies, and the evidence protocol that grades every claim the session makes.
**Inputs:** any action the session proposes to take; any claim it is about to publish.
**Outputs:** a clearance or block (with remediation), an event, a graded claim.
**Owning council:** C12 (security, sentinel staff), C01 (legal/compliance), C10 (cost/budget), C03 (knowledge/memory), C06 (observability), SC (policy ownership).
**Evidence class:** `[SEEN]` for policy text, thresholds, tier tables, gate lists, protocol rules.
**Cross-reference:** `.stremiium/policies/` · `.stremiium/config/agents/*.json` · `.stremiium/governance/state-architecture.md` · `uc-04-execution/` · `uc-05-evidence/`.

---

## 6.1 Security baseline (`policies/security-policy.json`, v4.0.0)

### 6.1.1 Zero-exposure rules (verbatim, non-negotiable)

1. Raw private keys, API secrets, and OAuth refresh tokens **must NEVER appear** in agent prompts, system context, or log output.
2. Credentials **must be resolved server-side** via encrypted key-vaults with ephemeral runtime session tokens.
3. POPIA Personal Identifiable Information **must be masked before entering public model inference tiers**.

### 6.1.2 Human-in-the-loop triggers (verbatim)

1. Smart contract mainnet deployments on Polygon or other chains.
2. Treasury asset transfers exceeding **ZAR 50,000** equivalent.
3. Production database `DROP`, `TRUNCATE`, or schema migration operations.
4. Formal regulatory submissions to the FSCA, FIC, SARS, or National Gambling Board.
5. Creation or modification of executive security policies and root permissions.

### 6.1.3 Permission matrix

| Class | Allowed actions | Human approval |
|---|---|---|
| `SYSTEM_ROOT` | READ, WRITE, EXECUTE, ADMIN, DEPLOY, SECURITY | **yes** |
| `CRITICAL_FINANCIAL_LEGAL` | READ, WRITE, FINANCIAL, COMPLIANCE_AUDIT | **yes** |
| `INTERNAL` | READ, WRITE, EXECUTE | no |
| `PUBLIC` | READ | no |

## 6.2 Secrets management (`policies/security/secrets-management.md`, SEC-SEC-001)

- **Tiers & rotation:** CRITICAL — HSM, 3-of-5 multi-sig, air-gapped, **quarterly** rotation. HIGH — Vault/AWS Secrets Manager, AES-256 at rest, RBAC, audit-logged, **every 90 days**. MEDIUM — **every 180 days**, never log values. LOW — `.env.local`, never committed, rotate on team departure.
- **Generation minimums:** passwords ≥ 16 chars (upper/lower/num/special, CSPRNG) · API keys 32 bytes Base64 · encryption keys 256-bit AES-256 (HSM or `/dev/urandom`) · blockchain keys 256-bit secp256k1 · JWT secrets 512-bit HS512. **Never `Math.random()`, predictable seeds, or weak RNGs.** Production requires HSM / FIPS 140-2 Level 3.
- **PROHIBITED storage:** any git repository (any branch), Slack/email/messaging, unencrypted databases, logs/monitoring systems, Confluence/Notion docs (except secure vaults), personal password managers for company secrets.
- **Treasury & contract admin:** 3-of-5 multi-sig, geographically distributed signers, time delays for large transfers, daily per-signer limits, break-glass plus pre-signed time-locked transactions.
- **Agent systems:** short-lived tokens, refresh, automatic revocation on anomaly, **no long-lived credentials in agent memory**.
- **Runtime injection mandatory; hardcoding prohibited.** Documentation examples use obviously non-functional placeholders to avoid secret-scanner false positives.
- **Audit trail:** log all secret access/create/rotate/delete/permission-change/failed access; **minimum 2 years** retention; immutable storage; SIEM integration.
- **Incident timing:** alert + scope in first 15 min · containment 15–60 min · assessment 1–4 h · recovery 4–24 h · medium-term 1–7 days · long-term 1–4 weeks.

## 6.3 SA regulatory gates (`policies/security/compliance-framework.md`, COMP-FRM-001)

**Bodies:** FSCA (CASP licensing, fit & proper, RE exams) · FIC (accountable institution, AML/CFT) · SARB (exchange control) · SARS (CARF, income tax, VAT) · NGB (gambling, provincial licensing) · ICASA · CIPC · **Information Regulator (POPIA)**. International: GDPR (planned Q3 2026), MiCA (monitoring), FATF Travel Rule (implemented April 2025), **CARF (implementing March 2026)**, VARA (UAE), DORA.

**Hard numbers the session must quote correctly `[SEEN]`:**

| Obligation | Requirement |
|---|---|
| FSCA CASP | Category I advice/intermediary; KI exams **RE1** (key individuals) / **RE5** (representatives); deadline 30 June 2025; **renewal every 3 years**; Compliance Officer must be FSCA-approved, a KI, **cannot be outsourced**, has direct board access |
| FICA | register as Accountable Institution **within 90 days** of commencing operations (Form 1 to FIC); RMCP = risk assessment (client/transaction/product/geographic/delivery-channel) + CDD (identity, beneficial ownership, ongoing, EDD for high-risk) + record keeping (**CDD 5 yrs after relationship end; transactions 5 yrs; STRs indefinite**) + reporting (**CTR threshold R24,999.99**; STRs; TPRs) |
| Travel Rule | effective **30 April 2025**, **zero threshold**; **R5,000+** requires full verification; originator: name, account number, physical address; beneficiary: name, account number |
| CARF | effective **1 March 2026**; first reporting period ends **28 Feb 2027**; first returns due **31 May 2027**; OECD XML, encrypted transmission to SARS; **5-year retention** |
| POPIA | Information Officer (legally required, to be appointed) + Deputy Information Officers in Legal-Compliance; lawfulness, minimality (on-chain minimisation, off-chain storage, purging), purpose limitation, no secondary use; rights of access (self-service export), correction, deletion (anonymisation), objection, portability; cross-border = adequate protection / binding corporate rules / SCCs / consent last resort; public chains are inherently cross-border → hash-based verification |
| Gambling | National Gambling Act 7 of 2004; provincial bookmaker's licence; software audit (SANS certification, RNG certification, GLI Africa); resident Public Officer; capital adequacy |
| SARS | ITR14 annually; VAT if R1M+ turnover; digital services to SA residents 15 % VAT; PAYE/UIF/SDL monthly EMP201; IRP5/IT3(a) annual; GGR tax 5–15 % by province |
| Data breach | notify the Information Regulator and affected subjects **without undue delay, possibly within 72 hours** — nature, data categories, ~number of subjects, likely consequences, measures taken |
| Training | all staff POPIA + FICA (annual) · compliance team advanced FICA (quarterly) · developers secure coding (annual) · executives regulatory updates (quarterly) · customer-facing CASP (annual) |

**Third-party DD before engagement:** regulatory licence verification · compliance history · financial stability · security capability. Critical vendors: banking partners (FSCA + correspondent), KYC providers (POPIA + DPA), blockchain infra (SOC 2 + audits), payment processors (PCI DSS + FSCA), cloud (SOC 2 + data residency).

**Compliance hooks (mandatory, `workflow-routing.md` §6)** `[SEEN]`: FSCA/FICA/POPIA/NGB screens are **mandatory before any service touching money, gaming or data ships**. `$STM` tokenomics changes require a **C13 ruling + cross-council consult**. Smart-contract work is deferred until the tooling/agent stack is updated (T-SAOS-001 deferral record).

## 6.4 Security posture (`policies/security/security-policies.md`, 16 sections)

- **Data classification:** Critical (private keys, seed phrases, master keys) → HSM + MFA + need-to-know + audit logging. Confidential (KYC data, financial records, contract source) → encryption at rest and in transit + access control + audit trail. Internal (internal APIs, architectures, agent configs) → authenticated access, no public sharing. Public (marketing, public APIs, whitepaper) → standard handling.
- **Crypto key tiers:** T1 infrastructure (HSM, multi-sig, air-gapped) · T2 operational (encrypted, **90-day rotation**, access logging) · T3 application (secrets manager, automated rotation).
- **IAM:** Zero Trust — *never trust, always verify*. MFA mandatory for all admin accounts, blockchain key access, production access, **and code-repository access**. RBAC least-privilege with **quarterly** access reviews and immediate revocation on role change. PAM: separate admin accounts, JIT access, session recording, documented break-glass.
- **Smart-contract deployment:** min **3-of-5 multi-sig**, time-locked admin actions, emergency pause, proxy-upgrade pattern, HSM keys, Shamir SSS, geographic shard distribution.
- **Approved crypto:** AES-256-GCM · RSA-4096 · ECDH Curve25519 · ECDSA secp256k1 · SHA-256/SHA-3 · Argon2id · Keccak-256. Quantum migration path 2027–2028.
- **Network defence in depth (5 layers):** perimeter (NGFW/DDoS) → DMZ (LB, reverse proxy, WAF) → internal (segmentation, VLAN, micro-segmentation) → application (service mesh, mTLS, API gateway) → data (encryption, access control, DB firewall).
- **SDLC (5 phases):** planning (threat model every new feature, security requirements, PIA) · development (secure-coding standards, **pre-commit security hooks**, peer review) · testing (SAST, DAST, dependency scan, contract formal verification) · deployment (**security scan gates in CI/CD**, immutable infra, automated security testing) · operations (RASP, monitoring/alerting, IR procedures).
- **Smart-contract standards:** Solidity **0.8.x+** · OpenZeppelin base · NatSpec docs · **100 % test coverage** · external audit for all production contracts · formal verification for critical contracts · active bug bounty · upgradeable proxy with time locks · reentrancy guards (checks-effects-interactions) · SafeMath · Ownable/AccessControl · oracle-manipulation prevention · flash-loan mitigation.
- **Encryption:** at rest AES-256 for all databases, encrypted backups with separate key management, full-disk encryption, encrypted agent configs; in transit **TLS 1.3 minimum**, cert pinning for mobile, mTLS service-to-service, VPN for admin access.
- **POPIA principles:** explicit consent, purpose limitation, data minimisation, accuracy, storage limitation, integrity/confidentiality, accountability; minimise personal data on-chain, off-chain sensitive storage, hash references, erasure via anonymisation.

## 6.5 Incident response (`policies/security/incident-response.md`, IRP-001)

| Sev | Criteria | Response | Escalation |
|---|---|---|---|
| **P0 Critical (Red)** | active exploitation, financial loss > R100,000, breach > 1000 users, system-wide outage | **15 minutes** | CEO within 30 min |
| **P1 High (Orange)** | confirmed breach, unauthorised access, breach < 1000 users, loss R10,000–R100,000, degradation > 50 % | **1 hour** | CTO within 1 hour |
| **P2 Medium (Yellow)** | suspicious activity, unexploited vuln, minor exposure | **4 hours** | security team lead |
| **P3 Low (Blue)** | policy violation, minor misconfiguration, failed attack, no impact | **24 hours** | standard security queue |

Chain of command: Incident Commander (primary C12 captain; backup CTO; executive CEO for P0) → Technical Lead · Communications Lead · Legal/Compliance Lead · Business Continuity Lead. Incident-type typical severities: blockchain P0–P1 · key compromise P0 · data breach P0–P1 · malware P1–P2 · DDoS P1–P2 · insider threat P1–P2 · fraud P1–P2 · phishing P2–P3 · misconfiguration P2–P3. First 15 minutes: validate the alert → type and severity → affected systems → assign severity → notify IC → create incident record. Playbooks: smart-contract exploit · private-key compromise · data breach (POPIA) · DDoS · insider threat. Testing: quarterly drills, monthly contact-list verification.

## 6.6 Git safety (`config/agents/git-safety-policy.json`)

`default_mode: read_only`. **Protected operations:** `reset`, `clean`, `force_push`, `delete_branch`, `delete_file`, `merge`, `deploy`. Requirements: dirty-worktree preservation · **isolated worktree for parallel writers** · **secret scan before commit** · rollback reference required · **human approval for protected operations** · audit event required. Checkpoint required before a protected operation, verified by `target_path_resolved`, `diff_reviewed`, `tests_passed`.

**In-session binding:** the session never force-pushes, never `reset --hard`s a dirty tree, never commits without a secret scan, and keeps the current session branch (branch discipline: no branch creation or switching unless the user asks).

## 6.7 Other control-plane policies (one line each, all `[SEEN]`)

| Policy | Enforceable content |
|---|---|
| `state-policy.json` | 9 state domains (immutable_configuration, identity, task, workflow, conversation_context, memory, external_state, event_history, metrics). Mutation: **shared_state forbidden**, copy-on-write, event required, owner-context required. Canonical JSON, sorted keys, version required. Retention: event_history 365 d, conversation_context 30 d |
| `memory-policy.json` | 5 layers — working_context (non-persistent) · short_term (agent, internal) · long_term (agent, **confidential**) · organizational (council, **restricted**) · compliance (legal, **regulated**). Every memory record needs provenance, source_hash, confidence, owner, access_policy, expiration, rollback_or_deletion. Poisoning controls: quarantine untrusted sources, human review for regulated memory, immutable audit events, reversible updates |
| `cache-policy.json` | 5 classes (prompt/kv/semantic/tool_result/embedding); all `shared: false` except embedding; TTLs by class; **`sensitive_data: zero_cache`**; tenant isolation, access check before read, audit cache hit+miss, invalidation tested |
| `batching-policy.json` | eligible ops: classification, evaluation, security_scan, metadata_extraction, embedding, regression, analytics. Defaults **max_batch_size 32**, **max_wait_ms 2000**, partial results allowed, stable input order. Prohibited: mixed data classifications without policy, cross-tenant batch, unbounded queue |
| `harness-policy.json` | 9 planes (control, data, runtime, sandbox, policy, state, evaluation, observability, deployment). Sandbox levels: `trusted_internal` · `developer` · `security_testing` · `third_party_plugin` (**deny_by_default** net) · `untrusted_code` (**denied** net). Every harness needs identity, policy_check, audit_event, timeout, kill_switch, resource_limits, **secret_isolation** |
| `rag-policy.json` | retrieval order `task_context → approved_project_memory → council_knowledge → organizational_knowledge → external_reference`; chunks require source_uri, source_hash, owner, classification, retrieved_at, confidence; untrusted content is `quarantine_and_label`; write policy `reviewed_projection_only`; invalidation triggers: source_revoked, source_changed, expiration, poisoning_finding, access_revoked |
| `content-governance-policy.json` | required checks: source_verification, copyright_review, brand_review, legal_compliance_review, accessibility_review, analytics_tags. Approval: internal→content_owner; **regulated_claim→legal_and_compliance**; external_campaign→owner_and_marketing. Prohibited: fabricated sources, unreviewed regulatory claims, secret disclosure, unauthorised personal data. Retention: source evidence 365 d |
| `content-workflow-policy.json` | 13 stages: brief, research, draft, fact_check, copyright, accessibility, brand, compliance, approval, distribution, analytics, correction. Regulated claims require legal + compliance review + source evidence + **human approval**. **`publication_default: human_approval`** |
| `regulatory-change-policy.json` | sources FSCA, FIC, SARS, SARB, CIPC, Information_Regulator, National_Treasury; 10 required record fields; 9-step workflow (capture → triage → legal_interpretation → impact_map → policy_update → system_change → validation → owner_approval → monitoring); escalation **critical 4 h, high 24 h**; prohibited: autonomous legal conclusion, unreviewed regulatory submission, **silent policy mutation** |
| `observability-policy.json` | 13 required dimensions: agent_id, task_id, context_id, prompt_version, model, tool, policy_decision, latency_ms, token_usage, cost, outcome, error_class. Redaction: credentials, access_tokens, private_keys, personal_data, regulated_payloads. Retention: audit_events 365 d, debug_payloads 30 d, metrics 400 d. Alerts: policy_denial_spike, repeated_tool_failure, budget_exceeded, latency_regression, unbounded_loop, missing_provenance |
| `loop-policy.json` | `mode: bounded`; 10 required fields; defaults **max_iterations 5**, cost_limit = task_budget; human approval for policy changes; 10 loop classes; prohibited: unbounded iteration, self-granted permissions, silent production mutation |
| `production-readiness-gates.json` | **14 gates, all required**: registry_integrity, identity_uniqueness, schema_validation, prompt_completeness_review, permission_review, security_review, regulatory_review_when_applicable, behavior_evaluation, cost_and_latency_baseline, observability_verified, rollback_tested, owner_and_escalation_assigned, human_approval (+ release rule). Regulated or privileged agents additionally require **Legal/Compliance AND Cybersecurity** approval. **`default_release_state: suspended`** |

## 6.8 SESS state architecture (`governance/state-architecture.md`)

**Principle:** *state is derived, never mutated; history is appended, never edited; context prefixes are pinned, never silently shifted.*

| Plane | Home | Semantics |
|---|---|---|
| P1 Session volatile | conversation/window scratch | copy-on-write overlay over the latest snapshot; discarded unless committed as events |
| P2 Durable domain ledgers | `*.jsonl` under coordinator scope | append-only events are the source of truth; state = deterministic fold |
| P3 Institutional memory | `.stremiium/memory/**`, task archives, sealed registries | long-lived; retention + knowledge-flow governed |

**Mechanisms:** immutable versioned snapshots (`state@vN`; writes create vN+1) · copy-on-write turn overlays · event sourcing with the envelope `{event_id, ts, domain, type, actor, payload_ref?, schema_version}` · pure deterministic reducers `(state,event)→state'` with no IO and no clock reads inside reducers · checkpoints every **N=500 events** or on HALT/severity change · stable context prefixes pinned at session open (constitution hash · routing-law version · registry snapshot id · charter set hash) · explicit version-bump invalidation events only.

**Ledger rules:** JSONL, UTF-8, one envelope per line, LF endings · append-only, corrections are compensating events · each ledger declares owner + reducer in a `ledger.opened` meta event · cross-ledger references by id, never embedded copies · sacred ledgers (e.g. `override-log.jsonl`) require dual-verification appends by executive-liaison. Event id format `EV-YYYYMMDD-NNNNNN`, monotonic per ledger, gaps are defects.

**Session-open protocol:** read pinned hashes → verify current artefacts match (**mismatch ⇒ refuse to start, report drift**) → build the context block in fixed order: constitution excerpt → routing-law digest → registry snapshot summary → charter set manifest → task tail. **Mid-session edits to any pinned artefact are forbidden** — close the session, bump versions, reopen.

**Coordinator → ledger adoption matrix (16):** compliance-ops → `screen-matrix.jsonl` · council-liaison → `consult-ledger.jsonl` · data-governance → `pi-inventory.jsonl`, `flow-declarations.jsonl` · knowledge-flow → `knowledge-bindings.jsonl`, `routing-tickets.jsonl`, `lessons-ledger.jsonl` · agent-lifecycle → `lifecycle-ledger.jsonl` · project-sync → `checkpoint-ledger.jsonl`, `dependency-graph.json` · deployment → `release-ledger.jsonl` · incident-response → `incident-log.jsonl` · research-ops → `evidence-index.jsonl`, `contradiction-queue.jsonl`, `unknowns-registry.jsonl` · executive-liaison → `decision-queue.jsonl`, `override-log.jsonl` (sacred) · governance plane → co-verified `override-log.jsonl`.

**Failure modes:** ledger corruption → quarantine suffix `.corrupt-{ts}`, rebuild from checkpoint + upstream mirrors · replay divergence → freeze ledger, diff events, compensating-event repair · prefix drift → session refuses continuation · clock skew → actor-local sequence authority, `ts` advisory. **Unknown event types fail closed.**

## 6.9 Adjacent canonical state surfaces

| Path | Contents |
|---|---|
| `.stremiium/execution/` | `EXECUTION_STATUS.md` (T0–T80 status + activation gates), `t0-t80-ledger.json` (81 `{id,status}` entries, v1.0.0, 2026-09-07) |
| `.stremiium/memory/` | `memory-architecture.json` v4.0.0 — T1 working context → T2 episodic event store (`.stremiium/memory/events/`) → T3 semantic/vector memory (`.stremiium/memory/rag_indexes/`) → T4 institutional knowledge graph (`.stremiium/memory/context_graph/`); `cache_invalidation_ttl_seconds 86400`, `pii_redaction_before_indexing true`, `immutable_provenance_tracking true`; `context_graph/ecosystem-context-graph.json` |
| `.stremiium/observability/` | `telemetry-config.json` v4.0.0 — 5 metrics with alerts: `agent_execution_latency_ms` > 15 000 ms · `token_consumption_count` (ZAR conversion) · `tool_call_error_rate` > 5.0 % · `hallucination_drift_score` > 0.85 · `human_approval_latency_hours` > 24.0 h. Exporters: structured JSON console, persistent disk store, OTEL collector |
| `.stremiium/recovery/` | `disaster-recovery.json` v4.0.0 — **RPO 1.0 h, RTO 15.0 min**; backups of `registry/` (continuous git + hourly encrypted offsite S3 + Git-LFS), `memory/` (hourly incremental → encrypted offsite cold), `policies/` (on-change crypto tag → git tagged release); 5-step point-in-time rollback: identify → freeze via workflow-orchestrator barrier lock → revert to last certified release tag → restore hourly snapshot → re-run CI/CD validation and verify 100 % benchmark compliance before unlocking queues |
| `.stremiium/evaluations/` | `evaluation-suite.json` v4.0.0 — 4 benchmark suites: `SUITE-BENCH-SECURITY-INJECTION` (25 cases, **100 %**), `SUITE-BENCH-REGULATORY-COMPLIANCE` (40 cases, **98 %**), `SUITE-BENCH-CONTRACT-AUDITING` (30 cases, **95 %**), `SUITE-BENCH-DAG-ORCHESTRATION` (20 cases, **100 %**) |
| `.stremiium/registry/capability-classification.json` | **784 items**: Agent 244 · Subagent 27 · **Skill 319** · Workflow 62 · Policy 45 · Config 27 · Plugin 18 · Tool 31 · KnowledgeBase 2 · Evidence 9; **32 relocations proposed** |

## 6.10 Evidence protocol (the session's claim discipline)

**Governing rule** (`PROGRAM_BRIEF.md` §5–§6): *never speculate when software behaviour can be verified; always label the difference between what is Seen, what is Inferred, and what is Unknown.*

### 6.10.1 The four buckets

| # | Output | Ledger enum | Warrant | Contents |
|---|---|---|---|---|
| 1 | **Evidence (Seen)** | `SEEN` | verifiable | strings, bytecode, signatures, network calls, public filings, published pricing — **each with a citation** |
| 2 | **Recovered Graph (Synthesised)** | `INFERRED` | derived | architecture, state machines, data models **derived from** Seen evidence |
| 3 | **Limitations (Known Boundaries)** | *boundary record* | bounded | obfuscation, stripped symbols, DRM, WAF blocking |
| 4 | **Unknowns (Unresolved)** | `UNKNOWN` | unresolved | proprietary server-side computation, private APIs, unreachable logic |

Naming reconciliation: bucket 2 maps to ledger `INFERRED` (the ledger has no `SYNTHESISED`); bucket 3 has **no ledger enum** — when a limitation must appear as an entry, tag it `SEEN` (the limitation is an observed fact) with `source_ref` pointing at the boundary. **Collapsing Limitations into Unknowns hides why something is unknown and therefore hides the resolving step.**

### 6.10.2 The honesty rule

> REA is **not installed** in this workspace and **no APK/ASAR artefacts have been supplied**. Therefore no "Seen" item may claim to derive from a decompiled artefact we do not possess.

Until REA extraction runs: `SEEN` is limited to **public, citable sources**; everything artefact-dependent is `INFERRED` or `UNKNOWN` with the resolving extraction step named.

### 6.10.3 Per-class tests

- **SEEN** — *can I point to the exact offset/URL/filing?* Must include `source_type` + `source_ref`.
- **INFERRED** — *is there a named derivation path from SEEN items?* Must include the derivation, ideally parent SEEN ids.
- **LIMITATIONS** — *is it a boundary on observation rather than a claim?* Must include boundary type and workaround.
- **UNKNOWN** — *is it unresolved, and can I name the resolving step?* Must include the **named resolution step**.

### 6.10.4 Anti-fabrication rules A-1…A-10

A-1 no artefact, no SEEN · A-2 cite or demote · A-3 no confidence laundering · A-4 inference is labelled · A-5 limitations ≠ unknowns · A-6 named resolution · A-7 contradictions surfaced not harmonised · A-8 no placeholder IDs · A-9 freshness honesty · A-10 aggregate ≠ record.

**Breach consequence:** a violated rule blocks a dossier's promotion from `partial` to `executed` until corrected.

### 6.10.5 Evidence-ledger schema

```jsonc
{
  "$schema": "sc-evidence-ledger/1.0",
  "entity": "<string>",
  "program": "SC-REA-NEOBANK-5.0",
  "rea_status": "not-executed | partial | executed",
  "generated_at": "YYYY-MM-DD",
  "entries": [
    {
      "id": "<entity>-EV-001",
      "claim": "<one assertion, not a paragraph>",
      "evidence_class": "SEEN | INFERRED | UNKNOWN",
      "source_type": "public-filing | published-pricing | app-store | docs | rea-artifact | network-trace",
      "source_ref": "<url / filing / artefact offset / 'pending REA extraction'>",
      "confidence": "high | medium | low",
      "verified_at": "YYYY-MM-DD",
      "derived_from": ["<entity>-EV-000"],       // REQUIRED when INFERRED
      "boundary": "<obfuscation | stripped-symbols | DRM | WAF | private-API | none>",  // LIMITATIONS
      "resolution_step": "<what would resolve this>"        // REQUIRED when UNKNOWN
    }
  ]
}
```

### 6.10.6 Strategic filter

Every dossier ends by classifying each major finding: **ADOPT** (proven mechanic to reproduce) · **ADAPT** (right idea, wrong cost/regulatory fit) · **AVOID** (a liability/lock-in/compliance trap refused) · **BEAT** (a competitor weakness explicitly attacked). A verdict inherits the weakest evidence class of the findings it rests on.

**End of atom 06.**
