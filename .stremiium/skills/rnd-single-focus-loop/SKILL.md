---
name: rnd-single-focus-loop
description: Run a SpaceX-style RnD loop where one specialist studies one variable at a time, records every iteration, and improves exactly one dimension per pass. Use for playlist research, reverse engineering, code optimisation and infrastructure tuning.
---

# RnD Single-Focus Loop

## Purpose
Prevent broad, shallow "analysis" by forcing one variable, one experiment, one evidence row and one improvement per iteration. Thousands of small loops produce complete coverage without speculative leaps.

## When to use
- A large corpus must be processed link-by-link or artefact-by-artefact.
- A specialist must not blur multiple hypotheses in one pass.
- Optimisation must be attributable to a single change.

## Steps
1. **DECLARE_FOCUS** — write the one variable under study and the one dimension to improve.
2. **LOAD_ITEM** — load exactly one work item (one video, one function, one config).
3. **EXTRACT** — capture only the focus field(s). Cite the source path and field name.
4. **GRADE** — assign `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN`. If the source lacks the field, it is `UNKNOWN` with a named resolution step.
5. **RECORD** — append one row to the dossier and one entry to `evidence-ledger.json`.
6. **VERIFY** — re-read the source and confirm the row matches. Mismatches are contradictions, not silent corrections.
7. **IMPROVE** — change exactly one dimension. Record before/after.
8. **ITERATE** — repeat from step 2 for the next item; increment the iteration counter.

## Hard rules
- No summary replaces an item-level row.
- No transcript or code content is inferred from a title or thumbnail.
- No capability is assumed available; verify with a command and cite the output.
- A loop may not self-grant authority or skip an evidence gate.

## Output contract
`01-…md` … `19-…md` dossier set + `evidence-ledger.json` + `AAA-REVIEW.md`.

## Evidence
Derived from the Stremiium evidence protocol (`uc-05-evidence/evidence-protocol-unconsolidated.md`) and the RnD roster (`docs/research/playlists/RND-SPECIALIST-ROSTER.md`).
