---
name: series-ordinal-sequencer
description: Reconstruct prerequisite order, lecture numbering and gaps from titles and playlist index only, with every chain explicitly INFERRED. Use for academic/course playlist analysis.
---

# Series Ordinal Sequencer

## Purpose
Build a usable study sequence without claiming knowledge of video content.

## Steps
1. Copy each title and playlist `index` verbatim (`SEEN`).
2. Parse ordinals with a deterministic regex (`Lecture N`, `Chapter N`, `Part N`, `LN`); record the matched token.
3. Sort by parsed ordinal, then by playlist index as tie-break.
4. Report gaps (missing ordinals), duplicates (two entries with the same ordinal) and reversed playlists.
5. Emit a prerequisite chain table graded `INFERRED` — the ordering is derived from titles, not observed delivery.
6. Never fill a missing ordinal by guessing; emit `gap` with the expected position.

## Verified examples
- Stanford CS229: skips 15/17/19 → three gaps recorded.
- CS224N: two "Lecture 11" entries and mixed 2023/Spring-2024 titles → duplicates and drift recorded.
- Susskind physics playlist: reverse serial order detected from titles.
