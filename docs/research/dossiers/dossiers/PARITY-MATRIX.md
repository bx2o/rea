# T6 — Consolidated Feature Parity Matrix (Stremiium Competitor Dissection)

**Program:** `SC-REA-NEOBANK-5.0` · **Task:** T6.0 · **Owner:** C15 Product-Management / C13 Web3-Finance  
**Compiled:** 2026-12-03 · **Status:** `COMPLETE WITH RECORDED LIMITATION`  
**Sources:** the five T6 dossiers under `06-global-web3-fan-engagement/` only. This matrix **does not add new facts**; it aggregates and classifies existing dossier findings with citations.

**Evidence notation (brief §5):** `[S]` = SEEN (public/on-chain/citable), `[I]` = INFERRED (synthesis from SEEN), `[U]` = UNKNOWN (unresolved; resolution step named). All five dossiers have `rea_status: not-executed` — no target artefact was analysed, so no cell below claims artefact-derived `SEEN`.

---

## 1. Entities in scope

| # | Entity | Dossier root | Ledger entries | Ledger classes |
|---:|---|---|---:|---|
| 1 | Sorare | `06-global-web3-fan-engagement/sorare/` | 12 | 9 SEEN / 1 INFERRED / 2 UNKNOWN |
| 2 | Socios.com / Chiliz | `06-global-web3-fan-engagement/socios-chiliz/` | 12 | 9 SEEN / 1 INFERRED / 2 UNKNOWN |
| 3 | Polymarket | `06-global-web3-fan-engagement/polymarket/` | 12 | 9 SEEN / 1 INFERRED / 2 UNKNOWN |
| 4 | FanDuel / DraftKings | `06-global-web3-fan-engagement/fanduel/` | 12 | 9 SEEN / 1 INFERRED / 2 UNKNOWN |
| 5 | Fanatics | `06-global-web3-fan-engagement/fanatics/` | 12 | 9 SEEN / 1 INFERRED / 2 UNKNOWN |

Citation convention: `02:11` means `02-technology-and-systems.md` line 11 inside that entity's dossier; `08:19` means `08-stremiium-implications.md` line 19; `EV-nnn` is an `evidence-ledger.json` entry id.

## 2. Feature parity matrix

