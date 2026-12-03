# T6 summary · roll-up.md

**Task:** T6.0 Stremiium Competitor Dissection  
**Prepared by:** C15 Product-Management; reviewed by C03 / C12 for this closure pass  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T6-web3-competitors/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 "empty dossiers" template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Five competitor dossiers exist with README, 00-overview, 01–08 and ledger; totals 485–509 lines. | SEEN | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/{sorare,socios-chiliz,polymarket,fanduel,fanatics}/` |
| F2 | Sorare: StarkEx Validium with off-chain data, on-chain validity proof; card scarcity tiers. | SEEN / INFERRED | `sorare/02-technology-and-systems.md:11-14`, `04-rewards-and-behaviour.md:10-14` |
| F3 | Socios/Chiliz: EVM-compatible Chiliz Chain L1, `$CHZ` + fan tokens via FTOs; MiCA in scope. | SEEN / SEEN-as-regime | `socios-chiliz/02-technology-and-systems.md:11-13`, `06-regulatory-and-risk.md:7` |
| F4 | Polymarket: Polygon PoS + Gnosis CTF (ERC-1155) + hybrid CLOB + UMA optimistic oracle; contract addresses deliberately not asserted. | SEEN | `polymarket/02-technology-and-systems.md:10-18` |
| F5 | FanDuel/DraftKings: sub-second odds engine, DFS contest engine; server-side math UNKNOWN. | SEEN-as-reported / UNKNOWN | `fanduel/02-technology-and-systems.md:11-26` |
| F6 | Fanatics: centralised FanCash, physical+digital collectibles; no token. | SEEN | `fanatics/02-technology-and-systems.md:57`, `04-rewards-and-behaviour.md:11` |
| F7 | Gambling/realm adjacency: ANJ, UK GC, MiCA, CFTC, US state regulators; SA NGB treatment unresolved. | SEEN-as-reported / UNKNOWN | each `06-regulatory-and-risk.md` |
| F8 | **Consolidated parity matrix delivered** at `docs/research/dossiers/dossiers/PARITY-MATRIX.md` with 12 dimensions × 5 entities, evidence classes and citations. | SEEN | `PARITY-MATRIX.md` §2–§5 |
| F9 | Ledger depth 12 entries vs §4.0 ≥20; file depth 48–79 lines vs 400–900. | SEEN (measured) | `status.md` §6 S1/S2 |
| F10 | No artefact-level decompilation; on-chain public state is the only forensic-grade source used. | SEEN (gap) | T1 status S3/S4 |

## 2. Decisions recorded

- **D1** — On-chain public state is the strongest SEEN source in T6; centralised engines UNKNOWN.
- **D2** — Polymarket requires C01 SA-legality + ADAPT/AVOID decision before any feature work.
- **D3** — C15 owns the consolidated matrix; this pass delivered it.
- **D4** — Marketing/regulator claims keep "SEEN-as-reported" qualifiers; never promoted to facts.
- **D5** — Depth shortfalls reported with resolution steps; no fabricated entries or padding.

## 3. Status snapshot

| Sub-task | Status |
|---|---|
| T6.0 (parent) | COMPLETED WITH RECORDED LIMITATION |
| T6.1 Sorare | COMPLETE (depth shortfall S1/S2) |
| T6.2 Socios/Chiliz | COMPLETE (depth shortfall S1/S2) |
| T6.3 Polymarket | COMPLETE (depth shortfall S1/S2) |
| T6.4 FanDuel/DraftKings | COMPLETE (depth shortfall S1/S2) |
| T6.5 Fanatics | COMPLETE (depth shortfall S1/S2) |
| Parity matrix | DELIVERED — `docs/research/dossiers/dossiers/PARITY-MATRIX.md` |

## 4. Strategic read (evidenced)

- **ADOPT** — skill/scarcity loop (Sorare), engagement + identity (Chiliz), CTF/oracle architecture (Polymarket), geofencing/anti-collusion (FanDuel), unified identity + shared currency (Fanatics).
- **ADAPT** — chains to Polygon PoS/ZK-EVM; fan tokens to a single `$STM` utility; SA provincial licensing; collectibles to phygital.
- **AVOID** — unlicensed prediction/DFS launch, speculation framing, opaque prize tables, single-licensor dependency.
- **BEAT** — fiat+crypto+rewards inside one licensed, POPIA-native NeoBank with on-chain transparency.

## 5. Open questions

1. Are fan/BLT tokens securities under SA law? — C01 (UNKNOWN).
2. Can Stremiium legally offer prediction markets in SA? — C01 (AVOID absent cover).
3. Which odds-data providers can Stremiium license? — T7 scoping.

## 6. Gate summary

| Gate | State |
|---|---|
| Four-bucket evidence rule | PASS |
| Consolidated parity matrix | PASS |
| Evidence-class honesty (no artefact SEEN) | PASS |
| §4.0 ledger depth (≥20) | FAIL — S1 with owner |
| §4.0 file depth (400–900) | FAIL — S2 with owner |
| C01 gambling-adjacency review | OPEN at legal-ruling level; design flag present |
| C12 review | PASS (role-based; zero Critical/High) |
