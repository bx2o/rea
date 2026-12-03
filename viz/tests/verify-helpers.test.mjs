/**
 * Focused unit tests for the zero-dependency QA verifier helpers.
 *
 * Runner: node --test tests/*.test.*   (Node built-in test runner, no deps)
 * These import the pure helpers exported by scripts/verify-viz.mjs; importing
 * does NOT execute the gate (the main block is guarded by `isMain`).
 *
 * Five areas × two tests = 10 tests:
 *   snapshot parser · path validation · zone mapping · markdown claim
 *   scanner (the verifier's markdown-link renderer side) · churn reconciliation.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  extractClaimPaths,
  looksLikeRepoPath,
  normalizeClaimPath,
  parseSnapshotFiles,
  reconcileChurn,
  resolveClaimPaths,
  zoneOfPath,
} from "../scripts/verify-viz.mjs";

const VIZ_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(VIZ_ROOT, "..");

// ---------------------------------------------------- snapshot parser (2) --
test("snapshot parser reads all five snapshot files", () => {
  const { payloads, unreadable } = parseSnapshotFiles(path.join(VIZ_ROOT, "public", "snapshots"));
  assert.deepEqual(unreadable, [], "no snapshot file may be missing or malformed");
  assert.deepEqual(Object.keys(payloads).sort(), ["commits", "graph", "stats", "tours", "tree"]);
  assert.ok(Array.isArray(payloads.tree.root), "tree.root must be a FileNode[]");
  assert.ok(Array.isArray(payloads.commits.commits), "commits.commits must be an array");
});

test("snapshot parser reports missing and invalid JSON without throwing", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qa-snap-"));
  try {
    fs.writeFileSync(path.join(dir, "tree.json"), "{not-json");
    fs.writeFileSync(path.join(dir, "commits.json"), "[]");
    const { payloads, unreadable } = parseSnapshotFiles(dir);
    assert.deepEqual(payloads, { commits: [] });
    assert.equal(unreadable.length, 4, "1 invalid + 3 missing = 4 unreadable");
    assert.ok(unreadable.some((s) => s.startsWith("tree.json (invalid JSON")), "invalid JSON named");
    assert.equal(unreadable.filter((s) => s.endsWith("(missing)")).length, 3);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// ----------------------------------------------------- path validation (2) --
test("path validation accepts repo paths and rejects URL/anchor/mailto", () => {
  assert.equal(looksLikeRepoPath("docs/program/tbs/tbs/TASK_INDEX.md"), true);
  assert.equal(looksLikeRepoPath("../REGISTRIES.md"), true);
  assert.equal(looksLikeRepoPath("README.md"), true);
  assert.equal(looksLikeRepoPath("https://example.com/a.md"), false);
  assert.equal(looksLikeRepoPath("#section"), false);
  assert.equal(looksLikeRepoPath("mailto:someone@example.com"), false);
  assert.equal(looksLikeRepoPath(""), false);
});

test("path validation strips in-page anchors before resolution", () => {
  assert.equal(normalizeClaimPath("docs/a.md#section"), "docs/a.md");
  assert.equal(normalizeClaimPath("  docs/a.md#one#two "), "docs/a.md");
  assert.equal(normalizeClaimPath("README.md"), "README.md");
  assert.equal(looksLikeRepoPath("docs/a.md#section"), true);
});

// -------------------------------------------------------- zone mapping (2) --
test("zone mapping routes all six canonical first segments", () => {
  assert.equal(zoneOfPath("docs/a.md"), "docs");
  assert.equal(zoneOfPath("prompts/viz/prompt.md"), "prompts");
  assert.equal(zoneOfPath("execution/EXECUTION_LEDGER.md"), "execution");
  assert.equal(zoneOfPath(".stremiium/skills/INDEX.md"), "stremiium");
  assert.equal(zoneOfPath("rea/README.md"), "rea");
  assert.equal(zoneOfPath("viz/app/page.tsx"), "other");
});

test("zone mapping is root-anchored and falls back to other", () => {
  assert.equal(zoneOfPath("docs/program/tbs/status.md"), "docs", "nested path keeps root zone");
  assert.equal(zoneOfPath(".git/config"), "other");
  assert.equal(zoneOfPath(""), "other");
  assert.equal(zoneOfPath("unknown/root.md"), "other");
});

// ------------------------------------------- markdown claim scanner (2) -----
test("markdown claim scanner extracts link and backtick paths and dedupes", () => {
  const text = "See [brief](docs/a.md) and `docs/b.md` plus [other](../c.md) and `docs/a.md`.";
  assert.deepEqual([...extractClaimPaths(text)].sort(), ["../c.md", "docs/a.md", "docs/b.md"]);
  assert.equal(extractClaimPaths("no paths here").size, 0);
});

test("markdown claim scanner resolves repo-relative paths and honours exceptions", () => {
  const claims = new Set([
    "viz/README.md",                            // repo-root relative — exists
    "prompts/viz/TASK-INDEX.md",                // repo-root relative — exists
    "docs/program/tbs/PROGRAM_BRIEF.md",        // documented exception — skipped
    "docs/does-not-exist.md",                   // broken — must be reported
    "https://example.com/x.md",                 // URL — skipped
  ]);
  const r = resolveClaimPaths(
    path.join(VIZ_ROOT, "README.md"), REPO_ROOT, VIZ_ROOT, claims
  );
  assert.equal(r.scanned, 3, "two URLs/exceptions skipped: URL + PROGRAM_BRIEF");
  assert.equal(r.broken.length, 1);
  assert.ok(r.broken[0].endsWith("docs/does-not-exist.md"), r.broken[0]);
});

// ------------------------------------------------- churn reconciliation (2) --
test("churn reconciliation accepts matching commit totals and positive churn", () => {
  const r = reconcileChurn(
    [{ sha: "a" }, { sha: "b" }],
    { totalCommits: 2, churnTop: [{ path: "x.md", commits: 3, insertions: 5, deletions: 1 }] }
  );
  assert.equal(r.ok, true);
  assert.deepEqual(r.reasons, []);
  assert.equal(r.commits, 2);
  assert.equal(r.totalCommits, 2);
  assert.equal(r.churnCount, 1);
});

test("churn reconciliation fails closed on count drift and zero-commit entries", () => {
  const drift = reconcileChurn([{ sha: "a" }], { totalCommits: 2, churnTop: [] });
  assert.equal(drift.ok, false);
  assert.ok(drift.reasons[0].includes("≠ stats.totalCommits 2"));

  const zero = reconcileChurn([{}], { totalCommits: 1, churnTop: [{ path: "x.md", commits: 0 }] });
  assert.equal(zero.ok, false);
  assert.ok(zero.reasons[0].includes("commits < 1"));

  assert.equal(reconcileChurn(null, {}).ok, false, "unavailable commits fail closed");
  assert.equal(reconcileChurn([], null).ok, false, "unavailable stats fail closed");
});
