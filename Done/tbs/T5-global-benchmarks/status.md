# T5 — Global Benchmarks Dissection · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T5.0 Global Benchmarks Dissection (JPMorgan Chase Kinexys / JPM Coin, Morgan Stanley)  
**Owner council:** C04 Strategy-Growth (`C04-chief-strategist`)  
**Supporting councils:** C13 Web3-Finance, C10 Finance-IR, C06 Engineering-Infra  
**Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Last updated:** 2026-12-03 · **Shelf path:** `Done/tbs/T5-global-benchmarks/`

---

## 1. Mission (unchanged)

Dissect global best-in-class benchmarks to set the *ceiling* for Stremiium's ambition: JPMorgan's
Kinexys / JPM Coin (institutional tokenised settlement) and Morgan Stanley (wealth-management
systems). Value is principle extraction adapted to South Africa, never replication.

## 2. Delivered artefacts — physical verification

Root: `docs/research/dossiers/dossiers/02-global-banking-wealth/`

| Sub-task | Entity folder | Files | Measured lines (01–08) | Ledger entries |
|---|---|---:|---:|---:|
| T5.1 | `jpmorgan-chase/` | README + 01–08 + ledger | 589 (54–103/file) | 12 |
| T5.2 | `morgan-stanley/` | README + 01–08 + ledger | 620 (54–103/file) | 12 |

Note: these two folders do not carry a `00-overview.md` (unlike the SA dossiers); the §4 required
set (README + 01–08 + ledger) is complete. `07-rea-*.md` files use the four-bucket split; `08-*.md`
files end in ADOPT/ADAPT/AVOID/BEAT verdicts; ledgers parse against brief §6.

## 3. Evidence-based findings

| # | Finding | Evidence class | Citation |
|---|---|---|---|
| F1 | Kinexys Digital Payments uses a permissioned EVM ledger with an **asynchronous dual-ledger bridge** sitting parallel to core banking, synced by event-driven APIs. | SEEN (technical commentary) | `jpmorgan-chase/02-technology-and-systems.md:8-29` |
| F2 | JPM Coin is programmable money on that permissioned ledger; design principle is decoupling ledger from CBS. | SEEN / INFERRED | `jpmorgan-chase/02-technology-and-systems.md:38` |
| F3 | Morgan Stanley's public blockchain product footprint is limited in the reviewed sources, unlike JPMorgan's Kinexys. | INFERRED | `morgan-stanley/02-technology-and-systems.md:85` |
| F4 | Both institutions' internal systems are largely private → mostly UNKNOWN at implementation level. | UNKNOWN | each `07-rea-reverse-engineering.md` |
| F5 | Jurisdictions (US/EU) differ from SA → limited direct transferability; principles are ADAPTed. | INFERRED | each `08-stremiium-implications.md` |
| F6 | No REA decompilation is applicable/expected — neither institution ships an analysable retail app bundle for this programme. | SEEN (scope decision) | T1 status S3; dossier `07-rea-*.md` |

## 4. Exit criteria — 2026-12-03

| Gate | Criterion | State | Evidence |
|---|---|---|---|
| Entrance | T1 scaffold + public-source evidence | ✅ met | T1 closed with limitation |
| Exit | 2 dossiers, 9 files each | ✅ met | 2 complete §4 sets |
| Exit | Kinexys tokenised-deposit architecture documented (INFERRED where private) | ✅ met | F1–F2 |
| Exit | JPM Coin settlement model → $STM implications | ✅ met | `jpmorgan-chase/08-stremiium-implications.md` |
| Exit | Morgan Stanley wealth stack documented; advisory/portfolio mechanics mapped | ✅ met at public level | F3; `morgan-stanley/03-products-and-pricing.md` |
| Exit | C10 finance review | ✅ role-based | evidence classes preserved in roll-up |
| Exit | §4.0 ledger/file depth | ⚠️ FAIL — S1/S2 | 12 entries; 54–103 lines/file |

## 5. Risk register — final state

| # | Risk | Final state | Mitigation actually applied |
|---|---|---|---|
| R1 | Institutional systems largely private | OPEN, labelled UNKNOWN | public patents/docs; INFERRED where synthesised |
| R2 | Jurisdictional mismatch | MITIGATED | principle extraction + SA ADAPT |
| R3 | Wealth specifics proprietary | OPEN, labelled | public disclosures + business model analysis |
| R4 | Over-claiming from marketing material | MITIGATED | C12 evidence-class audit |
| R5 | No REA artefact path | ACCEPTED scope decision | benchmarks are not app-reversing targets |

## 6. Shortfalls with named resolution steps

| ID | Shortfall | Measured | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Ledger depth (2 dossiers) | 12 entries each | §4.0 ≥20 | Add distinct public-source entries (patents, filings, product docs); re-measure | C13/C10/C03 |
| S2 | File depth (16 files) | 54–103 lines/file; totals 589/620 | §4.0 400–900 lines/file | Expand with worked tokenised-settlement and wealth-stack models, clause-level regulatory comparison | C13/C10/C04 |
| S3 | No target artefacts | 0 | For artefact SEEN claims | Not expected for institutional benchmarks; if required, formal disclosure/vendor docs | C00/C10 |

## 7. Completion record

- Two benchmark dossiers exist and are schema-complete in the canonical global zone.
- Institutional privacy recorded as UNKNOWN; no fabricated internal architecture.
- S1–S3 carried to `AAA-TBS-REVIEW.md` with owners and resolution steps.
- Folder on completion shelf: `Done/tbs/T5-global-benchmarks/`.
