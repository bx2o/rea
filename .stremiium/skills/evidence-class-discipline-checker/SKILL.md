---
name: evidence-class-discipline-checker
description: Machine-check an evidence ledger so in-video claims are never SEEN, UNKNOWN always has a resolution step, SEEN always has a citation, and limitations stay distinct from unknowns. Use before any AAA review.
---

# Evidence-Class Discipline Checker

## Purpose
Fail closed on confidence laundering in large harvested corpora.

## Checks (all must pass)
1. `evidence_class ∈ {SEEN, INFERRED, LIMITATION, UNKNOWN}` on every entry.
2. `SEEN` requires a non-empty `source` and `citation`.
3. `INFERRED` requires a named derivation from SEEN items.
4. `UNKNOWN` requires a non-empty `resolution_step`.
5. `LIMITATION` requires `boundary` and `workaround`; it must not be demoted to UNKNOWN.
6. No claim about in-video speech/code/contracts/diagrams/frames is `SEEN` when captions/frames were not extracted.
7. Visual observation from a cited image may be `SEEN`; the classification label built on it stays `INFERRED`.
8. Every harvested link has at least one item-level entry.

## Command pattern
`node <dossier>/verify*.js` or a purpose-built `node -e` assertion over `evidence-ledger.json`; record the exact count of passed checks and any failures with path and entry id.

## Output
A short assertion report: total entries, class distribution, failures list, and whether the AAA gate may proceed.
