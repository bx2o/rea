# T1 phases · phase-plan.md

**Task:** T1.0 Environment & REA Setup
**Primary council:** C06 Engineering-Infra
**Phase owner legend:** Captain in parentheses.

---

## T1.1 — REA Doctor & Provider Verification
**Status:** `COMPLETED WITH LIMITATION` (2026-12-03) · **Owner:** C11 (`C11-dev-engineering-captain`) · **Co-sign:** C06 + C12 (role-based reviews, contract §7)

**Deliverable:** `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-contract.md` · capture: `Done/tbs/T1-infrastructure-setup/implementation/rea-doctor-output.json`

Steps:
1. Install REA: `npx rea-agents setup` (pin version once resolvable).
2. Run `rea doctor --verbose`; capture provider list, model routing, tool availability.
3. Record exit codes, warnings, missing providers; declare the supported capability surface.
4. Define the machine-readable **doctor contract** (expected fields + pass/fail thresholds).
5. C12 validates that no secret material is captured in the transcript.

**Exit:** ✅ met with limitation — contract committed and evidenced; provider health documented (`healthy:false`, five engines unconfigured with resolution steps); CLI fallback stated, live MCP server `unknown`.

## T1.2 — Custom Banking REA Tool Engine
**Status:** `COMPLETED WITH LIMITATION` (2026-12-03) · **Owner:** C11 · **Review:** C16, C06, C12

**Deliverable:** `docs/architecture/target-system/core-banking/stremiium-rea-banking-plugin.ts` · evidence: `Done/tbs/T1-infrastructure-setup/implementation/plugin-compile-contract-evidence.md`

Steps:
1. Model the CBS signature taxonomy: Mambu / Finacle / BaNCS / Temenos / in-house.
2. Define payment-rail markers: BankservAfrica, PayShap, RTC/EFT, SWIFT, ISO 20022.
3. Implement detection rules keyed to string/bytecode signatures (for later REA runs).
4. Expose plugin as a REA tool with a typed result schema.
5. Contract-test against the `rea doctor` version from T1.1.

**Exit:** ✅ met with limitation — tsc exit 0; synthetic contract test `CONTRACT_PASS true`; live REA loader registration remains open (U1).

## T1.3 — Evidence Ledger & Honesty Gate
**Status:** `SCHEMA COMPLETE / DEPTH SHORTFALL` (2026-12-03) · **Owner:** C03 (`C03-chief-librarian`) · **Audit:** C12

**Deliverable:** `Done/tbs/T1-infrastructure-setup/context/references.md` §evidence ledger + validation rule set. All 17 ledgers parse; 10–13 entries vs §4.0 ≥20 — see `status.md` S1.

Steps:
1. Formalise `evidence-ledger.json` (§6) fields and enum values.
2. Enforce SEEN / INFERRED / UNKNOWN vocabulary in all dossier files.
3. Publish the REA-not-installed cap as a standing constraint banner.

**Exit:** ✅ schema met / ⚠️ depth shortfall — every dossier carries a conformant ledger; C12 gate defined; §4.0 depth gap routed with owner (S1), no fabricated entries.

## T1.4 — MCP Transport & Agent Wiring
**Status:** `FALLBACK ACCEPTED` (2026-12-03) · **Owner:** C06 · **Support:** C11

**Deliverable:** `Done/tbs/T1-infrastructure-setup/context/references.md` §REA invocation + fallback; live tool registration not performed in this sandbox (doctor contract L8).

Steps:
1. Register REA as an MCP server for council agents.
2. Define invocation contract: `npx -y rea-agents@latest analyze-javascript-application <path> --json`.
3. Publish fallback (pinned local CLI) if MCP transport is unreachable in sandbox.

**Exit:** ✅ fallback met — pinned local CLI invocation exercised (`--help`, `doctor --json`, `capabilities`); live MCP server `state: unknown` recorded with `binary_session` resolution step.

---

## Phase dependency order

```
T1.1 (doctor) ──► T1.2 (plugin) ──► T1.4 (transport wiring)
      └────────► T1.3 (ledger/honesty gate) ──► gates all T2–T7 outputs
```
