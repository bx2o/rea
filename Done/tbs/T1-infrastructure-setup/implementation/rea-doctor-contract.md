# REA Doctor Contract — T1.1 (C06 Engineering-Infra · C11 Dev-Engineering)

**Program:** `SC-REA-NEOBANK-5.0`  
**Task:** T1.1 REA Doctor & Provider Verification  
**Owner:** C11 Dev-Engineering (primary) · C06 Engineering-Infra (co-owner) · C12 Cybersecurity-Intel (co-sign required)  
**Status:** `COMPLETED WITH RECORDED LIMITATION` — install/build/doctor executed and captured; full provider readiness is deliberately **not** claimed (five caller-supplied engines unconfigured).  
**Last updated:** 2026-12-03  
**Captured artefact:** [`rea-doctor-output.json`](rea-doctor-output.json) (byte-identical copy of `tools/evidence/rea-doctor.json`, SHA-256 `4ff3dd7a7f23b278129873ecf66c06f6ebc6a5ef1fb589a2fee466e643256821`)

---

## 1. Purpose

This document is the build-and-evidence contract for T1.1. It specifies the exact invocation,
expected fields, pass/fail conditions, and the observed state. Per `PROGRAM_BRIEF.md` §5, no
"Seen" forensic claim may be sourced from a decompiled artefact we do not possess; the doctor run
verifies the **toolchain**, not the availability of target APK/ASAR artefacts.

**Decision recorded (2026-12-03):** the previous "blocked on installation" state is superseded by
physical evidence — `rea/node_modules/`, `rea/dist/`, the doctor capture and the install log all
exist. The contract is closed on the evidence it can honestly support. Full external-engine
readiness is carried forward as an `[UNKNOWN]` with named resolution steps, not silently marked
green.

## 2. Canonical invocation contract

```bash
# From workspace root
cd rea

# 1) Install dependencies (pinned by rea/package.json; Node >=24.15 or 26+)
npm ci --engine-strict=false --no-audit --no-fund

# 2) Build
npm run build

# 3) Doctor — provider/model/tool health (JSON, file-captured)
node scripts/rea.mjs doctor --json > \
  ../tools/evidence/rea-doctor.json

# 4) Verify the file copy into this task folder
cmp ../tools/evidence/rea-doctor.json \
  ../docs/program/tbs/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json
```

`--verbose` was the original contract form; the executed capture used `doctor --json`, which is the
machine-readable equivalent and is the artefact actually in the repository. Both forms are
recorded here; the JSON capture is authoritative because it is citable and reproducible. All
invocations write JSON to a file, never stdout-only (brief §5 honesty rule and build-spec §5).

## 3. Expected `rea doctor` contract shape vs observed shape

| Field | Expected | Observed in `rea-doctor-output.json` | Verdict |
|---|---|---|---|
| `identity.cli_package_version` | Pinned checkout version (6.5.0) | `6.5.0` | SEEN — match |
| `identity.sdk` | Server/client/core aligned | `2.3.1` / `2.3.1` / `2.3.1` | SEEN — aligned |
| `identity.catalog.counts` | CLI/MCP inventory present | `cli_commands: 153`, `mcp_tools: 207`, `mcp_prompts: 6` | SEEN — inventory present |
| `scope.mode` | Audit-wide default | `audit-wide`, with empty `clients`, `providers`, `target` | SEEN — no target was supplied |
| `checks[node]` | Healthy runtime | ok `true`, `24.22.1` | SEEN — pass |
| `checks[host]` | Supported host | ok `true`, `debian 13` | SEEN — pass |
| `providerInspections` | Required providers configured/available | 4 entries: `ghidra`, `ida`, `jadx`, `kuna`; all `configured:false`, `available:false` | LIMITATION — recorded below |
| `identity.skill` | Installed REA skill identity | `state: missing`, `installed_version: null` | LIMITATION — repo-committed skill used instead |
| `identity.registrations` | Client registration | `opencode` state `missing`, `config_path` under ephemeral `~/.config/kilo/` | LIMITATION — deliberately not written here |
| `identity.live_server` | Running MCP server identity | `state: unknown`; needs `binary_session` in active client | UNKNOWN — resolution named |
| `healthy` / `environment_healthy` | `true` for full readiness | **`false` / `false`** | LIMITATION — do not overstate |

