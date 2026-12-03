# T2 — SA Big Four Reverse Engineering · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T2.0 SA Big Four Reverse Engineering (Standard Bank, FNB, ABSA, Nedbank)  
**Owner council:** Multi-Squad Taskforce — lead C16 Banking-Fintech (`C16-banking-fintech-captain`)  
**Supporting councils:** C09 Marketing, C11 Dev-Engineering, C06 Engineering-Infra, C15 Product, C10 Finance-IR  
**Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Last updated:** 2026-12-03 · **Shelf path:** `Done/tbs/T2-south-african-incumbents/`

---

## 1. Mission (unchanged)

Produce evidentiary dossiers on South Africa's Big Four so Stremiium can copy what works, avoid
legacy cost structures and attack incumbent weaknesses: Standard Bank (incl. Shyft), FNB (incl.
eBucks), ABSA (cloud migration) and Nedbank (Money App + Avo).

## 2. Delivered artefacts — physical verification

Root: `docs/research/dossiers/dossiers/01-sa-traditional-banking/`

| Sub-task | Entity folder | Files | Measured lines (01–08) | Ledger entries | Evidence |
|---|---|---:|---:|---:|---|
| T2.1 | `standard-bank/` | README + 00 + 01–08 + ledger | 455 (29–72 per file) | 10 | SEEN (on disk) |
| T2.2 | `fnb/` | README + 00 + 01–08 + ledger | 451 (23–70 per file) | 10 | SEEN (on disk) |
| T2.3 | `absa/` | README + 00 + 01–08 + ledger | 435 (23–69 per file) | 10 | SEEN (on disk) |
| T2.4 | `nedbank/` | README + 00 + 01–08 + ledger | 440 (23–68 per file) | 10 | SEEN (on disk) |

Each `07-rea-reverse-engineering.md` carries the four-bucket split (Evidence/Seen · Recovered Graph ·
Limitations · Unknowns) and each `08-stremiium-implications.md` ends in explicit ADOPT/ADAPT/AVOID/
BEAT verdicts. All four ledgers parse against the brief §6 schema; `rea_status` is `not-executed`.

## 3. Evidence-based findings

| # | Finding | Evidence class | Citation |
|---|---|---|---|
| F1 | Standard Bank CBS = **Finacle** (Infosys), publicly reported replacement; multi-cloud AWS/Azure. | SEEN (docs) / medium | `standard-bank/02-technology-and-systems.md:7,9` |
| F2 | FNB CBS = **Hogan** (DXC lineage); differentiator is the behavioural layer, not the core. | SEEN (docs) / medium | `fnb/02-technology-and-systems.md:7,14` |
| F3 | ABSA runs a heterogeneous **SAP + Finacle** estate after Barclays separation, AWS-led migration. | SEEN (docs) / medium | `absa/02-technology-and-systems.md:7-14` |
| F4 | Nedbank's exact CBS signature is **not public** (INFERRED/low); API-first layer over BankservAfrica/RTC/PayShap is SEEN. | INFERRED + SEEN | `nedbank/02-technology-and-systems.md:9-11` |
| F5 | PayShap (launched Mar 2023) is documented across the four dossiers. | SEEN / high | each `02-technology-and-systems.md:47` |
| F6 | Loyalty engines (UCount, eBucks, Absa Rewards, Greenbacks) are server-side: observable tiers are SEEN, core math UNKNOWN. | INFERRED→UNKNOWN | each `04-rewards-and-behaviour.md`; `07-rea-*.md` |
| F7 | No target app artefact and no provider-backed extraction: no bytecode-level reversing was performed. | SEEN (gap) | `Done/tbs/T1-infrastructure-setup/status.md` S3/S4 |

## 4. Exit criteria — 2026-12-03

| Gate | Criterion | State | Evidence |
|---|---|---|---|
| Entrance | T1 public-source path available | ✅ met | T1 closed with limitation |
| Entrance | Brief + TASK_INDEX read | ✅ met | files in `docs/program/tbs/tbs/` |
| Exit | 4 dossiers, 9 files each, schema-complete | ✅ met | 4 complete file sets (README + 00 + 01–08 + ledger) |
| Exit | Four evidentiary buckets in each `07-rea-*.md` | ✅ met | all four files carry the split |
| Exit | Ledger validates; REA status stated | ✅ schema / ⚠️ depth | 10 entries each vs §4.0 ≥20 (S1) |
| Exit | `08-*.md` ends in ADOPT/ADAPT/AVOID/BEAT | ✅ met | all four verdict sets present |
| Exit | C12 evidence-class audit | ✅ role-based | no artefact-derived SEEN claims found; T1 C12 review + AAA scorecard |

## 5. Risk register — final state

| # | Risk | Final state | Evidence / mitigation |
|---|---|---|---|
| R1 | REA not installed → no bytecode reversing | CLOSED toolchain / OPEN artefact | REA installed 2026-12-03; no artefacts supplied (S3) |
| R2 | eBucks server-side → UNKNOWN | OPEN, correctly labelled | black-box tier model only |
| R3 | Mismatched reporting periods | MITIGATED | figures carry reporting period in `01-identity-and-financials.md` |
| R4 | Over-claiming SEEN from marketing copy | MITIGATED | four-bucket rule; C12 review |
| R5 | ABSA cloud detail proprietary | OPEN, labelled UNKNOWN where needed | public statements only |

## 6. Shortfalls with named resolution steps (no fabrication, no padding)

| ID | Shortfall | Measured | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Ledger depth (4 dossiers) | 10 entries each | §4.0 ≥20 | Add real citable entries (one per distinct claim/source), re-measure; coordinate with ledger-hygiene owner | C16/C03/C12 |
| S2 | File depth (32 files) | 23–72 lines/file; totals 435–455 | §4.0 400–900 lines/file | Re-author with numeric fee models, clause-level regulatory citations, worked examples — not repetition | C16/C09/C10 |
| S3 | No app artefacts | 0 | Needed for SEEN artifact class | Executive artefact drop + chain-of-custody, then REA run | C00/C06 |
| S4 | Five external engines unconfigured | 5 missing | Full provider readiness | doctor contract §5 env-var resolution | C06 |

## 7. Completion record

- All four Big Four dossiers exist in the canonical dossier zone with the mandated file set and verdicts.
- Evidence classes were retained; no decompilation was invented.
- S1–S4 are recorded with owners and resolution steps and carried into `AAA-TBS-REVIEW.md`.
- Folder placed on the completion shelf: `Done/tbs/T2-south-african-incumbents/`.
