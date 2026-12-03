# RND-18 — Optimisation analyst

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-18 — optimisation analyst (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record exactly one measured improvement per iteration and attribute it to one changed dimension. |
| Inputs | naive vs format-aware duration parsing, field-presence scan, channel classification, visual grading |
| Outputs | 18-optimisation-log.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for before/after measurements; INFERRED for attribution |
| Cross-reference | 04-duration-pacing.md · 14-data-quality.md · 19-contradictions.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: one measured improvement per iteration.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level improvement ledger (all 223 links)

| # | videoId | before | after | state | Citation |
|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.duration |
| 002 | nBor4jfWetQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.duration |
| 003 | HnliVHU2g9U | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.duration |
| 004 | KVKvde-_MYc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.duration |
| 005 | fyc0Jzr74y4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.duration |
| 006 | Ba6Fn1-Jsfw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.duration |
| 007 | J7ruSOIzhrE | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.duration |
| 008 | LWMzyfvuehA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.duration |
| 009 | DGfCRXuNA2w | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.duration |
| 010 | N9L32bFieEY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.duration |
| 011 | 35X6zlhoCy4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.duration |
| 012 | TO0CqzqiArM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.duration |
| 013 | UVX7SYGCKkA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.duration |
| 014 | tfVgHsKpRC8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.duration |
| 015 | I0tj4Y7xaOQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.duration |
| 016 | dnF463_Ar9I | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.duration |
| 017 | S8d-7v3f5MQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.duration |
| 018 | NxH0Y78xcF4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.duration |
| 019 | 5vfIT5LOkR0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.duration |
| 020 | cd3pRpEtjLs | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.duration |
| 021 | 8j4wpU98Q74 | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.duration |
| 022 | Uv0AIRr3ptg | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.duration |
| 023 | b80by3Xk_A8 | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.duration |
| 024 | yaLEGZuIIgE | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.duration |
| 025 | ypZJaTqrNdk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.duration |
| 026 | Mbe5ICIUw5Q | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.duration |
| 027 | 89NND-Ca0yY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.duration |
| 028 | fPESauMaJYA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.duration |
| 029 | 4Iu4KPVbnAY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.duration |
| 030 | 2ZtF1j3n6XE | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.duration |
| 031 | 34Hk2v2kwg4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.duration |
| 032 | lOMNskWVeD8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.duration |
| 033 | SMOD_GiRzb8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.duration |
| 034 | 9CKRoKFdS5Y | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.duration |
| 035 | ec2rCf4iIqU | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.duration |
| 036 | Dk7Kqqehzjk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.duration |
| 037 | 4d9V6Sxa6gU | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.duration |
| 038 | Q7V13XriJEc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.duration |
| 039 | x9Mbqu06OVo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.duration |
| 040 | 3orP3u2-jcg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.duration |
| 041 | 071zJXhvNfM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.duration |
| 042 | lPx5PF1ttkc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.duration |
| 043 | 5u5I5jvWR5k | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.duration |
| 044 | pyX8kQ-JzHI | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.duration |
| 045 | h96SW0PfQcg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.duration |
| 046 | 3YARPNZrcIY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.duration |
| 047 | FZDy_Dccv4s | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.duration |
| 048 | ZpRpI0D7P7Y | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.duration |
| 049 | 14Yhzbn96Bc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.duration |
| 050 | 0mcxUD53rrM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.duration |
| 051 | gUUbl444r74 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.duration |
| 052 | NhNBW8a8-lI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.duration |
| 053 | JzhlfbWBuQ8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.duration |
| 054 | KokditqpAJg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.duration |
| 055 | epzh76hNl8I | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.duration |
| 056 | oWe9brUwO0Q | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.duration |
| 057 | LBFBQr_xKEM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.duration |
| 058 | tKbzlOU_ETk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.duration |
| 059 | ktcMKnNHTt4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.duration |
| 060 | tiXP6dND6SY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.duration |
| 061 | 7vzKUoBfWUY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.duration |
| 062 | JIuU3xnOx7g | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.duration |
| 063 | 0Eeuqh9QfNI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.duration |
| 064 | VtBRKw1Ab7E | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.duration |
| 065 | CaTF4QZ94Fk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.duration |
| 066 | 5vfo512fvlE | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.duration |
| 067 | XlLsTaJn9AQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.duration |
| 068 | xXBx8_19nyw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.duration |
| 069 | F3viANPhfD0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.duration |
| 070 | C1erB9p5414 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.duration |
| 071 | qg-95d6OJJM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.duration |
| 072 | 3ZEYa7SRRsU | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.duration |
| 073 | 3mfNey1Z53k | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.duration |
| 074 | hmoLr5hHPN8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.duration |
| 075 | niHEq9i3B-4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.duration |
| 076 | YTGvPL2qbFI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.duration |
| 077 | LLzRyBX1wF0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.duration |
| 078 | 6gRhmeTjadw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.duration |
| 079 | Jm0sT3t-rb0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.duration |
| 080 | BAurgxtOdxY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.duration |
| 081 | AbrSKDvRTro | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.duration |
| 082 | z4xwBcdk-5Q | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.duration |
| 083 | BjUJra50bcY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.duration |
| 084 | vvCeOncgSoA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.duration |
| 085 | mIx_3veuTok | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.duration |
| 086 | t2drgkIuJGU | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.duration |
| 087 | R3rcfXSqsZM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.duration |
| 088 | sGyXdCb0l50 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.duration |
| 089 | maqbS8sSxYA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.duration |
| 090 | hbmf0bB38h0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.duration |
| 091 | s8UrYIZhm60 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.duration |
| 092 | hR7fWF_qBZI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.duration |
| 093 | ttMI0dmmkrE | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.duration |
| 094 | WtPtxz3ef8U | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.duration |
| 095 | Pm5ROyoaMZA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.duration |
| 096 | xOzVmC-4gpw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.duration |
| 097 | AC3TMizGpB8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.duration |
| 098 | XG02Yw7u2mc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.duration |
| 099 | VCRG1uzc9xg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.duration |
| 100 | 6vdXlwDRRR8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.duration |
| 101 | fVqYlSNqSQk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.duration |
| 102 | 32wIKaLkvc4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.duration |
| 103 | ERjkSbdn6-4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.duration |
| 104 | rYQTAJ50A44 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.duration |
| 105 | KdBrQMkkDz8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.duration |
| 106 | H3D5HGZIP4s | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.duration |
| 107 | di8egIk4cWY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.duration |
| 108 | KATSfJjZGVQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.duration |
| 109 | 9R57sdG61tA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.duration |
| 110 | H1Zbp6__uNw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.duration |
| 111 | UeVm6U3tMFM | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.duration |
| 112 | SmmGDn8OnTA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.duration |
| 113 | jny9W7NtlK4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.duration |
| 114 | uEZWml2XYeo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.duration |
| 115 | DaDeF21kmMo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.duration |
| 116 | cU7bj4dNMwY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.duration |
| 117 | 830_4EVNu5M | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.duration |
| 118 | ViKa9xZoMfo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.duration |
| 119 | YeS_eRfKSpU | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.duration |
| 120 | 2eFvVzNF24g | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.duration |
| 121 | oT7bTr5YEO4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.duration |
| 122 | UgPBUJRrYz8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.duration |
| 123 | eA8X8IU_fWY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.duration |
| 124 | TshXa3lGqQ8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.duration |
| 125 | wUySvFEwmj8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.duration |
| 126 | e22G9U7OlOc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.duration |
| 127 | Xt09jVssi7k | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.duration |
| 128 | D7yXoNAg3J8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.duration |
| 129 | q-QaaKCvDUs | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.duration |
| 130 | Igl8hE3Eac0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.duration |
| 131 | yy989li6xgY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.duration |
| 132 | DIEDkY2Y49s | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.duration |
| 133 | n88Qe-aAAYE | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.duration |
| 134 | 3g6RtyGjX3o | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.duration |
| 135 | 5rytN74EOi0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.duration |
| 136 | 7cKvhkFhXDk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.duration |
| 137 | fw4K3sgza04 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.duration |
| 138 | qzGY-BrCUgA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.duration |
| 139 | QD8SEcoFyAw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.duration |
| 140 | 25haxRuZQUk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.duration |
| 141 | -BleG7PBwEA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.duration |
| 142 | gCyImLu0HSI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.duration |
| 143 | CdgDLaxe2Q4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.duration |
| 144 | -I7PjKyCnI0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.duration |
| 145 | qllX-dkGfYI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.duration |
| 146 | V8XBsPIPKDg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.duration |
| 147 | s43SMaZHa50 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.duration |
| 148 | Tsav_xnegTk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.duration |
| 149 | L1_3Xp3rT3c | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.duration |
| 150 | NZ-ElsvYKyo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.duration |
| 151 | dmS5J6xM5s0 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.duration |
| 152 | i1s5eOJ3V6k | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.duration |
| 153 | SkEvsxg5Tu4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.duration |
| 154 | EJrgKI8aXgQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.duration |
| 155 | 5p4PvLUHH88 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.duration |
| 156 | kL0Bnf7RMUQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.duration |
| 157 | ieHX2bGTMQg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.duration |
| 158 | jnItLp3NR5I | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.duration |
| 159 | iJfw6lDlTuA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.duration |
| 160 | a6ANMKRBjA8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.duration |
| 161 | -GO3SL5n30k | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.duration |
| 162 | tRWBoossG0Y | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.duration |
| 163 | sgQafF7tLSo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.duration |
| 164 | 1cLZsUEzUDs | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.duration |
| 165 | QuW24mTDB8s | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.duration |
| 166 | x0m2sQuAr34 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.duration |
| 167 | fTRKMAj5q_4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.duration |
| 168 | dYtyslPtK8Y | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.duration |
| 169 | 8mi0PoPvLvs | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.duration |
| 170 | 7O1NhGP07Xo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.duration |
| 171 | LKYs_xwWKY4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.duration |
| 172 | ATxq2IEekk4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.duration |
| 173 | A7PZftS7uOA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.duration |
| 174 | D36VXLx0hOc | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.duration |
| 175 | l6vR825BR3c | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.duration |
| 176 | 7G4C7scQX3A | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.duration |
| 177 | 7a1hon7NJ1M | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.duration |
| 178 | DQUJpT_iz8U | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.duration |
| 179 | JqNg819PiZY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.duration |
| 180 | JuoVZkPBiKk | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.duration |
| 181 | kuYAsz7zspQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.duration |
| 182 | lVynu4bo1rY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.duration |
| 183 | cKSwj_qZ8Jg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.duration |
| 184 | izZba4UA7iY | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.duration |
| 185 | xnDHaNUvHBg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.duration |
| 186 | SzpOcwdIL0Y | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.duration |
| 187 | 6-cXp-aOmdg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.duration |
| 188 | Q15rhEWZPQ4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.duration |
| 189 | EfM546A79aM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.duration |
| 190 | vTfEyOyzV9E | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.duration |
| 191 | JpAxdTWQJxM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.duration |
| 192 | -qm0ln33G24 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.duration |
| 193 | 5sxHosTLPF8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.duration |
| 194 | 2oH6PWPrYFo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.duration |
| 195 | dIFAi87Ws4E | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.duration |
| 196 | 26FtD08ZpOU | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.duration |
| 197 | 9EEm4iMAF5s | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.duration |
| 198 | DATnpGoGhM8 | MM:SS naive mismatch | format-aware parse matches durationSeconds | IMPROVED | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.duration |
| 199 | cmNIMjPYdgM | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.duration |
| 200 | uJF_gL3jhxI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.duration |
| 201 | 8gVi4Rk21Eg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.duration |
| 202 | zRdE8A4UZes | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.duration |
| 203 | llnEgyyuYkQ | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.duration |
| 204 | fRM41w9jzQo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.duration |
| 205 | ne2ngVAoMG8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.duration |
| 206 | bSmIGBCoffA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.duration |
| 207 | sUS-eTa0l6s | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.duration |
| 208 | dqUMCzWjZSI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.duration |
| 209 | _kREM2UAiJ8 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.duration |
| 210 | lNTajqxxOn4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.duration |
| 211 | pwQ0l4hFCVI | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.duration |
| 212 | hHC-SF3utxg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.duration |
| 213 | xveNBYVTrqw | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.duration |
| 214 | J7CossjMvEg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.duration |
| 215 | Ub3GoFaUcds | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.duration |
| 216 | yT84Y5zCnaA | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.duration |
| 217 | Q5baLehv5So | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.duration |
| 218 | VlA_jt_3Qc4 | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.duration |
| 219 | PmW_TMQ3l0I | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.duration |
| 220 | k5Fh-UgTuCo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.duration |
| 221 | h-7S6HNq0Vg | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.duration |
| 222 | 8fNP4N46RRo | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.duration |
| 223 | Q86qzJ1K1Ss | no format defect | match unchanged | no change | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.duration |

## Measured passes

| Pass | Changed dimension | Before | After | Measurement |
|---|---|---|---|---|
| 1 | Duration parser | 8 false mismatches under 3-component parse | 0 mismatches under 2-/3-component parse | node arithmetic over 223 rows |
| 2 | Field-presence model | 9 fields assumed universal | 8 universal + channelUrl on 69 | node field-count scan |
| 3 | Channel semantics | all values treated as names | 154 view-token values flagged | regex classification |
| 4 | Visual evidence class | 0 directly observed motifs | 23 SEEN motifs, 200 UNKNOWN | visual-observations.json |

Affected by pass 1: 8j4wpU98Q74, Uv0AIRr3ptg, b80by3Xk_A8, 5u5I5jvWR5k, pyX8kQ-JzHI, UeVm6U3tMFM, DIEDkY2Y49s, DATnpGoGhM8.
## Four evidentiary buckets

### Evidence (Seen)

- 8 MM:SS rows are listed above with before/after values.
- 223/223 durations match after pass 1.

### Recovered Graph (Synthesised; INFERRED)

- Attribution is to a single changed dimension per pass, per the single-focus law.
- No claim that the catalogue is "more correct" beyond the measured dimension.

### Limitations

- Pass 4 improved observed motif coverage only; it did not change any content claim.
- No upstream harvester code was inspected or modified.

### Unknowns

- Effect of these changes on downstream consumers: UNKNOWN. Resolution step: replay the same inventory on a second category and compare counts.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Format-aware duration parsing | ADOPT | Removes 8 false mismatches. |
| Per-field class model | ADOPT | Exposes absent channelUrl explicitly. |
| Broad "data improved" claims | AVOID | Only one dimension changes per pass. |
| Auto-fixing the harvest source | AVOID | Outside scope; queue contradictions instead. |
| Coverage gap: adapt decision for this focus | ADAPT | Reuse with the stated evidence-class boundary retained. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Duration parser | 8 mismatches | 0 mismatches | measured by node |
| 2 | Field model | 9 universal | 8 universal + 1 partial | measured by node |
| 3 | Channel semantics | 0 flagged | 154 flagged | measured by regex |
| 4 | Visual motifs | 0 SEEN | 23 SEEN | measured by direct reads |

## Closing report

- **Done:** Four measured improvements logged across all 223 links.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No unmeasured optimisation claimed.
- **Open gates:** No gate: measurement only.
- **Next action:** Carry the format-aware parser into the next category packet.