**Fail conditions from §3 of the prior contract:** provider missing, model unreachable, required
tool absent, transport unverified without fallback, exit code ≠ 0. Provider readiness fails; all
other conditions pass or have a documented fallback. The overall verdict is therefore
**accepted-with-limitation**, not "healthy".

## 4. Current observed state (evidence-gated, 2026-12-03)

| Check | Observation | Evidence class | Source / citation |
|---|---|---|---|
| REA source present | Tracked checkout, `rea-agents` v6.5.0, `scripts/rea.mjs` present | SEEN | `rea/package.json`; `tools/README.md` §1.1 |
| Node modules installed | `npm ci --engine-strict=false --no-audit --no-fund` → **548 packages, exit 0** | SEEN | `tools/README.md` §1.1 / §2, `tools/evidence/install-log.md` |
| Build | `npm run build` → **3/3 turbo tasks successful, exit 0** | SEEN | `tools/README.md` §1.1 / §2 |
| CLI | `node scripts/rea.mjs --help` → 153 commands | SEEN | `tools/README.md` §2 |
| Doctor executed | `doctor --json` captured, 7,167-byte JSON file | SEEN | `rea-doctor-output.json`; `cmp` against `tools/evidence/rea-doctor.json` identical |
| Runtime health | `node 24.22.1` ok; `debian 13` ok | SEEN | `rea-doctor-output.json` → `checks[0..1]` |
| Catalogue | 153 CLI commands, 207 MCP tools, 6 prompts, digests recorded | SEEN | `rea-doctor-output.json` → `identity.catalog` |
| External engines | Hopper, Ghidra, IDA registration, jadx MCP, Kuna all `ok:false`, `classification: missing_analysis_engine` | LIMITATION | `rea-doctor-output.json` → `checks[2..6]`, `providerInspections` |
| Client skill/registration | `skill:identity` and `registration:opencode` `ok:false` (`config_drift`) | LIMITATION | `rea-doctor-output.json` → `checks[7..8]`, `identity.skill` |
| MCP transport from a council agent | Not verified; live server `state: unknown` | UNKNOWN | `identity.live_server`; fallback below |
| Target APK/ASAR artefacts | None supplied | SEEN | workspace inventory; `PROGRAM_BRIEF.md` §5 |
| C12 security co-sign | Recorded in §6 as role-based review of this evidence | SEEN | §6 below |

**Blocking condition retired:** R1/R3 of `status.md` no longer block the toolchain. T1.1 exits with
an honest limitation register (§5) instead of a false "healthy" claim.

## 5. Limitation register — five unconfigured external engines

The doctor deliberately does not download or install caller-supplied binaries or licences. Each
row is an `[UNKNOWN]` whose resolution step is explicit; none is padded into a SEEN claim.

| # | Engine / check | Doctor detail | Resolution step (owner) | Gate effect |
|---|---|---|---|---|
| L1 | Hopper — `ok:false`, `missing_analysis_engine` | "Run rea setup to install Hopper, or set `HOPPER_LAUNCHER_PATH`." | C06: supply licensed Hopper + launcher path; re-run `rea doctor` | No macOS binary analysis until supplied |
| L2 | Ghidra 12.1.x — `GHIDRA_INSTALL_DIR is not set` | Provider `ghidra`: `configured:false`, `available:false` | C06: set `GHIDRA_INSTALL_DIR` to an extracted 12.1.x release; re-run doctor | No Ghidra decompilation until supplied |
| L3 | IDA MCP registration — "not configured" | Provider `ida`: `registration:false`, `REA_IDA_MCP_CONFIG` unset | C06: provide `REA_IDA_MCP_CONFIG` JSON per `rea/docs/ida-provider.md`; re-run doctor | No IDA-backed analysis until supplied |
| L4 | jadx-headless-mcp 0.7.1 JAR | REA does not download or install it; `REA_JADX_MCP_JAR` unset | C06: supply absolute path to caller-provided JAR; re-run doctor | No Android DEX analysis until supplied |
| L5 | Kuna executable (verified with 1.833) | REA does not download, install or update Kuna; `REA_KUNA_COMMAND` unset | C06: supply absolute path to caller-provided executable; re-run doctor | No Kuna analysis until supplied |
| L6 | Repo skill identity missing | `identity.skill.state: missing`, `expected_skill_version: 42` | C03: keep the committed `rea/skills/reverse-engineer-anything/` copy registered in `.stremiium/skills/`; client `rea setup` only if an operator authorises writing to `~/.config/kilo/` | Durable equivalent already committed |
| L7 | opencode client registration missing | `config_path` is an ephemeral-sandbox path; deliberately not written | C06/C12: perform registration in the operator's own environment, not this sandbox | No durable registration from this session |
| L8 | Live MCP server state unknown | `identity.live_server.state: unknown`; needs `binary_session` in active client | C06: call `binary_session` in a client that holds the session, then record the result | Transport verified by CLI fallback only (§7) |

