# 19 — Contradiction Registrar (RND-19)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated. **Contradictions are recorded, never harmonised.**

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record every disagreement between sources, axes or authorities with both readings intact and a named resolution step. |
| Inputs | 01–18 dossiers; `evidence-ledger.json`; packet, thumbnail index, roster, SC board rulings `0176630b` and `14929875`. |
| Outputs | This register: 12 contradiction rows with status, owner and resolution step. |
| Owning council | C04 via `crd-research-ops` (queue owner); cross-council conflicts escalated to SC under R3; coordinators may intercept under R4. |
| Evidence class | SEEN (both source readings), INFERRED (scope/axis diagnosis), UNKNOWN (root cause). |
| Cross-reference | `01`, `03`, `05`, `07`, `08`, `12`, `13`, `14`, `16`, `18`; `AAA-REVIEW.md` gate table. |

## Process log (single focus: contradiction)

1. **DECLARE_FOCUS** — variable: one disagreement per row; no merging of related but distinct conflicts.
2. **LOAD_ITEM** — read one conflict candidate from a role dossier.
3. **EXTRACT** — copied both readings verbatim with citations.
4. **GRADE** — readings SEEN; axis/scope diagnosis INFERRED; root cause UNKNOWN.
5. **RECORD** — 12 rows below, each with status and resolution step.
6. **VERIFY** — no row selects a winner; where SC ruled, the ruling is recorded as metadata beside both readings.
7. **IMPROVE** — split the "127 vs 109" conflict into three axis-specific rows instead of one vague row.
8. **ITERATE** — 18 role passes; 12 contradictions retained.

## Evidence (Seen)

| ID | Axis | Reading A (citation) | Reading B (citation) | Status | Owner | Resolution step |
|---|---|---|---|---|---|---|
| CRD-LLME-01 | count / link rows vs unique videos | `totalLinks: 127`, `links.length: 127` (`llm-engineering.json#totalLinks`, `#links`) | `109` unique `videoId` values (`#links[].videoId`; `01`, `14`) | RECORDED — both true on their axes | C04 | Keep both counts labelled by axis in every consumer; never replace one with the other. |
| CRD-LLME-02 | count / index entries vs files | `thumbnail-index.json`: `total: 127`, `downloaded: 127` (`#entries`) | `109` unique JPEG files on disk (`05` stat; filenames `<videoId>.jpg`) | RECORDED — index axis is rows, directory axis is unique IDs | C04+C11 | Label thumbnail counts by axis; do not dedupe the index silently. |
| CRD-LLME-03 | harvest completeness | `advertisedCount: 0` on all 6 playlists (`#playlists[]`) | `extractedCount: 37/9/18/38/17/8` with non-empty `videos[]` (`#playlists[]`) | RECORDED — no winner chosen | C04 | Re-run `tools/stremiium-playlist-vault/scripts/extract-playlist.mjs` and capture the API field that populates `advertisedCount`. |
| CRD-LLME-04 | channel identity | `channel: "Stanford Online"` / `"NPTEL IIT Delhi"` with handles (`#links[].channel`, `#links[].channelUrl`) | 22 rows with `channel: "817K"`, `"15K"`, … and `channelUrl` absent (`#links[]`; `03`, `14`) | OPEN — both readings preserved | C04+C11 | Authenticated channel lookup by `videoId`; re-harvest storing handle rather than a numeric label. |
| CRD-LLME-05 | playlist ordering | Focused CME295 2026 playlist orders lectures 1→8 (`PLakGfbKCei80` indices 1–8; `07`) | Hub playlist places the same 8 lectures at indices 1,10,9,8,7,6,3,11 (`PLoROMvodv4rObv1FMizXqumgVVdzX4_05`; `07`) | OPEN — cross-playlist, R3 escalation if a canonical order is demanded | C15+C04 | Record both orders; if a canonical sequence is required, request SC arbitration rather than silently choosing. |
| CRD-LLME-06 | stated focus vs advertised topics | Packet `focus: "model architecture, training, inference, evaluation, agents, RAG"` (`#focus`) | No title contains `RAG`; the token appears only on inspected poster `nU2a2lm6vDE.jpg` (`02`, `05`, `06`) | RECORDED — title axis vs poster axis | C04+C15 | Enrich with captions/descriptions before judging coverage; keep INFERRED label on the poster-derived topic. |
| CRD-LLME-07 | lecture-label duplication | CS336 2025 lectures 7/8 titled `Parallelism 1` / `Parallelism 2` (`l1RJcDjzK8M`, `LHpr5ytssLo`) | CS336 2026 lectures 7/8 both titled `Parallelism` (`SzpOcwdIL0Y`, `6-cXp-aOmdg`) (`07`, `11`) | RECORDED — distinct editions | C04 | Diff the two editions in WF-LLME-06; do not rename either title. |
| CRD-LLME-08 | title spelling | `Q5baLehv5So` title contains `Tranformers` (`#links[].title`) | Analogous titles use `Transformers` (e.g. `114i2Kz-LZA`, `Ub3GoFaUcds`) (`02`) | RECORDED — typo preserved in all citations | C04 | Keep the byte-exact title; add a search alias in a future index, never edit the source string. |
| CRD-LLME-09 | ledger filename authority | Roster labels RND-15 output `15-evidence-ledger.json` (`RND-SPECIALIST-ROSTER.md` line 39) | Task and SC ruling name canonical `evidence-ledger.json` (board `0176630b`) | RULING RECORDED — no alias file emitted; both labels preserved here | C04+main | Reference canonical file; do not recreate the alias unless SC reverses the ruling. |
| CRD-LLME-10 | meaning of "thumbnail SEEN" | File existence is SEEN for 127 rows (index + stat; `05`) | Image content opened for only 9 unique IDs (13 link rows); 114 rows have UNKNOWN motif (`05`, ledger `-MOTIF`) | RECORDED — grading rule separates the senses | C04 | Require file citation for existence and image-read citation for motif; never infer motif from title. |
| CRD-LLME-11 | watch-time total | 583,298 s on the link-row axis (`04`, `12`) | 470,123 s on the unique-video axis (`04`, `12`) | RECORDED — both correct by axis | C11 | Label every total with its axis; the 113,175 s delta is cross-listing, not an error. |
| CRD-LLME-12 | lecture-label duplication (scaling) | CS336 2025 lectures 9/11 titled `Scaling laws 1` / `Scaling laws 2` (`6Q-ESEmDf4Q`, `OSYuUqGBQxw`) | CS336 2026 lectures 9/11 both titled `Scaling Laws` (`Q15rhEWZPQ4`, `vTfEyOyzV9E`) (`07`, `11`) | RECORDED — distinct editions; case variants preserved | C04 | Diff in WF-LLME-06; keep both strings byte-exact in the ledger. |

