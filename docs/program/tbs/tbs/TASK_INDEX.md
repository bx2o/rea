# TASK_INDEX.md — STREMIUM REVERSE-ENGINEERING & NEOBANK ARCHITECTURE

**Program:** `SC-REA-NEOBANK-5.0`
**Owner:** Sparkling Curious (`SC-MASTER-001`)
**Brief:** [`PROGRAM_BRIEF.md`](PROGRAM_BRIEF.md)
**Last updated:** 2026-12-03 (evidence-based closure pass; all T1–T8 folders moved to `Done/tbs/`)

> Status vocabulary: `COMPLETED` · `ACTIVE` · `PENDING` · `PARTIAL` · `BLOCKED`.
> A task is `COMPLETED` only when its evidence artefacts exist in this workspace. `COMPLETED` here
> means **completed with recorded limitations** where the limitations column is populated; a residual
> limitation with a named resolution step is not silently promoted to a green readiness claim.
> Per-task detail lives in `Done/tbs/T<n>-*/status.md` and `summary/roll-up.md`.

---

## Completion shelf (2026-12-03)

All eight task folders were moved from `docs/program/tbs/tbs/T*/` to `Done/tbs/T*/` with `git mv`.
The original in-place convention (completion recorded in `status.md` + index, not by moving folders)
is preserved in `Done/README.md`; this is an additive shelf, not a deletion. No evidence file was
overwritten; new evidence was added at canonical paths. Gate condition: no commit/merge/push/branch
switch in this pass.

| Task ID | Status | Limitations (recorded, not closed) |
|---|---|---|
| T1.0 / T1.1 / T1.2 | COMPLETED | Five unconfigured REA engines; live MCP server `unknown`; plugin not in live loader; no target artefacts |
| T2.0 | COMPLETED | Ledger depth 10 entries; dossier files 23–72 lines; no app artefacts |
| T3.0 | COMPLETED | Ledger depth 12–13; files 43–75 lines; no artefacts; legal/artefact gaps |
| T4.0 | COMPLETED | Ledger depth 12; files 54–114 lines; custody internals UNKNOWN |
| T5.0 | COMPLETED | Ledger depth 12; files 54–103 lines; institutional internals UNKNOWN |
| T6.0 | COMPLETED | Ledger depth 12; files 48–79 lines; C01 gambling-adjacency ruling open |
| T7.0 | COMPLETED | Architecture files 52/52 below 400 lines; `$STM` classification + FSCA/SARB submission human-gated |
| T8.0 | COMPLETED | Full fresh repo-wide re-scan not run in this pass; npm `allowScripts` operator decision open |

**Governing review:** [`AAA-TBS-REVIEW.md`](AAA-TBS-REVIEW.md) — per-dimension 9+ scorecard, gates, zero Critical/High, unresolved-item register.

---

## Workspace reorganisation (2026-11-16, retained as history)

Repository restructured into numbered zones with no deletions (Sparkling Curious design, P0–P6):
- `00-governance/`, `01-program/`, `02-research/`, `03-architecture/`, `04-engineering/`,
  `05-deliverables/`, `06-architecture/`, `99-archive/` (logical names introduced in the
  reorganisation). The **physical** roots used by this repository are `.stremiium/`, `.github/`,
  `rea/`, `docs/`, `tools/`, `prompts/`, `execution/`, `viz/` and `Done/`.
- Canonical roots preserved: `.stremiium/`, `.github/`, `rea/` (compat). All duplicates retained under
  `docs/archive-second-versions/`.
- Logical aliases in older plans/docs were deliberately not rewritten in this pass; see the
  contradiction register in `AAA-TBS-REVIEW.md` §6.

## Consolidation log (2026-11-16, retained as history)

All four unmerged `trae/agent-*` remote branches were integrated into the single `main` lineage.
Working tree was clean at that time; A1–A3 merged without conflict and A4 required three manual
resolutions documented below.

| # | Branch | Tip | Merge commit | Notes |
|---|---|---|---|---|
| A1 | `origin/trae/agent-vOC0E6` | `1bd1382` | fast-forward | `UnConsolidated/README.md` v5.0 enrichment; 4 `.zip` templates |
| A2 | `origin/trae/agent-D7hbv6` | `2bfc21d` | `4eb6d72` | `PROGRAM_BRIEF.md` §4.0 depth bar |
| A3 | `origin/trae/agent-9l0OdM` | `e0c9fcd` | `16a7780` | wave-1 research scaffold, UnConsolidated, REA business toolkit, `.stremiium/` |
| A4 | `origin/trae/agent-08wapu` | `a4dac91` | `367f0ed` | 17 SA bank/neobank dossiers, REA analysis playbooks, pre-termination backup |

**Conflict resolution notes (A4):** (1) root `README.md` divergent indexes — unified repo index kept;
(2) stale `rea/` submodule gitlink discarded in favour of the tracked 4,068-file v6.5.0 checkout;
(3) redundant `_stremiium_canonical/` wrapper removed, canonical `.stremiium/` retained.

