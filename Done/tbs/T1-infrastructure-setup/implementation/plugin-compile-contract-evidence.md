# T1.2 — Banking plugin compile & contract-test evidence

**Program:** `SC-REA-NEOBANK-5.0` · **Task:** T1.2 Custom Banking REA Tool Engine  
**Owner:** C11 Dev-Engineering (build) · C06 Engineering-Infra (infra review) · C12 Cybersecurity-Intel (evidence-class review)  
**Date:** 2026-12-03 · **Status:** `COMPLETED WITH RECORDED LIMITATION`  
**Subject under test:** `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts`  
**SHA-256 of subject:** `078a3075b8989c3ab9db84dae0e08d12d75fc46cb9af88c540919c6dff57e84b` (1,113 lines)

---

## 1. What this record claims — and what it does not

This record reports a **TypeScript compile check** and a **contract test against a synthetic inline
fixture** executed in this sandbox on 2026-12-03. It is a build/interface verification, not a
forensic result.

It does **not** claim that:
- the plugin was loaded into a running REA server or registered as an MCP tool in a client;
- any APK, ASAR, JS bundle or HAR from a target bank/competitor was analysed;
- any detected signature describes a real target system (the fixture was authored for this test);
- "SEEN" was emitted for an artefact we do not possess.

Every claim below is labelled `SEEN` (command output in this sandbox), `INFERRED` (derived from
source inspection) or `UNKNOWN` (unresolved, with resolution step named).

## 2. Environment

| Item | Value | Evidence class | Citation |
|---|---|---|---|
| Compiler | `rea/node_modules/.bin/tsc` (from the installed REA checkout, v6.5.0) | SEEN | `tools/README.md` §1.1; `rea/package.json` |
| Node runtime | `24.22.1` | SEEN | `tools/evidence/rea-doctor.json` → `checks[0]` |
| Type roots | `rea/node_modules/@types` (`--types node`) | SEEN | command in §3 |
| Output dir | `/tmp/kilo2/rea-plugin-check` (ephemeral transpile target; not committed) | SEEN | command in §4 |
| Target source | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` | SEEN | `sha256sum` above |

## 3. Test T-PLUGIN-BUILD — TypeScript compile

**Command (exit code 0, no diagnostics):**

```bash
cd /workspace/app
rea/node_modules/.bin/tsc --noEmit \
  --target ES2022 --module NodeNext --moduleResolution NodeNext \
  --types node --typeRoots rea/node_modules/@types --lib ES2022 \
  docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts
```

**Result:** `SEEN` — process exit `0`, zero emitted diagnostics. The module type-checks against
Node 24 built-in typings with zero external runtime dependencies (`node:crypto`, `node:fs/promises`,
`node:path` only, as declared at source lines 36–38).

**Provenance note:** the plugin is a source artefact inside `docs/architecture/`, not part of the
`rea/` build graph. This check proves type correctness of the file in isolation; it does **not**
prove it is wired into REA's plugin loader. `INFERRED`/`UNKNOWN` boundary recorded in §6.

## 4. Test T-PLUGIN-CONTRACT — synthetic fixture run

**Transpile command (exit 0):**

```bash
rea/node_modules/.bin/tsc --target ES2022 --module NodeNext --moduleResolution NodeNext \
  --types node --typeRoots rea/node_modules/@types --lib ES2022 \
  --outDir /tmp/kilo2/rea-plugin-check \
  docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts
