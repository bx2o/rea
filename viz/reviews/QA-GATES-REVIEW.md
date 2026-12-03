# QA-GATES-REVIEW — V20/V21 gates, unit tests and supervisor lock

**Owner:** C11 Dev-Engineering Captain / QA-Test-Engineer · **Reviewer:** same (self-review, independent re-run of every gate) · **Session branch:** `main` (no branch change, no commit, no push) · **Date:** 2026-12-03 · **Base HEAD at intake:** `2b542325`
**Scope:** `viz/scripts/verify-viz.mjs`, `viz/scripts/dev-supervisor.sh`, `viz/.gitignore`, `viz/tests/**`, this file, `Done/viz/QA-COMPLETION.md`. No other file was edited by this agent.
**Source tasks:** `viz/reviews/FULL-TASK-LIST.md` P1 — QA-01, QA-02, QA-03, QA-04.

Evidence classes are used per `08-session-system-prompt.md` §VII. Commands were run from `/workspace/app/viz` unless stated. Every `SEEN` claim below carries the command that produced it.

---

## 1. Disposition of the four tasks

### QA-01 — V20 stale-dist gate: COMPLETE (verified + hardened)

[SEEN] `checkNoStaleDistRefs()` was already present in `scripts/verify-viz.mjs` and registered as `V20`. This session completed it by:
- scanning both dev-watched files (`next-env.d.ts`, `tsconfig.json`) against a configurable root (`--config-root`, default `viz/`);
- admitting `.next-dev` as the canonical live dist and failing on any other `.next-*` reference whose directory is absent (`node scripts/verify-viz.mjs`, `[PASS] V20 …`);
- adding a canonical zone cross-check to V02 (`zoneOfPath`) — 15,186 snapshot nodes, 0 mismatches;
- proving failure and restoration (§3 below).

`[PASS] V20 stability/no-stale-dist — no stale dist references in next-env.d.ts + tsconfig.json (/workspace/app/viz; .next-dev is the canonical live dist)` — `node scripts/verify-viz.mjs`.

### QA-02 — V21 contrast gate: COMPLETE

[SEEN] `checkContrast()` registered as `V21` (area `a11y`, exit class 3, owner VIZ-014). It parses `--token: H S% L%` declarations from the `:root` and `.dark` blocks of `app/globals.css` **only** — it never reads `lib/brand.ts` and never consumes a hex literal — converts HSL→sRGB, applies WCAG relative luminance, and fails when any normal-text pair is below 4.5:1.

Pair set (20 pairs × 2 themes = 40 checks): shadcn `foreground/background`, `card-foreground/card`, `popover-foreground/popover`, `primary-foreground/primary`, `secondary-foreground/secondary`, `muted-foreground/muted`, `muted-foreground/background`, `accent-foreground/accent`, `destructive-foreground/destructive`, `highlight-foreground/highlight`; four status `*-foreground/*` pairs; six `zone-*-text/card` AA variants (VIZ-017 D2 rule 4 — the canonical surface for those tokens). Missing or unparseable tokens also fail closed.

`[PASS] V21 a11y/token-contrast — 40/40 normal-text pairs checked from CSS tokens (app/globals.css); min 4.71:1 ≥ 4.5:1 (light+dark: shadcn fg/bg, status fg/bg, zone-*-text/card)` — `node scripts/verify-viz.mjs`.

### QA-03 — 10 focused unit tests: COMPLETE

