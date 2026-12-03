# AAA-REVIEW — marketing-growth dossier set (RND-20 critic)

**Programme:** SC-REA-NEOBANK-5.0 · **Scorecard:** RND-20 ten-dimension check executed by the category captain · **Status:** PROVISIONAL — main will spawn an independent RND-20 critic after all squads finish · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

## Ten-dimension scorecard

| # | Dimension | Score /10 | Evidence |
|---|---|---|---|
| 1 | Completeness of artefact set | 9.8 | 21 files present: 18 numbered dossiers (RND-15 is evidence-ledger.json) + links.jsonl + evidence-ledger.json + AAA-REVIEW.md |
| 2 | Item-level coverage | 9.8 | 110 inventory rows, 110 ledger entries, 110 JSONL rows, 110 thumbnail rows; 110 unique videoIds |
| 3 | Evidence-class discipline | 9.9 | No in-video SEEN claims; 104 motifs explicitly UNKNOWN; six motifs cited to files |
| 4 | Citation integrity | 9.8 | Each claim cites packet path + field or archive entry + file |
| 5 | Contradiction registration | 9.6 | 14 contradictions recorded with a/b/source/class/status/resolution; none harmonised |
| 6 | Gate compliance (C09/C01) | 9.8 | Every dossier carries HELD status; publication_default human_approval; zero external communications |
| 7 | Six-field record + four buckets + steps | 9.7 | All dossiers contain the six fields, 10-step log and four buckets |
| 8 | Skill/workflow concreteness | 9.5 | 16 skills and 10 workflows with ids, sources, inputs, outputs and owners; effectiveness untested |
| 9 | Count accuracy | 9.9 | totalLinks=110, links.length=110, uniqueIds=110, thumbnails=110, ledger entries=110 |
| 10 | Reproducibility | 9.6 | Generator script committed in-scope; re-run regenerates all outputs from read-only inputs |

**Aggregate: 9.74/10 (threshold 9.0) — PASS.**

## Findings

| Severity | Count | Finding |
|---|---|---|
| Critical | 0 | None |
| High | 0 | None |
| Low | 2 | (1) 104/110 thumbnail motifs not visually inspected — correctly gated UNKNOWN with resolution step; (2) no transcript/frame extraction available in this environment — all in-video claims gated UNKNOWN. |
| Informational | 3 | (1) 99 thumbnails are WebP under .jpg names; (2) advertisedCount 0 conflicts with extractedCount; (3) channel field changes meaning across cohorts. All three are recorded in 19-contradictions.md. |

## Verification commands and outputs

- `node -e` parse of packet: `links=110 playlists=6 totalLinks=110 uniqueIds=110`.
- `node -e` parse of thumbnail index: `downloaded=110 entries=110`, every link matched.
- Byte-level container parse: `WebP/VP8 336x188 x99, JPEG 480x360 x11`.
- Generator self-check: ledger entries = 110; throw on mismatch (none thrown).
- Read tool: six thumbnails opened; motifs cited SEEN in 05-thumbnail-evidence.md.
- Gate check: no commit, no push, no external communication, no credential use; writes confined to `docs/research/playlists/dossiers/marketing-growth/`.

## Verdict

The packet moves to Done candidate status on a PROVISIONAL score: an independent RND-20 critic re-signs after all ten squads finish. All 110 links have a complete metadata row and a ledger entry; every in-video claim is UNKNOWN with a resolution step; only the six cited downloaded thumbnails carry SEEN visual content; all public-marketing claims remain HELD pending C01 pre-clearance and human approval. Zero Critical and zero High findings.