## Recovered Graph (Synthesised)

- `INFERRED`: five conflicts (01, 02, 10, 11 and part of 03) are *axis artifacts* — both readings are correct once the counting axis is named.
- `INFERRED`: four conflicts (04, 05, 06, 09) require external authority (channel lookup, SC arbitration, enriched metadata or SC ruling) and cannot be closed inside this packet.
- `INFERRED`: three conflicts (07, 08, 12) are source-string facts to preserve across editions, not defects to fix.
- `INFERRED`: none of the 12 rows was harmonised; each retains both citations.

## Limitations

- No external source was consulted to adjudicate which reading is "right"; that is deliberate under the operating law.
- Root causes for CRD-03/04 remain UNKNOWN because harvester logs are out of scope.
- The SC ruling on CRD-09 is governance metadata, not a claim that the roster text was wrong.

## Unknowns

- Which playlist order is canonical for CME295 2026 — `UNKNOWN`. Resolution step: SC arbitration under R3 if required.
- True channel identity for 22 rows — `UNKNOWN`. Resolution step: authenticated lookup.
- Whether `advertisedCount=0` reflects an API change or a harvester bug — `UNKNOWN`. Resolution step: inspect harvester code and logs.

## Strategic filter

- **ADOPT** — the 12-row register as the input queue for `crd-research-ops`.
- **ADAPT** — axis-artifact conflicts into labeling rules in every dossier table header.
- **AVOID** — silently correcting the `Tranformers` typo, renaming duplicate lecture labels, or deduping the thumbnail index.
- **BEAT** — add automated axis assertions so CRD-01/02/11 are detected at generation time rather than review time.

## Closing report

- **Done:** 12 contradictions recorded with two citations, status, owner and resolution step; zero harmonisations.
- **Evidence classes:** SEEN (both readings), INFERRED (diagnosis), UNKNOWN (root causes).
- **Files touched:** this dossier only.
- **Not done and why:** no external lookup, no arbitration decision, no source edits.
- **Open gates:** R3 arbitration gate for CRD-05; authenticated-channel gate for CRD-04; enrichment gate for CRD-06.
- **Next action:** RND-20 verifies that no contradiction was silently resolved elsewhere; main queues this register to `crd-research-ops`.
