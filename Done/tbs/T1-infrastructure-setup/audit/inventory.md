# T1 audit · inventory.md

**Task:** T1.0 Environment & REA Setup  
**Owner council:** C06 Engineering-Infra  
**Original evidence date:** 2026-10-19 · **Refreshed:** 2026-12-03  
**Rule:** the 2026-10-19 rows are retained as history; the 2026-12-03 columns are authoritative. Contradictions are recorded, never harmonised.

---

## 1. What exists (verified on disk, 2026-12-03)

| Asset | Canonical path | State 2026-10-19 | State 2026-12-03 | Evidence class |
|---|---|---|---|---|
| Programme brief | `docs/program/tbs/tbs/PROGRAM_BRIEF.md` | present, locked | present, locked | SEEN |
| Task index / status board | `docs/program/tbs/tbs/TASK_INDEX.md` | present | present; paths to be updated to `Done/tbs/` | SEEN |
| Task tree T1–T8 | `Done/tbs/T<1-8>-*/{audit,phases,implementation,summary,context,assignments}` | present, mostly populated | present; moved to completion shelf | SEEN |
| Research dossiers (17 entities) | `docs/research/dossiers/dossiers/<group>/<entity>/` | empty | README + 00-overview + 01–08 + ledger present | SEEN |
| Architecture trees | `docs/architecture/target-system/`, `docs/architecture/platform-design/` | absent | present (specs + plugin + models) | SEEN |
| Council agent definitions (16 + coordinators) | `.stremiium/agents/council-agents/` | present | present | SEEN |
| Master registry | `.stremiium/registry/master-registry.json` | present | present | SEEN |
| Skills library | `.stremiium/skills/` | 100+ skills | 164 vendor skills + REA skill registered | SEEN (`tools/README.md` §3) |
| UnConsolidated format | `docs/governance/unconsolidated/UnConsolidated/README.md` | absent | present | SEEN |
| REA checkout | `rea/` (v6.5.0) | source only, not installed | installed: `node_modules/`, `dist/`, 548 pkgs, 3/3 build tasks | SEEN |
| REA doctor capture | `tools/evidence/rea-doctor.json` + `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json` | absent | present, byte-identical | SEEN |
| Banking plugin | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` | absent | present, 1,113 lines; tsc exit 0 | SEEN |
| Vendored tool plane | `tools/` | absent | 19 clones + applet; scan recorded in §4 of `tools/README.md` | SEEN |

## 2. What remains missing (2026-12-03, honest)

| Gap | Detail (evidence class) | Resolution step | Owner |
|---|---|---|---|
| Target APK/ASAR/IPA artefacts | Zero supplied; all artefact-derived behaviour is `INFERRED`/`UNKNOWN` (SEEN gap) | Executive artefact drop with chain-of-custody | C00/C06 |
| Five analysis engines | Hopper, Ghidra 12.1.x, IDA MCP, jadx MCP JAR, Kuna — `missing_analysis_engine` (SEEN in doctor) | Set `HOPPER_LAUNCHER_PATH`, `GHIDRA_INSTALL_DIR`, `REA_IDA_MCP_CONFIG`, `REA_JADX_MCP_JAR`, `REA_KUNA_COMMAND`; re-run doctor | C06 |
| Client skill identity / registration | `identity.skill.state: missing`; opencode registration `missing` (LIMITATION) | Keep repo-committed skill; any client registration is an operator action outside the ephemeral sandbox | C03/C06 |
| Live MCP server identity | `live_server.state: unknown` (UNKNOWN) | `binary_session` in the active client; capture result | C06 |
| Plugin in live REA loader | Not registered; isolated compile only (UNKNOWN) | Register tool, capture tool-call JSON | C11 |
| Ledger depth | 4×10, 12×12, 1×13 entries vs §4.0 ≥20 (SEEN measurement) | Add real source-cited entries only; re-measure | C03/C12 |
| Dossier file depth | 8 files/entity, 23–114 lines/file vs §4.0 400–900/file (SEEN measurement) | Re-author with decision-useful content; no padding | C03/C16/C13 |
| T6 parity matrix | Absent at 2026-10-19 | Created at `docs/research/dossiers/dossiers/PARITY-MATRIX.md` | C15/C03 |
| T7 traceability matrix | Absent at 2026-10-19 | Created at `docs/architecture/TRACEABILITY-MATRIX.md` | C00/C03 |

## 3. Evidence present vs absent

**Present and citable (`SEEN`):** programme governance artefacts; installed REA toolchain and
doctor JSON; 17 dossier file sets with four-bucket `07-rea-*.md` files; architecture specs; 164-skill
register; vendored tool plane and its scan record; public filings/pricing/docs used by dossiers.

**Absent / unresolved (`INFERRED` or `UNKNOWN`):** decompiled bytecode or function offsets; any
supplied target package; provider-backed extraction; server-side reward/fee/fraud algorithms; live
MCP server identity.

## 4. The REA-not-installed gap — closed, with a new honest boundary

> **2026-10-19 headline:** "REA is not installed; no `Seen` item may derive from a decompiled
> artefact." **2026-12-03:** the installation half is closed (SEEN: 548 packages, 3/3 build tasks,
> 153 CLI commands, captured doctor JSON), *but the artefact half was never supplied and the doctor
> reports `healthy:false`*. Therefore no artefact-derived claim may be labelled `SEEN`. All such
> claims remain `INFERRED`/`UNKNOWN` with an explicit extraction step. This is a deliberate
> substitution of the old bottleneck, not a silent harmonisation.

**Consequence:** T1 is `COMPLETED WITH RECORDED LIMITATION`; T2–T7 proceed on the public-source
path with a forensic-debt register in `AAA-TBS-REVIEW.md`.

## 5. Audit verdict

| Question | 2026-10-19 | 2026-12-03 |
|---|---|---|
| Is the environment scaffolded? | Yes | Yes — 8 T folders on the `Done/tbs/` shelf |
| Is the analysis engine present? | No | **Yes, installed and built**; full provider readiness not achieved |
| Are source artefacts present? | No | **No** — still none supplied |
| Can artefact-derived SEEN claims be produced? | No | **No** — cap retained |
| T1 gate decision | Hold `PARTIAL`; block T7.1 | Close with limitation; T7.1 forensic acceptance remains debt |
