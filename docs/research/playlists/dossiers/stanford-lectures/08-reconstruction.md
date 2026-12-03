# RND-08 — Reconstruction engineer

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-08 — reconstruction engineer (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | State precisely what can and cannot be reconstructed for each link from harvested metadata alone. |
| Inputs | all harvested fields, thumbnail archive and capability verification output |
| Outputs | 08-reconstruction.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN / INFERRED / LIMITATION / UNKNOWN per capability |
| Cross-reference | 01-link-inventory.md · 05-thumbnail-evidence.md · 18-optimisation-log.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: what can/cannot be reconstructed from metadata.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level reconstruction matrix (all 223 links)

| # | videoId | reconstructable | not reconstructable | ordering | visual | Citation |
|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I |
| 002 | nBor4jfWetQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ |
| 003 | HnliVHU2g9U | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U |
| 004 | KVKvde-_MYc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc |
| 005 | fyc0Jzr74y4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4 |
| 006 | Ba6Fn1-Jsfw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw |
| 007 | J7ruSOIzhrE | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE |
| 008 | LWMzyfvuehA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA |
| 009 | DGfCRXuNA2w | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w |
| 010 | N9L32bFieEY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY |
| 011 | 35X6zlhoCy4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4 |
| 012 | TO0CqzqiArM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM |
| 013 | UVX7SYGCKkA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA |
| 014 | tfVgHsKpRC8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8 |
| 015 | I0tj4Y7xaOQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ |
| 016 | dnF463_Ar9I | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I |
| 017 | S8d-7v3f5MQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ |
| 018 | NxH0Y78xcF4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4 |
| 019 | 5vfIT5LOkR0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0 |
| 020 | cd3pRpEtjLs | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs |
| 021 | 8j4wpU98Q74 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: LIMITATION | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74 |
| 022 | Uv0AIRr3ptg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: LIMITATION | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg |
| 023 | b80by3Xk_A8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: LIMITATION | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8 |
| 024 | yaLEGZuIIgE | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE |
| 025 | ypZJaTqrNdk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk |
| 026 | Mbe5ICIUw5Q | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q |
| 027 | 89NND-Ca0yY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY |
| 028 | fPESauMaJYA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA |
| 029 | 4Iu4KPVbnAY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY |
| 030 | 2ZtF1j3n6XE | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE |
| 031 | 34Hk2v2kwg4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4 |
| 032 | lOMNskWVeD8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8 |
| 033 | SMOD_GiRzb8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8 |
| 034 | 9CKRoKFdS5Y | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y |
| 035 | ec2rCf4iIqU | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU |
| 036 | Dk7Kqqehzjk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk |
| 037 | 4d9V6Sxa6gU | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU |
| 038 | Q7V13XriJEc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc |
| 039 | x9Mbqu06OVo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo |
| 040 | 3orP3u2-jcg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg |
| 041 | 071zJXhvNfM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM |
| 042 | lPx5PF1ttkc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc |
| 043 | 5u5I5jvWR5k | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k |
| 044 | pyX8kQ-JzHI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI |
| 045 | h96SW0PfQcg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg |
| 046 | 3YARPNZrcIY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY |
| 047 | FZDy_Dccv4s | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s |
| 048 | ZpRpI0D7P7Y | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y |
| 049 | 14Yhzbn96Bc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc |
| 050 | 0mcxUD53rrM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM |
| 051 | gUUbl444r74 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74 |
| 052 | NhNBW8a8-lI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI |
| 053 | JzhlfbWBuQ8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8 |
| 054 | KokditqpAJg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg |
| 055 | epzh76hNl8I | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I |
| 056 | oWe9brUwO0Q | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q |
| 057 | LBFBQr_xKEM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM |
| 058 | tKbzlOU_ETk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk |
| 059 | ktcMKnNHTt4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4 |
| 060 | tiXP6dND6SY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY |
| 061 | 7vzKUoBfWUY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY |
| 062 | JIuU3xnOx7g | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g |
| 063 | 0Eeuqh9QfNI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI |
| 064 | VtBRKw1Ab7E | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E |
| 065 | CaTF4QZ94Fk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk |
| 066 | 5vfo512fvlE | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE |
| 067 | XlLsTaJn9AQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ |
| 068 | xXBx8_19nyw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw |
| 069 | F3viANPhfD0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0 |
| 070 | C1erB9p5414 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414 |
| 071 | qg-95d6OJJM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM |
| 072 | 3ZEYa7SRRsU | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU |
| 073 | 3mfNey1Z53k | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k |
| 074 | hmoLr5hHPN8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8 |
| 075 | niHEq9i3B-4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4 |
| 076 | YTGvPL2qbFI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI |
| 077 | LLzRyBX1wF0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0 |
| 078 | 6gRhmeTjadw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw |
| 079 | Jm0sT3t-rb0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0 |
| 080 | BAurgxtOdxY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY |
| 081 | AbrSKDvRTro | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro |
| 082 | z4xwBcdk-5Q | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q |
| 083 | BjUJra50bcY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY |
| 084 | vvCeOncgSoA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA |
| 085 | mIx_3veuTok | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok |
| 086 | t2drgkIuJGU | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU |
| 087 | R3rcfXSqsZM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM |
| 088 | sGyXdCb0l50 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50 |
| 089 | maqbS8sSxYA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA |
| 090 | hbmf0bB38h0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0 |
| 091 | s8UrYIZhm60 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60 |
| 092 | hR7fWF_qBZI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI |
| 093 | ttMI0dmmkrE | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE |
| 094 | WtPtxz3ef8U | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U |
| 095 | Pm5ROyoaMZA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA |
| 096 | xOzVmC-4gpw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw |
| 097 | AC3TMizGpB8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8 |
| 098 | XG02Yw7u2mc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc |
| 099 | VCRG1uzc9xg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg |
| 100 | 6vdXlwDRRR8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8 |
| 101 | fVqYlSNqSQk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk |
| 102 | 32wIKaLkvc4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4 |
| 103 | ERjkSbdn6-4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4 |
| 104 | rYQTAJ50A44 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44 |
| 105 | KdBrQMkkDz8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8 |
| 106 | H3D5HGZIP4s | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s |
| 107 | di8egIk4cWY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY |
| 108 | KATSfJjZGVQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ |
| 109 | 9R57sdG61tA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA |
| 110 | H1Zbp6__uNw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw |
| 111 | UeVm6U3tMFM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM |
| 112 | SmmGDn8OnTA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA |
| 113 | jny9W7NtlK4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4 |
| 114 | uEZWml2XYeo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo |
| 115 | DaDeF21kmMo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo |
| 116 | cU7bj4dNMwY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY |
| 117 | 830_4EVNu5M | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M |
| 118 | ViKa9xZoMfo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo |
| 119 | YeS_eRfKSpU | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU |
| 120 | 2eFvVzNF24g | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g |
| 121 | oT7bTr5YEO4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4 |
| 122 | UgPBUJRrYz8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8 |
| 123 | eA8X8IU_fWY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY |
| 124 | TshXa3lGqQ8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8 |
| 125 | wUySvFEwmj8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8 |
| 126 | e22G9U7OlOc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc |
| 127 | Xt09jVssi7k | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k |
| 128 | D7yXoNAg3J8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8 |
| 129 | q-QaaKCvDUs | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs |
| 130 | Igl8hE3Eac0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0 |
| 131 | yy989li6xgY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY |
| 132 | DIEDkY2Y49s | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s |
| 133 | n88Qe-aAAYE | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE |
| 134 | 3g6RtyGjX3o | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o |
| 135 | 5rytN74EOi0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0 |
| 136 | 7cKvhkFhXDk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk |
| 137 | fw4K3sgza04 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04 |
| 138 | qzGY-BrCUgA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA |
| 139 | QD8SEcoFyAw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw |
| 140 | 25haxRuZQUk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk |
| 141 | -BleG7PBwEA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA |
| 142 | gCyImLu0HSI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI |
| 143 | CdgDLaxe2Q4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4 |
| 144 | -I7PjKyCnI0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0 |
| 145 | qllX-dkGfYI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI |
| 146 | V8XBsPIPKDg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg |
| 147 | s43SMaZHa50 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50 |
| 148 | Tsav_xnegTk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk |
| 149 | L1_3Xp3rT3c | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c |
| 150 | NZ-ElsvYKyo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo |
| 151 | dmS5J6xM5s0 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0 |
| 152 | i1s5eOJ3V6k | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k |
| 153 | SkEvsxg5Tu4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4 |
| 154 | EJrgKI8aXgQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ |
| 155 | 5p4PvLUHH88 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88 |
| 156 | kL0Bnf7RMUQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ |
| 157 | ieHX2bGTMQg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg |
| 158 | jnItLp3NR5I | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I |
| 159 | iJfw6lDlTuA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA |
| 160 | a6ANMKRBjA8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8 |
| 161 | -GO3SL5n30k | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k |
| 162 | tRWBoossG0Y | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y |
| 163 | sgQafF7tLSo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo |
| 164 | 1cLZsUEzUDs | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs |
| 165 | QuW24mTDB8s | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s |
| 166 | x0m2sQuAr34 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34 |
| 167 | fTRKMAj5q_4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4 |
| 168 | dYtyslPtK8Y | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y |
| 169 | 8mi0PoPvLvs | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs |
| 170 | 7O1NhGP07Xo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo |
| 171 | LKYs_xwWKY4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4 |
| 172 | ATxq2IEekk4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4 |
| 173 | A7PZftS7uOA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA |
| 174 | D36VXLx0hOc | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc |
| 175 | l6vR825BR3c | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c |
| 176 | 7G4C7scQX3A | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A |
| 177 | 7a1hon7NJ1M | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M |
| 178 | DQUJpT_iz8U | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U |
| 179 | JqNg819PiZY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: LIMITATION | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY |
| 180 | JuoVZkPBiKk | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk |
| 181 | kuYAsz7zspQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ |
| 182 | lVynu4bo1rY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY |
| 183 | cKSwj_qZ8Jg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg |
| 184 | izZba4UA7iY | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY |
| 185 | xnDHaNUvHBg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg |
| 186 | SzpOcwdIL0Y | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y |
| 187 | 6-cXp-aOmdg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg |
| 188 | Q15rhEWZPQ4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4 |
| 189 | EfM546A79aM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM |
| 190 | vTfEyOyzV9E | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E |
| 191 | JpAxdTWQJxM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM |
| 192 | -qm0ln33G24 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24 |
| 193 | 5sxHosTLPF8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8 |
| 194 | 2oH6PWPrYFo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo |
| 195 | dIFAi87Ws4E | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E |
| 196 | 26FtD08ZpOU | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU |
| 197 | 9EEm4iMAF5s | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: LIMITATION | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s |
| 198 | DATnpGoGhM8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8 |
| 199 | cmNIMjPYdgM | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM |
| 200 | uJF_gL3jhxI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI |
| 201 | 8gVi4Rk21Eg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg |
| 202 | zRdE8A4UZes | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes |
| 203 | llnEgyyuYkQ | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ |
| 204 | fRM41w9jzQo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo |
| 205 | ne2ngVAoMG8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8 |
| 206 | bSmIGBCoffA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA |
| 207 | sUS-eTa0l6s | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s |
| 208 | dqUMCzWjZSI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI |
| 209 | _kREM2UAiJ8 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8 |
| 210 | lNTajqxxOn4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4 |
| 211 | pwQ0l4hFCVI | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI |
| 212 | hHC-SF3utxg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg |
| 213 | xveNBYVTrqw | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw |
| 214 | J7CossjMvEg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg |
| 215 | Ub3GoFaUcds | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds |
| 216 | yT84Y5zCnaA | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA |
| 217 | Q5baLehv5So | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So |
| 218 | VlA_jt_3Qc4 | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4 |
| 219 | PmW_TMQ3l0I | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I |
| 220 | k5Fh-UgTuCo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo |
| 221 | h-7S6HNq0Vg | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg |
| 222 | 8fNP4N46RRo | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: UNKNOWN | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo |
| 223 | Q86qzJ1K1Ss | metadata fields: SEEN; series/topic: INFERRED | speech/slides/code: UNKNOWN | order: INFERRED | thumbnail motif: SEEN | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss |

## Four evidentiary buckets

### Evidence (Seen)

- Every harvested field can be copied verbatim for all 223 links.
- Thumbnail archive existence is verifiable for 223/223 links.

### Recovered Graph (Synthesised; INFERRED)

- Series, topic, resource cost and coarse ordering can be reconstructed from title/duration strings.
- The lecture corpus can be described as a catalogue; it cannot be summarised as content.

### Limitations

- 154 channelUrl fields are absent; mixed channel semantics limit provenance reconstruction.
- Caption endpoints and frame extraction were not available in this environment.

### Unknowns

- What each lecturer said, derived and demonstrated: UNKNOWN. Resolution step: authenticated caption/frame extraction with yt-dlp and required credentials.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Metadata catalogue reconstruction | ADOPT | Complete and byte-checkable against the packet. |
| Topic/series reconstruction | ADAPT | Useful approximation, explicitly labelled INFERRED. |
| Reconstructing content from titles | AVOID | No evidence supports fabricated notes. |
| Claiming successful transcript retrieval | AVOID | Capability boundary verified by command output. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Capability check | assumed yt-dlp available | absent; boundary recorded | command -v output |
| 2 | Reconstructable field list | unbounded | restricted to harvested fields + explicit derivations | field audit |
| 3 | Resolution steps | generic "obtain transcript" | named authenticated extraction step per UNKNOWN | ledger audit |

## Closing report

- **Done:** 223 reconstruction rows emitted with explicit resolution steps.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No content reconstruction attempted.
- **Open gates:** No gate: methodological boundaries only.
- **Next action:** Apply the named resolution step when an authenticated extraction environment is available.

