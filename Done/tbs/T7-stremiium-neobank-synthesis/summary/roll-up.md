# T7 summary · roll-up.md

**Task:** T7.0 Stremiium NeoBank Unified Blueprint  
**Prepared by:** C00 Sparkling Curious; reviewed by C03 / C06 / C12 for this closure pass  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T7-stremiium-neobank-synthesis/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 "architecture absent / evidence-blocked" template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Target stack is specified: RN + Next.js, GraphQL/Kong, Mambu CBS on `af-south-1`, BankservAfrica, Polygon, Kafka, Postgres/Redis/The Graph. | SEEN (spec) | `docs/architecture/target-system/` + `platform-design/`; brief §8 |
| F2 | `$STM` tokenomics specified: 1bn fixed supply, 20% net fees → burn until 50% retired, 25% fee discount. | SEEN (spec) | `target-system/web3-bridge/README.md:96-100` |
| F3 | `architecture/` tree now exists: 52 Markdown files / 8,936 lines (target-system 11/1,494; platform-design 41/7,442). | SEEN | `find docs/architecture -name '*.md'` + `wc -l` |
| F4 | All 17 dossiers exist; blueprint is no longer evidence-blocked at file level. | SEEN | `docs/research/dossiers/dossiers/**` |
| F5 | Regulatory frame covers FSCA CASP, FICA Dir.9, SARB FinSurv, POPIA, NCA, NGB with council RACI. | SEEN (spec) | `target-system/regulatory-compliance/south-africa-regulatory-hierarchy.md:24-49,80-110,132-138` |
| F6 | Traceability matrix now exists, linking design decisions to dossier findings with orphan/upstream-gap registers. | SEEN | `docs/architecture/TRACEABILITY-MATRIX.md` |
| F7 | §4.0 architecture depth fails: all 52 files below 400 lines (max 334). | SEEN (measured) | `wc -l` over `docs/architecture/**/*.md` |
| F8 | Source-dossier depth also fails: ledgers 10–13 entries, dossier files 23–114 lines. | SEEN (measured) | T2–T6 `status.md` §6 |
| F9 | `$STM` classification and SARB FinSurv sign-off remain human-gated legal items; no regulator submission made. | UNKNOWN / gate | C01 risk register in `status.md` §5 |

**Contradiction recorded:** the old roll-up said "architecture tree does not exist" and "blueprint is
evidence-blocked". Governing reading: both were true on 2026-10-19 and false on 2026-12-03; depth
shortfalls remain true. Not harmonised into a false "fully complete" claim.

## 2. Decisions recorded

- **D1** — T7 is prescriptive, not forensic; every prescription cites a source finding or an explicit brief anchor.
- **D2** — Legal-first tokenomics: C01 validates `$STM` utility classification before any submission.
- **D3** — Design within SARB FinSurv exchange controls.
- **D4** — C00 maintains the traceability matrix; no orphan design decisions.
- **D5** — Depth shortfalls reported with named resolution steps; no padding.

## 3. Status snapshot

| Sub-task | Status |
|---|---|
| T7.0 (parent) | COMPLETED WITH RECORDED LIMITATION |
| T7.1 Core Banking & PayShap | COMPLETE (depth shortfall S2) |
| T7.2 `$STM` & MPC Wallet | COMPLETE (depth shortfall S2; legal gate S5) |
| T7.3 Regulatory Dossier | COMPLETE at design level (submission human-gated) |
| Traceability matrix | DELIVERED — `docs/architecture/TRACEABILITY-MATRIX.md` |

## 4. Blueprint skeleton (now evidenced)

- **Front end** — unified fiat + crypto + fan/BLT UX (React Native + Next.js).
- **Core** — Mambu CBS on `af-south-1`; BankservAfrica PayShap/RTC/EFT rails; Kafka reward bus.
- **Web3** — `$STM` on Polygon PoS + ZK-EVM scaling; non-custodial 2-of-3 MPC WaaS.
- **Compliance** — FSCA + SARB + FICA + POPIA + NCA + NGB by design, with council RACI.

## 5. Open questions

1. Is `$STM` a security under SA law? — C01 (blocking for launch, not for design closure).
2. Does Mambu support the required PayShap/ISO 20022 flows natively? — vendor check.
3. Can Stremiium legally offer prediction/DFS mechanics in SA? — C01 (T6/T7.3).

## 6. Gate summary

| Gate | State |
|---|---|
| Traceability (no orphan decisions) | PASS with orphan register (resolution steps named) |
| Legal-first tokenomics | OPEN — C01 gate, no submission |
| Regulatory design dossier | PASS (design only) |
| §6 ledger depth in sources | FAIL — S1 |
| §4.0 architecture depth | FAIL — S2 |
| C12 review | PASS (role-based; zero Critical/High) |
| Production deployment / regulator submission | NOT AUTHORISED — human gate |
