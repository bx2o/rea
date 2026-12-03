# T2 phases · phase-plan.md

**Task:** T2.0 SA Big Four Reverse Engineering
**Primary council:** C16 Banking-Fintech (`C16-banking-fintech-captain`)

---

## T2.1 — Standard Bank Systems & Shyft Reversing
**Status:** `ACTIVE` · **Owner:** C16 · **Support:** C06, C10
**Deliverable:** `docs/research/dossiers/dossiers/01-sa-traditional-banking/standard-bank/` (9 files)
Focus: CBS signature, Shyft (wallet/forex) architecture, UCount loyalty, payment rails, financials.
Exit: dossier complete, ledger valid, 07 uses 4 evidentiary buckets.

## T2.2 — FNB App & eBucks Algorithmic Deconstruction
**Status:** `ACTIVE` · **Owner:** C09 (`C09-chief-marketing-officer`) / C11
**Deliverable:** `docs/research/dossiers/dossiers/01-sa-traditional-banking/fnb/` (9 files)
Focus: eBucks action➔points➔tier➔redemption traced end-to-end; tier math; partner funding model;
currency velocity; retention effect. Also FNB app delivery/auth.
Exit: behavioural engine modelled as a black box with observed rules; UNKNOWN server-side noted.

## T2.3 — ABSA Systems & Cloud Migration Analysis
**Status:** `ACTIVE` · **Owner:** C06 (`C06-chief-technology-officer`)
**Deliverable:** `docs/research/dossiers/dossiers/01-sa-traditional-banking/absa/` (9 files)
Focus: cloud-migration posture (public statements), CBS family, Absa Rewards, rails.
Exit: migration narrative cited to public sources; proprietary detail labelled UNKNOWN.

## T2.4 — Nedbank Money App & Avo Ecosystem Reversing
**Status:** `ACTIVE` · **Owner:** C15 (`C15-product-management-captain`)
**Deliverable:** `docs/research/dossiers/dossiers/01-sa-traditional-banking/nedbank/` (9 files)
Focus: Money App UX/architecture, Avo marketplace ecosystem, Greenbacks, CBS family.
Exit: Avo ecosystem map; implications (ADOPT/ADAPT/AVOID/BEAT).

## Cross-phase: Loyalty synthesis track
**Owner:** C09 · **Feeds:** T3.2, T7

Compare UCount / eBucks / Absa Rewards / Greenbacks on a single axis (earn rate, tier thresholds,
redemption liquidity, funding) to inform Stremiium's behavioural engine.

---

## Phase dependency order

```
T1 ──► [T2.1 | T2.2 | T2.3 | T2.4 in parallel]
                          └─ loyalty synthesis (C09) ──► T3.2 comparison ──► T7 behavioural engine
```

---

## Closure note (2026-12-03)

This supporting file retains its original planning/inventory content as history. The authoritative close-out state, physical artefact inventory, evidence classes and shortfalls with named resolution steps are in [`T2` status.md](`Done/tbs/T2-south-african-incumbents/status.md`). Paths in this file were normalised to canonical repository paths; where an older statement says an artefact was absent or REA was not installed, the 2026-12-03 status.md governs. No claim in this file should be read as a fabricated approval, decompilation or regulator submission.
