# RND-12 — Cost & resource analyst

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-12 — cost & resource analyst (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Quantify the time cost of the corpus and each series from durationSeconds only. |
| Inputs | durationSeconds for all 223 links |
| Outputs | 12-cost.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for durationSeconds; INFERRED for sums and buckets |
| Cross-reference | 04-duration-pacing.md · 11-infrastructure.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: effort, duration cost and series size.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level cost records (all 223 links)

| # | videoId | series | duration | durationSeconds | bucket | minutes | Citation |
|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | CS224N NLP | 1:20:17 | 4817 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.durationSeconds |
| 002 | nBor4jfWetQ | CS224N NLP | 1:19:12 | 4752 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.durationSeconds |
| 003 | HnliVHU2g9U | CS224N NLP | 1:13:27 | 4407 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.durationSeconds |
| 004 | KVKvde-_MYc | CS224N NLP | 1:18:57 | 4737 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.durationSeconds |
| 005 | fyc0Jzr74y4 | CS224N NLP | 1:18:52 | 4732 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.durationSeconds |
| 006 | Ba6Fn1-Jsfw | CS224N NLP | 1:17:09 | 4629 | M (1h-1.5h) | 77 | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.durationSeconds |
| 007 | J7ruSOIzhrE | CS224N NLP | 1:17:44 | 4664 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.durationSeconds |
| 008 | LWMzyfvuehA | CS224N NLP | 1:17:04 | 4624 | M (1h-1.5h) | 77 | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.durationSeconds |
| 009 | DGfCRXuNA2w | CS224N NLP | 1:18:46 | 4726 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.durationSeconds |
| 010 | N9L32bFieEY | CS224N NLP | 1:18:25 | 4705 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.durationSeconds |
| 011 | 35X6zlhoCy4 | CS224N NLP | 1:19:42 | 4782 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.durationSeconds |
| 012 | TO0CqzqiArM | CS224N NLP | 1:24:24 | 5064 | M (1h-1.5h) | 84 | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.durationSeconds |
| 013 | UVX7SYGCKkA | CS224N NLP | 1:02:32 | 3752 | M (1h-1.5h) | 63 | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.durationSeconds |
| 014 | tfVgHsKpRC8 | CS224N NLP | 1:12:49 | 4369 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.durationSeconds |
| 015 | I0tj4Y7xaOQ | CS224N NLP | 1:03:42 | 3822 | M (1h-1.5h) | 64 | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.durationSeconds |
| 016 | dnF463_Ar9I | CS224N NLP | 1:08:57 | 4137 | M (1h-1.5h) | 69 | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.durationSeconds |
| 017 | S8d-7v3f5MQ | CS224N NLP | 1:11:56 | 4316 | M (1h-1.5h) | 72 | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.durationSeconds |
| 018 | NxH0Y78xcF4 | CS224N NLP | 1:16:27 | 4587 | M (1h-1.5h) | 76 | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.durationSeconds |
| 019 | 5vfIT5LOkR0 | CS224N NLP | 1:18:23 | 4703 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.durationSeconds |
| 020 | cd3pRpEtjLs | CS224N NLP | 1:11:42 | 4302 | M (1h-1.5h) | 72 | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.durationSeconds |
| 021 | 8j4wpU98Q74 | CS224N NLP | 47:14 | 2834 | S (<1h) | 47 | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.durationSeconds |
| 022 | Uv0AIRr3ptg | CS224N NLP | 47:01 | 2821 | S (<1h) | 47 | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.durationSeconds |
| 023 | b80by3Xk_A8 | CS224N NLP | 47:57 | 2877 | S (<1h) | 48 | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.durationSeconds |
| 024 | yaLEGZuIIgE | CS221 AI | 1:06:27 | 3987 | M (1h-1.5h) | 66 | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.durationSeconds |
| 025 | ypZJaTqrNdk | CS221 AI | 1:12:31 | 4351 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.durationSeconds |
| 026 | Mbe5ICIUw5Q | CS221 AI | 1:12:48 | 4368 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.durationSeconds |
| 027 | 89NND-Ca0yY | CS221 AI | 1:11:46 | 4306 | M (1h-1.5h) | 72 | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.durationSeconds |
| 028 | fPESauMaJYA | CS221 AI | 1:21:44 | 4904 | M (1h-1.5h) | 82 | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.durationSeconds |
| 029 | 4Iu4KPVbnAY | CS221 AI | 1:19:52 | 4792 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.durationSeconds |
| 030 | 2ZtF1j3n6XE | CS221 AI | 1:20:20 | 4820 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.durationSeconds |
| 031 | 34Hk2v2kwg4 | CS221 AI | 1:18:16 | 4696 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.durationSeconds |
| 032 | lOMNskWVeD8 | CS221 AI | 1:14:02 | 4442 | M (1h-1.5h) | 74 | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.durationSeconds |
| 033 | SMOD_GiRzb8 | CS221 AI | 1:13:25 | 4405 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.durationSeconds |
| 034 | 9CKRoKFdS5Y | CS221 AI | 1:13:48 | 4428 | M (1h-1.5h) | 74 | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.durationSeconds |
| 035 | ec2rCf4iIqU | CS221 AI | 1:17:36 | 4656 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.durationSeconds |
| 036 | Dk7Kqqehzjk | CS221 AI | 1:15:54 | 4554 | M (1h-1.5h) | 76 | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.durationSeconds |
| 037 | 4d9V6Sxa6gU | CS221 AI | 1:20:31 | 4831 | M (1h-1.5h) | 81 | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.durationSeconds |
| 038 | Q7V13XriJEc | CS221 AI | 1:13:26 | 4406 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.durationSeconds |
| 039 | x9Mbqu06OVo | CS221 AI | 1:15:47 | 4547 | M (1h-1.5h) | 76 | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.durationSeconds |
| 040 | 3orP3u2-jcg | CS221 AI | 1:19:46 | 4786 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.durationSeconds |
| 041 | 071zJXhvNfM | CS221 AI | 1:12:10 | 4330 | M (1h-1.5h) | 72 | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.durationSeconds |
| 042 | lPx5PF1ttkc | CS221 AI | 1:14:36 | 4476 | M (1h-1.5h) | 75 | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.durationSeconds |
| 043 | 5u5I5jvWR5k | CS221 AI | 58:49 | 3529 | S (<1h) | 59 | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.durationSeconds |
| 044 | pyX8kQ-JzHI | Modern Physics: Classical Mechanics | 47:50 | 2870 | S (<1h) | 48 | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.durationSeconds |
| 045 | h96SW0PfQcg | Modern Physics: Classical Mechanics | 1:44:34 | 6274 | L (1.5h-2h) | 105 | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.durationSeconds |
| 046 | 3YARPNZrcIY | Modern Physics: Classical Mechanics | 1:35:42 | 5742 | L (1.5h-2h) | 96 | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.durationSeconds |
| 047 | FZDy_Dccv4s | Modern Physics: Classical Mechanics | 1:50:03 | 6603 | L (1.5h-2h) | 110 | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.durationSeconds |
| 048 | ZpRpI0D7P7Y | Modern Physics: Classical Mechanics | 1:47:50 | 6470 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.durationSeconds |
| 049 | 14Yhzbn96Bc | Modern Physics: Classical Mechanics | 1:52:49 | 6769 | L (1.5h-2h) | 113 | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.durationSeconds |
| 050 | 0mcxUD53rrM | Modern Physics: Classical Mechanics | 2:00:22 | 7222 | XL (>=2h) | 120 | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.durationSeconds |
| 051 | gUUbl444r74 | Modern Physics: Classical Mechanics | 1:42:48 | 6168 | L (1.5h-2h) | 103 | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.durationSeconds |
| 052 | NhNBW8a8-lI | Modern Physics: Classical Mechanics | 1:21:25 | 4885 | M (1h-1.5h) | 81 | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.durationSeconds |
| 053 | JzhlfbWBuQ8 | Modern Physics: Quantum Mechanics | 1:51:11 | 6671 | L (1.5h-2h) | 111 | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.durationSeconds |
| 054 | KokditqpAJg | Modern Physics: Quantum Mechanics | 1:51:04 | 6664 | L (1.5h-2h) | 111 | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.durationSeconds |
| 055 | epzh76hNl8I | Modern Physics: Quantum Mechanics | 1:56:50 | 7010 | L (1.5h-2h) | 117 | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.durationSeconds |
| 056 | oWe9brUwO0Q | Modern Physics: Quantum Mechanics | 1:59:34 | 7174 | L (1.5h-2h) | 120 | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.durationSeconds |
| 057 | LBFBQr_xKEM | Modern Physics: Quantum Mechanics | 1:55:48 | 6948 | L (1.5h-2h) | 116 | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.durationSeconds |
| 058 | tKbzlOU_ETk | Modern Physics: Quantum Mechanics | 1:47:28 | 6448 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.durationSeconds |
| 059 | ktcMKnNHTt4 | Modern Physics: Quantum Mechanics | 1:38:17 | 5897 | L (1.5h-2h) | 98 | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.durationSeconds |
| 060 | tiXP6dND6SY | Modern Physics: Quantum Mechanics | 1:38:47 | 5927 | L (1.5h-2h) | 99 | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.durationSeconds |
| 061 | 7vzKUoBfWUY | Modern Physics: Quantum Mechanics | 1:47:52 | 6472 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.durationSeconds |
| 062 | JIuU3xnOx7g | Modern Physics: Quantum Mechanics | 1:46:51 | 6411 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.durationSeconds |
| 063 | 0Eeuqh9QfNI | Quantum Entanglements, Part 1 | 1:35:35 | 5735 | L (1.5h-2h) | 96 | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.durationSeconds |
| 064 | VtBRKw1Ab7E | Quantum Entanglements, Part 1 | 1:48:39 | 6519 | L (1.5h-2h) | 109 | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.durationSeconds |
| 065 | CaTF4QZ94Fk | Quantum Entanglements, Part 1 | 1:46:54 | 6414 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.durationSeconds |
| 066 | 5vfo512fvlE | Quantum Entanglements, Part 1 | 1:54:07 | 6847 | L (1.5h-2h) | 114 | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.durationSeconds |
| 067 | XlLsTaJn9AQ | Quantum Entanglements, Part 1 | 1:44:59 | 6299 | L (1.5h-2h) | 105 | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.durationSeconds |
| 068 | xXBx8_19nyw | Quantum Entanglements, Part 1 | 1:59:13 | 7153 | L (1.5h-2h) | 119 | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.durationSeconds |
| 069 | F3viANPhfD0 | Quantum Entanglements, Part 1 | 1:44:56 | 6296 | L (1.5h-2h) | 105 | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.durationSeconds |
| 070 | C1erB9p5414 | Quantum Entanglements, Part 1 | 1:47:43 | 6463 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.durationSeconds |
| 071 | qg-95d6OJJM | Quantum Entanglements, Part 1 | 1:37:01 | 5821 | L (1.5h-2h) | 97 | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.durationSeconds |
| 072 | 3ZEYa7SRRsU | Quantum Entanglements, Part 3 | 1:45:58 | 6358 | L (1.5h-2h) | 106 | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.durationSeconds |
| 073 | 3mfNey1Z53k | Quantum Entanglements, Part 3 | 1:38:59 | 5939 | L (1.5h-2h) | 99 | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.durationSeconds |
| 074 | hmoLr5hHPN8 | Quantum Entanglements, Part 3 | 1:39:32 | 5972 | L (1.5h-2h) | 100 | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.durationSeconds |
| 075 | niHEq9i3B-4 | Quantum Entanglements, Part 3 | 1:54:51 | 6891 | L (1.5h-2h) | 115 | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.durationSeconds |
| 076 | YTGvPL2qbFI | Quantum Entanglements, Part 3 | 1:56:12 | 6972 | L (1.5h-2h) | 116 | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.durationSeconds |
| 077 | LLzRyBX1wF0 | Quantum Entanglements, Part 3 | 1:41:26 | 6086 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.durationSeconds |
| 078 | 6gRhmeTjadw | Quantum Entanglements, Part 3 | 2:09:26 | 7766 | XL (>=2h) | 129 | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.durationSeconds |
| 079 | Jm0sT3t-rb0 | Quantum Entanglements, Part 3 | 1:56:07 | 6967 | L (1.5h-2h) | 116 | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.durationSeconds |
| 080 | BAurgxtOdxY | Modern Physics: Special Relativity | 1:49:23 | 6563 | L (1.5h-2h) | 109 | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.durationSeconds |
| 081 | AbrSKDvRTro | Modern Physics: Special Relativity | 1:38:44 | 5924 | L (1.5h-2h) | 99 | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.durationSeconds |
| 082 | z4xwBcdk-5Q | Modern Physics: Special Relativity | 1:39:35 | 5975 | L (1.5h-2h) | 100 | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.durationSeconds |
| 083 | BjUJra50bcY | Modern Physics: Special Relativity | 1:40:32 | 6032 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.durationSeconds |
| 084 | vvCeOncgSoA | Modern Physics: Special Relativity | 1:44:12 | 6252 | L (1.5h-2h) | 104 | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.durationSeconds |
| 085 | mIx_3veuTok | Modern Physics: Special Relativity | 1:40:51 | 6051 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.durationSeconds |
| 086 | t2drgkIuJGU | Modern Physics: Special Relativity | 1:48:34 | 6514 | L (1.5h-2h) | 109 | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.durationSeconds |
| 087 | R3rcfXSqsZM | Modern Physics: Special Relativity | 1:54:37 | 6877 | L (1.5h-2h) | 115 | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.durationSeconds |
| 088 | sGyXdCb0l50 | Special Relativity | 1:39:52 | 5992 | L (1.5h-2h) | 100 | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.durationSeconds |
| 089 | maqbS8sSxYA | Special Relativity | 1:54:45 | 6885 | L (1.5h-2h) | 115 | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.durationSeconds |
| 090 | hbmf0bB38h0 | Einstein's General Theory of Relativity | 1:38:28 | 5908 | L (1.5h-2h) | 98 | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.durationSeconds |
| 091 | s8UrYIZhm60 | Einstein's General Theory of Relativity | 1:47:37 | 6457 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.durationSeconds |
| 092 | hR7fWF_qBZI | Einstein's General Theory of Relativity | 1:50:41 | 6641 | L (1.5h-2h) | 111 | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.durationSeconds |
| 093 | ttMI0dmmkrE | Einstein's General Theory of Relativity | 1:39:12 | 5952 | L (1.5h-2h) | 99 | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.durationSeconds |
| 094 | WtPtxz3ef8U | Einstein's General Theory of Relativity | 1:52:16 | 6736 | L (1.5h-2h) | 112 | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.durationSeconds |
| 095 | Pm5ROyoaMZA | Einstein's General Theory of Relativity | 1:52:51 | 6771 | L (1.5h-2h) | 113 | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.durationSeconds |
| 096 | xOzVmC-4gpw | Einstein's General Theory of Relativity | 1:56:44 | 7004 | L (1.5h-2h) | 117 | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.durationSeconds |
| 097 | AC3TMizGpB8 | Einstein's General Theory of Relativity | 1:46:13 | 6373 | L (1.5h-2h) | 106 | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.durationSeconds |
| 098 | XG02Yw7u2mc | Einstein's General Theory of Relativity | 1:45:08 | 6308 | L (1.5h-2h) | 105 | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.durationSeconds |
| 099 | VCRG1uzc9xg | Einstein's General Theory of Relativity | 1:59:32 | 7172 | L (1.5h-2h) | 120 | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.durationSeconds |
| 100 | 6vdXlwDRRR8 | Einstein's General Theory of Relativity | 1:59:07 | 7147 | L (1.5h-2h) | 119 | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.durationSeconds |
| 101 | fVqYlSNqSQk | Einstein's General Theory of Relativity | 2:20:46 | 8446 | XL (>=2h) | 141 | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.durationSeconds |
| 102 | 32wIKaLkvc4 | Cosmology | 1:43:03 | 6183 | L (1.5h-2h) | 103 | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.durationSeconds |
| 103 | ERjkSbdn6-4 | Cosmology | 1:57:11 | 7031 | L (1.5h-2h) | 117 | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.durationSeconds |
| 104 | rYQTAJ50A44 | Cosmology | 2:00:27 | 7227 | XL (>=2h) | 120 | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.durationSeconds |
| 105 | KdBrQMkkDz8 | Cosmology | 2:12:39 | 7959 | XL (>=2h) | 133 | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.durationSeconds |
| 106 | H3D5HGZIP4s | Cosmology | 1:44:16 | 6256 | L (1.5h-2h) | 104 | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.durationSeconds |
| 107 | di8egIk4cWY | Cosmology | 1:44:43 | 6283 | L (1.5h-2h) | 105 | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.durationSeconds |
| 108 | KATSfJjZGVQ | Cosmology | 1:49:38 | 6578 | L (1.5h-2h) | 110 | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.durationSeconds |
| 109 | 9R57sdG61tA | Cosmology | 1:58:42 | 7122 | L (1.5h-2h) | 119 | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.durationSeconds |
| 110 | H1Zbp6__uNw | Modern Physics: Statistical Mechanics | 2:00:52 | 7252 | XL (>=2h) | 121 | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.durationSeconds |
| 111 | UeVm6U3tMFM | Modern Physics: Statistical Mechanics | 46:49 | 2809 | S (<1h) | 47 | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.durationSeconds |
| 112 | SmmGDn8OnTA | Modern Physics: Statistical Mechanics | 1:55:50 | 6950 | L (1.5h-2h) | 116 | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.durationSeconds |
| 113 | jny9W7NtlK4 | Modern Physics: Statistical Mechanics | 1:35:47 | 5747 | L (1.5h-2h) | 96 | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.durationSeconds |
| 114 | uEZWml2XYeo | Modern Physics: Statistical Mechanics | 1:47:44 | 6464 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.durationSeconds |
| 115 | DaDeF21kmMo | Modern Physics: Statistical Mechanics | 1:12:58 | 4378 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.durationSeconds |
| 116 | cU7bj4dNMwY | Modern Physics: Statistical Mechanics | 1:39:55 | 5995 | L (1.5h-2h) | 100 | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.durationSeconds |
| 117 | 830_4EVNu5M | Modern Physics: Statistical Mechanics | 1:37:32 | 5852 | L (1.5h-2h) | 98 | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.durationSeconds |
| 118 | ViKa9xZoMfo | Modern Physics: Statistical Mechanics | 1:32:32 | 5552 | L (1.5h-2h) | 93 | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.durationSeconds |
| 119 | YeS_eRfKSpU | Modern Physics: Statistical Mechanics | 1:40:45 | 6045 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.durationSeconds |
| 120 | 2eFvVzNF24g | New Revolutions in Particle Physics: Basic Concepts | 1:54:10 | 6850 | L (1.5h-2h) | 114 | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.durationSeconds |
| 121 | oT7bTr5YEO4 | New Revolutions in Particle Physics: Basic Concepts | 1:50:35 | 6635 | L (1.5h-2h) | 111 | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.durationSeconds |
| 122 | UgPBUJRrYz8 | New Revolutions in Particle Physics: Basic Concepts | 1:59:29 | 7169 | L (1.5h-2h) | 119 | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.durationSeconds |
| 123 | eA8X8IU_fWY | New Revolutions in Particle Physics: Basic Concepts | 1:51:43 | 6703 | L (1.5h-2h) | 112 | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.durationSeconds |
| 124 | TshXa3lGqQ8 | New Revolutions in Particle Physics: Basic Concepts | 1:58:27 | 7107 | L (1.5h-2h) | 118 | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.durationSeconds |
| 125 | wUySvFEwmj8 | New Revolutions in Particle Physics: Basic Concepts | 1:42:04 | 6124 | L (1.5h-2h) | 102 | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.durationSeconds |
| 126 | e22G9U7OlOc | New Revolutions in Particle Physics: Basic Concepts | 1:42:59 | 6179 | L (1.5h-2h) | 103 | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.durationSeconds |
| 127 | Xt09jVssi7k | New Revolutions in Particle Physics: Basic Concepts | 1:46:11 | 6371 | L (1.5h-2h) | 106 | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.durationSeconds |
| 128 | D7yXoNAg3J8 | New Revolutions in Particle Physics: Basic Concepts | 2:01:53 | 7313 | XL (>=2h) | 122 | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.durationSeconds |
| 129 | q-QaaKCvDUs | New Revolutions in Particle Physics: Basic Concepts | 1:34:51 | 5691 | L (1.5h-2h) | 95 | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.durationSeconds |
| 130 | Igl8hE3Eac0 | New Revolutions in Particle Physics: Standard Model | 1:37:17 | 5837 | L (1.5h-2h) | 97 | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.durationSeconds |
| 131 | yy989li6xgY | New Revolutions in Particle Physics: Standard Model | 1:38:29 | 5909 | L (1.5h-2h) | 98 | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.durationSeconds |
| 132 | DIEDkY2Y49s | New Revolutions in Particle Physics: Standard Model | 49:10 | 2950 | S (<1h) | 49 | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.durationSeconds |
| 133 | n88Qe-aAAYE | New Revolutions in Particle Physics: Standard Model | 1:41:32 | 6092 | L (1.5h-2h) | 102 | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.durationSeconds |
| 134 | 3g6RtyGjX3o | New Revolutions in Particle Physics: Standard Model | 1:34:42 | 5682 | L (1.5h-2h) | 95 | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.durationSeconds |
| 135 | 5rytN74EOi0 | New Revolutions in Particle Physics: Standard Model | 1:32:38 | 5558 | L (1.5h-2h) | 93 | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.durationSeconds |
| 136 | 7cKvhkFhXDk | New Revolutions in Particle Physics: Standard Model | 1:48:08 | 6488 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.durationSeconds |
| 137 | fw4K3sgza04 | New Revolutions in Particle Physics: Standard Model | 1:24:00 | 5040 | M (1h-1.5h) | 84 | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.durationSeconds |
| 138 | qzGY-BrCUgA | New Revolutions in Particle Physics: Standard Model | 1:35:34 | 5734 | L (1.5h-2h) | 96 | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.durationSeconds |
| 139 | QD8SEcoFyAw | New Revolutions in Particle Physics: Standard Model | 1:38:20 | 5900 | L (1.5h-2h) | 98 | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.durationSeconds |
| 140 | 25haxRuZQUk | String Theory and M-Theory | 1:46:55 | 6415 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.durationSeconds |
| 141 | -BleG7PBwEA | String Theory and M-Theory | 1:48:07 | 6487 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.durationSeconds |
| 142 | gCyImLu0HSI | String Theory and M-Theory | 1:45:47 | 6347 | L (1.5h-2h) | 106 | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.durationSeconds |
| 143 | CdgDLaxe2Q4 | String Theory and M-Theory | 1:23:37 | 5017 | M (1h-1.5h) | 84 | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.durationSeconds |
| 144 | -I7PjKyCnI0 | String Theory and M-Theory | 1:40:49 | 6049 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.durationSeconds |
| 145 | qllX-dkGfYI | String Theory and M-Theory | 1:24:24 | 5064 | M (1h-1.5h) | 84 | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.durationSeconds |
| 146 | V8XBsPIPKDg | String Theory and M-Theory | 1:22:30 | 4950 | M (1h-1.5h) | 83 | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.durationSeconds |
| 147 | s43SMaZHa50 | String Theory and M-Theory | 1:44:26 | 6266 | L (1.5h-2h) | 104 | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.durationSeconds |
| 148 | Tsav_xnegTk | String Theory and M-Theory | 1:55:56 | 6956 | L (1.5h-2h) | 116 | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.durationSeconds |
| 149 | L1_3Xp3rT3c | String Theory and M-Theory | 1:47:49 | 6469 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.durationSeconds |
| 150 | NZ-ElsvYKyo | Topics in String Theory | 1:34:28 | 5668 | L (1.5h-2h) | 94 | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.durationSeconds |
| 151 | dmS5J6xM5s0 | Topics in String Theory | 1:34:37 | 5677 | L (1.5h-2h) | 95 | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.durationSeconds |
| 152 | i1s5eOJ3V6k | Topics in String Theory | 1:40:51 | 6051 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.durationSeconds |
| 153 | SkEvsxg5Tu4 | Topics in String Theory | 1:36:10 | 5770 | L (1.5h-2h) | 96 | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.durationSeconds |
| 154 | EJrgKI8aXgQ | Topics in String Theory | 1:29:31 | 5371 | M (1h-1.5h) | 90 | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.durationSeconds |
| 155 | 5p4PvLUHH88 | Topics in String Theory | 1:00:23 | 3623 | M (1h-1.5h) | 60 | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.durationSeconds |
| 156 | kL0Bnf7RMUQ | Topics in String Theory | 1:42:17 | 6137 | L (1.5h-2h) | 102 | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.durationSeconds |
| 157 | ieHX2bGTMQg | Topics in String Theory | 1:44:26 | 6266 | L (1.5h-2h) | 104 | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.durationSeconds |
| 158 | jnItLp3NR5I | Topics in String Theory | 2:05:56 | 7556 | XL (>=2h) | 126 | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.durationSeconds |
| 159 | iJfw6lDlTuA | The Theoretical Minimum | 1:46:33 | 6393 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.durationSeconds |
| 160 | a6ANMKRBjA8 | The Theoretical Minimum | 1:59:04 | 7144 | L (1.5h-2h) | 119 | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.durationSeconds |
| 161 | -GO3SL5n30k | The Theoretical Minimum | 1:40:39 | 6039 | L (1.5h-2h) | 101 | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.durationSeconds |
| 162 | tRWBoossG0Y | The Theoretical Minimum | 1:47:23 | 6443 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.durationSeconds |
| 163 | sgQafF7tLSo | The Theoretical Minimum | 2:03:47 | 7427 | XL (>=2h) | 124 | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.durationSeconds |
| 164 | 1cLZsUEzUDs | The Theoretical Minimum | 1:42:59 | 6179 | L (1.5h-2h) | 103 | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.durationSeconds |
| 165 | QuW24mTDB8s | The Theoretical Minimum | 2:11:22 | 7882 | XL (>=2h) | 131 | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.durationSeconds |
| 166 | x0m2sQuAr34 | The Theoretical Minimum | 1:51:32 | 6692 | L (1.5h-2h) | 112 | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.durationSeconds |
| 167 | fTRKMAj5q_4 | The Theoretical Minimum | 1:36:07 | 5767 | L (1.5h-2h) | 96 | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.durationSeconds |
| 168 | dYtyslPtK8Y | The Theoretical Minimum | 1:46:31 | 6391 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.durationSeconds |
| 169 | 8mi0PoPvLvs | Advanced Quantum Mechanics | 1:40:06 | 6006 | L (1.5h-2h) | 100 | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.durationSeconds |
| 170 | 7O1NhGP07Xo | Advanced Quantum Mechanics | 1:48:27 | 6507 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.durationSeconds |
| 171 | LKYs_xwWKY4 | Advanced Quantum Mechanics | 1:57:36 | 7056 | L (1.5h-2h) | 118 | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.durationSeconds |
| 172 | ATxq2IEekk4 | Advanced Quantum Mechanics | 1:38:47 | 5927 | L (1.5h-2h) | 99 | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.durationSeconds |
| 173 | A7PZftS7uOA | Advanced Quantum Mechanics | 1:43:32 | 6212 | L (1.5h-2h) | 104 | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.durationSeconds |
| 174 | D36VXLx0hOc | Advanced Quantum Mechanics | 1:49:56 | 6596 | L (1.5h-2h) | 110 | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.durationSeconds |
| 175 | l6vR825BR3c | Advanced Quantum Mechanics | 1:27:17 | 5237 | M (1h-1.5h) | 87 | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.durationSeconds |
| 176 | 7G4C7scQX3A | Advanced Quantum Mechanics | 1:41:39 | 6099 | L (1.5h-2h) | 102 | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.durationSeconds |
| 177 | 7a1hon7NJ1M | Advanced Quantum Mechanics | 1:43:35 | 6215 | L (1.5h-2h) | 104 | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.durationSeconds |
| 178 | DQUJpT_iz8U | Advanced Quantum Mechanics | 1:23:37 | 5017 | M (1h-1.5h) | 84 | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.durationSeconds |
| 179 | JqNg819PiZY | Higgs Boson (single lecture) | 1:15:08 | 4508 | M (1h-1.5h) | 75 | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.durationSeconds |
| 180 | JuoVZkPBiKk | CS336 Language Modeling | 1:19:22 | 4762 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.durationSeconds |
| 181 | kuYAsz7zspQ | CS336 Language Modeling | 1:17:25 | 4645 | M (1h-1.5h) | 77 | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.durationSeconds |
| 182 | lVynu4bo1rY | CS336 Language Modeling | 1:29:14 | 5354 | M (1h-1.5h) | 89 | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.durationSeconds |
| 183 | cKSwj_qZ8Jg | CS336 Language Modeling | 1:26:21 | 5181 | M (1h-1.5h) | 86 | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.durationSeconds |
| 184 | izZba4UA7iY | CS336 Language Modeling | 1:18:39 | 4719 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.durationSeconds |
| 185 | xnDHaNUvHBg | CS336 Language Modeling | 1:26:41 | 5201 | M (1h-1.5h) | 87 | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.durationSeconds |
| 186 | SzpOcwdIL0Y | CS336 Language Modeling | 1:21:03 | 4863 | M (1h-1.5h) | 81 | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.durationSeconds |
| 187 | 6-cXp-aOmdg | CS336 Language Modeling | 1:20:11 | 4811 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.durationSeconds |
| 188 | Q15rhEWZPQ4 | CS336 Language Modeling | 1:17:57 | 4677 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.durationSeconds |
| 189 | EfM546A79aM | CS336 Language Modeling | 1:25:30 | 5130 | M (1h-1.5h) | 86 | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.durationSeconds |
| 190 | vTfEyOyzV9E | CS336 Language Modeling | 1:17:04 | 4624 | M (1h-1.5h) | 77 | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.durationSeconds |
| 191 | JpAxdTWQJxM | CS336 Language Modeling | 1:18:34 | 4714 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.durationSeconds |
| 192 | -qm0ln33G24 | CS336 Language Modeling | 1:22:02 | 4922 | M (1h-1.5h) | 82 | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.durationSeconds |
| 193 | 5sxHosTLPF8 | CS336 Language Modeling | 1:24:46 | 5086 | M (1h-1.5h) | 85 | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.durationSeconds |
| 194 | 2oH6PWPrYFo | CS336 Language Modeling | 1:19:55 | 4795 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.durationSeconds |
| 195 | dIFAi87Ws4E | CS336 Language Modeling | 1:15:51 | 4551 | M (1h-1.5h) | 76 | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.durationSeconds |
| 196 | 26FtD08ZpOU | CS336 Language Modeling | 1:17:40 | 4660 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.durationSeconds |
| 197 | 9EEm4iMAF5s | CS336 Language Modeling | 1:11:41 | 4301 | M (1h-1.5h) | 72 | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.durationSeconds |
| 198 | DATnpGoGhM8 | CS229 Machine Learning | 36:59 | 2219 | S (<1h) | 37 | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.durationSeconds |
| 199 | cmNIMjPYdgM | CS229 Machine Learning | 1:18:10 | 4690 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.durationSeconds |
| 200 | uJF_gL3jhxI | CS229 Machine Learning | 1:02:14 | 3734 | M (1h-1.5h) | 62 | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.durationSeconds |
| 201 | 8gVi4Rk21Eg | CS229 Machine Learning | 1:14:12 | 4452 | M (1h-1.5h) | 74 | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.durationSeconds |
| 202 | zRdE8A4UZes | CS229 Machine Learning | 1:21:38 | 4898 | M (1h-1.5h) | 82 | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.durationSeconds |
| 203 | llnEgyyuYkQ | CS229 Machine Learning | 1:18:27 | 4707 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.durationSeconds |
| 204 | fRM41w9jzQo | CS229 Machine Learning | 1:20:28 | 4828 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.durationSeconds |
| 205 | ne2ngVAoMG8 | CS229 Machine Learning | 1:02:13 | 3733 | M (1h-1.5h) | 62 | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.durationSeconds |
| 206 | bSmIGBCoffA | CS229 Machine Learning | 1:16:30 | 4590 | M (1h-1.5h) | 77 | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.durationSeconds |
| 207 | sUS-eTa0l6s | CS229 Machine Learning | 1:20:06 | 4806 | M (1h-1.5h) | 80 | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.durationSeconds |
| 208 | dqUMCzWjZSI | CS229 Machine Learning | 1:22:31 | 4951 | M (1h-1.5h) | 83 | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.durationSeconds |
| 209 | _kREM2UAiJ8 | CS229 Machine Learning | 1:15:57 | 4557 | M (1h-1.5h) | 76 | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.durationSeconds |
| 210 | lNTajqxxOn4 | CS229 Machine Learning | 1:00:42 | 3642 | M (1h-1.5h) | 61 | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.durationSeconds |
| 211 | pwQ0l4hFCVI | CS229 Machine Learning | 1:17:32 | 4652 | M (1h-1.5h) | 78 | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.durationSeconds |
| 212 | hHC-SF3utxg | CS229 Machine Learning | 1:13:19 | 4399 | M (1h-1.5h) | 73 | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.durationSeconds |
| 213 | xveNBYVTrqw | CS229 Machine Learning | 1:16:25 | 4585 | M (1h-1.5h) | 76 | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.durationSeconds |
| 214 | J7CossjMvEg | CS229 Machine Learning | 1:18:56 | 4736 | M (1h-1.5h) | 79 | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.durationSeconds |
| 215 | Ub3GoFaUcds | CME295 Transformers & LLMs | 1:41:59 | 6119 | L (1.5h-2h) | 102 | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.durationSeconds |
| 216 | yT84Y5zCnaA | CME295 Transformers & LLMs | 1:47:20 | 6440 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.durationSeconds |
| 217 | Q5baLehv5So | CME295 Transformers & LLMs | 1:48:45 | 6525 | L (1.5h-2h) | 109 | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.durationSeconds |
| 218 | VlA_jt_3Qc4 | CME295 Transformers & LLMs | 1:47:27 | 6447 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.durationSeconds |
| 219 | PmW_TMQ3l0I | CME295 Transformers & LLMs | 1:47:42 | 6462 | L (1.5h-2h) | 108 | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.durationSeconds |
| 220 | k5Fh-UgTuCo | CME295 Transformers & LLMs | 1:47:10 | 6430 | L (1.5h-2h) | 107 | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.durationSeconds |
| 221 | h-7S6HNq0Vg | CME295 Transformers & LLMs | 1:49:23 | 6563 | L (1.5h-2h) | 109 | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.durationSeconds |
| 222 | 8fNP4N46RRo | CME295 Transformers & LLMs | 1:49:25 | 6565 | L (1.5h-2h) | 109 | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.durationSeconds |
| 223 | Q86qzJ1K1Ss | CME295 Transformers & LLMs | 1:51:31 | 6691 | L (1.5h-2h) | 112 | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.durationSeconds |

## Series cost (INFERRED by summing durationSeconds)

| Series | Links | Seconds | Hours |
|---|---|---|---|
| CS224N NLP | 23 | 99159 | 27.54 |
| CS221 AI | 20 | 89614 | 24.89 |
| Modern Physics: Classical Mechanics | 9 | 53003 | 14.72 |
| Modern Physics: Quantum Mechanics | 10 | 65622 | 18.23 |
| Quantum Entanglements, Part 1 | 9 | 57547 | 15.99 |
| Quantum Entanglements, Part 3 | 8 | 52951 | 14.71 |
| Modern Physics: Special Relativity | 8 | 50188 | 13.94 |
| Special Relativity | 2 | 12877 | 3.58 |
| Einstein's General Theory of Relativity | 12 | 80915 | 22.48 |
| Cosmology | 8 | 54639 | 15.18 |
| Modern Physics: Statistical Mechanics | 10 | 57044 | 15.85 |
| New Revolutions in Particle Physics: Basic Concepts | 10 | 66142 | 18.37 |
| New Revolutions in Particle Physics: Standard Model | 10 | 55190 | 15.33 |
| String Theory and M-Theory | 10 | 60020 | 16.67 |
| Topics in String Theory | 9 | 52119 | 14.48 |
| The Theoretical Minimum | 10 | 66357 | 18.43 |
| Advanced Quantum Mechanics | 10 | 60872 | 16.91 |
| Higgs Boson (single lecture) | 1 | 4508 | 1.25 |
| CS336 Language Modeling | 18 | 86996 | 24.17 |
| CS229 Machine Learning | 17 | 74179 | 20.61 |
| CME295 Transformers & LLMs | 9 | 58242 | 16.18 |

- Corpus total: 1258184 s = 349.50 h (INFERRED).
## Four evidentiary buckets

### Evidence (Seen)

- 223 durationSeconds integers copied verbatim; 223 duration strings retained for traceability.

### Recovered Graph (Synthesised; INFERRED)

- Series totals and the corpus total are arithmetic sums of SEEN integers (INFERRED).
- Bucket distribution repeated from 04-duration-pacing.md: S (<1h)=8, M (1h-1.5h)=84, L (1.5h-2h)=121, XL (>=2h)=10.

### Limitations

- No monetary cost, compute-price or effort estimate beyond playback time is available.
- Playback at non-1x speed is not modelled.

### Unknowns

- Production compute cost, energy and instructor effort: UNKNOWN. Resolution step: obtain rate cards or production logs if required.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| durationSeconds for cost accounting | ADOPT | Single consistent integer axis. |
| Series totals for planning | ADOPT | Deterministic sums. |
| Monetary cost estimation | AVOID | No price data in packet. |
| Equating long duration with high value | AVOID | No content-quality evidence. |
| Coverage gap: adapt decision for this focus | ADAPT | Reuse with the stated evidence-class boundary retained. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Cost axis | duration string | durationSeconds integer | format-aware sum |
| 2 | Aggregation level | corpus only | corpus + per-series | group-by series |
| 3 | Bucket alignment | independent buckets | reuse of 04 buckets | cross-dossier consistency check |

## Closing report

- **Done:** 223 cost rows and per-series totals emitted.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No monetary or compute-cost model.
- **Open gates:** No gate: arithmetic on metadata only.
- **Next action:** Attach rate cards only if a funded study is authorised.