**Result:** 6,788 files changed, +2,229,298 / −51 vs pre-merge `main` tip `6a901c0`. The 17
`evidence-ledger.json` files validate against the §6 **schema**; §4.0 **depth** is a separate,
currently failing bar (see limitations above). Every `07-rea-reverse-engineering.md` carries the
mandatory four-bucket split.

## Live task board (30 rows)

Paths are physical, relative to the repository root. `Done/tbs/` is the completion shelf.

| Task ID | Task Description | Assigned Council | Status | Deliverables |
|---|---|---|---|---|
| **T1.0** | **Environment & REA Setup** | Engineering-Infra (C06) | COMPLETED | `Done/tbs/T1-infrastructure-setup/` · contract + captured doctor JSON + C06/C12 role-based reviews |
| T1.1 | REA Doctor & Provider Verification | Dev-Engineering (C11) | COMPLETED | `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-contract.md`, `rea-doctor-output.json` |
| T1.2 | Custom Banking REA Tool Engine | Dev-Engineering (C11) | COMPLETED | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` · `Done/tbs/T1-infrastructure-setup/implementation/plugin-compile-contract-evidence.md` |
| **T2.0** | **SA Big Four Reverse Engineering** | Multi-Squad Taskforce | COMPLETED | `docs/research/dossiers/dossiers/01-sa-traditional-banking/{standard-bank,fnb,absa,nedbank}/` |
| T2.1 | Standard Bank Systems & Shyft Reversing | Banking-Fintech (C16) | COMPLETED | `.../standard-bank/` — Finacle CBS `[SEEN docs]`, Shyft wallet analogue |
| T2.2 | FNB App & eBucks Algorithmic Deconstruction | Marketing (C09) / Dev (C11) | COMPLETED | `.../fnb/` — Hogan CBS, eBucks behavioural benchmark (server math UNKNOWN) |
| T2.3 | ABSA Systems & Cloud Migration Analysis | Engineering-Infra (C06) | COMPLETED | `.../absa/` — SAP+Finacle estate, AWS-led migration |
| T2.4 | Nedbank Money App & Avo Ecosystem Reversing | Product (C15) | COMPLETED | `.../nedbank/` — CBS family UNKNOWN, PayShap rail SEEN |
| **T3.0** | **SA NeoBank & Challenger Analysis** | Multi-Squad Taskforce | COMPLETED | `docs/research/dossiers/dossiers/03-sa-neobanks-digital/{tymebank,discovery-bank}/` + `01-sa-traditional-banking/african-bank/` |
| T3.1 | TymeBank Kiosk & Mambu CBS Forensics | Banking-Fintech (C16) | COMPLETED | `03-sa-neobanks-digital/tymebank/` — Mambu CBS `[SEEN public]` (index path corrected 2026-12-03) |
| T3.2 | Discovery Bank Vitality Behavioural Engine | Strategy (C04) / Dev (C11) | COMPLETED | `03-sa-neobanks-digital/discovery-bank/` — SAP CBS, Vitality score ladder |
| T3.3 | African Bank MyWorld & Tap2Glass SoftPOS | Dev-Engineering (C11) | COMPLETED | `01-sa-traditional-banking/african-bank/` — CBS vendor deliberately UNKNOWN |
| **T4.0** | **CASPs & Crypto Wallets Forensics** | Web3-Finance (C13) | COMPLETED | `docs/research/dossiers/dossiers/04-sa-casps-crypto-exchanges/{luno,valr,flex-one}/` |
| T4.1 | Luno Merkle PoR & ZAR Orderbook Dissection | Web3-Finance (C13) | COMPLETED | `.../luno/` — Merkle PoR `[SEEN]`, snapshot caveat, no PayShap evidence |
| T4.2 | VALR High-Frequency Exchange Architecture | Web3-Finance (C13) | COMPLETED | `.../valr/` — REST/WS/FIX SEEN; throughput claim UNKNOWN-as-fact |
| T4.3 | Flex.one Crypto Card Issuance & Settlement | Banking-Fintech (C16) | COMPLETED | `.../flex-one/` — BaaS card + stablecoin model mapped |
| **T5.0** | **Global Benchmarks Dissection** | Strategy-Growth (C04) | COMPLETED | `docs/research/dossiers/dossiers/02-global-banking-wealth/{jpmorgan-chase,morgan-stanley}/` |
| T5.1 | JPMorgan Chase Kinexys / JPM Coin Analysis | Web3-Finance (C13) | COMPLETED | `.../jpmorgan-chase/` — dual-ledger bridge principle `[SEEN]` |
| T5.2 | Morgan Stanley Wealth Management Systems | Finance-IR (C10) | COMPLETED | `.../morgan-stanley/` — public blockchain footprint limited `[INFERRED]` |
| **T6.0** | **Stremiium Competitor Dissection** | Product (C15) / Web3 (C13) | COMPLETED | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/{sorare,socios-chiliz,polymarket,fanduel,fanatics}/` |
| T6.1 | Sorare StarkEx L2 & NFT Fantasy Mechanics | Web3-Finance (C13) | COMPLETED | `.../sorare/` — StarkEx Validium `[SEEN]` |
| T6.2 | Socios / Chiliz Fan Token Generation Events | Web3-Finance (C13) | COMPLETED | `.../socios-chiliz/` — Chiliz Chain L1 `[SEEN]`, MiCA `[SEEN regime]` |
| T6.3 | Polymarket Gnosis CTF & UMA Settlement | Web3-Finance (C13) | COMPLETED | `.../polymarket/` — CTF + UMA oracle `[SEEN]` |
| T6.4 | FanDuel DFS Real-Time Engine & Odds Ingestion | Dev-Engineering (C11) | COMPLETED | `.../fanduel/` — odds engine `[SEEN-as-reported]`, internals UNKNOWN |
| T6.5 | Fanatics Collectibles & FanCash Ecosystem | Strategy-Growth (C04) | COMPLETED | `.../fanatics/` — centralised FanCash `[SEEN]` |
| T6.0a | **Consolidated feature parity matrix** | Product (C15) | COMPLETED | `docs/research/dossiers/dossiers/PARITY-MATRIX.md` (created 2026-12-03) |
| **T7.0** | **Stremiium NeoBank Unified Blueprint** | Sparkling Curious (C00) | COMPLETED | `docs/architecture/target-system/`, `docs/architecture/platform-design/` |
| T7.1 | Core Banking & PayShap Integration Specs | Banking-Fintech (C16) | COMPLETED | `docs/architecture/target-system/core-banking/README.md`, `payment-rails/README.md` |
| T7.2 | $STM Token Utility & MPC Wallet System | Web3-Finance (C13) | COMPLETED | `docs/architecture/target-system/web3-bridge/README.md` |
| T7.3 | Regulatory Dossier for FSCA & SARB | Legal-Compliance (C01) | COMPLETED | `docs/architecture/target-system/regulatory-compliance/` (design only; submission human-gated) |
| T7.0a | **Traceability matrix** | Sparkling Curious (C00) | COMPLETED | `docs/architecture/TRACEABILITY-MATRIX.md` (created 2026-12-03) |
| **T8.0** | **Code Mode Execution & Repo Commit** | Sparkling Curious (C00) | COMPLETED | `.github/`, `docs/governance/unconsolidated/UnConsolidated/`, git history; C12 sign-off at `Done/tbs/T8-production-deployment-spec/implementation/c12-secret-scan-signoff.md` |

