# T1 summary · roll-up.md

**Task:** T1.0 Environment & REA Setup (T1.1 doctor/provider verification · T1.2 banking plugin)  
**Prepared by:** C03 Admin-Knowledge; evidence reviewed by C06 Engineering-Infra and C12 Cybersecurity-Intel  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Shelf path:** `Done/tbs/T1-infrastructure-setup/`

---

## 1. Consolidated findings (supersedes the 2026-10-19 pre-filled template)

| # | Finding | Evidence class | Source / citation |
|---|---|---|---|
| F1 | Workspace tree (T1–T8 + 17 full dossiers + architecture specs) exists and is scaffolded. | SEEN | `docs/program/tbs/tbs/`; `docs/research/dossiers/dossiers/`; `docs/architecture/` |
| F2 | `.stremiium/` governance stack (16 councils, coordinators, skills, policies) is present. | SEEN | `.stremiium/`; `.stremiium/registry/master-registry.json` |
| F3 | **`morluto/rea` v6.5.0 is now installed and built**: 548 packages, 3/3 turbo tasks, exit 0; CLI lists 153 commands. | SEEN | `tools/README.md` §1.1/§2; `tools/evidence/install-log.md` |
| F4 | Doctor JSON captured at `tools/evidence/rea-doctor.json` and copied byte-identically into the task folder. | SEEN | SHA-256 `4ff3dd7a…`; `cmp` clean; `implementation/rea-doctor-output.json` |
| F5 | Doctor verdict is **`healthy:false`**: node 24.22.1 and Debian 13 are healthy; 5 analysis engines, skill identity and client registration are not. | SEEN + LIMITATION | capture → `checks`, `providerInspections`, `identity` |
| F6 | Catalogue: 153 CLI commands / 207 MCP tools / 6 prompts; SDK 2.3.1 server/client/core aligned. | SEEN | capture → `identity.catalog`, `identity.sdk` |
| F7 | No target APK/ASAR/IPA artefacts were supplied, so artefact-derived forensic claims remain `INFERRED`/`UNKNOWN`. | SEEN + INFERRED | workspace inventory; `PROGRAM_BRIEF.md` §5 |
| F8 | All 17 dossiers contain README + 00-overview + 01–08 + `evidence-ledger.json`, with a mandatory four-bucket split in `07-rea-*.md`. | SEEN | `docs/research/dossiers/dossiers/**` inventory |
| F9 | Ledger depth shortfall: 4×10, 12×12, 1×13 entries vs §4.0 ≥20. | SEEN (measured) | §5 S1 below; no fabricated entries added |
| F10 | Dossier file-depth shortfall: 8 files/entity, totals 435–698 lines, per-file 23–114 vs §4.0 400–900/file. | SEEN (measured) | §5 S2 below; no padding added |
| F11 | Banking plugin type-checks (tsc exit 0) and passes a synthetic fixture contract test (`CONTRACT_PASS true`), including SEEN-vs-INFERRED degradation. | SEEN | `implementation/plugin-compile-contract-evidence.md` §3/§4 |
| F12 | Plugin is not wired into a live REA loader and no provider-backed extraction ran. | UNKNOWN | evidence record §6 U1–U5 |

**Contradiction recorded, not harmonised:** the previous status ("REA is NOT installed", 2026-10-19)
and the current evidence (install/build/doctor successful but `healthy:false`). Governing reading:
install/build are SEEN; readiness is not. Routed to `crd-research-ops`.

## 2. Decisions recorded

- **D1** — T1 toolchain gate is closed on evidence; target-artefact gate stays open (S3).
- **D2** — Public-source analysis proceeds; artefact-dependent claims capped at `INFERRED`/`UNKNOWN`.
- **D3** — REA invocations write JSON to a file for reproducibility (doctor capture is the proof).
- **D4** — C12 co-reviews tooling and evidence classes; role-based reviews are not external approvals.
- **D5** — Depth shortfalls (S1/S2) are reported with named resolution steps; no fabrication or padding.
- **D6** — MCP live-server verification is replaced by a documented pinned-CLI fallback; gap stays visible.

## 3. Status snapshot

| Sub-task | Status | Evidence |
|---|---|---|
| T1.0 (parent) | COMPLETED WITH LIMITATION | §1 F3–F6 |
| T1.1 REA Doctor & Provider Verification | COMPLETED WITH LIMITATION | `rea-doctor-contract.md` §4–§7 |
| T1.2 Custom Banking REA Tool Engine | COMPLETED WITH LIMITATION | `plugin-compile-contract-evidence.md` §3–§7 |
| T1.3 Evidence Ledger & Honesty Gate | SCHEMA COMPLETE / DEPTH SHORTFALL | F8–F10; S1/S2 |
| T1.4 MCP Transport & Agent Wiring | FALLBACK ACCEPTED | contract §4 L8; S5 |

## 4. Limitations and resolution register

| ID | Item | Resolution step | Owner |
|---|---|---|---|
| S1 | 17 ledgers below §4.0 ≥20 entries | Add source-cited entries only; re-measure; route to ledger-hygiene owner | C03/C12 |
| S2 | Dossier files below §4.0 400–900 lines/file | Re-author with decision-useful content (numeric models, clause citations, worked examples) | C03/C16/C13 |
| S3 | Zero target artefacts | Executive artefact drop with chain-of-custody, then REA run | C00/C06 |
| S4 | Five external engines unconfigured | Supply binaries/licences and set the five env vars; re-run doctor | C06 |
| S5 | Live MCP server state `unknown` | `binary_session` in active client; capture result | C06 |
| S6 | Plugin not registered in live REA | Register tool, capture tool-call JSON | C11 |

## 5. Concentration risk — updated

The forensic evidentiary class is no longer bottlenecked on installation: REA is installed and
captured. It is now bottlenecked on (a) caller-supplied analysis engines and (b) an executive
artefact drop. T2–T7 therefore remain public-source blueprints with an explicit forensic-debt
register in `AAA-TBS-REVIEW.md`; no dossier claims decompilation it did not perform.

## 6. Handoff to downstream tasks

- T2/T3 — CBS family claims remain `INFERRED` until an artefact and provider are available.
- T4/T5 — custody and exchange internals remain `UNKNOWN`; published attestations only.
- T6 — on-chain public state is the strongest SEEN source; centralised engines remain UNKNOWN.
- T7 — every architecture decision must cite a numbered dossier finding (traceability matrix).
- T8 — C12 sign-off is recorded against `tools/README.md` §4 scan evidence, not a spot check.
