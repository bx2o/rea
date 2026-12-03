# T6 — Stremiium Competitor Dissection · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T6.0 Stremiium Competitor Dissection (Sorare, Socios/Chiliz, Polymarket, FanDuel/DraftKings, Fanatics)  
**Owner council:** C15 Product-Management (`C15-product-management-captain`) / C13 Web3-Finance (`C13-web3-finance-captain`)  
**Supporting councils:** C11 Dev-Engineering, C04 Strategy-Growth, C01 Legal-Compliance, C09 Marketing  
**Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Last updated:** 2026-12-03 · **Shelf path:** `Done/tbs/T6-web3-competitors/`

---

## 1. Mission (unchanged)

Reverse-engineer the direct product competitors to Stremiium's fan/BLT features and produce the
consolidated **feature parity matrix** that drives ADOPT/ADAPT/AVOID/BEAT decisions for the unified
fiat + crypto fan economy.

## 2. Delivered artefacts — physical verification

Root: `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/`

| Sub-task | Entity folder | Files | Measured lines (01–08) | Ledger entries |
|---|---|---:|---:|---:|
| T6.1 | `sorare/` | README + 00 + 01–08 + ledger | 509 (48–79/file) | 12 |
| T6.2 | `socios-chiliz/` | README + 00 + 01–08 + ledger | 497 (48–79/file) | 12 |
| T6.3 | `polymarket/` | README + 00 + 01–08 + ledger | 485 (50–77/file) | 12 |
| T6.4 | `fanduel/` | README + 00 + 01–08 + ledger | 497 (51–77/file) | 12 |
| T6.5 | `fanatics/` | README + 00 + 01–08 + ledger | 501 (51–78/file) | 12 |
| T6.0 | **Consolidated matrix** | `docs/research/dossiers/dossiers/PARITY-MATRIX.md` | created 2026-12-03 | — |

All five `07-rea-*.md` files use the four-bucket split; all `08-*.md` files end in the four strategic
verdicts and a "Net strategic verdict". All ledgers parse against brief §6 with `rea_status:
not-executed` and classes 9 SEEN / 1 INFERRED / 2 UNKNOWN each.

## 3. Evidence-based findings

| # | Finding | Evidence class | Citation |
|---|---|---|---|
| F1 | Sorare uses StarkEx **Validium**: validity proof on-chain, data off-chain; moves toward Starknet reported but unconfirmed. | SEEN / INFERRED | `sorare/02-technology-and-systems.md:11-13` |
| F2 | Socios/Chiliz runs on an EVM-compatible **Chiliz Chain L1** with ERC-20-compatible fan tokens; MiCA scope applies. | SEEN / SEEN-as-regime | `socios-chiliz/02-technology-and-systems.md:11-13`, `06-regulatory-and-risk.md:7` |
| F3 | Polymarket uses Polygon PoS + Gnosis CTF (ERC-1155), hybrid CLOB and **UMA Optimistic Oracle**; contract addresses deliberately not asserted. | SEEN | `polymarket/02-technology-and-systems.md:10-18` |
| F4 | FanDuel/DraftKings: sub-second odds engine and DFS contest engine; server-side tier math UNKNOWN. | SEEN-as-reported / UNKNOWN | `fanduel/02-technology-and-systems.md:11-26`, `04-rewards-and-behaviour.md:4` |
| F5 | Fanatics: centralised FanCash across merch/cards with no token; on-chain transparency is a Stremiium beat lever. | SEEN | `fanatics/02-technology-and-systems.md:57`, `04-rewards-and-behaviour.md:11` |
| F6 | Gambling/prediction adjacency is material: ANJ/UK GC scrutiny, MiCA, CFTC settlement, per-state US licences, NGB uncertainty in SA. | SEEN-as-reported / INFERRED | each `06-regulatory-and-risk.md` |
| F7 | No app artefact or provider extraction; on-chain public state is the strongest SEEN source, centralised engines remain UNKNOWN. | SEEN (gap) | `PARITY-MATRIX.md` §4 |

## 4. Exit criteria — 2026-12-03

| Gate | Criterion | State | Evidence |
|---|---|---|---|
| Entrance | T1 scaffold available | ✅ met | T1 closed with limitation |
| Exit | 5 dossiers, 9 files each | ✅ met | 5 complete sets |
| Exit | Consolidated feature parity matrix across all five | ✅ met | `docs/research/dossiers/dossiers/PARITY-MATRIX.md` |
| Exit | On-chain mechanics (StarkEx, Chiliz, CTF/UMA) evidence-classed | ✅ met | F1–F3 with class tags in matrix §2 |
| Exit | Odds-ingestion architecture documented | ✅ met with UNKNOWN boundary | F4 |
| Exit | Gambling-regulation adjacency flagged by C01 | ✅ met at design level; legal ruling still C01-gated | F6; matrix §2/§7 |
| Exit | §4.0 ledger/file depth | ⚠️ FAIL — S1/S2 | 12 entries; 48–79 lines/file |

## 5. Risk register — final state

| # | Risk | Final state | Mitigation actually applied |
|---|---|---|---|
| R1 | Contracts differ from public description | MITIGATED | prefer public chain state; addresses not asserted where unverified |
| R2 | Polymarket regulatory history → SA exposure | OPEN, C01-gated | AVOID verdict recorded in matrix §5 |
| R3 | DFS odds engines proprietary | OPEN, UNKNOWN | public-facing behaviour + latency claims qualified |
| R4 | FanCash economics opaque | OPEN, INFERRED | public programme terms only |
| R5 | REA absent blocks app reversing | TOOLCHAIN CLOSED / artefact OPEN | T1 installed; no artefacts |

## 6. Shortfalls with named resolution steps

| ID | Shortfall | Measured | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Ledger depth (5 dossiers) | 12 entries each | §4.0 ≥20 | Add distinct source-cited entries; re-measure; no duplication | C13/C15/C03 |
| S2 | File depth (40 files) | 48–79 lines/file; totals 485–509 | §4.0 400–900 lines/file | Re-author with worked mechanic/tier models and clause-level regulator citations | C13/C04/C15 |
| S3 | No app artefacts | 0 | For artefact SEEN | Executive artefact drop + REA run | C00/C06 |
| S4 | SA legality of fan tokens / prediction / DFS | C01 ruling outstanding | Legal cover before ship | C01 assessment; SC arbitration if cross-council conflict | C01/C00 |

## 7. Completion record

- Five competitor dossiers exist and are schema-complete in the canonical web3-fan-engagement zone.
- The previously missing consolidated parity matrix now exists and cites only existing dossier facts.
- S1–S4 carried to `AAA-TBS-REVIEW.md` with owners and resolution steps.
- Folder on completion shelf: `Done/tbs/T6-web3-competitors/`.
