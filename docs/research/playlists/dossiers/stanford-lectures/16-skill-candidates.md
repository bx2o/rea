# RND-16 — Skill candidates

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-16 — skill-mining engineer (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Mine reusable academic-research capabilities from the techniques that made this dossier set auditable. |
| Inputs | all 19 dossiers and the generator/verifier scripts |
| Outputs | 16-skill-candidates.md (223 rows + 8 candidates) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | INFERRED for reusability claims |
| Cross-reference | 17-workflow-candidates.md · .stremiium/skills/ · 18-optimisation-log.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: reusable techniques → new skill candidates.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Candidate skills

| ID | Candidate skill | Reusable technique | Evidence anchor |
|---|---|---|---|
| SK-ACAD-01 | series-ordinal-sequencer | parse lecture ordinals and gaps from titles only | 07-sequence.md |
| SK-ACAD-02 | duration-format-normaliser | reconcile MM:SS and H:MM:SS against integer seconds | 04-duration-pacing.md |
| SK-ACAD-03 | thumbnail-motif-sampler | disclosed sample of direct image reads with cited motifs | 05-thumbnail-evidence.md |
| SK-ACAD-04 | metadata-only-provenance-grader | grade authority signals without claiming verified identity | 03-provenance.md |
| SK-ACAD-05 | contradiction-preserving-cataloguer | record conflicts without harmonising source fields | 19-contradictions.md |
| SK-ACAD-06 | tool-token-miner | extract literal tooling tokens from titles and group by series | 09-artifact-hunt.md, 11-infrastructure.md |
| SK-ACAD-07 | capability-boundary-recorder | verify tool absence by command and name the resolution step | 08-reconstruction.md |
| SK-ACAD-08 | topic-overlap-detector | surface repeated topic strings across distinct videoIds | 06-taxonomy.md |

## Item-level exercise map (all 223 links)

| # | videoId | core candidates | sequence branch | tool branch | Class | Citation |
|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I |
| 002 | nBor4jfWetQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ |
| 003 | HnliVHU2g9U | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U |
| 004 | KVKvde-_MYc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc |
| 005 | fyc0Jzr74y4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4 |
| 006 | Ba6Fn1-Jsfw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw |
| 007 | J7ruSOIzhrE | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE |
| 008 | LWMzyfvuehA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA |
| 009 | DGfCRXuNA2w | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w |
| 010 | N9L32bFieEY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY |
| 011 | 35X6zlhoCy4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4 |
| 012 | TO0CqzqiArM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM |
| 013 | UVX7SYGCKkA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA |
| 014 | tfVgHsKpRC8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8 |
| 015 | I0tj4Y7xaOQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ |
| 016 | dnF463_Ar9I | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I |
| 017 | S8d-7v3f5MQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ |
| 018 | NxH0Y78xcF4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4 |
| 019 | 5vfIT5LOkR0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0 |
| 020 | cd3pRpEtjLs | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs |
| 021 | 8j4wpU98Q74 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-04 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74 |
| 022 | Uv0AIRr3ptg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-04 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg |
| 023 | b80by3Xk_A8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-04 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8 |
| 024 | yaLEGZuIIgE | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE |
| 025 | ypZJaTqrNdk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk |
| 026 | Mbe5ICIUw5Q | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q |
| 027 | 89NND-Ca0yY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY |
| 028 | fPESauMaJYA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA |
| 029 | 4Iu4KPVbnAY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY |
| 030 | 2ZtF1j3n6XE | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE |
| 031 | 34Hk2v2kwg4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4 |
| 032 | lOMNskWVeD8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8 |
| 033 | SMOD_GiRzb8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8 |
| 034 | 9CKRoKFdS5Y | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y |
| 035 | ec2rCf4iIqU | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU |
| 036 | Dk7Kqqehzjk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk |
| 037 | 4d9V6Sxa6gU | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU |
| 038 | Q7V13XriJEc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc |
| 039 | x9Mbqu06OVo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo |
| 040 | 3orP3u2-jcg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg |
| 041 | 071zJXhvNfM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM |
| 042 | lPx5PF1ttkc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc |
| 043 | 5u5I5jvWR5k | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k |
| 044 | pyX8kQ-JzHI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI |
| 045 | h96SW0PfQcg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg |
| 046 | 3YARPNZrcIY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY |
| 047 | FZDy_Dccv4s | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s |
| 048 | ZpRpI0D7P7Y | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y |
| 049 | 14Yhzbn96Bc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc |
| 050 | 0mcxUD53rrM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM |
| 051 | gUUbl444r74 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74 |
| 052 | NhNBW8a8-lI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI |
| 053 | JzhlfbWBuQ8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8 |
| 054 | KokditqpAJg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg |
| 055 | epzh76hNl8I | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I |
| 056 | oWe9brUwO0Q | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q |
| 057 | LBFBQr_xKEM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM |
| 058 | tKbzlOU_ETk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk |
| 059 | ktcMKnNHTt4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4 |
| 060 | tiXP6dND6SY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY |
| 061 | 7vzKUoBfWUY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY |
| 062 | JIuU3xnOx7g | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g |
| 063 | 0Eeuqh9QfNI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI |
| 064 | VtBRKw1Ab7E | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E |
| 065 | CaTF4QZ94Fk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk |
| 066 | 5vfo512fvlE | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE |
| 067 | XlLsTaJn9AQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ |
| 068 | xXBx8_19nyw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw |
| 069 | F3viANPhfD0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0 |
| 070 | C1erB9p5414 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414 |
| 071 | qg-95d6OJJM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM |
| 072 | 3ZEYa7SRRsU | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU |
| 073 | 3mfNey1Z53k | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k |
| 074 | hmoLr5hHPN8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8 |
| 075 | niHEq9i3B-4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4 |
| 076 | YTGvPL2qbFI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI |
| 077 | LLzRyBX1wF0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0 |
| 078 | 6gRhmeTjadw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw |
| 079 | Jm0sT3t-rb0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0 |
| 080 | BAurgxtOdxY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY |
| 081 | AbrSKDvRTro | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro |
| 082 | z4xwBcdk-5Q | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q |
| 083 | BjUJra50bcY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY |
| 084 | vvCeOncgSoA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA |
| 085 | mIx_3veuTok | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok |
| 086 | t2drgkIuJGU | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU |
| 087 | R3rcfXSqsZM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM |
| 088 | sGyXdCb0l50 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50 |
| 089 | maqbS8sSxYA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA |
| 090 | hbmf0bB38h0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0 |
| 091 | s8UrYIZhm60 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60 |
| 092 | hR7fWF_qBZI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI |
| 093 | ttMI0dmmkrE | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE |
| 094 | WtPtxz3ef8U | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U |
| 095 | Pm5ROyoaMZA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA |
| 096 | xOzVmC-4gpw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw |
| 097 | AC3TMizGpB8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8 |
| 098 | XG02Yw7u2mc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc |
| 099 | VCRG1uzc9xg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg |
| 100 | 6vdXlwDRRR8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8 |
| 101 | fVqYlSNqSQk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk |
| 102 | 32wIKaLkvc4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4 |
| 103 | ERjkSbdn6-4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4 |
| 104 | rYQTAJ50A44 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44 |
| 105 | KdBrQMkkDz8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8 |
| 106 | H3D5HGZIP4s | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s |
| 107 | di8egIk4cWY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY |
| 108 | KATSfJjZGVQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ |
| 109 | 9R57sdG61tA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA |
| 110 | H1Zbp6__uNw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw |
| 111 | UeVm6U3tMFM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM |
| 112 | SmmGDn8OnTA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA |
| 113 | jny9W7NtlK4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4 |
| 114 | uEZWml2XYeo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo |
| 115 | DaDeF21kmMo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo |
| 116 | cU7bj4dNMwY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY |
| 117 | 830_4EVNu5M | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M |
| 118 | ViKa9xZoMfo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo |
| 119 | YeS_eRfKSpU | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU |
| 120 | 2eFvVzNF24g | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g |
| 121 | oT7bTr5YEO4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4 |
| 122 | UgPBUJRrYz8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8 |
| 123 | eA8X8IU_fWY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY |
| 124 | TshXa3lGqQ8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8 |
| 125 | wUySvFEwmj8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8 |
| 126 | e22G9U7OlOc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc |
| 127 | Xt09jVssi7k | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k |
| 128 | D7yXoNAg3J8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8 |
| 129 | q-QaaKCvDUs | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs |
| 130 | Igl8hE3Eac0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0 |
| 131 | yy989li6xgY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY |
| 132 | DIEDkY2Y49s | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s |
| 133 | n88Qe-aAAYE | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE |
| 134 | 3g6RtyGjX3o | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o |
| 135 | 5rytN74EOi0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0 |
| 136 | 7cKvhkFhXDk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk |
| 137 | fw4K3sgza04 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04 |
| 138 | qzGY-BrCUgA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA |
| 139 | QD8SEcoFyAw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw |
| 140 | 25haxRuZQUk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk |
| 141 | -BleG7PBwEA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA |
| 142 | gCyImLu0HSI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI |
| 143 | CdgDLaxe2Q4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4 |
| 144 | -I7PjKyCnI0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0 |
| 145 | qllX-dkGfYI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI |
| 146 | V8XBsPIPKDg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg |
| 147 | s43SMaZHa50 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50 |
| 148 | Tsav_xnegTk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk |
| 149 | L1_3Xp3rT3c | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c |
| 150 | NZ-ElsvYKyo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo |
| 151 | dmS5J6xM5s0 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0 |
| 152 | i1s5eOJ3V6k | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k |
| 153 | SkEvsxg5Tu4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4 |
| 154 | EJrgKI8aXgQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ |
| 155 | 5p4PvLUHH88 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88 |
| 156 | kL0Bnf7RMUQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ |
| 157 | ieHX2bGTMQg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg |
| 158 | jnItLp3NR5I | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I |
| 159 | iJfw6lDlTuA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA |
| 160 | a6ANMKRBjA8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8 |
| 161 | -GO3SL5n30k | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k |
| 162 | tRWBoossG0Y | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y |
| 163 | sgQafF7tLSo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo |
| 164 | 1cLZsUEzUDs | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs |
| 165 | QuW24mTDB8s | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s |
| 166 | x0m2sQuAr34 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34 |
| 167 | fTRKMAj5q_4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4 |
| 168 | dYtyslPtK8Y | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y |
| 169 | 8mi0PoPvLvs | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs |
| 170 | 7O1NhGP07Xo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo |
| 171 | LKYs_xwWKY4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4 |
| 172 | ATxq2IEekk4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4 |
| 173 | A7PZftS7uOA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA |
| 174 | D36VXLx0hOc | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc |
| 175 | l6vR825BR3c | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c |
| 176 | 7G4C7scQX3A | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A |
| 177 | 7a1hon7NJ1M | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M |
| 178 | DQUJpT_iz8U | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U |
| 179 | JqNg819PiZY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-04 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY |
| 180 | JuoVZkPBiKk | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk |
| 181 | kuYAsz7zspQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ |
| 182 | lVynu4bo1rY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY |
| 183 | cKSwj_qZ8Jg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg |
| 184 | izZba4UA7iY | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY |
| 185 | xnDHaNUvHBg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg |
| 186 | SzpOcwdIL0Y | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y |
| 187 | 6-cXp-aOmdg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg |
| 188 | Q15rhEWZPQ4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4 |
| 189 | EfM546A79aM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM |
| 190 | vTfEyOyzV9E | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E |
| 191 | JpAxdTWQJxM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM |
| 192 | -qm0ln33G24 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24 |
| 193 | 5sxHosTLPF8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8 |
| 194 | 2oH6PWPrYFo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo |
| 195 | dIFAi87Ws4E | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E |
| 196 | 26FtD08ZpOU | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU |
| 197 | 9EEm4iMAF5s | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-04 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s |
| 198 | DATnpGoGhM8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8 |
| 199 | cmNIMjPYdgM | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM |
| 200 | uJF_gL3jhxI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI |
| 201 | 8gVi4Rk21Eg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg |
| 202 | zRdE8A4UZes | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes |
| 203 | llnEgyyuYkQ | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ |
| 204 | fRM41w9jzQo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo |
| 205 | ne2ngVAoMG8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8 |
| 206 | bSmIGBCoffA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA |
| 207 | sUS-eTa0l6s | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s |
| 208 | dqUMCzWjZSI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI |
| 209 | _kREM2UAiJ8 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8 |
| 210 | lNTajqxxOn4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4 |
| 211 | pwQ0l4hFCVI | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI |
| 212 | hHC-SF3utxg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg |
| 213 | xveNBYVTrqw | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw |
| 214 | J7CossjMvEg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | no tool token | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg |
| 215 | Ub3GoFaUcds | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds |
| 216 | yT84Y5zCnaA | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA |
| 217 | Q5baLehv5So | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So |
| 218 | VlA_jt_3Qc4 | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4 |
| 219 | PmW_TMQ3l0I | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I |
| 220 | k5Fh-UgTuCo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo |
| 221 | h-7S6HNq0Vg | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg |
| 222 | 8fNP4N46RRo | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo |
| 223 | Q86qzJ1K1Ss | SK-ACAD-01; SK-ACAD-02; SK-ACAD-03 | SK-ACAD-01 exercised | SK-ACAD-06 exercised | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss |

## Four evidentiary buckets

### Evidence (Seen)

- Eight candidate skills are extracted from operations actually performed in this packet.
- Each candidate names the dossier where the operation was executed.

### Recovered Graph (Synthesised; INFERRED)

- Candidates are proposed, not installed; installation would require a separate authorised change outside this write scope.
- Reuse across categories is INFERRED from the generic shape of the operations.

### Limitations

- No candidate has been tested on another category in this session.
- No skill registry was modified.

### Unknowns

- Cross-category transferability: UNKNOWN. Resolution step: run one pilot per candidate on a different playlist category and score the result.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Package the sequencer and normaliser first | ADOPT | Both are deterministic and already exercised on 223 links. |
| Package the thumbnail sampler | ADAPT | Requires a visual-read capable environment. |
| Package provenance grader without verification | ADAPT | Must retain LIMITATION class. |
| Auto-install candidates into .stremiium/skills/ | AVOID | Outside write scope and not authorised here. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Technique inventory | implicit methods | 8 named candidates | dossier cross-read |
| 2 | Evidence anchors | no anchors | one anchor per candidate | dossier mapping |
| 3 | Scope discipline | candidate + install | candidate only | write-scope check |

## Closing report

- **Done:** Eight reusable skill candidates proposed with item-level exercise map.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No skill file created outside the dossier scope.
- **Open gates:** No gate: proposal only, no capability execution.
- **Next action:** Pilot SK-ACAD-01 and SK-ACAD-02 on another category before installation.

