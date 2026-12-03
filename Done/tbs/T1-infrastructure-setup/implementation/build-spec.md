# T1 implementation · build-spec.md

**Task:** T1.0 Environment & REA Setup
**Owner:** C06 Engineering-Infra · **Build owner:** C11 Dev-Engineering.

---

## 1. Artefacts to produce

| # | Artefact | Path | Producer | Acceptance |
|---|---|---|---|---|
| A1 | REA doctor contract | `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-contract.md` | C11 | DELIVERED 2026-12-03: doctor fields/providers/catalogue + five-engine limitation register |
| A1a | Captured doctor JSON | `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json` | C11 | DELIVERED: byte-identical to `tools/evidence/rea-doctor.json` |
| A2 | Banking REA plugin | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` | C11 | DELIVERED: 1,113 lines; isolated tsc exit 0 |
| A2a | Plugin compile/contract evidence | `Done/tbs/T1-infrastructure-setup/implementation/plugin-compile-contract-evidence.md` | C11 | DELIVERED: `CONTRACT_PASS true` on synthetic fixture |
| A3 | MCP transport note / fallback | `Done/tbs/T1-infrastructure-setup/context/references.md` §REA invocation | C06 | FALLBACK ACCEPTED: local CLI; live MCP server `unknown` (doctor contract L8) |
| A4 | Ledger schema note | `Done/tbs/T1-infrastructure-setup/context/references.md` | C03 | SCHEMA DELIVERED; §4.0 depth shortfall S1 recorded in `status.md` |
| A5 | Install log | `tools/evidence/install-log.md` | C06 | DELIVERED: 548 packages, 3/3 build tasks, exit 0; no secrets |

> **Status note (2026-12-03):** the 2026-10-19 "not yet built" state is superseded. REA is installed
> and built, the doctor capture and contract are committed, and the plugin compile/contract evidence
> exists. The five external engines remain caller-supplied (`UNKNOWN` with resolution steps) and the
> live MCP server state is `unknown`; neither is hidden.

## 2. A1 — `rea-doctor-contract.md` shape

```
# REA Doctor Contract
- rea version: <pinned>
- command: npx rea-agents setup  &&  rea doctor --verbose
- providers: [ <name>: healthy|degraded|missing ]
- models:    [ <name>: routing-target ]
- tools:     [ analyze-javascript-application, ... ]
- exit_code: 0 => command succeeded (NOT equivalent to healthy)
- fail conditions: provider missing, model unreachable, tool absent
- MCP transport: stdio|http (record actual; live server state was `unknown`)
```

> Observed 2026-12-03: the doctor command succeeded but `healthy:false` because five
> caller-supplied engines and client registration are missing. The capture is authoritative;
> see `rea-doctor-contract.md` §3–§5.

## 3. A2 — `stremiium-rea-banking-plugin.ts` interface

```ts
export interface CbsSignature {
  family: 'mambu'|'finacle'|'bancs'|'temenos'|'in-house'|'unknown';
  markers: string[];        // string/bytecode signatures observed
  rails: Rail[];            // bankservafrica|payshap|rtc|eft|swift|iso20022
  confidence: 'high'|'medium'|'low';
  evidence_class: 'SEEN'|'INFERRED'|'UNKNOWN';
}
export interface Rail { name: string; markers: string[]; }
export function detectCbs(artifactPath: string): Promise<CbsSignature[]>;
```

Constraints: no secrets read; artifact paths are read-only; results carry an `evidence_class` and
must be `INFERRED`/`UNKNOWN` until T1.1 proves extraction is genuinely from an artefact we possess.

## 4. Acceptance tests

| Test | Method | Observed result 2026-12-03 |
|---|---|---|
| T-INSTALL | installer exits 0; `rea` resolvable via `node scripts/rea.mjs` | ✅ PASS — 548 packages, 3/3 build tasks, 153 CLI commands (SEEN) |
| T-DOCTOR | `rea doctor --json` exit 0; JSON captured to file | ✅ PASS capture — `healthy:false` recorded as limitation, not a false green |
| T-MCP | agent calls REA tool (or documented fallback) and gets JSON | ⚠️ FALLBACK — pinned CLI documented; live server `unknown` |
| T-PLUGIN-BUILD | `tsc --noEmit` on plugin | ✅ PASS — exit 0, zero diagnostics |
| T-PLUGIN-CONTRACT | plugin returns schema-valid report with four buckets on fixture | ✅ PASS — `CONTRACT_PASS true`; synthetic fixture only |
| T-LEDGER | a sample dossier ledger validates against §6 schema | ✅ SCHEMA PASS — all 17 parse; ⚠️ depth shortfall S1 (10–13 vs ≥20 entries) |
| T-NOSECRET | C12 secret scan over emitted logs/config | ✅ PASS — `tools/README.md` §4; no live credentials |

## 5. Invocation contract (canonical)

```bash
# Executed form (from workspace root)
cd rea && npm ci --engine-strict=false --no-audit --no-fund && npm run build
node scripts/rea.mjs doctor --json > ../tools/evidence/rea-doctor.json
# Documented fallback for analysis (no live MCP transport verified):
node scripts/rea.mjs analyze-javascript-application <path> --json
```

`npx rea-agents setup` was deliberately **not** run: it writes client registration into the
ephemeral sandbox config (`~/.config/kilo/cloud-agent-v2.json`). The durable equivalent is the
repo-committed REA skill (doctor contract L6/L7). All invocations write JSON to a file, never
stdout only, so results are reproducible and auditable.
