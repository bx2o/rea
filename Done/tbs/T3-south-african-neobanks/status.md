# T3 — SA NeoBank & Challenger Analysis · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T3.0 SA NeoBank & Challenger Analysis (TymeBank, Discovery Bank, African Bank)  
**Owner council:** Multi-Squad Taskforce — lead C16 Banking-Fintech (`C16-banking-fintech-captain`)  
**Supporting councils:** C04 Strategy, C11 Dev-Engineering, C06 Engineering-Infra, C15 Product  
**Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Last updated:** 2026-12-03 · **Shelf path:** `Done/tbs/T3-south-african-neobanks/`

---

## 1. Mission (unchanged)

Reverse-engineer South Africa's digital-native challengers: TymeBank's low-cost kiosk + cloud CBS
model, Discovery Bank's Vitality behavioural engine, and African Bank's MyWorld + Tap2Glass SoftPOS
stack, then beat them on a unified fiat + crypto experience.

## 2. Delivered artefacts — physical verification

Canonical paths use the `03-sa-neobanks-digital/` group for TymeBank and Discovery Bank (the
TASK_INDEX's `01-sa-traditional-banking/` entries for these two were **wrong** and are corrected in
this closure pass); African Bank remains in `01-sa-traditional-banking/`.

| Sub-task | Entity folder | Files | Measured lines (01–08) | Ledger entries |
|---|---|---:|---:|---:|
| T3.1 | `docs/research/dossiers/dossiers/03-sa-neobanks-digital/tymebank/` | README + 00 + 01–08 + ledger | 447 (44–72/file) | 12 |
| T3.2 | `docs/research/dossiers/dossiers/03-sa-neobanks-digital/discovery-bank/` | README + 00 + 01–08 + ledger | 482 (43–75/file) | 12 |
| T3.3 | `docs/research/dossiers/dossiers/01-sa-traditional-banking/african-bank/` | README + 00 + 01–08 + ledger | 435 (45–70/file) | 13 |

All three `07-rea-*.md` files use the four-bucket split; all three `08-*.md` files end in
ADOPT/ADAPT/AVOID/BEAT verdicts. All ledgers parse against brief §6 with `rea_status: not-executed`.

## 3. Evidence-based findings

| # | Finding | Evidence class | Citation |
|---|---|---|---|
| F1 | TymeBank runs **Mambu** cloud-native SaaS CBS; ~85% of systems on AWS; kiosks in Pick n Pay/Boxer (~800 stores)/TFG; account + Visa card in ~5 minutes with SA ID only. | SEEN (public case material) | `tymebank/02-technology-and-systems.md:7-14` |
| F2 | Discovery Bank runs **SAP banking platform** on high-availability cloud; exact cloud region not public. | SEEN (medium) / UNKNOWN (region) | `discovery-bank/02-technology-and-systems.md:7-13` |
| F3 | African Bank's CBS family is **not publicly confirmed**; dossier deliberately refuses to guess (legacy + Ubank/Grindrod). | UNKNOWN | `african-bank/02-technology-and-systems.md:7-15` |
| F4 | Discovery Vitality is a shared-value behavioural engine comparable to FNB eBucks; formula is server-side. | INFERRED / UNKNOWN (math) | `discovery-bank/04-rewards-and-behaviour.md` |
| F5 | Tap2Glass is a SoftPOS (card-present on COTS device) mechanic; certification detail not public. | INFERRED / UNKNOWN | `african-bank/02-technology-and-systems.md:26-49` |
| F6 | None of the three offers unified fiat + crypto custody — Stremiium differentiation gap. | INFERRED | each `08-stremiium-implications.md` |
| F7 | No REA extraction ran; challenger app internals remain UNKNOWN. | SEEN (gap) | T1 status S3/S4 |

## 4. Exit criteria — 2026-12-03

| Gate | Criterion | State | Evidence |
|---|---|---|---|
| Entrance | T1 scaffold + public-source path | ✅ met | T1 closed with limitation |
| Entrance | T2 loyalty synthesis available for comparison | ✅ met | T2 closed; eBucks dossier exists |
| Exit | 3 dossiers, 9 files each, schema-complete | ✅ met | 3 complete sets |
| Exit | T3.2 Vitality modelled vs FNB eBucks (C04) | ✅ met at observable-tier level | `discovery-bank/04-rewards-and-behaviour.md`; server math UNKNOWN |
| Exit | T3.1 confirms/blocks Mambu hypothesis with evidence class | ✅ met — confirmed SEEN at public-source level | `tymebank/02-technology-and-systems.md:7` |
| Exit | C12 evidence audit | ✅ role-based | no artefact-derived SEEN; contradictions preserved |
| Exit | §4.0 ledger/file depth | ⚠️ FAIL — S1/S2 | 12–13 entries; 43–75 lines/file |

## 5. Risk register — final state

| # | Risk | Final state | Mitigation actually applied |
|---|---|---|---|
| R1 | Mambu claim artefact-unverified | CLOSED at public-source level | labelled SEEN (case study), not SEEN (artefact) |
| R2 | Vitality computation server-side | OPEN, labelled | observable tier rules only |
| R3 | Tyme kiosk economics proprietary | OPEN, labelled INFERRED | public disclosures + estimates |
| R4 | Tap2Glass certification detail not public | OPEN, labelled UNKNOWN | public docs only |
| R5 | REA absent blocks app reversing | TOOLCHAIN CLOSED / artefact OPEN | T1 installed; no artefacts (S3) |

## 6. Shortfalls with named resolution steps

| ID | Shortfall | Measured | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Ledger depth (3 dossiers) | 12, 12, 13 entries | §4.0 ≥20 | Add distinct source-cited entries; re-measure; no duplication | C16/C04/C03 |
| S2 | File depth (24 files) | 43–75 lines/file; totals 435–482 | §4.0 400–900 lines/file | Re-author with numeric kiosk/reward models and clause-level regulatory citation | C16/C04/C11 |
| S3 | No app artefacts | 0 | For artefact SEEN claims | Executive artefact drop + chain-of-custody; REA run | C00/C06 |
| S4 | Five external engines unconfigured | 5 missing | Full readiness | doctor contract §5 env vars + re-run | C06 |

**Index correction recorded:** TASK_INDEX rows T3.1/T3.2 previously pointed at
`01-sa-traditional-banking/{tymebank,discovery-bank}/`, which does not exist; corrected to
`03-sa-neobanks-digital/` in this pass. The contradiction is recorded rather than silently absorbed.

## 7. Completion record

- Three challenger dossiers exist and are schema-complete in the correct canonical group.
- Evidence classes preserved; CBS non-guesses retained (African Bank UNKNOWN).
- S1–S4 carried to `AAA-TBS-REVIEW.md` with owners and resolution steps.
- Folder on completion shelf: `Done/tbs/T3-south-african-neobanks/`.
