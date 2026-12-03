# RND-19 — Contradiction register

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-19 — contradiction registrar (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Preserve disagreements between sources and queue them for arbitration; never silently harmonise a field. |
| Inputs | packet fields, playlist titles, parsed ordinals and cross-dossier findings |
| Outputs | 19-contradictions.md (223 rows + 12 conflicts) |
| Owning council | REA ResearchOps / crd-research-ops (arbitration owner SC-MASTER-001) |
| Evidence class | SEEN/LIMITATION/INFERRED per conflict; all statuses QUEUED |
| Cross-reference | 14-data-quality.md · 07-sequence.md · AGENTS.md#conflicts |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: conflicts between sources, never harmonised.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Registered contradictions

| ID | Conflict | Evidence on both sides | Citation | Class | Status | Handling |
|---|---|---|---|---|---|---|
| CRD-SL-001 | channel field name vs values | RND-SPECIALIST-ROSTER.md defines "channel"; packet channel values include 339K, 112K views and Stanford | docs/research/playlists/stanford-lectures.json#channel + RND-SPECIALIST-ROSTER.md#RND-03 | LIMITATION | QUEUED to crd-research-ops | never harmonised |
| CRD-SL-002 | advertisedCount vs extractedCount | all 6 playlists advertise 0 while extractedCount sums to 223 | docs/research/playlists/stanford-lectures.json#playlists[].advertisedCount,.extractedCount | SEEN | QUEUED to crd-research-ops | both values retained |
| CRD-SL-003 | CS224N year mix | playlist titled Spring 2024 contains 2023-titled lectures (indices 8,9,10,19,20,21,22,23) | docs/research/playlists/stanford-lectures.json#PL1.title,.videos[].title | SEEN | QUEUED to crd-research-ops | no year normalisation |
| CRD-SL-004 | CS224N duplicate Lecture 11 | N9L32bFieEY is 2023 Lecture 11 Natural Language Generation; TO0CqzqiArM is Spring 2024 Lecture 11 Benchmarking | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY,.TO0CqzqiArM | SEEN | QUEUED to crd-research-ops | both ordinals retained |
| CRD-SL-005 | CS224N position vs ordinal | index 10 holds Lecture 11 while index 11 holds Lecture 10 | docs/research/playlists/stanford-lectures.json#PL1.index,.title | SEEN | QUEUED to crd-research-ops | packet order preserved; INFERRED chain uses ordinal |
| CRD-SL-006 | CS229 gaps and repeated topic | ordinals 15,17,19 absent; "GMM (EM), PCA" appears at 10, 18 and 20 | docs/research/playlists/stanford-lectures.json#PL5.videos[].title | SEEN | QUEUED to crd-research-ops | three distinct videoIds retained |
| CRD-SL-007 | CS336 repeated topic names | "Parallelism" at lectures 7 and 8; "Scaling Laws" at 9 and 11 | docs/research/playlists/stanford-lectures.json#PL4.videos[].title | SEEN | QUEUED to crd-research-ops | no merge |
| CRD-SL-008 | Quantum Entanglements parts | Part 1 and Part 3 present; Part 2 absent from the playlist | docs/research/playlists/stanford-lectures.json#PL3.videos[].title | LIMITATION | QUEUED to crd-research-ops | gap recorded, not filled |
| CRD-SL-009 | Special Relativity series label switch | lectures 1-8 titled "Modern Physics: Special Relativity"; lectures 9-10 titled "Special Relativity" | docs/research/playlists/stanford-lectures.json#PL3.videos[].title | SEEN | QUEUED to crd-research-ops | two labels retained |
| CRD-SL-010 | Duration format | 8 rows use MM:SS while 215 use H:MM:SS; naive parsers disagree with durationSeconds | docs/research/playlists/stanford-lectures.json#videos[].duration | SEEN | QUEUED to crd-research-ops | raw strings retained |
| CRD-SL-011 | Playlist order claim | playlist title says "All Stanford physics lectures in order" but contains multiple concatenated series with title-derived order only | docs/research/playlists/stanford-lectures.json#PL3.title + 07-sequence.md | INFERRED | QUEUED to crd-research-ops | order reconstructed, not asserted as verified |
| CRD-SL-012 | Authority token inconsistency | channel values include Stanford Online, Stanford and view-count tokens across playlists | docs/research/playlists/stanford-lectures.json#playlists[].videos[].channel | SEEN | QUEUED to crd-research-ops | no single identity synthesised |
| CRD-SL-013 | Thumbnail filename vs payload | index paths end in .jpg but magic-byte read shows RIFF/WEBP payload in 223/223 files | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#entries[].file + magic-byte read | SEEN | QUEUED to crd-research-ops | extension and actual payload both recorded |

## Item-level contradiction map (all 223 links)

| # | videoId | specific conflict IDs | channel conflict | count conflict | Handling | Citation |
|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I |
| 002 | nBor4jfWetQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ |
| 003 | HnliVHU2g9U | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U |
| 004 | KVKvde-_MYc | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc |
| 005 | fyc0Jzr74y4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4 |
| 006 | Ba6Fn1-Jsfw | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw |
| 007 | J7ruSOIzhrE | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE |
| 008 | LWMzyfvuehA | CRD-SL-003; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA |
| 009 | DGfCRXuNA2w | CRD-SL-003; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w |
| 010 | N9L32bFieEY | CRD-SL-004,CRD-SL-005; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY |
| 011 | 35X6zlhoCy4 | CRD-SL-005; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4 |
| 012 | TO0CqzqiArM | CRD-SL-004,CRD-SL-005; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM |
| 013 | UVX7SYGCKkA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA |
| 014 | tfVgHsKpRC8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8 |
| 015 | I0tj4Y7xaOQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ |
| 016 | dnF463_Ar9I | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I |
| 017 | S8d-7v3f5MQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ |
| 018 | NxH0Y78xcF4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4 |
| 019 | 5vfIT5LOkR0 | CRD-SL-003; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0 |
| 020 | cd3pRpEtjLs | CRD-SL-003; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs |
| 021 | 8j4wpU98Q74 | CRD-SL-003; CRD-SL-010; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74 |
| 022 | Uv0AIRr3ptg | CRD-SL-003; CRD-SL-010; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg |
| 023 | b80by3Xk_A8 | CRD-SL-003; CRD-SL-010; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8 |
| 024 | yaLEGZuIIgE | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE |
| 025 | ypZJaTqrNdk | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk |
| 026 | Mbe5ICIUw5Q | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q |
| 027 | 89NND-Ca0yY | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY |
| 028 | fPESauMaJYA | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA |
| 029 | 4Iu4KPVbnAY | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY |
| 030 | 2ZtF1j3n6XE | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE |
| 031 | 34Hk2v2kwg4 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4 |
| 032 | lOMNskWVeD8 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8 |
| 033 | SMOD_GiRzb8 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8 |
| 034 | 9CKRoKFdS5Y | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y |
| 035 | ec2rCf4iIqU | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU |
| 036 | Dk7Kqqehzjk | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk |
| 037 | 4d9V6Sxa6gU | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU |
| 038 | Q7V13XriJEc | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc |
| 039 | x9Mbqu06OVo | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo |
| 040 | 3orP3u2-jcg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg |
| 041 | 071zJXhvNfM | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM |
| 042 | lPx5PF1ttkc | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc |
| 043 | 5u5I5jvWR5k | CRD-SL-010; CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k |
| 044 | pyX8kQ-JzHI | CRD-SL-010; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI |
| 045 | h96SW0PfQcg | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg |
| 046 | 3YARPNZrcIY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY |
| 047 | FZDy_Dccv4s | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s |
| 048 | ZpRpI0D7P7Y | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y |
| 049 | 14Yhzbn96Bc | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc |
| 050 | 0mcxUD53rrM | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM |
| 051 | gUUbl444r74 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74 |
| 052 | NhNBW8a8-lI | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI |
| 053 | JzhlfbWBuQ8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8 |
| 054 | KokditqpAJg | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg |
| 055 | epzh76hNl8I | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I |
| 056 | oWe9brUwO0Q | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q |
| 057 | LBFBQr_xKEM | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM |
| 058 | tKbzlOU_ETk | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk |
| 059 | ktcMKnNHTt4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4 |
| 060 | tiXP6dND6SY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY |
| 061 | 7vzKUoBfWUY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY |
| 062 | JIuU3xnOx7g | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g |
| 063 | 0Eeuqh9QfNI | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI |
| 064 | VtBRKw1Ab7E | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E |
| 065 | CaTF4QZ94Fk | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk |
| 066 | 5vfo512fvlE | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE |
| 067 | XlLsTaJn9AQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ |
| 068 | xXBx8_19nyw | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw |
| 069 | F3viANPhfD0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0 |
| 070 | C1erB9p5414 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414 |
| 071 | qg-95d6OJJM | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM |
| 072 | 3ZEYa7SRRsU | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU |
| 073 | 3mfNey1Z53k | CRD-SL-008; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k |
| 074 | hmoLr5hHPN8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8 |
| 075 | niHEq9i3B-4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4 |
| 076 | YTGvPL2qbFI | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI |
| 077 | LLzRyBX1wF0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0 |
| 078 | 6gRhmeTjadw | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw |
| 079 | Jm0sT3t-rb0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0 |
| 080 | BAurgxtOdxY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY |
| 081 | AbrSKDvRTro | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro |
| 082 | z4xwBcdk-5Q | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q |
| 083 | BjUJra50bcY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY |
| 084 | vvCeOncgSoA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA |
| 085 | mIx_3veuTok | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok |
| 086 | t2drgkIuJGU | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU |
| 087 | R3rcfXSqsZM | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM |
| 088 | sGyXdCb0l50 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50 |
| 089 | maqbS8sSxYA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA |
| 090 | hbmf0bB38h0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0 |
| 091 | s8UrYIZhm60 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60 |
| 092 | hR7fWF_qBZI | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI |
| 093 | ttMI0dmmkrE | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE |
| 094 | WtPtxz3ef8U | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U |
| 095 | Pm5ROyoaMZA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA |
| 096 | xOzVmC-4gpw | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw |
| 097 | AC3TMizGpB8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8 |
| 098 | XG02Yw7u2mc | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc |
| 099 | VCRG1uzc9xg | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg |
| 100 | 6vdXlwDRRR8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8 |
| 101 | fVqYlSNqSQk | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk |
| 102 | 32wIKaLkvc4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4 |
| 103 | ERjkSbdn6-4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4 |
| 104 | rYQTAJ50A44 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44 |
| 105 | KdBrQMkkDz8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8 |
| 106 | H3D5HGZIP4s | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s |
| 107 | di8egIk4cWY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY |
| 108 | KATSfJjZGVQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ |
| 109 | 9R57sdG61tA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA |
| 110 | H1Zbp6__uNw | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw |
| 111 | UeVm6U3tMFM | CRD-SL-010; CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM |
| 112 | SmmGDn8OnTA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA |
| 113 | jny9W7NtlK4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4 |
| 114 | uEZWml2XYeo | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo |
| 115 | DaDeF21kmMo | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo |
| 116 | cU7bj4dNMwY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY |
| 117 | 830_4EVNu5M | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M |
| 118 | ViKa9xZoMfo | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo |
| 119 | YeS_eRfKSpU | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU |
| 120 | 2eFvVzNF24g | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g |
| 121 | oT7bTr5YEO4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4 |
| 122 | UgPBUJRrYz8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8 |
| 123 | eA8X8IU_fWY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY |
| 124 | TshXa3lGqQ8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8 |
| 125 | wUySvFEwmj8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8 |
| 126 | e22G9U7OlOc | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc |
| 127 | Xt09jVssi7k | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k |
| 128 | D7yXoNAg3J8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8 |
| 129 | q-QaaKCvDUs | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs |
| 130 | Igl8hE3Eac0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0 |
| 131 | yy989li6xgY | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY |
| 132 | DIEDkY2Y49s | CRD-SL-010; CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s |
| 133 | n88Qe-aAAYE | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE |
| 134 | 3g6RtyGjX3o | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o |
| 135 | 5rytN74EOi0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0 |
| 136 | 7cKvhkFhXDk | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk |
| 137 | fw4K3sgza04 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04 |
| 138 | qzGY-BrCUgA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA |
| 139 | QD8SEcoFyAw | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw |
| 140 | 25haxRuZQUk | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk |
| 141 | -BleG7PBwEA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA |
| 142 | gCyImLu0HSI | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI |
| 143 | CdgDLaxe2Q4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4 |
| 144 | -I7PjKyCnI0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0 |
| 145 | qllX-dkGfYI | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI |
| 146 | V8XBsPIPKDg | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg |
| 147 | s43SMaZHa50 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50 |
| 148 | Tsav_xnegTk | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk |
| 149 | L1_3Xp3rT3c | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c |
| 150 | NZ-ElsvYKyo | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo |
| 151 | dmS5J6xM5s0 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0 |
| 152 | i1s5eOJ3V6k | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k |
| 153 | SkEvsxg5Tu4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4 |
| 154 | EJrgKI8aXgQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ |
| 155 | 5p4PvLUHH88 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88 |
| 156 | kL0Bnf7RMUQ | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ |
| 157 | ieHX2bGTMQg | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg |
| 158 | jnItLp3NR5I | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I |
| 159 | iJfw6lDlTuA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA |
| 160 | a6ANMKRBjA8 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8 |
| 161 | -GO3SL5n30k | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k |
| 162 | tRWBoossG0Y | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y |
| 163 | sgQafF7tLSo | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo |
| 164 | 1cLZsUEzUDs | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs |
| 165 | QuW24mTDB8s | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s |
| 166 | x0m2sQuAr34 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34 |
| 167 | fTRKMAj5q_4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4 |
| 168 | dYtyslPtK8Y | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y |
| 169 | 8mi0PoPvLvs | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs |
| 170 | 7O1NhGP07Xo | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo |
| 171 | LKYs_xwWKY4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4 |
| 172 | ATxq2IEekk4 | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4 |
| 173 | A7PZftS7uOA | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA |
| 174 | D36VXLx0hOc | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc |
| 175 | l6vR825BR3c | CRD-SL-013 | CRD-SL-001,CRD-SL-012 | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c |
| 176 | 7G4C7scQX3A | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A |
| 177 | 7a1hon7NJ1M | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M |
| 178 | DQUJpT_iz8U | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U |
| 179 | JqNg819PiZY | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY |
| 180 | JuoVZkPBiKk | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk |
| 181 | kuYAsz7zspQ | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ |
| 182 | lVynu4bo1rY | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY |
| 183 | cKSwj_qZ8Jg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg |
| 184 | izZba4UA7iY | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY |
| 185 | xnDHaNUvHBg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg |
| 186 | SzpOcwdIL0Y | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y |
| 187 | 6-cXp-aOmdg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg |
| 188 | Q15rhEWZPQ4 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4 |
| 189 | EfM546A79aM | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM |
| 190 | vTfEyOyzV9E | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E |
| 191 | JpAxdTWQJxM | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM |
| 192 | -qm0ln33G24 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24 |
| 193 | 5sxHosTLPF8 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8 |
| 194 | 2oH6PWPrYFo | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo |
| 195 | dIFAi87Ws4E | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E |
| 196 | 26FtD08ZpOU | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU |
| 197 | 9EEm4iMAF5s | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s |
| 198 | DATnpGoGhM8 | CRD-SL-010; CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8 |
| 199 | cmNIMjPYdgM | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM |
| 200 | uJF_gL3jhxI | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI |
| 201 | 8gVi4Rk21Eg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg |
| 202 | zRdE8A4UZes | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes |
| 203 | llnEgyyuYkQ | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ |
| 204 | fRM41w9jzQo | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo |
| 205 | ne2ngVAoMG8 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8 |
| 206 | bSmIGBCoffA | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA |
| 207 | sUS-eTa0l6s | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s |
| 208 | dqUMCzWjZSI | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI |
| 209 | _kREM2UAiJ8 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8 |
| 210 | lNTajqxxOn4 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4 |
| 211 | pwQ0l4hFCVI | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI |
| 212 | hHC-SF3utxg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg |
| 213 | xveNBYVTrqw | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw |
| 214 | J7CossjMvEg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg |
| 215 | Ub3GoFaUcds | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds |
| 216 | yT84Y5zCnaA | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA |
| 217 | Q5baLehv5So | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So |
| 218 | VlA_jt_3Qc4 | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4 |
| 219 | PmW_TMQ3l0I | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I |
| 220 | k5Fh-UgTuCo | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo |
| 221 | h-7S6HNq0Vg | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg |
| 222 | 8fNP4N46RRo | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo |
| 223 | Q86qzJ1K1Ss | CRD-SL-013 | none | CRD-SL-002 | recorded, never harmonised | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss |

## Four evidentiary buckets

### Evidence (Seen)

- 13 conflicts registered with two-sided evidence and citations.
- Every link has a row; links without a specific conflict are explicitly marked "none".

### Recovered Graph (Synthesised; INFERRED)

- Conflicts are grouped by field semantics, counts, numbering and ordering.
- Arbitration is queued, not performed; no source field was rewritten.

### Limitations

- No SC arbitration outcome exists in this session.
- The 24-hour R3 arbitration window starts when main acknowledges the queue.

### Unknowns

- Root cause of each conflict: UNKNOWN. Resolution step: inspect the harvester and re-harvest the cited playlist rows under human authorisation.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Record-and-queue posture | ADOPT | Matches AGENTS.md non-negotiable on conflicts. |
| Two-sided evidence citations | ADOPT | Each conflict names both sources. |
| Auto-resolving by majority field value | AVOID | Would destroy provenance. |
| Treating title-derived order as verified | AVOID | CRD-SL-011 remains open. |
| Coverage gap: adapt decision for this focus | ADAPT | Reuse with the stated evidence-class boundary retained. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Conflict discovery | 0 conflicts | 13 recorded | cross-dossier scan |
| 2 | Two-sided citations | one-sided notes | both sides cited per row | manual review |
| 3 | Status discipline | implicitly resolved | all QUEUED | register audit |

## Closing report

- **Done:** 13 contradictions registered and queued; 223 item rows mapped.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No arbitration performed; no source harmonised.
- **Open gates:** Open gates: R3 arbitration for cross-council conflicts; human authorisation before any re-harvest that changes canonical files.
- **Next action:** Main should acknowledge the queue and route conflicts to crd-research-ops.

