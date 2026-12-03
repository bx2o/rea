# T3 summary · roll-up.md

**Task:** T3.0 SA NeoBank & Challenger Analysis  
**Prepared by:** C16 Banking-Fintech; reviewed by C03 / C12 for this closure pass  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T3-south-african-neobanks/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 "empty dossiers" template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Three challenger dossiers exist with README, 00-overview, 01–08 and ledger; totals 435–482 lines. | SEEN | `docs/research/dossiers/dossiers/03-sa-neobanks-digital/{tymebank,discovery-bank}/`, `01-sa-traditional-banking/african-bank/` |
| F2 | TymeBank: Mambu SaaS CBS, ~85% on AWS, kiosk network ~800 stores, ~5-minute account+card issuance. | SEEN (public case material) | `tymebank/02-technology-and-systems.md:7-14` |
| F3 | Discovery Bank: SAP banking platform on HA cloud; region not public. | SEEN (medium) / UNKNOWN | `discovery-bank/02-technology-and-systems.md:7-13` |
| F4 | African Bank: no publicly confirmed CBS vendor; dossier explicitly refuses to guess. | UNKNOWN | `african-bank/02-technology-and-systems.md:7-15` |
| F5 | Vitality is a shared-value behavioural engine comparable to eBucks; exact formula server-side. | INFERRED / UNKNOWN | `discovery-bank/04-rewards-and-behaviour.md` |
| F6 | Tap2Glass SoftPOS is a card-present-on-COTS mechanic; certification detail not public. | INFERRED / UNKNOWN | `african-bank/02-technology-and-systems.md` |
| F7 | None of the three unifies fiat + crypto custody in one licensed app. | INFERRED | each `08-stremiium-implications.md` |
| F8 | Ledger depth 12–13 entries vs §4.0 ≥20; file depth 43–75 lines vs 400–900. | SEEN (measured) | `status.md` §6 S1/S2 |
| F9 | No REA app decompilation performed; internals remain UNKNOWN. | SEEN (gap) | T1 status S3/S4 |

**Contradiction recorded:** TASK_INDEX paths for TymeBank/Discovery Bank were wrong (traditional-
banking group) while the brief §3 and physical tree place them in `03-sa-neobanks-digital/`.
Governing reading: physical tree + brief §3; index corrected.

## 2. Decisions recorded

- **D1** — TymeBank Mambu claim is SEEN from public case material, never from an artefact we lack.
- **D2** — Vitality and eBucks compared on an observable-tier axis; server-side math `UNKNOWN`.
- **D3** — SoftPOS analysis feeds C07 acquiring strategy (T7 payment rails).
- **D4** — All CBS claims carry an explicit evidence class; non-guessing preserved.
- **D5** — Depth shortfalls reported with resolution steps; no padding.

## 3. Status snapshot

| Sub-task | Status |
|---|---|
| T3.0 (parent) | COMPLETED WITH RECORDED LIMITATION |
| T3.1 TymeBank / Mambu | COMPLETE (depth shortfall S1/S2) |
| T3.2 Discovery Vitality | COMPLETE (depth shortfall S1/S2) |
| T3.3 African Bank SoftPOS | COMPLETE (depth shortfall S1/S2) |

## 4. Strategic read (evidenced)

- **ADOPT** — Mambu cloud-native CBS (TymeBank SEEN) + Vitality/eBucks-style behavioural loop.
- **ADAPT** — kiosk acquisition → digital + agent network; SoftPOS → Stremiium merchant rails.
- **AVOID** — legacy/acquired-system core duplication (African Bank UNKNOWN must not be guessed).
- **BEAT** — unified fiat + crypto + custody + rewards in one licensed app.

## 5. Open questions

1. Is Tyme's CBS genuinely Mambu at artefact level? — public SEEN; artefact UNKNOWN (drop required).
2. What is Discovery's exact shared-value formula? — UNKNOWN (server-side).
3. Is Tap2Glass certified for Stremiium's target acquiring flows? — UNKNOWN.

## 6. Gate summary

| Gate | State |
|---|---|
| Four-bucket evidence rule | PASS |
| Evidence-class honesty / non-guessing | PASS |
| §6 ledger schema | PASS |
| §4.0 ledger depth (≥20) | FAIL — S1 with owner |
| §4.0 file depth (400–900) | FAIL — S2 with owner |
| C12 review | PASS (role-based; zero Critical/High) |
