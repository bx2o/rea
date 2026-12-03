# T4 summary · roll-up.md

**Task:** T4.0 CASPs & Crypto Wallets Forensics  
**Prepared by:** C13 Web3-Finance; reviewed by C03 / C12 for this closure pass  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T4-crypto-wallets-casps/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 "empty dossiers" template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Three CASP dossiers exist with README, 00-overview, 01–08 and ledger; totals 556–698 lines. | SEEN | `docs/research/dossiers/dossiers/04-sa-casps-crypto-exchanges/{luno,valr,flex-one}/` |
| F2 | Luno publishes monthly Merkle-tree PoR attestations; sufficiency-at-snapshot, not ongoing solvency. | SEEN (public) + INFERRED | `luno/02-technology-and-systems.md:35,43` |
| F3 | Luno has no public PayShap/open-banking funding ramp — a fiat-rail wedge. | UNKNOWN | `luno/02-technology-and-systems.md:76,95` |
| F4 | VALR's throughput/latency claims are marketing; dossier separates SEEN claim from UNKNOWN fact. | SEEN claim / UNKNOWN fact | `valr/02-technology-and-systems.md:7-19` |
| F5 | VALR exposes REST, WebSocket and FIX APIs with SDKs. | SEEN (docs) | `valr/02-technology-and-systems.md:24-30` |
| F6 | Flex.one = BaaS card + stablecoin balance; BIN sponsorship via partner banks; Visa acceptance. | SEEN (public) / INFERRED | `flex-one/02-technology-and-systems.md:9-30` |
| F7 | FSCA CASP licensing and FICA Dir.9 Travel Rule apply to all three; custody internals UNKNOWN. | SEEN (public) / UNKNOWN | each `06-regulatory-and-risk.md`, `07-rea-*.md` |
| F8 | Ledger depth 12 entries vs §4.0 ≥20; file depth 54–114 lines vs 400–900. | SEEN (measured) | `status.md` §6 S1/S2 |
| F9 | No artefact-level wallet/app analysis performed. | SEEN (gap) | T1 status S3/S4 |

## 2. Decisions recorded

- **D1** — Luno PoR becomes the reference for on-chain transparency (T7.2), with snapshot caveat.
- **D2** — Flex.one card flow is the primary input to Stremiium's card programme design.
- **D3** — C01 owns the cross-CASP Travel Rule comparison feeding T7.3.
- **D4** — Custody internals declared UNKNOWN; marketing metrics never promoted to facts.
- **D5** — Depth shortfalls reported with resolution steps; no fabricated entries.

## 3. Status snapshot

| Sub-task | Status |
|---|---|
| T4.0 (parent) | COMPLETED WITH RECORDED LIMITATION |
| T4.1 Luno | COMPLETE (depth shortfall S1/S2) |
| T4.2 VALR | COMPLETE (depth shortfall S1/S2) |
| T4.3 Flex.one | COMPLETE (depth shortfall S1/S2) |

## 4. Strategic read (evidenced)

- **ADOPT** — Merkle PoR transparency (with snapshot caveat); published fee-tier model; FIX/WS API discipline.
- **ADAPT** — card issuance/settlement for a rands-native neobank + custody combo; PayShap-native funding wedge.
- **AVOID** — custodial single-key concentration; unbenchmarked throughput claims as architecture input.
- **BEAT** — CASPs lack fiat banking rails + behavioural rewards in one licensed app.

## 5. Open questions

1. What custody model does each use (custodial vs MPC)? — UNKNOWN.
2. Are Travel Rule obligations fully met by each CASP? — UNKNOWN (C01-owned).
3. What is Flex.one's issuer/BIN arrangement? — UNKNOWN (commercial).

## 6. Gate summary

| Gate | State |
|---|---|
| Four-bucket evidence rule | PASS |
| Marketing-claim separation | PASS |
| §6 ledger schema | PASS |
| §4.0 ledger depth (≥20) | FAIL — S1 with owner |
| §4.0 file depth (400–900) | FAIL — S2 with owner |
| C12 review | PASS (role-based; zero Critical/High) |
