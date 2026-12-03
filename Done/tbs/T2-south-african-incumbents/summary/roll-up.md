# T2 summary · roll-up.md

**Task:** T2.0 SA Big Four Reverse Engineering  
**Prepared by:** C16 Banking-Fintech; reviewed by C03 / C12 for this closure pass  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T2-south-african-incumbents/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 "empty dossiers" template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Four Big Four dossiers exist with README, 00-overview, 01–08 and `evidence-ledger.json`; totals 435–455 lines each. | SEEN | `docs/research/dossiers/dossiers/01-sa-traditional-banking/{standard-bank,fnb,absa,nedbank}/` |
| F2 | All four are JSE-listed/regulated with public filings usable for 01/06. | SEEN (public) | each dossier `01-identity-and-financials.md`, `06-regulatory-and-risk.md` |
| F3 | CBS signatures: Standard Bank Finacle; FNB Hogan; ABSA SAP+Finacle; Nedbank exact family not public. | SEEN (docs) / INFERRED where noted | each `02-technology-and-systems.md:7-11` |
| F4 | Loyalty engines (UCount, eBucks, Absa Rewards, Greenbacks) are server-side; core computation `UNKNOWN`, observable tiers `SEEN`. | INFERRED→UNKNOWN | each `04-rewards-and-behaviour.md`, `07-rea-*.md` |
| F5 | FNB eBucks remains the richest behavioural benchmark and the primary T2 target. | INFERRED | `fnb/04-rewards-and-behaviour.md` |
| F6 | Shyft (Standard Bank) is the closest incumbent analogue to a multi-currency wallet. | INFERRED | `standard-bank/03-products-and-pricing.md` |
| F7 | PayShap is documented across all four dossiers as a SEEN public rail fact. | SEEN / high | each `02-technology-and-systems.md:47` |
| F8 | No bytecode-level reversing occurred: no artefacts, no provider extraction. | SEEN (gap) | T1 status S3/S4 |
| F9 | Ledger depth shortfall: 10 entries per ledger vs §4.0 ≥20. | SEEN (measured) | `status.md` S1 |
| F10 | File-depth shortfall: 23–72 lines per file vs §4.0 400–900. | SEEN (measured) | `status.md` S2 |

**Contradiction recorded:** the old roll-up asserted "four dossiers queued but empty"; physical
evidence now shows complete file sets. Governing reading: file sets exist (SEEN), depth bar still
fails (SEEN measurement). Both are recorded; not harmonised into a false "fully complete" claim.

## 2. Decisions recorded

- **D1** — eBucks deconstruction retains priority as the behavioural input to T7.
- **D2** — Loyalty engines modelled as black boxes; server-side math declared `UNKNOWN`.
- **D3** — Financial figures carry a reporting period; C10 governs interpretation.
- **D4** — No `SEEN` claim without a citable source (C12 gate).
- **D5** — Shortfalls S1/S2 are reported with resolution steps; no fabricated entries or padding.

## 3. Status snapshot

| Sub-task | Status |
|---|---|
| T2.0 (parent) | COMPLETED WITH RECORDED LIMITATION |
| T2.1 Standard Bank | COMPLETE (depth shortfall S1/S2) |
| T2.2 FNB / eBucks | COMPLETE (depth shortfall S1/S2) |
| T2.3 ABSA | COMPLETE (depth shortfall S1/S2) |
| T2.4 Nedbank | COMPLETE (depth shortfall S1/S2) |

## 4. Strategic read (now evidenced from the verdict files)

- **ADOPT** — tiered, partner-funded loyalty with fee-linked earning (eBucks-style), improved by
  programmatic/on-chain settlement; PayShap-native low-value real-time rail.
- **ADAPT** — multi-cloud/Finacle-style core to a cloud-native Mambu CBS on `af-south-1`.
- **AVOID** — heterogeneous post-separation SAP+Finacle duplication and batch-oriented legacy core.
- **BEAT** — incumbent FX spreads (Shyft) and low redemption liquidity.

## 5. Open questions (unchanged status, resolution named)

1. What CBS family does Nedbank actually run? — UNKNOWN; resolve via vendor disclosure or artefact.
2. Can any Big Four app artefact be obtained? — UNKNOWN; executive drop + chain-of-custody.
3. What is the true eBucks partner funding split? — UNKNOWN (commercial).

## 6. Gate summary

| Gate | State |
|---|---|
| Four-bucket evidence rule | PASS |
| Evidence-class honesty | PASS (no artefact-derived SEEN) |
| §6 ledger schema | PASS |
| §4.0 ledger depth (≥20) | FAIL — S1, resolution step in `status.md` §6 |
| §4.0 file depth (400–900) | FAIL — S2, resolution step in `status.md` §6 |
| C12 review | PASS (role-based; zero Critical/High findings in produced work) |
