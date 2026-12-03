# T1 context · references.md

**Task:** T1.0 Environment & REA Setup  
**Owner:** C03 Admin-Knowledge · **Reviewed:** C06 / C12  
**Refreshed:** 2026-12-03 (2026-10-19 "REA not installed" banner is superseded — see §4)

---

## 1. Primary sources

| Ref | Source | Use | Evidence class |
|---|---|---|---|
| [R1] | `docs/program/tbs/tbs/PROGRAM_BRIEF.md` §4, §5, §6, §8, §9 | Depth bar, evidentiary rules, ledger schema, target stack, conventions | SEEN |
| [R2] | `docs/program/tbs/tbs/TASK_INDEX.md` | Statuses, deliverable paths, evidence rules | SEEN |
| [R3] | `rea/` — `morluto/rea` v6.5.0 checkout, installed 2026-12-03 | REA binary + MCP engine; CLI `node scripts/rea.mjs` | SEEN |
| [R4] | `tools/evidence/rea-doctor.json` + `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json` | Captured doctor verdict and catalogue | SEEN / LIMITATION |
| [R5] | `tools/README.md` §1.1, §2, §4 | Install/build/scan record; five-engine `[UNKNOWN]` and resolution steps | SEEN |
| [R6] | `.stremiium/agents/council-agents/` | Council captain definitions | SEEN |
| [R7] | `.stremiium/registry/master-registry.json` | Machine-readable council/agent registry | SEEN |
| [R8] | `.stremiium/skills/EXTERNAL-SKILLS-INDEX.md` | 164 registered vendor skills + REA skill | SEEN |
| [R9] | `.stremiium/config/councils/COUNCIL_REGISTRY.json` | Tiers, captains, RACI collaboration matrix | SEEN |
| [R10] | `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` | Banking adapter interface and signature catalogue | SEEN |

## 2. Entity folders (inputs for T2–T6, not T1)

Canonical root: `docs/research/dossiers/dossiers/`

- `01-sa-traditional-banking/`: standard-bank, fnb, absa, nedbank, african-bank (+ 6 further SA banks)
- `02-global-banking-wealth/`: jpmorgan-chase, morgan-stanley (+ jpmorgan-private-bank)
- `03-sa-neobanks-digital/`: discovery-bank, tymebank (+ bank-zero, bettr)
- `04-sa-casps-crypto-exchanges/`: luno, valr, flex-one
- `05-sa-crypto-trading-investment/`: easyequities, ebucks
- `06-global-web3-fan-engagement/`: sorare, socios-chiliz, polymarket, fanduel, fanatics (+ gate-io)

All 17 programme dossiers now contain README + 00-overview + 01–08 + `evidence-ledger.json` (SEEN).
Their per-file depth (23–114 lines) and ledger depth (10–13 entries) remain below brief §4.0; see
`status.md` S1/S2.

## 3. Assumptions — resolved where possible

- A1: npm registry reachable → **RESOLVED** (548 packages installed, `tools/README.md` §2).
- A2: executives can supply an app artefact → **UNRESOLVED** (zero artefacts; forensic cap retained).
- A3: two-phase Plan/Code engine authoritative → maintained.
- A4: no secrets needed to run REA → **CONFIRMED** for the executed commands; runtime credentials
  for the applet remain operator-supplied (`tools/README.md` §1.3).

## 4. Evidentiary-class reminder (standing banner, updated)

> **SEEN** = verifiable strings/bytecode/filings/pricing we can cite and possess.
> **INFERRED** = logical architecture synthesised from SEEN.
> **UNKNOWN** = proprietary server-side logic, private APIs, unreachable code.
>
> REA is now **installed and built**, but the doctor reports `healthy:false` (five caller-supplied
> engines unconfigured) and **no target artefacts exist**. Therefore "SEEN" is limited to public
> sources and to facts about our own toolchain; everything artefact-dependent is `INFERRED` or
> `UNKNOWN` with the resolving extraction step named. Do not relax this cap.

## 5. Evidence-ledger schema note (A4)

Per brief §6, each `evidence-ledger.json` carries `entity`, `program`, `rea_status` and `entries[]`.
Each entry must have `id`, `claim`, `evidence_class` (`SEEN|INFERRED|UNKNOWN`), `source_type`,
`source_ref`, `confidence`, `verified_at`. All 17 files parse against this shape (SEEN). §4.0
requires ≥20 entries per ledger; measured values are 4×10, 12×12, 1×13 — a depth shortfall, not a
schema failure. Resolution: add real, citable entries only; never duplicate or pad.

## 6. REA invocation & fallback (A3)

```bash
# Installed path (executed)
cd rea
npm ci --engine-strict=false --no-audit --no-fund
npm run build
node scripts/rea.mjs doctor --json > ../tools/evidence/rea-doctor.json
node scripts/rea.mjs capabilities --format json

# Documented fallback — pinned local CLI (no live MCP server verified)
node scripts/rea.mjs analyze-javascript-application <path> --json
```

`npx rea-agents setup` is deliberately not executed in this sandbox: it writes to the ephemeral
client config at `~/.config/kilo/cloud-agent-v2.json`. Live-server identity (`live_server.state:
unknown`) requires a `binary_session` call in the active client. Both gaps are recorded in
`implementation/rea-doctor-contract.md` §5 L6–L8 with named resolution steps.

## 7. Compliance constraints

- No credentials, keys, tokens or personal data in any file (brief §9).
- POPIA PII is masked before any public inference tier.
- Conventional commits (`feat:`, `docs:`, `analysis:`, `arch:`) only.
- FSCA/FICA/POPIA/NGB screens are mandatory before any money/gaming/data service ships.
