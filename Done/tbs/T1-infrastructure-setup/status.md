# T1 — Environment & REA Setup · status.md

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T1.0 Environment & REA Setup (with T1.1 doctor/provider verification and T1.2 banking plugin)  
**Owner council:** C06 Engineering-Infra (`C06-chief-technology-officer`)  
**Supporting councils:** C11 Dev-Engineering (`C11-dev-engineering-captain`), C03 Admin-Knowledge (`C03-chief-librarian`), C12 Cybersecurity-Intel (`C12-cybersecurity-intel-captain`)  
**Status:** `COMPLETED WITH RECORDED LIMITATION` (T1.0 ✅ · T1.1 ✅ with limitation · T1.2 ✅ with limitation)  
**Last updated:** 2026-12-03  
**Folder:** moved to `Done/tbs/T1-infrastructure-setup/`; deliverables remain at their canonical paths outside the TBS folder.

---

## 1. Mission (unchanged)

Stand up the deterministic execution substrate for the reverse-engineering program: workspace tree,
artifact conventions, the `morluto/rea` binary + MCP transport, and a bank-specific REA analysis
plugin. T1 was the hard gate — no artefact-derived `Seen` claim could be produced before the
toolchain existed. That gate is now satisfied for the **toolchain**; target artefacts were never
supplied, so artefact-derived claims remain `INFERRED`/`UNKNOWN`.

## 2. Scope and delivered evidence

| # | Deliverable | Canonical path | Evidence |
|---|---|---|---|
| A1 | REA doctor contract (updated) | `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-contract.md` | SEEN — install/build/doctor capture and five-engine limitation register |
| A1a | Captured doctor JSON | `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json` | SEEN — byte-identical to `tools/evidence/rea-doctor.json` (SHA-256 `4ff3dd7a…`) |
| A2 | Banking REA plugin | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` | SEEN — 1,113 lines, SHA-256 `078a3075…` |
| A2a | Plugin compile/contract evidence | `Done/tbs/T1-infrastructure-setup/implementation/plugin-compile-contract-evidence.md` | SEEN — tsc exit 0; `CONTRACT_PASS true` on synthetic fixture |
| A3 | MCP transport note / fallback | `Done/tbs/T1-infrastructure-setup/context/references.md` §REA invocation; contract §4 L8 | SEEN — CLI fallback; live MCP server `unknown` |
| A4 | Ledger schema note | `Done/tbs/T1-infrastructure-setup/context/references.md` | SEEN — brief §6 schema; depth shortfall registered in §6 |
| A5 | Install log | `tools/evidence/install-log.md` | SEEN — 548 packages, 3/3 build tasks, exit 0 |

**Out of scope (still):** actual entity decomposition (T2–T6), production `af-south-1` K8s/HSM (T7/T8),
and any client-side registration that writes into the ephemeral sandbox config.

## 3. Entrance / Exit criteria — 2026-12-03 state

| Gate | Criterion | State | Citation |
|---|---|---|---|
| Entrance | Programme brief + TASK_INDEX read and locked | ✅ met | both files under `docs/program/tbs/tbs/` |
| Entrance | Folder tree + subfolders exist | ✅ met | 8 T-folder trees; now on the `Done/tbs/` shelf |
| Exit | REA binary installed and resolvable | ✅ met | `npm ci` 548 pkgs exit 0; `npm run build` 3/3 exit 0; `--help` 153 commands — `tools/README.md` §1.1/§2 |
| Exit | `rea doctor` returns provider/tool health with a capture | ✅ met **with limitation** | `rea-doctor-output.json`: `healthy:false`, node/host healthy, five engines missing |
| Exit | MCP transport reachable from a council agent | ⚠️ **fallback accepted** | Pinned local CLI invocation; `live_server.state: unknown`; resolution in doctor contract L8 |
| Exit | Plugin compiles and exposes CBS signature extraction | ✅ met **with limitation** | tsc exit 0; synthetic contract test pass; not loaded into live REA server (U1) |
| Exit | Doctor contract signed off by C06 + C12 | ✅ met | Role-based reviews in contract §7 — not external human approvals |
| Exit | No secrets in emitted logs/config | ✅ met | `tools/README.md` §4; C12 review in T8 sign-off record |

## 4. Verified toolchain facts

| Fact | Evidence class | Source |
|---|---|---|
| `rea-agents` v6.5.0 checkout present, `scripts/rea.mjs` executable | SEEN | `rea/package.json`; `tools/README.md` §1.1 |
| Node `24.22.1` and Debian 13 pass doctor scope checks | SEEN | `rea-doctor-output.json` → `checks[0..1]` |
| Catalogue: 153 CLI commands / 207 MCP tools / 6 prompts, with digests | SEEN | `rea-doctor-output.json` → `identity.catalog` |
| SDK server/client/core all `2.3.1` | SEEN | `rea-doctor-output.json` → `identity.sdk` |
| `healthy:false`, `environment_healthy:false` | SEEN | top-level fields of the capture |
| Five `missing_analysis_engine` checks: Hopper, Ghidra, IDA registration, jadx, Kuna | LIMITATION | `rea-doctor-output.json` → `checks[2..6]` |
| Skill identity and opencode registration missing (`config_drift`) | LIMITATION | `rea-doctor-output.json` → `checks[7..8]` |
| No target APK/ASAR/IPA artefact supplied | SEEN | workspace inventory; brief §5 |
| 17 dossier `evidence-ledger.json` files exist and parse | SEEN | `docs/research/dossiers/dossiers/**/evidence-ledger.json` |

## 5. Five unconfigured external engines — resolution register

Full detail (including exact doctor remediation strings and gate effects) is in
`implementation/rea-doctor-contract.md` §5. Summary:

| # | Engine | Doctor evidence | Named resolution step | Owner |
|---|---|---|---|---|
| L1 | Hopper | `ok:false`, "Run rea setup … or set `HOPPER_LAUNCHER_PATH`" | Supply licensed Hopper + launcher path; re-run doctor | C06 |
| L2 | Ghidra 12.1.x | `GHIDRA_INSTALL_DIR is not set`; provider `configured:false` | Set `GHIDRA_INSTALL_DIR` to extracted release; re-run doctor | C06 |
| L3 | IDA MCP | "IDA MCP registration is not configured" | Provide `REA_IDA_MCP_CONFIG` JSON; re-run doctor | C06 |
| L4 | jadx-headless-mcp 0.7.1 | `REA_JADX_MCP_JAR` unset; REA does not download it | Supply caller-owned JAR path; re-run doctor | C06 |
| L5 | Kuna (verified 1.833) | `REA_KUNA_COMMAND` unset; REA does not install it | Supply caller-owned executable path; re-run doctor | C06 |

None of these is a fabricated approval. They are caller-supplied licensed/binary providers, recorded
as `UNKNOWN` with a resolution step, exactly as `tools/README.md` §1.1 and §5 require.

## 6. Residual limitations and depth shortfalls (honest)

| # | Limitation / shortfall | Measured value | Required | Resolution step | Owner |
|---|---|---|---|---|---|
| S1 | Evidence-ledger depth in 17 dossiers | 4×10, 12×12, 1×13 entries | §4.0 ≥20 entries | Add real, source-cited entries only; never duplicate or pad. Ledger-hygiene work is routed to the owning C03/C12 agent; re-measure after | C03/C12 |
| S2 | Dossier file depth | 8 files per entity; totals 435–698 lines; per-file min 23, max 114 | §4.0 400–900 lines **per 0x-*.md file** | Re-open each dossier with clause-level regulatory citation, numeric models and worked examples; do not pad text | C03/C16/C13 |
| S3 | No target artefacts | 0 APK/ASAR/IPA in workspace | Needed for artefact-derived `SEEN` | Executive artefact drop with chain-of-custody; then run REA with providers configured | C00/C06 |
| S4 | Five external engines unconfigured | 5 `missing_analysis_engine` | Full readiness | §5 resolution steps | C06 |
| S5 | Live MCP server state | `unknown` | Transport verified in active client | `binary_session` call in operator client; record result | C06 |
| S6 | Plugin not in live REA registry | `TOOL_VERSION 0.1.0`, isolated compile only | Loader integration | Register tool in live session and capture tool-call JSON | C11 |

**Classification of S1–S6:** accepted limitations with named resolution steps, **not** exit blockers
for T1. They are carried into `AAA-TBS-REVIEW.md` as unresolved items; no claim is made that they
are closed.

## 7. Dependency map

```
T1 (env + REA) ──► T2 SA Big Four
                ├─► T3 SA NeoBanks
                ├─► T4 CASPs & Wallets
                ├─► T5 Global Benchmarks
                ├─► T6 Web3 Competitors
                └─► T7 Unified Blueprint ──► T8 Code Mode & Commit
