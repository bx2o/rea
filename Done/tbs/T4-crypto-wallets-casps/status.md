# T4 — CASPs & Crypto Wallets Forensics · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T4.0 CASPs & Crypto Wallets Forensics (Luno, VALR, Flex.one)  
**Owner council:** C13 Web3-Finance (`C13-web3-finance-captain`)  
**Supporting councils:** C01 Legal-Compliance, C16 Banking-Fintech, C12 Cybersecurity-Intel, C10 Finance-IR  
**Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Last updated:** 2026-12-03 · **Shelf path:** `Done/tbs/T4-crypto-wallets-casps/`

---

## 1. Mission (unchanged)

Reverse-engineer South Africa's licensed CASPs to establish the regulatory, custody,
market-making and card-issuance playbook Stremiium must meet or beat under its own FSCA CASP licence.

## 2. Delivered artefacts — physical verification

Root: `docs/research/dossiers/dossiers/04-sa-casps-crypto-exchanges/`

| Sub-task | Entity folder | Files | Measured lines (01–08) | Ledger entries |
|---|---|---:|---:|---:|
| T4.1 | `luno/` | README + 00 + 01–08 + ledger | 698 (55–114/file) | 12 |
| T4.2 | `valr/` | README + 00 + 01–08 + ledger | 649 (55–104/file) | 12 |
| T4.3 | `flex-one/` | README + 00 + 01–08 + ledger | 556 (54–96/file) | 12 |

All three `07-rea-*.md` files use the four-bucket split; all `08-*.md` files carry ADOPT/ADAPT/
AVOID/BEAT verdicts. Ledgers parse against brief §6 with `rea_status: not-executed`.

## 3. Evidence-based findings

| # | Finding | Evidence class | Citation |
|---|---|---|---|
| F1 | Luno publishes monthly Merkle-tree Proof-of-Reserves attestations (Moore AUP report); PoR proves sufficiency at a snapshot, not solvency over time. | SEEN (public) + INFERRED | `luno/02-technology-and-systems.md:35,43` |
| F2 | No public evidence Luno integrates PayShap/open-banking funding — a domestic wedge for Stremiium. | UNKNOWN | `luno/02-technology-and-systems.md:76,95` |
| F3 | VALR's matching engine is proprietary/high-frequency; orders-per-second and latency are marketing claims, explicitly labelled `SEEN (claim)` / `UNKNOWN (fact)`. | SEEN claim / UNKNOWN fact | `valr/02-technology-and-systems.md:7-19` |
| F4 | VALR publishes REST, WebSocket (`/ws`) and FIX API surfaces plus SDKs. | SEEN (docs) | `valr/02-technology-and-systems.md:24-30` |
| F5 | Flex.one uses a BaaS-network-card + stablecoin-balance model: card programme manager, BIN sponsorship, partner banks (Thread Bank / Lead Bank), Visa network. | SEEN (public) / INFERRED where noted | `flex-one/02-technology-and-systems.md:9-30` |
| F6 | All three operate under FSCA CASP licensing; FICA Dir.9 Travel Rule applies. | SEEN (public register) | each `06-regulatory-and-risk.md` |
| F7 | Custody key architecture (MPC/HSM) is not public → UNKNOWN. | UNKNOWN | each `07-rea-reverse-engineering.md` |
| F8 | No wallet/app artefact was analysed; no provider-backed extraction ran. | SEEN (gap) | T1 status S3/S4 |

## 4. Exit criteria — 2026-12-03

| Gate | Criterion | State | Evidence |
|---|---|---|---|
| Entrance | T1 scaffold available | ✅ met | T1 closed with limitation |
| Entrance | FSCA CASP licence context captured (C01) | ✅ met | each `06-regulatory-and-risk.md` |
| Exit | 3 dossiers, 9 files each | ✅ met | 3 complete sets |
| Exit | Luno PoR method evidenced; orderbook model classed | ✅ met | F1–F2 |
| Exit | VALR matching-engine architecture documented (INFERRED where proprietary) | ✅ met with UNKNOWN labels | F3–F4 |
| Exit | Flex.one issuance/settlement flow mapped | ✅ met | F5 |
| Exit | Travel Rule posture compared for all three (C01) | ✅ met at public-claim level | F6 |
| Exit | §4.0 ledger/file depth | ⚠️ FAIL — S1/S2 | 12 entries; 54–114 lines/file |

## 5. Risk register — final state

| # | Risk | Final state | Evidence / mitigation |
|---|---|---|---|
| R1 | Exchange internals proprietary | OPEN, labelled UNKNOWN | public behaviour + API docs only |
| R2 | Merkle PoR not independently reproducible | OPEN, labelled | published attestations cited; method explained |
| R3 | Travel Rule posture not fully public | OPEN, C01-owned | regulator expectations vs public claims |
| R4 | Card issuer/BIN arrangement commercial-sensitive | OPEN, labelled UNKNOWN | programme terms only |
| R5 | REA absent blocks wallet reversing | TOOLCHAIN CLOSED / artefact OPEN | T1 installed; no artefacts |

## 6. Shortfalls with named resolution steps

| ID | Shortfall | Measured | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Ledger depth (3 dossiers) | 12 entries each | §4.0 ≥20 | Add distinct source-cited entries (e.g. per API surface, per licence clause); re-measure | C13/C03 |
| S2 | File depth (24 files) | 54–114 lines/file; totals 556–698 | §4.0 400–900 lines/file | Expand with worked PoR/orderbook/card-settlement models and clause-level FICA/FSCA citations | C13/C16/C01 |
| S3 | No wallet/app artefacts | 0 | For artefact SEEN claims | Executive artefact drop + chain-of-custody; REA run | C00/C06 |
| S4 | Five external engines unconfigured | 5 missing | Full readiness | doctor contract §5 env vars + re-run | C06 |

## 7. Completion record

- Three CASP dossiers exist and are schema-complete in the canonical crypto-exchange zone.
- Marketing claims are explicitly separated from facts (VALR throughput/latency).
- S1–S4 carried to `AAA-TBS-REVIEW.md` with owners and resolution steps.
- Folder on completion shelf: `Done/tbs/T4-crypto-wallets-casps/`.