## Cross-cutting registers

| Register | Path |
|---|---|
| Program brief & rules | [`PROGRAM_BRIEF.md`](PROGRAM_BRIEF.md) |
| AAA completion review | [`AAA-TBS-REVIEW.md`](AAA-TBS-REVIEW.md) |
| Consolidated parity matrix | [`../../../research/dossiers/dossiers/PARITY-MATRIX.md`](../../../research/dossiers/dossiers/PARITY-MATRIX.md) |
| Architecture traceability matrix | [`../../../architecture/TRACEABILITY-MATRIX.md`](../../../architecture/TRACEABILITY-MATRIX.md) |
| UnConsolidated format definition | [`../../../governance/unconsolidated/UnConsolidated/README.md`](../../../governance/unconsolidated/UnConsolidated/README.md) |
| Agent/coordinator prompts | [`../../../../.github/agents/`](../../../../.github/agents/) |
| Skills & tooling | [`../../../../.github/skills/`](../../../../.github/skills/) |
| Orchestration workflows | [`../../../../.github/workflows/`](../../../../.github/workflows/) |
| Tool plane evidence | [`../../../../tools/README.md`](../../../../tools/README.md) |
| Live status board | [`TASK_INDEX.md`](TASK_INDEX.md) (this file) |

## Evidence rules (summary, 2026-12-03)

1. `SEEN` requires a citable public source, a REA artefact we actually possess, or an in-repo command result.
2. REA is **installed and built** (548 packages, 3/3 tasks, 153 CLI commands) but `rea doctor` reports
   `healthy:false`: five caller-supplied engines and client registration are unconfigured. No target
   APK/ASAR exists, so artefact-derived claims stay `INFERRED`/`UNKNOWN` with named resolution steps.
3. Every dossier carries an `evidence-ledger.json`; all 17 parse against §6, but all fall short of the
   §4.0 ≥20-entry depth bar (10–13 entries). Reported, not padded.
4. No credentials, keys, tokens or personal data are committed. C12 role-based sign-off is recorded in
   `Done/tbs/T8-production-deployment-spec/implementation/c12-secret-scan-signoff.md`.
5. Depth shortfalls (§4.0) and stale logical path aliases are recorded in `AAA-TBS-REVIEW.md`, not
   silently harmonised. Conflicts route to `crd-research-ops`.