```

**Fixture (inline, authored for this test — not a target artefact):**

```text
MambuCoreService tenantId=mambu-demo; endpoints /api/v1/payshap;
code_challenge=S256; response_type=code; d7 pacs.008.001.02
urn:iso:std:iso:20022; polygon $STM
```

Two runs were performed: one without `sourceRef`, one with
`sourceRef: 'fixture:inline@mambu-payshap'`; `resetIdCounters()` was called between them so IDs
were stable within each run.

**Observed output (abridged, `SEEN`):**

| Field | No `sourceRef` | With `sourceRef` |
|---|---|---|
| `schemaVersion` | `1.0.0` | `1.0.0` |
| `tool` / `toolVersion` | `stremiium.rea.banking-plugin` / `0.1.0` | same |
| `artifact.sha256` (first 12) | `53e2be597cfb` | `53e2be597cfb` |
| `cbs.family` / confidence | `Mambu` / `high` | same |
| `paymentRails` | `Polygon-STM`, `PayShap` | same |
| `authMechanisms` | `OAuth2-AuthorizationCode-PKCE` | same |
| `apiProtocols` | `ISO-20022-XML`, `REST-JSON` | same |
| `cryptoIntegrations` | `Polygon` | same |
| Buckets `evidence / inferredRules / limitations / unknowns` | `6 / 4 / 3 / 3` | `6 / 4 / 3 / 3` |
| Evidence classes present | `INFERRED` + `SEEN` (fingerprint item only) | `SEEN` |
| `createBankingReverseTool().capabilities` | 6 capabilities | same |

**Assertion result:** `CONTRACT_PASS true` (`SEEN`) for: schema version equals `1.0.0`; every
`evidenceClass` is in `{SEEN, INFERRED, UNKNOWN}`; every `inferredRule.basedOn` id resolves to an
emitted evidence id; at least 3 limitations and 3 unknowns are emitted; a `sourceRef` promotes
matches to `SEEN`, while its absence degrades them to `INFERRED`.

**Honesty check:** even with `sourceRef`, only strings actually present in the inline fixture were
reported. Without `sourceRef`, the only `SEEN` item is the SHA-256 fingerprint of the content that
was actually analysed (source line 901–909) — this is a property of the fixture, not of a bank.

## 5. Test T-NOSECRET (plugin scope)

| Check | Result | Evidence class | Citation |
|---|---|---|---|
| Imports | Only `node:crypto`, `node:fs/promises`, `node:path`; no network or third-party packages | SEEN | source lines 36–38; §3 compile |
| Filesystem writes | None — `resolveContent` reads at most one path; analysis is pure apart from that read | INFERRED (source inspection) | source lines 782–792, 1043–1084 |
| Credential handling | No key/token/secret reader in the source; signature catalogue contains detector patterns only (e.g. `/client[-_ ]?secret/`) | SEEN | source lines 483–487; repo-wide scan in `tools/README.md` §4 |
| Emitted fixture data | Synthetic strings only; no PII, keys or tokens | SEEN | §4 fixture |

## 6. What cannot be verified here

| # | Unverified item | Status | Resolution step | Owner |
|---|---|---|---|---|
| U1 | Loading via REA's plugin/MCP loader | UNKNOWN | Register the tool in a live REA client session and invoke it through the tool registry; capture the tool-call JSON | C11/C06 |
| U2 | Real target-artefact detection accuracy | UNKNOWN | Supply an authorised APK/ASAR/JS bundle or HAR, run the plugin with a citable `sourceRef`, and diff detected signatures against manual REA output | C11/C16 |
| U3 | Provider-backed extraction (Ghidra/IDA/jadx/Kuna) | UNKNOWN | Configure the five engines listed in `rea-doctor-contract.md` §5, re-run doctor, then re-run the plugin on provider output | C06 |
| U4 | REA public API drift | UNKNOWN | Contract-test against each pinned REA release; version-pin `TOOL_VERSION` on any breaking change | C11 |
| U5 | Archived artefact path handling | UNKNOWN | Test with a multi-file ASAR unpack directory and confirm the read-only path contract | C11 |

The plugin source header still reads "TARGET DESIGN — specification-grade source, not yet wired into
a running REA build" (source line 8). That statement remains **true** and is deliberately not
edited: this record adds compile/contract evidence without claiming loader integration.

## 7. Review entries

| Role | Council | Decision | Date | Basis |
|---|---|---|---|---|
| Build owner | C11 Dev-Engineering | PASS (isolated compile + synthetic contract test) | 2026-12-03 | §3 and §4 outputs |
| Infra owner | C06 Engineering-Infra | PASS with U1/U3 open | 2026-12-03 | Node/tsc from installed REA checkout; provider gaps in doctor contract §5 |
| Security reviewer | C12 Cybersecurity-Intel | PASS with scope limitation | 2026-12-03 | §5; no live credentials or PII emitted; no network access |

## 8. Reproducibility

Re-run §3 and §4 commands with the exact source SHA-256 above. Transpiled JS is written only to
`/tmp/kilo2/` and is not part of the repository. The fixture is reproduced verbatim in §4; no
target artefact is needed. If the plugin source changes, this record must be re-issued with a new
hash — results are not transferable across versions.
