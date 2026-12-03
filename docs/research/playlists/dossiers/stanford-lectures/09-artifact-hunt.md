# RND-09 — Code/artifact hunt

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-09 — code/artifact hunter (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Find code, repository, diagram and graph signals in titles and the sampled thumbnails; do not invent code from lecture fame. |
| Inputs | title fields + 23 directly read thumbnails |
| Outputs | 09-artifact-hunt.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for literal tool tokens; INFERRED for artifact relevance; UNKNOWN for content |
| Cross-reference | 02-title-semantics.md · 05-thumbnail-evidence.md · 11-infrastructure.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: code, repos, diagrams and graphs mentioned in titles/thumbnails.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level artifact signals (all 223 links)

| # | videoId | tools named in title | claim basis | sampled visual signal | Class | Citation |
|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.title + docs/research/playlists/thumbnails/stanford-lectures/DzpHeXVSC5I.jpg |
| 002 | nBor4jfWetQ | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.title + docs/research/playlists/thumbnails/stanford-lectures/nBor4jfWetQ.jpg |
| 003 | HnliVHU2g9U | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.title + docs/research/playlists/thumbnails/stanford-lectures/HnliVHU2g9U.jpg |
| 004 | KVKvde-_MYc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.title |
| 005 | fyc0Jzr74y4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.title |
| 006 | Ba6Fn1-Jsfw | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.title |
| 007 | J7ruSOIzhrE | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.title |
| 008 | LWMzyfvuehA | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.title |
| 009 | DGfCRXuNA2w | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.title |
| 010 | N9L32bFieEY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.title |
| 011 | 35X6zlhoCy4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.title |
| 012 | TO0CqzqiArM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.title |
| 013 | UVX7SYGCKkA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.title |
| 014 | tfVgHsKpRC8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.title |
| 015 | I0tj4Y7xaOQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.title |
| 016 | dnF463_Ar9I | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.title |
| 017 | S8d-7v3f5MQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.title |
| 018 | NxH0Y78xcF4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.title |
| 019 | 5vfIT5LOkR0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.title |
| 020 | cd3pRpEtjLs | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.title |
| 021 | 8j4wpU98Q74 | Python | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.title + docs/research/playlists/thumbnails/stanford-lectures/8j4wpU98Q74.jpg |
| 022 | Uv0AIRr3ptg | PyTorch | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.title |
| 023 | b80by3Xk_A8 | Hugging Face | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.title |
| 024 | yaLEGZuIIgE | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.title + docs/research/playlists/thumbnails/stanford-lectures/yaLEGZuIIgE.jpg |
| 025 | ypZJaTqrNdk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.title |
| 026 | Mbe5ICIUw5Q | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.title |
| 027 | 89NND-Ca0yY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.title |
| 028 | fPESauMaJYA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.title |
| 029 | 4Iu4KPVbnAY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.title |
| 030 | 2ZtF1j3n6XE | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.title + docs/research/playlists/thumbnails/stanford-lectures/2ZtF1j3n6XE.jpg |
| 031 | 34Hk2v2kwg4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.title |
| 032 | lOMNskWVeD8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.title |
| 033 | SMOD_GiRzb8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.title |
| 034 | 9CKRoKFdS5Y | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.title |
| 035 | ec2rCf4iIqU | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.title |
| 036 | Dk7Kqqehzjk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.title |
| 037 | 4d9V6Sxa6gU | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.title |
| 038 | Q7V13XriJEc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.title |
| 039 | x9Mbqu06OVo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.title |
| 040 | 3orP3u2-jcg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.title |
| 041 | 071zJXhvNfM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.title |
| 042 | lPx5PF1ttkc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.title |
| 043 | 5u5I5jvWR5k | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.title + docs/research/playlists/thumbnails/stanford-lectures/5u5I5jvWR5k.jpg |
| 044 | pyX8kQ-JzHI | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.title + docs/research/playlists/thumbnails/stanford-lectures/pyX8kQ-JzHI.jpg |
| 045 | h96SW0PfQcg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.title |
| 046 | 3YARPNZrcIY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.title |
| 047 | FZDy_Dccv4s | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.title |
| 048 | ZpRpI0D7P7Y | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.title |
| 049 | 14Yhzbn96Bc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.title |
| 050 | 0mcxUD53rrM | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.title + docs/research/playlists/thumbnails/stanford-lectures/0mcxUD53rrM.jpg |
| 051 | gUUbl444r74 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.title |
| 052 | NhNBW8a8-lI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.title |
| 053 | JzhlfbWBuQ8 | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.title + docs/research/playlists/thumbnails/stanford-lectures/JzhlfbWBuQ8.jpg |
| 054 | KokditqpAJg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.title |
| 055 | epzh76hNl8I | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.title |
| 056 | oWe9brUwO0Q | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.title |
| 057 | LBFBQr_xKEM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.title |
| 058 | tKbzlOU_ETk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.title |
| 059 | ktcMKnNHTt4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.title |
| 060 | tiXP6dND6SY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.title |
| 061 | 7vzKUoBfWUY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.title |
| 062 | JIuU3xnOx7g | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.title |
| 063 | 0Eeuqh9QfNI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.title |
| 064 | VtBRKw1Ab7E | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.title |
| 065 | CaTF4QZ94Fk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.title |
| 066 | 5vfo512fvlE | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.title |
| 067 | XlLsTaJn9AQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.title |
| 068 | xXBx8_19nyw | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.title |
| 069 | F3viANPhfD0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.title |
| 070 | C1erB9p5414 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.title |
| 071 | qg-95d6OJJM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.title |
| 072 | 3ZEYa7SRRsU | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.title |
| 073 | 3mfNey1Z53k | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.title |
| 074 | hmoLr5hHPN8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.title |
| 075 | niHEq9i3B-4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.title |
| 076 | YTGvPL2qbFI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.title |
| 077 | LLzRyBX1wF0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.title |
| 078 | 6gRhmeTjadw | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.title |
| 079 | Jm0sT3t-rb0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.title |
| 080 | BAurgxtOdxY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.title |
| 081 | AbrSKDvRTro | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.title |
| 082 | z4xwBcdk-5Q | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.title |
| 083 | BjUJra50bcY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.title |
| 084 | vvCeOncgSoA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.title |
| 085 | mIx_3veuTok | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.title |
| 086 | t2drgkIuJGU | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.title |
| 087 | R3rcfXSqsZM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.title |
| 088 | sGyXdCb0l50 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.title |
| 089 | maqbS8sSxYA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.title |
| 090 | hbmf0bB38h0 | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.title + docs/research/playlists/thumbnails/stanford-lectures/hbmf0bB38h0.jpg |
| 091 | s8UrYIZhm60 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.title |
| 092 | hR7fWF_qBZI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.title |
| 093 | ttMI0dmmkrE | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.title |
| 094 | WtPtxz3ef8U | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.title |
| 095 | Pm5ROyoaMZA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.title |
| 096 | xOzVmC-4gpw | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.title |
| 097 | AC3TMizGpB8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.title |
| 098 | XG02Yw7u2mc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.title |
| 099 | VCRG1uzc9xg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.title |
| 100 | 6vdXlwDRRR8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.title |
| 101 | fVqYlSNqSQk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.title |
| 102 | 32wIKaLkvc4 | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.title + docs/research/playlists/thumbnails/stanford-lectures/32wIKaLkvc4.jpg |
| 103 | ERjkSbdn6-4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.title |
| 104 | rYQTAJ50A44 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.title |
| 105 | KdBrQMkkDz8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.title |
| 106 | H3D5HGZIP4s | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.title |
| 107 | di8egIk4cWY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.title |
| 108 | KATSfJjZGVQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.title |
| 109 | 9R57sdG61tA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.title |
| 110 | H1Zbp6__uNw | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.title + docs/research/playlists/thumbnails/stanford-lectures/H1Zbp6__uNw.jpg |
| 111 | UeVm6U3tMFM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.title |
| 112 | SmmGDn8OnTA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.title |
| 113 | jny9W7NtlK4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.title |
| 114 | uEZWml2XYeo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.title |
| 115 | DaDeF21kmMo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.title |
| 116 | cU7bj4dNMwY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.title |
| 117 | 830_4EVNu5M | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.title |
| 118 | ViKa9xZoMfo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.title |
| 119 | YeS_eRfKSpU | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.title |
| 120 | 2eFvVzNF24g | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.title |
| 121 | oT7bTr5YEO4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.title |
| 122 | UgPBUJRrYz8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.title |
| 123 | eA8X8IU_fWY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.title |
| 124 | TshXa3lGqQ8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.title |
| 125 | wUySvFEwmj8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.title |
| 126 | e22G9U7OlOc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.title |
| 127 | Xt09jVssi7k | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.title |
| 128 | D7yXoNAg3J8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.title |
| 129 | q-QaaKCvDUs | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.title |
| 130 | Igl8hE3Eac0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.title |
| 131 | yy989li6xgY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.title |
| 132 | DIEDkY2Y49s | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.title |
| 133 | n88Qe-aAAYE | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.title |
| 134 | 3g6RtyGjX3o | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.title |
| 135 | 5rytN74EOi0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.title |
| 136 | 7cKvhkFhXDk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.title |
| 137 | fw4K3sgza04 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.title |
| 138 | qzGY-BrCUgA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.title |
| 139 | QD8SEcoFyAw | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.title |
| 140 | 25haxRuZQUk | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.title + docs/research/playlists/thumbnails/stanford-lectures/25haxRuZQUk.jpg |
| 141 | -BleG7PBwEA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.title |
| 142 | gCyImLu0HSI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.title |
| 143 | CdgDLaxe2Q4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.title |
| 144 | -I7PjKyCnI0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.title |
| 145 | qllX-dkGfYI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.title |
| 146 | V8XBsPIPKDg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.title |
| 147 | s43SMaZHa50 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.title |
| 148 | Tsav_xnegTk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.title |
| 149 | L1_3Xp3rT3c | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.title |
| 150 | NZ-ElsvYKyo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.title |
| 151 | dmS5J6xM5s0 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.title |
| 152 | i1s5eOJ3V6k | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.title |
| 153 | SkEvsxg5Tu4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.title |
| 154 | EJrgKI8aXgQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.title |
| 155 | 5p4PvLUHH88 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.title |
| 156 | kL0Bnf7RMUQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.title |
| 157 | ieHX2bGTMQg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.title |
| 158 | jnItLp3NR5I | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.title |
| 159 | iJfw6lDlTuA | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.title + docs/research/playlists/thumbnails/stanford-lectures/iJfw6lDlTuA.jpg |
| 160 | a6ANMKRBjA8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.title |
| 161 | -GO3SL5n30k | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.title |
| 162 | tRWBoossG0Y | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.title |
| 163 | sgQafF7tLSo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.title |
| 164 | 1cLZsUEzUDs | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.title |
| 165 | QuW24mTDB8s | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.title |
| 166 | x0m2sQuAr34 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.title |
| 167 | fTRKMAj5q_4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.title |
| 168 | dYtyslPtK8Y | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.title |
| 169 | 8mi0PoPvLvs | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.title + docs/research/playlists/thumbnails/stanford-lectures/8mi0PoPvLvs.jpg |
| 170 | 7O1NhGP07Xo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.title |
| 171 | LKYs_xwWKY4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.title |
| 172 | ATxq2IEekk4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.title |
| 173 | A7PZftS7uOA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.title |
| 174 | D36VXLx0hOc | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.title |
| 175 | l6vR825BR3c | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.title |
| 176 | 7G4C7scQX3A | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.title |
| 177 | 7a1hon7NJ1M | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.title |
| 178 | DQUJpT_iz8U | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.title |
| 179 | JqNg819PiZY | (none) | no title-level artifact token | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.title + docs/research/playlists/thumbnails/stanford-lectures/JqNg819PiZY.jpg |
| 180 | JuoVZkPBiKk | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.title + docs/research/playlists/thumbnails/stanford-lectures/JuoVZkPBiKk.jpg |
| 181 | kuYAsz7zspQ | PyTorch; einops | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.title |
| 182 | lVynu4bo1rY | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.title |
| 183 | cKSwj_qZ8Jg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.title |
| 184 | izZba4UA7iY | GPUs; TPUs | tool name in title | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.title + docs/research/playlists/thumbnails/stanford-lectures/izZba4UA7iY.jpg |
| 185 | xnDHaNUvHBg | Triton; XLA; kernels | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.title |
| 186 | SzpOcwdIL0Y | parallelism | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.title |
| 187 | 6-cXp-aOmdg | parallelism | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.title |
| 188 | Q15rhEWZPQ4 | scaling laws | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.title |
| 189 | EfM546A79aM | inference | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.title |
| 190 | vTfEyOyzV9E | scaling laws | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.title |
| 191 | JpAxdTWQJxM | evaluation | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.title |
| 192 | -qm0ln33G24 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.title |
| 193 | 5sxHosTLPF8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.title |
| 194 | 2oH6PWPrYFo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.title |
| 195 | dIFAi87Ws4E | RLVR | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.title |
| 196 | 26FtD08ZpOU | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.title |
| 197 | 9EEm4iMAF5s | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.title |
| 198 | DATnpGoGhM8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.title + docs/research/playlists/thumbnails/stanford-lectures/DATnpGoGhM8.jpg |
| 199 | cmNIMjPYdgM | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.title |
| 200 | uJF_gL3jhxI | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.title |
| 201 | 8gVi4Rk21Eg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.title |
| 202 | zRdE8A4UZes | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.title |
| 203 | llnEgyyuYkQ | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.title |
| 204 | fRM41w9jzQo | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.title |
| 205 | ne2ngVAoMG8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.title |
| 206 | bSmIGBCoffA | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.title |
| 207 | sUS-eTa0l6s | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.title |
| 208 | dqUMCzWjZSI | diffusion models | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.title |
| 209 | _kREM2UAiJ8 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.title |
| 210 | lNTajqxxOn4 | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.title |
| 211 | pwQ0l4hFCVI | transformers | tool name in title | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.title + docs/research/playlists/thumbnails/stanford-lectures/pwQ0l4hFCVI.jpg |
| 212 | hHC-SF3utxg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.title |
| 213 | xveNBYVTrqw | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.title |
| 214 | J7CossjMvEg | (none) | no title-level artifact token | (none claimed) | UNKNOWN | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.title |
| 215 | Ub3GoFaUcds | transformers | tool name in title | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.title + docs/research/playlists/thumbnails/stanford-lectures/Ub3GoFaUcds.jpg |
| 216 | yT84Y5zCnaA | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.title |
| 217 | Q5baLehv5So | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.title |
| 218 | VlA_jt_3Qc4 | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.title |
| 219 | PmW_TMQ3l0I | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.title |
| 220 | k5Fh-UgTuCo | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.title |
| 221 | h-7S6HNq0Vg | transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.title |
| 222 | 8fNP4N46RRo | evaluation; transformers | tool name in title | (none claimed) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.title |
| 223 | Q86qzJ1K1Ss | transformers | tool name in title | visible handwritten notation (sampled image file) | INFERRED/SEEN(sample) | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.title + docs/research/playlists/thumbnails/stanford-lectures/Q86qzJ1K1Ss.jpg |

## Four evidentiary buckets

### Evidence (Seen)

- Literal tool tokens found in titles include PyTorch, Python, Hugging Face, einops, Triton, XLA, kernels, GPUs, TPUs and parallelism.
- 17 sampled thumbnails visibly show whiteboard notation or sketches (file cited per row).

### Recovered Graph (Synthesised; INFERRED)

- Tool names are treated as topical signals, not proof that runnable code was shown.
- Whiteboard notation is a visual motif only; its mathematical content is not transcribed.

### Limitations

- No repository URL, commit hash or downloadable artifact appears in any harvested field.
- Only 23/223 thumbnails were visually inspected.

### Unknowns

- Actual demo code, repo URLs and slide diagrams: UNKNOWN. Resolution step: authenticated frame/caption extraction or official course-material retrieval.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Tool-name tokens | ADOPT | Literal and verifiable in titles. |
| Sampled whiteboard motifs | ADAPT | Visual evidence for "notation present", not for its meaning. |
| Assume companion GitHub repos from tool names | AVOID | No repository field exists in the packet. |
| Transcribe equations thumbnails | AVOID | Would fabricate content from low-resolution stills. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Tool lexicon | ad hoc keywords | 16 explicit tool/artifact tokens | regex list in generator |
| 2 | Visual signal join | no join | 23 sampled motifs joined by videoId | visual-observations.json |
| 3 | Claim discipline | tool token treated as artifact | reclassified as topical signal | ledger class audit |

## Closing report

- **Done:** 223 artifact-signal rows emitted.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No code, repo or equation content fabricated.
- **Open gates:** No gate: no credentials or executable artifacts handled.
- **Next action:** Retrieve official course materials when artifact-level study is required.

