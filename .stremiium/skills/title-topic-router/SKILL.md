---
name: title-topic-router
description: Classify a harvested video title into a research sub-theme using a deterministic keyword rule, with the resulting theme graded INFERRED and always cited. Use for playlist corpus taxonomy.
---

# Title Topic Router

## Purpose
Assign a sub-theme to every link without pretending to know the video's content. The title is `SEEN`; the theme is `INFERRED` from the title text.

## Steps
1. Copy the title verbatim from the packet row (`SEEN`, cite `<packet>#<videoId>`).
2. Apply a deterministic keyword rule table (define the table in the dossier's generator file so the mapping is reproducible).
3. Emit `theme` and `ruleId`; grade both `INFERRED`.
4. If no rule matches, emit `Unclassified (title-only signal)` — never guess a theme.
5. Record the mapping in the item-level table and one ledger entry per link.
6. Re-run the generator after any rule change and compare hashes to prove determinism.

## Hard rules
- No transcript, code or diagram content is inferred from a title.
- A changed rule invalidates prior theme grades; re-run and re-cite.
- Cross-category overlaps are recorded as contradictions, not harmonised.