```
T1.2 (plugin) consumed doctor evidence; T7.1 core-banking spec consumes the plugin interface. C12
co-reviewed all REA/security tooling. Upstream T2–T7 proceeded on the public-source path because
artefact-derived claims were correctly withheld.

## 8. Risk register — final state

| # | Risk | Final state | Evidence / mitigation actually applied |
|---|---|---|---|
| R1 | REA never installed | CLOSED | 548 packages, 3/3 build tasks, 153 commands (SEEN) |
| R2 | No artefacts from executives | OPEN → S3 | All artefact claims labelled `INFERRED`/`UNKNOWN` in 17 dossiers |
| R3 | MCP transport/provider auth unavailable | MITIGATED → S5 | Pinned local CLI fallback documented; live server state `unknown` |
| R4 | Plugin drifts from REA API | OPEN → S6 | Isolated compile + contract test; version pin `0.1.0`; re-test on version change |
| R5 | Unverifiable evidence claims | MITIGATED | Four-bucket split in all 17 `07-rea-*.md`; class labels per ledger entry |
| R6 | Secret leakage | CLOSED for this task | `tools/README.md` §4 scan; no credentials in doctor JSON or plugin |

## 9. Completion record

- REA installed, built and exercised; doctor output captured and copied into the task folder.
- Contract and status rewritten from the stale 2026-10-19/11-16 state to the evidenced 2026-12-03 state.
- C06 and C12 role-based sign-offs recorded in the contract §7 with evidence, not external approvals.
- T1.2 compile + contract test evidenced; loader integration explicitly left open.
- Depth and provider shortfalls S1–S6 recorded with owners and resolution steps.
- Folder placed on the completion shelf at `Done/tbs/T1-infrastructure-setup/`.