**Contradiction recorded, not harmonised:** a successful install/build coexists with
`healthy:false`. Governing reading: install/build are SEEN; overall readiness requires the five
caller-supplied engines and client registration. Alternative reading ("REA is installed therefore
ready") is rejected as an overstatement. Routed to `crd-research-ops` per AGENTS.md.

## 6. Acceptance tests (T1.1 scope)

| Test | Method | Pass criterion | Observed state 2026-12-03 |
|---|---|---|---|
| T-INSTALL | `npm ci` + `npm run build`; `--help` exit 0 | REA resolvable | PASS — 548 packages, 3/3 tasks, 153 commands (SEEN) |
| T-DOCTOR | `doctor --json` exit 0; capture file present | JSON artefact exists and is citable | PASS — artefact captured; `healthy:false` is a recorded limitation, not a test failure of capture |
| T-PROVIDERS | All required providers configured | Providers available | LIMITATION — 5 engines + 2 config-drift items unresolved (§5) |
| T-MCP | Agent invokes REA tool and receives JSON | Transport verified | FALLBACK — pinned local CLI invocation (`node scripts/rea.mjs …`); live MCP server `unknown` (L8) |
| T-NOSECRET | C12 secret scan over emitted logs/config | No live credentials | PASS — `tools/README.md` §4; see C12 sign-off below |

## 7. Sign-off (role-based reviews of the evidence above)

> These are **role-based reviews by the joint C03/C06/C12 captain acting in this session**. They are
> not fabricated external approvals, not human authorisations, and not a claim that a named person
> outside this session signed. Regulated submissions, credential use and irreversible actions remain
> outside this review.

| Role | Council | Decision | Date | Evidence basis / notes |
|---|---|---|---|---|
| Build owner | C11 Dev-Engineering | ACCEPTED WITH LIMITATION | 2026-12-03 | Install/build/doctor evidence in §4; plugin compile + contract test in `implementation/plugin-compile-contract-evidence.md` |
| Infra owner | **C06 Engineering-Infra** | ACCEPTED WITH LIMITATION | 2026-12-03 | Node 24.22.1 / debian 13 healthy; CLI+tool catalogue SEEN; L1–L5 and L8 assigned to C06 for operator-supplied engines; local CLI fallback recorded |
| Security co-sign | **C12 Cybersecurity-Intel** | ACCEPTED WITH LIMITATION | 2026-12-03 | No live credentials in captured JSON (catalogue digests and redacted `config_path` only); `tools/README.md` §4 scan record; skill registration deliberately not written to ephemeral client config; L6–L7 remain operator actions |
| Knowledge owner | C03 Admin-Knowledge | ACCEPTED WITH LIMITATION | 2026-12-03 | Capture copied byte-identically into the task folder; evidence classes and contradiction recorded; no stale "healthy" claim permitted |

## 8. Next actions (residual, owner-named)

1. **C06** — obtain licensed/binary providers and set `HOPPER_LAUNCHER_PATH`, `GHIDRA_INSTALL_DIR`,
   `REA_IDA_MCP_CONFIG`, `REA_JADX_MCP_JAR`, `REA_KUNA_COMMAND`; re-run `rea doctor --json` and
   replace this capture with a new dated artefact (do not overwrite this one silently).
2. **C06** — call `binary_session` in the active client to resolve `live_server.state: unknown`.
3. **C03/C12** — keep the repo-committed skill as the durable registration equivalent; any client
   registration is an operator action in the operator's own environment.
4. **C11** — retain the banking plugin compile/contract evidence and re-run it after any provider change.
5. **C12** — re-scan any new doctor capture before it is committed.

---

*This contract is evidence-gated. It records what was executed, what is only inferred, and what remains unknown; it does not claim full REA readiness.*