| Dimension | Sorare | Socios / Chiliz | Polymarket | FanDuel / DraftKings | Fanatics |
|---|---|---|---|---|---|
| **Chain / scaling layer** | StarkEx STARK **Validium** ZK-rollup (validity proof on-chain, data off-chain) `[S]` `02:11-14` | **Chiliz Chain** EVM-compatible L1; ERC-20-compatible tokens `[S]` `02:11-13` | **Polygon PoS** + Gnosis CTF ERC-1155 `[S]` `02:10-12` | Centralised engines; chain not a primary surface `[I]` `02:8-26` | Centralised commerce stack; no public token `[S/I]` `02:56-57` |
| **On-chain settlement** | On-chain validity proof; off-chain data `[S]` `02:11` | On-chain token transfers on Chiliz Chain `[S]` `02:11` | Hybrid CLOB: off-chain matching, **on-chain settlement** `[S]` `02:12` | Not applicable to reviewed surface `[I]` | Not applicable `[S]` `02:57` |
| **Native token / currency** | Card assets (NFTs), ETH prizes; managed wallet typical of StarkEx apps `[S]`/`[I]` `02:28`, `04:10-14` | `$CHZ` + club fan tokens via FTOs `[S]` `04:11-12`, EV-001 | USDC collateral + outcome tokens; maker rewards `[S]` `04:12-13` | Loyalty points / tokens → bonus bets, VIP `[S-as-reported]`, server math `[U]` `04:12` | **FanCash** centralised credit, no token `[S]` `04:11-12`, `02:57` |
| **Collectibles / NFT mechanic** | Core product: scarcity tiers, dual take-rate (primary + secondary) `[S]` `08:11-13` | Fan tokens as engagement/identity, not collectibles `[I]` `08:5-13` | Outcome tokens are financial, not collectible `[S]` `02:11` | No collectible spine `[I]` | Physical + digital collectibles, FanCash loop `[S]` `04:11-12` |
| **Fantasy / DFS mechanic** | Skill-first lineup contests, tier divisions `[S]` `04:10-14` | Not offered `[I]` | Not offered `[I]` | Salary-cap DFS + in-play sportsbook; sub-second odds engine `[S-as-reported]` `02:11,22-26` | Sports commerce + betting adjacency `[S]` `06:7` |
| **Prediction-market mechanic** | No `[I]` | No `[I]` | **Gnosis CTF + UMA Optimistic Oracle**, dispute → DVM escalation `[S]` `02:12-13` | Regulated sportsbook, not event contracts `[S]` `06:7-8` | No `[I]` |
| **Oracle / resolution** | Prize valuation via ETH feed `[I]` `02:37` | Chain registry verification required `[S]` `02:17` | **UMA optimistic oracle**; contract addresses deliberately not asserted `[S]` `02:13,18` | Odds feed dependency; engine internals `[U]` `02:38` | Not applicable `[I]` |
| **Loyalty / rewards currency** | None unified; skill + card scarcity `[S]` `04:10-14` | Fan-token voting & holder rewards `[S]` `04:11-12` | Maker incentives + incentive payouts `[S]` `04:12-13` | Tiered loyalty → bonus bets/perks `[S-as-reported]` `04:12` | **FanCash** shared across merch + cards `[S]` `04:11-12` |
| **Fiat banking / account integration** | None; users bolt on a bank externally `[I]` `08:37` | None in reviewed scope `[I]` | USDC on-ramp only; no bank rails documented `[U]` | None in reviewed scope `[I]` | None in reviewed scope `[I]` |
| **Regulatory posture** | ANJ / UK Gambling Commission scrutiny; free-to-play cabining `[S-as-reported]` `06:7-10` | **MiCA** in scope; utility-token character relied on `[S]`/`[I]` `06:7-9` | **CFTC 2022 settlement** + geoblock + DCM re-entry reported `[S-as-reported]` `06:7-9` | Per-state US licences; UK GC via Flutter `[S-as-reported]` `06:7-10` | Per-state sportsbook licences; UK GC conditional `[S-as-reported]` `06:7-9` |
| **SA/NGB adjacency** | Paid prize contests require provincial-board pre-clearance `[I]` `08:27` | Fan-token security classification **UNKNOWN (C01)** | Prediction markets likely **AVOID** absent legal cover `[I]` `08:23` | Gambling-licence adaptation required for SA `[I]` `08:15` | Betting adjacency requires provincial treatment `[I]` `06:7` |
| **Stremiium verdict** | ADOPT loop, ADAPT chain/currency, AVOID opacity, BEAT cross-vertical loyalty `[S/I]` `08:6-39` | ADOPT engagement/identity, ADAPT token model, AVOID speculation framing, BEAT fee utility `[S/I]` `08:5-32` | ADOPT architecture, ADAPT collateral, AVOID unlicensed launch, BEAT licensed rewards `[S/I]` `08:5-32` | ADOPT geofencing/anti-collusion, ADAPT SA licences, AVOID harm-indifference, BEAT unified KYC `[S/I]` `08:5-33` | ADOPT unified identity/currency, ADAPT `$STM`, AVOID inventory liability, BEAT transparency `[S/I]` `08:6-33` |

## 3. Per-entity evidentiary anchor table

| Entity | Anchor finding (short quote) | Class | Citation |
|---|---|---|---|
| Sorare | "StarkEx — a STARK-based **Validium** ZK-rollup (data availability off-chain, validity proof on-chain)" | SEEN (public docs) | `sorare/02-technology-and-systems.md:11` |
| Sorare | "Buy card ➔ Card asset (NFT) ➔ Scarcity tier ↑" | SEEN (model from public product) | `sorare/04-rewards-and-behaviour.md:14` |
| Socios/Chiliz | "**Chiliz Chain** — an **EVM-compatible Layer-1** purpose-built for sports/entertainment tokens" | SEEN (docs) | `socios-chiliz/02-technology-and-systems.md:11` |
| Socios/Chiliz | "`$CHZ` and fan tokens fall in scope as crypto-assets" (MiCA) | SEEN-as-public-regime | `socios-chiliz/06-regulatory-and-risk.md:7` |
| Polymarket | "**UMA Optimistic Oracle** — proposed outcome, dispute window, escalation to DVM if challenged" | SEEN (docs) | `polymarket/02-technology-and-systems.md:13` |
| Polymarket | "Contract addresses … are NOT recorded here" — deliberate non-assertion | SEEN (limitation) | `polymarket/02-technology-and-systems.md:18` |
| FanDuel | "**Sub-second** odds/pricing engine; in-play markets update continuously" | SEEN-as-reported | `fanduel/02-technology-and-systems.md:11` |
| FanDuel | "server-side tier math is UNKNOWN" | UNKNOWN | `fanduel/04-rewards-and-behaviour.md:4` |
| Fanatics | "Fanatics' currency is **centralised** (no token); Stremiium's `$STM` adds on-chain" | SEEN | `fanatics/02-technology-and-systems.md:57` |
| Fanatics | "Buy merch (commerce) ➔ FanCash (%) ➔ … Discount on next purchase" | SEEN (programme terms) | `fanatics/04-rewards-and-behaviour.md:11` |

