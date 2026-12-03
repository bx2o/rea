# SpaceX-style RnD Specialist Roster — Playlist Research Programme

**Program:** `SC-REA-NEOBANK-5.0` · **Owner:** Sparkling Curious (`SC-MASTER-001`) · **Method:** single-focus iterative RnD (one specialist, one variable, one experiment, one result)

This roster implements the operating style requested: engineers specialise in **one thing at a time**, run many small research/test loops, and improve one dimension per pass. Each specialist accepts a work packet from `docs/research/playlists/<category>.json`, executes a bounded loop, and emits an UnConsolidated dossier plus a machine-readable evidence ledger.

## Operating law

1. **One focus per agent.** A specialist never investigates two variables in one iteration.
2. **One link, one record.** Every video link is an individual research object; no link is collapsed into a summary without its own evidence row.
3. **Full dossier, not summary.** Output is an UnConsolidated document: purpose · inputs · outputs · owner · evidence class · cross-reference · steps · findings · limitations · unknowns · strategic filter.
4. **Every claim graded.** `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with a citation. Thumbnails are `SEEN` artefacts; video-internal content is `UNKNOWN` until a transcript or frame is obtainable.
5. **Fail closed.** If a capability is absent (login-gated captions, no `yt-dlp`), record the boundary and the extraction step that would resolve it. Never fabricate transcript content.
6. **Iterate.** Each specialist runs a minimum of three passes: (a) enumerate, (b) classify/measure, (c) verify + improve one dimension. Further passes are logged as iteration N.
7. **AAA 9+ review.** A critic subagent scores each dossier on ≥9/10 across all dimensions and records zero Critical/High findings before the packet moves to `Done/`.

## Specialist roster (one focus each)

| ID | Specialism | Examines in each link | Output artefact |
|---|---|---|---|
| RND-01 | Link inventory engineer | id, URL, position, playlist membership | `01-link-inventory.md` + `links.jsonl` |
| RND-02 | Title semantics analyst | title tokens, claims, named entities, framing | `02-title-semantics.md` |
| RND-03 | Channel & provenance analyst | channel, channel URL, authority signals | `03-provenance.md` |
| RND-04 | Duration & pacing analyst | duration, durationSeconds, cohort distribution | `04-duration-pacing.md` |
| RND-05 | Thumbnail evidence engineer | thumbnail URL, downloaded image, visual motif | `05-thumbnail-evidence.md` + `thumbnails/` |
| RND-06 | Category taxonomist | category fit, sub-theme, overlap | `06-taxonomy.md` |
| RND-07 | Curriculum sequencer | lecture order, prerequisite chain, gaps | `07-sequence.md` |
| RND-08 | Reconstruction engineer | what can/cannot be reconstructed from metadata | `08-reconstruction.md` |
| RND-09 | Code/artifact hunter | code, repos, diagrams, graphs mentioned in titles/thumbnails | `09-artifact-hunt.md` |
| RND-10 | Security analyst | security-relevant claims, attack surfaces, safe handling | `10-security.md` |
| RND-11 | Infrastructure analyst | infra/tooling signals, deployment topics | `11-infrastructure.md` |
| RND-12 | Cost & resource analyst | effort, duration cost, series size | `12-cost.md` |
| RND-13 | Regulatory analyst | FSCA/FICA/POPIA/CARF relevance where finance/data touched | `13-regulatory.md` |
| RND-14 | Data-quality auditor | duplicates, missing fields, count mismatches | `14-data-quality.md` |
| RND-15 | Evidence registrar | ledger schema validity, class discipline | `15-evidence-ledger.json` |
| RND-16 | Skill-mining engineer | reusable techniques→new skill candidates | `16-skill-candidates.md` |
| RND-17 | Workflow-mining engineer | reusable sequences→new workflow candidates | `17-workflow-candidates.md` |
| RND-18 | Optimisation analyst | one measured improvement per iteration | `18-optimisation-log.md` |
| RND-19 | Contradiction registrar | conflicts between sources, never harmonised | `19-contradictions.md` |
| RND-20 | Critic / AAA reviewer | 10-dimension scorecard, zero Critical/High | `AAA-REVIEW.md` |

## Delegation pattern

```
Sparkling Curious
  └─ category captain (one of 10)
       ├─ RND-01…RND-08  (parallel, disjoint output files)
       ├─ RND-09…RND-19  (second wave, consumes wave-1 outputs)
       └─ RND-20 critic  (AAA gate; cannot edit artefacts)
```

Each subagent receives: role id · canonical file to read · category packet path · exact output paths · evidence rules · tools/skills allowed · the right to post `ASK` to main via the board. Main answers questions and arbitrates conflicts inside 24 h (R3).

## Iteration loop (per link, per specialist)

1. **LOAD** the packet row (one video).
2. **EXTRACT** the single focus field(s) from the harvested metadata/thumbnail.
3. **CLASSIFY** with an evidence class and citation.
4. **RECORD** one row in the dossier and one ledger entry.
5. **VERIFY** the row against the source packet (`SEEN` requires the field to exist there).
6. **IMPROVE** one dimension only (e.g. sharper taxonomy, corrected duration bucket).
7. **REPEAT** until every link in the assigned slice has a record.

**End of roster.**