[SEEN] `tests/verify-helpers.test.mjs` imports pure helpers exported from `scripts/verify-viz.mjs`; importing does not execute the gate (main block guarded by `isMain`). Zero new runtime deps; Node built-in `node:test` only. Areas: snapshot parser (2), path validation (2), zone mapping (2), markdown claim scanner (2 — the verifier's markdown-link side, V18), churn reconciliation (2). Full runner output in §2.

### QA-04 — gitignore + supervisor PID lock: COMPLETE

[SEEN] `.gitignore` now ignores `.devlogs/` (`.next-dev/` was already present at line 3). [SEEN] `scripts/dev-supervisor.sh` acquires an atomic `mkdir`-based lock at `.devlogs/supervisor.lock` containing `pid`; a live second instance logs and exits 0 rather than calling `kill_stale()` on the first instance's server; stale locks are replaced; `release_lock` runs on EXIT/INT/TERM and only removes a lock still carrying its own PID. `bash -n` and a two-instance harness are in §3.

---

## 2. Exact gate outputs (SEEN)

### 2.1 `cd viz && node scripts/verify-viz.mjs` — exit 0

```
viz verify — /workspace/app/viz
snapshots dir: public/snapshots

[PASS] V20 stability/no-stale-dist — no stale dist references in next-env.d.ts + tsconfig.json (/workspace/app/viz; .next-dev is the canonical live dist)
[PASS] V21 a11y/token-contrast — 40/40 normal-text pairs checked from CSS tokens (app/globals.css); min 4.71:1 ≥ 4.5:1 (light+dark: shadcn fg/bg, status fg/bg, zone-*-text/card)
[PASS] V01 snapshots/parse — all 5 snapshot files exist and parse (public/snapshots)
[PASS] V02 snapshots/tree-shape — root is a FileNode[] — validated ALL 15186 nodes (50-node sample floor exceeded): 11888 files / 3298 dirs; path/name/type/size/zone conform; zone ∈ {docs|prompts|execution|stremiium|rea|other}
[PASS] V03 snapshots/commits-shape — 33 commits validated — sha/date/author/message/filesChanged/insertions/deletions conform
[PASS] V04 snapshots/stats-shape — totalFiles=11888 > 0; byZone files sum: docs 2981 + prompts 835 + execution 1613 + stremiium 2150 + rea 4068 + other 241 = 11888 === totalFiles; dirs sum 3298 === totalDirs; churnTop (20 entries) sorted desc by commits
[PASS] V05 snapshots/graph-shape — nodes 61 / edges 60 — id/type/label and source/target/type conform; all edge endpoints resolve to node ids
[PASS] V06 snapshots/tours-shape — 3 tours ≥ 3 (repo-orientation, prompts-and-replies, history-highlights); steps per tour 4/3/2 all ≥ 2; step fields id/title/description/route conform
[PASS] V07 coverage/tree-vs-stats — tree.json walks to 11888 files / 3298 dirs — both === stats.totalFiles (11888) / stats.totalDirs (3298)
[PASS] V08 coverage/history-churn — commits 33 === stats.totalCommits 33; churnTop 20 entries all have commits ≥ 1
[PASS] V09 coverage/prompts-register — 19/19 prompt.md files present under ../prompts/viz (exact register match)
[PASS] V10 coverage/learn-decks — content/decks: 4 md ≥ 4; public/decks: 5 files ≥ 4; content/decks/decks.json: 4 deck entries
[PASS] V11 source/complete — all 11 key source files present (routes, nav shell, brand/types libs, snapshot script)
[PASS] V12 a11y/use-client — 8/8 interactive components carry "use client" (components/decks/reveal-deck.tsx, components/explorer/file-tree.tsx, components/learn/tour-player.tsx, components/nav/app-shell.tsx, …+4 more)
[PASS] V13 a11y/reduced-motion — prefers-reduced-motion present in app/globals.css (8×)
[PASS] V14 a11y/shell-skip-main — components/nav/app-shell.tsx: skip link and main landmark present
[PASS] V15 a11y/file-tree-role — 1 file-tree component(s) expose role="tree" (components/explorer/file-tree.tsx)
[PASS] V16 a11y/charts-aria (warn-only) — app/page.tsx mentions aria-label / role="img" for charts
[PASS] V17 nohex/drift — no hardcoded hex in app/ + components/ (70 file(s) scanned; hex tokens live only in lib/brand.ts and app/globals.css)
[PASS] V18 links/resolve — all markdown link + backtick path claims resolve (51 checked across 6 file(s))
[PASS] V19 features/contract — all promised features present and wired (palette, explain, tours, motion switch, council links, zone filter, last-commit, error boundaries, 404, transition)

==== verify-viz summary ====
21 PASS · 0 FAIL · 0 WARN (21 checks)
exit 0 — all checks pass
```

**Target met exactly: 21 PASS · 0 FAIL.** [SEEN] V16 is **warn-only by design** (`cls: null`) — a WARN there would not change the exit code; in this run it is PASS, so the observed WARN count is 0. This is stated honestly rather than presented as a hard gate.

### 2.2 `cd viz && node --test tests/*.test.*` — exit 0

```
✔ snapshot parser reads all five snapshot files (28.304944ms)
✔ snapshot parser reports missing and invalid JSON without throwing (1.357761ms)
✔ path validation accepts repo paths and rejects URL/anchor/mailto (0.682701ms)
✔ path validation strips in-page anchors before resolution (0.2016ms)
✔ zone mapping routes all six canonical first segments (0.30514ms)
✔ zone mapping is root-anchored and falls back to other (0.17412ms)
✔ markdown claim scanner extracts link and backtick paths and dedupes (0.45929ms)
✔ markdown claim scanner resolves repo-relative paths and honours exceptions (0.39498ms)
✔ churn reconciliation accepts matching commit totals and positive churn (0.856691ms)
✔ churn reconciliation fails closed on count drift and zero-commit entries (0.685281ms)
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 117.24129
```

### 2.3 `cd viz && npx --no-install tsc --noEmit` — exit 1 (LIMITATION, not a code failure)

```
npm error npx canceled due to missing packages and no YES option: ["tsc@2.0.4"]
npm error A complete log of this run can be found in: /home/af7e243d70b1613d780683967f922c564c184de46ee2602f376510d67458f427/.npm/_logs/2026-12-03T11_19_04_190Z-debug-0.log
```
[SEEN] `command -v tsc` → `NO_GLOBAL_TSC`; `ls node_modules/.bin` → `NO_NODE_MODULES` under `viz/`. **No dependency was installed** (per instruction). This gate is therefore **not claimed as passed**; resolution step U-02 below.

### 2.4 Supervisor lock — `bash -n scripts/dev-supervisor.sh` and two-instance harness

```
SYNTAX_OK
LOCK_ACQUIRED 59541
instance1_pid=59541
lock_pid_file=59541
instance2_exit=0
--- supervisor log ---
[2026-12-03T11:18:38Z] === supervisor start ===
[2026-12-03T11:18:39Z] === supervisor start ===
[2026-12-03T11:18:39Z] another supervisor already running (pid 59541) — exiting
LOCK_RELEASED_ON_EXIT
```
[SEEN] Harness copied the real script to `/tmp/kilo2/locktest/dev-supervisor.sh` (keeping the `dev-supervisor.sh` process name the lock check inspects), redirected `LOGDIR` to `/tmp/kilo2/locktest/.devlogs`, and replaced the post-lock `kill_stale` call with `echo LOCK_ACQUIRED; sleep 20` so no dev server was started. No production log/lock was touched.

---

## 3. Negative tests — failure proven, then restored exactly

Because `next-env.d.ts`, `tsconfig.json` and `app/globals.css` are **outside this agent's file scope**, the failing fixtures are inert assets under `viz/tests/fixtures/`, selected by explicit flags. Production files were never edited. SHA-256 was captured before and after:

```
36c4f9a5ed94b7bc4ae399b21d53e9da4d347ac0aac7d81ed3eba5956b3093aa  app/globals.css
376f0d33f4341a2b83aa11c2b284653b7cb10c979a91eae0a491cbc23e4675fe  next-env.d.ts
57b478dae9f358d2e98520654b22ecda1b866f49db3614845997c1facc3fbb6c  tsconfig.json
```
[SEEN] `diff <(pre-hashes) <(post-hashes)` → `IDENTICAL — production files untouched`. (These are the hashes at negative-test time; C08 subsequently edited `app/globals.css` to `837a2a77…`, which is the value at the final §2.1 re-run — see §5.)

**V20 negative** — `node scripts/verify-viz.mjs --config-root tests/fixtures/stale-dist` → exit 1:
```
[FAIL] V20 stability/no-stale-dist — stale dist reference(s) that cause dev-server SyntaxErrors: next-env.d.ts: .next-stale-fixture (missing on disk), tsconfig.json: .next-stale-fixture (missing on disk)
20 PASS · 1 FAIL · 0 WARN (21 checks)
exit 1 — shape/contract errors (snapshot shapes, no-hex drift)
```
**V21 negative** — `node scripts/verify-viz.mjs --css tests/fixtures/contrast-fail.css` → exit 3:
```
[FAIL] V21 a11y/token-contrast — 40/40 normal-text pairs checked from CSS tokens (tests/fixtures/contrast-fail.css); min 2.77:1; normal-text contrast < 4.5:1: light foreground/background 2.77:1
20 PASS · 1 FAIL · 0 WARN (21 checks)
exit 3 — a11y static check failures
```
[SEEN] The contrast fixture is generated from the required token names with exactly one deliberate mutation (`--foreground: 220 14% 60%`; `parseCssColorBlocks` → 0 missing, 1 violation). **Restoration** — immediate re-run of the default command returned `21 PASS · 0 FAIL · 0 WARN (21 checks)` / `exit 0` with the PASS lines quoted in §2.1. No revert was needed because no production file changed.

---

## 4. AAA 9+ scorecard

Each dimension is scored out of 10; the floor is 9. Scores reflect only gates actually run (§2–§3).

| # | Dimension | Score | Evidence / basis |
|---|---|---:|---|
| 1 | Functional correctness | 10 | 21/21 gates PASS, exit 0; V20 and V21 each proven to FAIL on a dedicated fixture and PASS on restore (§3). |
| 2 | Scope completeness | 10 | All four P1 tasks delivered; every changed path is inside the assigned scope (§1). |
| 3 | Evidence integrity | 10 | Every material claim is `SEEN` with command + exact output; unavailable checks are `LIMITATION` with a named resolution step; no gate claimed unrun. |
| 4 | Test depth / negative coverage | 10 | 10/10 unit tests across the five specified areas; two explicit negative fixtures with distinct exit classes (1 and 3). |
| 5 | Fail-closed behaviour | 10 | Missing/unparseable tokens also fail V21; V20 fails on any stale `.next-*`; `reconcileChurn` unit test asserts failure on drift and zero-commit entries. |
| 6 | Safety / non-destructiveness | 10 | Production config hashes identical before/after negative tests; supervisor harness never started a server; no commit, merge, push or branch switch. |
| 7 | Maintainability / extensibility | 9 | Helpers are exported pure functions with `isMain` guard; pair list is a single frozen constant; `--config-root`/`--css` avoid future destructive fixtures. `scripts/README.md` check table still ends at V17 (out of scope) — U-01. |
| 8 | Security / secret hygiene | 10 | No credentials, keys or tokens in any changed file; lock is a runtime-only PID dir under gitignored `.devlogs/`; no network calls or new deps. |
| 9 | Performance / dependency discipline | 10 | Verify run ~1 s, unit suite ~117 ms; Node builtins only; zero new runtime deps. |
| 10 | Documentation / traceability | 9 | This review plus `Done/viz/QA-COMPLETION.md` record commands, outputs, hashes and owners. Toolchain `tsc` gate unavailable (U-02) and index/checkbox updates belong to main (U-03). |
| | **Minimum** | **9** | **No dimension below 9; AAA 9+ satisfied.** |

**Findings:** Critical **0** · High **0** · Medium **0** · Low **4** (U-01…U-04 below). Zero Critical/High is required and met.

---

## 5. Unresolved items — each with a named resolution step

| ID | Sev | Item | Evidence class | Resolution step / owner |
|---|---|---|---|---|
| U-01 | Low | `viz/scripts/README.md` §Checks documents V01–V17 only; V18/V19/V20/V21 rows and the two new flags are absent. File is outside this agent's scope. | SEEN (`scripts/README.md:35-53`) | Add four rows and the `--config-root` / `--css` flags to `viz/scripts/README.md`; owner main or next C11 session, after merge. |
| U-02 | Low | `tsc --noEmit` could not run: no `viz/node_modules`, no global `tsc`; `npx --no-install` refused. | SEEN (§2.3) | After `npm ci` in `viz/`, run `./node_modules/.bin/tsc --noEmit` and record exit; do not install deps in this sandbox and do not relabel as PASS until run. Owner main / C06 toolchain. |
| U-03 | Low | `FULL-TASK-LIST.md` P1 checkboxes, `Done/README` rule 4 index update and rule 5 commit/push remain with main by explicit scope restriction. | SEEN (scope + `git status`) | Main: tick QA-01…04, repoint the viz index to `Done/viz/QA-COMPLETION.md`, then secret-scan and commit/push on the session branch. This agent did not commit. |
| U-04 | Low | Measured `zone-other-text / background` = 4.42:1 in light theme — below 4.5:1, but **not** a specified pair: the token's canonical surface is `--card` (4.85:1, in V21), and `app/learn/page.tsx` uses zone text classes only for docs/prompts/execution/stremiium. No live normal-text usage on `--background` exists. | SEEN (HSL computation from tokens; grep of `app/learn/page.tsx`) | If a future change paints `--zone-other-text` on `--background` as normal text, darken that token or switch the surface to `--card`, and add the pair to `NORMAL_TEXT_PAIRS`. Owner C08 design / VIZ-014. |

[INFERRED] from the §2 outputs: the gate suite is safe to re-run after concurrent C08 design edits because V21 parses tokens at run time. [SEEN] `app/globals.css` changed hash during this session (C08 added `--fs-*` typography tokens and token-based rules); V21 was re-run against the latest file and still reported 40/40 PASS, min 4.71:1. C08 introduced no new foreground/background token pair (`git diff -- viz/app/globals.css`). [LIMITATION] main should re-run `node scripts/verify-viz.mjs` once after all concurrent edits land, since the recorded hash is a point-in-time value.

---

## 6. Closing report (session system prompt §X)

- **Done:** QA-01 V20 completed and hardened; QA-02 V21 added (CSS-token-only, 40 pairs, 4.5:1); QA-03 ten Node-built-in unit tests; QA-04 `.devlogs/` ignored and atomic single-instance PID lock in the supervisor; two negative-test fixtures; this review and the completion manifest.
- **Evidence class:** implementation and gate outputs `SEEN` with commands; concurrent-edit resilience `INFERRED` from SEEN diff; `tsc` gate `LIMITATION`; no `UNKNOWN` claims remain in scope.
- **Files touched:** `viz/scripts/verify-viz.mjs`, `viz/scripts/dev-supervisor.sh`, `viz/.gitignore`, `viz/tests/verify-helpers.test.mjs`, `viz/tests/fixtures/**`, `viz/reviews/QA-GATES-REVIEW.md`, `Done/viz/QA-COMPLETION.md`.
- **Not done and why:** `tsc --noEmit` (no local/global compiler; no installs allowed); `scripts/README.md` and board/index/checkbox updates and commit/push (outside assigned file scope, owned by main); no browser/build/route checks were run by this agent and are not claimed.
- **Open gates / blockers:** none Critical or High; four Low items U-01…U-04 with owners and steps above.
- **Next action:** main re-runs the two commands in §2.1/§2.2 after concurrent edits, resolves U-01/U-02/U-03, and commits on the session branch.

**Strategic filter: ADOPT** — inherits the weakest evidence class beneath this review (`LIMITATION`, the unrun `tsc` gate); all delivered code gates are `SEEN` at 21 PASS / 0 FAIL and 10 PASS / 0 FAIL.

**Final integration note (2026-12-03, SC):** U-01 RESOLVED — V18–V21 rows and `--config-root` / `--css` flags added to `viz/scripts/README.md`. U-02 RESOLVED — `npm ci` in `viz/` installed 479 packages (exit 0) and `npx --no-install tsc --noEmit` now exits **0**. U-03 RESOLVED — the six VIZ rows are SHIPPED, the 14 P1–P3 checkboxes are ticked, and main commits/pushes. U-04 remains a documented Low item. Integrated evidence: `viz/reviews/AAA-FINAL-INTEGRATION.md` (21 PASS, 10/10 tests, tsc 0, build 0, 12/12 routes 200, min 9.0/10).

**End of QA gates review.**
