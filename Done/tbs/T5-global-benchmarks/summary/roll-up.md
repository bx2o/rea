# T5 summary · roll-up.md

**Task:** T5.0 Global Benchmarks Dissection  
**Prepared by:** C04 Strategy-Growth; reviewed by C03 / C12 for this closure pass  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T5-global-benchmarks/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 "empty dossiers" template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Two benchmark dossiers exist with README, 01–08 and ledger; totals 589 and 620 lines. | SEEN | `docs/research/dossiers/dossiers/02-global-banking-wealth/{jpmorgan-chase,morgan-stanley}/` |
| F2 | Kinexys: permissioned EVM ledger + asynchronous dual-ledger bridge parallel to core banking, event-driven sync. | SEEN (technical commentary) | `jpmorgan-chase/02-technology-and-systems.md:8-29` |
| F3 | JPM Coin is programmable money; decoupling ledger from CBS is the transferable principle. | SEEN / INFERRED | `jpmorgan-chase/02-technology-and-systems.md:38` |
| F4 | Morgan Stanley has a limited public blockchain footprint compared with Kinexys. | INFERRED | `morgan-stanley/02-technology-and-systems.md:85` |
| F5 | Internal systems are largely private → implementation-level UNKNOWN; no invented internals. | UNKNOWN | each `07-rea-reverse-engineering.md` |
| F6 | US/EU jurisdiction mismatch limits direct transferability; principles are ADAPTed for SA. | INFERRED | each `08-stremiium-implications.md` |
| F7 | Ledger depth 12 entries vs §4.0 ≥20; file depth 54–103 lines vs 400–900. | SEEN (measured) | `status.md` §6 S1/S2 |
| F8 | No REA decompilation applicable — these are not app-reversing targets. | SEEN (scope) | T1 status S3 |

## 2. Decisions recorded

- **D1** — T5 sets the aspiration ceiling for settlement/token design, not a replication target.
- **D2** — Findings converted to SA-adapted principles (ADAPT), never copied.
- **D3** — C10 governs all financial-benchmark interpretation.
- **D4** — C12 audits evidence classes; marketing over-claiming blocked.
- **D5** — Depth shortfalls reported with named steps; no padding.

## 3. Status snapshot

| Sub-task | Status |
|---|---|
| T5.0 (parent) | COMPLETED WITH RECORDED LIMITATION |
| T5.1 JPMorgan Kinexys | COMPLETE (depth shortfall S1/S2) |
| T5.2 Morgan Stanley | COMPLETE (depth shortfall S1/S2) |

## 4. Strategic read (evidenced)

- **ADOPT (principle)** — tokenised-deposit settlement and programmatic value transfer.
- **ADAPT** — institutional-grade controls down to Stremiium's scale and SA regulatory frame.
- **AVOID** — institutional-only closed networks (Stremiium targets retail + fan economy).
- **BEAT** — n/a; benchmarks are a quality bar, not competitors.

## 5. Open questions

1. Is Kinexys permissioned-only or hybrid? — UNKNOWN (public material).
2. Which principles survive SARB FinSurv exchange control? — C01/T7.3.
3. What wealth rails can Stremiium realistically offer at launch? — T7 scoping.

## 6. Gate summary

| Gate | State |
|---|---|
| Four-bucket evidence rule | PASS |
| Principle-vs-replication discipline | PASS |
| §6 ledger schema | PASS |
| §4.0 ledger depth (≥20) | FAIL — S1 with owner |
| §4.0 file depth (400–900) | FAIL — S2 with owner |
| C12 review | PASS (role-based; zero Critical/High) |