## 4. Four-bucket REA status (brief §5)

All five dossiers carry the mandatory four-bucket split in `07-rea-reverse-engineering.md` and
`rea_status: not-executed`. The common structure is:

| Bucket | T6 aggregate position | Evidence class |
|---|---|---|
| Evidence (Seen) | Public docs, on-chain/public chain claims, published programme terms and regulator register entries; **no artefact strings** | SEEN (public) |
| Recovered Graph (Synthesised) | Action→currency→tier→redemption loops; hybrid CLOB and oracle flows; unified-identity loyalty model | INFERRED |
| Limitations (Known Boundaries) | No supplied app/artefact; on-chain contract addresses not asserted; centralised tier/prize math opaque | LIMITATION / UNKNOWN |
| Unknowns (Unresolved) | Server-side odds/reward formulas, exact licence numbers, SA fan-token classification | UNKNOWN with resolution steps |

## 5. Stremiium parity target (design intent, not a shipped feature)

| Capability | Current T6 benchmark | Stremiium target from brief §8 + T7 specs | Verdict |
|---|---|---|---|
| Scaling/settlement | StarkEx Validium · Chiliz L1 · Polygon CTF · centralised odds | **Polygon PoS + ZK-EVM**, The Graph indexing | ADAPT (`sorare/08:19`) |
| Fan token utility | Per-club fan tokens, speculation-prone | Single `$STM` utility + fee discount | ADAPT (`socios-chiliz/08:14-22`) |
| Loyalty currency | FanCash / points / maker rewards | Unified `$STM` + FanCash-style credit across banking | ADOPT + BEAT (`fanatics/08:15-33`) |
| Prediction/DFS | CTF+UMA / regulated books | Only with C01 legal cover; otherwise AVOID | AVOID/ADAPT (`polymarket/08:23`) |
| Custody | Managed wallets / centralised credit | Non-custodial 2-of-3 MPC WaaS | BEAT (`sorare/08:12`, T7.2 spec) |
| Data residency | EU/US platforms | POPIA-native `af-south-1` | BEAT (`sorare/08:37`) |

## 6. Shortfalls — recorded, not padded

| ID | Shortfall | Measurement | Required (brief §4.0) | Resolution step | Owner |
|---|---|---|---|---|---|
| P1 | Ledger depth | 12 entries × 5 | ≥20 entries | Add distinct source-cited entries per mechanic/regulator; re-measure. No duplication. | C13/C15/C03 |
| P2 | Dossier file depth | 48–79 lines/file; totals 485–509 | 400–900 lines/file | Re-author with worked mechanic diagrams, numeric tier models and clause-level regulatory citations | C13/C04/C15 |
| P3 | No artefacts | 0 APK/ASAR | For artefact `SEEN` | Executive artefact drop + REA with providers configured | C00/C06 |
| P4 | Centralised internals | odds/reward/fee math UNKNOWN | — | Authorised sandbox integration or operator disclosure | C11/C13 |

## 7. Contradictions recorded, not harmonised

1. **"SEEN-as-reported" vs SEEN-as-fact** — regulator scrutiny, sub-second odds and CFTC re-entry are public claims; where independent verification is absent the matrix keeps the qualifier. No upgrade to fact.
2. **Utility-token framing vs MiCA scope** — Chiliz relies on utility character while MiCA applies to crypto-assets; both recorded (`socios-chiliz/06:7-9`), routed to C01.
3. **Architecture transferability** — the UMA/hybrid-CLOB pattern is technically adoptable but legally high-risk in SA; the matrix keeps ADOPT(architecture) and AVOID(unlicensed launch) side by side, routed to C01/crd-research-ops.
4. **Stale logical paths** in `.kilo/plans`, `docs/engineering/README.md`, `.github/skills/rea-integration.md` and historical VIZ reviews still name pre-reorganisation paths; left untouched by instruction (SC ruling 2026-12-03) and recorded in `AAA-TBS-REVIEW.md`.

## 8. Gate statement

- Four-bucket rule: **PASS** in all five dossiers.
- Evidence-class honesty: **PASS** — no artefact-derived `SEEN`; non-assertions preserved.
- Consolidated parity matrix: **PASS** — this file.
- §4.0 depth: **FAIL** — P1/P2 with named resolution steps.
- C01/C12: gambling-adjacency and evidence-class reviews are role-based; **no regulated submission or external approval** is implied.
