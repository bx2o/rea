# RND-07 — Curriculum sequence

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-07 — curriculum sequencer (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Reconstruct a prerequisite reading order from title ordinals and durations only; no pedagogical claim is made from content. |
| Inputs | title and durationSeconds of all 223 links; no captions, no syllabus |
| Outputs | 07-sequence.md (223 rows + per-series chains) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | INFERRED for every ordering claim; LIMITATION where no ordinal exists |
| Cross-reference | 02-title-semantics.md · 06-taxonomy.md · 19-contradictions.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: lecture order, prerequisite chain and gaps.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Ordering rule (INFERRED)

1. Group by title-derived series. 2. Sort by the lecture ordinal parsed from the title. 3. Use durationSeconds only as a tiebreak when ordinals collide. 4. Use packet index as the final tiebreak. 5. Report gaps in the ordinal sequence. This is a reconstruction of *presentation order from titles*, not evidence of conceptual prerequisites or lecture content.

## Item-level sequence records (all 223 links)

| # | videoId | ordinal(s) | series | topic | duration s | Class | Citation |
|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | 1 | CS224N NLP | Intro and Word Vectors | 4817 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.title,.durationSeconds |
| 002 | nBor4jfWetQ | 2 | CS224N NLP | Word Vectors and Language Models | 4752 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.title,.durationSeconds |
| 003 | HnliVHU2g9U | 3 | CS224N NLP | Backpropagation, Neural Network | 4407 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.title,.durationSeconds |
| 004 | KVKvde-_MYc | 4 | CS224N NLP | Dependency Parsing | 4737 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.title,.durationSeconds |
| 005 | fyc0Jzr74y4 | 5 | CS224N NLP | Recurrent Neural Networks | 4732 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.title,.durationSeconds |
| 006 | Ba6Fn1-Jsfw | 6 | CS224N NLP | Sequence to Sequence Models | 4629 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.title,.durationSeconds |
| 007 | J7ruSOIzhrE | 7 | CS224N NLP | Attention, Final Projects and LLM Intro | 4664 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.title,.durationSeconds |
| 008 | LWMzyfvuehA | 8 | CS224N NLP | Self-Attention and Transformers | 4624 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.title,.durationSeconds |
| 009 | DGfCRXuNA2w | 9 | CS224N NLP | Pretraining | 4726 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.title,.durationSeconds |
| 010 | N9L32bFieEY | 11 | CS224N NLP | Natural Language Generation | 4705 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.title,.durationSeconds |
| 011 | 35X6zlhoCy4 | 10 | CS224N NLP | Post-training by Archit Sharma | 4782 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.title,.durationSeconds |
| 012 | TO0CqzqiArM | 11 | CS224N NLP | Benchmarking by Yann Dubois | 5064 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.title,.durationSeconds |
| 013 | UVX7SYGCKkA | 12 | CS224N NLP | Efficient Training, Shikhar Murty | 3752 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.title,.durationSeconds |
| 014 | tfVgHsKpRC8 | 13 | CS224N NLP | Brain-Computer Interfaces, Chaofei Fan | 4369 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.title,.durationSeconds |
| 015 | I0tj4Y7xaOQ | 14 | CS224N NLP | Reasoning and Agents by Shikhar Murty | 3822 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.title,.durationSeconds |
| 016 | dnF463_Ar9I | 15 | CS224N NLP | After DPO by Nathan Lambert | 4137 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.title,.durationSeconds |
| 017 | S8d-7v3f5MQ | 16 | CS224N NLP | ConvNets and TreeRNNs | 4316 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.title,.durationSeconds |
| 018 | NxH0Y78xcF4 | 18 | CS224N NLP | NLP, Linguistics, Philosophy | 4587 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.title,.durationSeconds |
| 019 | 5vfIT5LOkR0 | 16 | CS224N NLP | Multimodal Deep Learning, Douwe Kiela | 4703 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.title,.durationSeconds |
| 020 | cd3pRpEtjLs | 19 | CS224N NLP | Model Interpretability & Editing, Been Kim | 4302 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.title,.durationSeconds |
| 021 | 8j4wpU98Q74 | (none) | CS224N NLP | Python Tutorial, Manasi Sharma | 2834 | LIMITATION (no ordinal) | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.title,.durationSeconds |
| 022 | Uv0AIRr3ptg | (none) | CS224N NLP | PyTorch Tutorial,  Drew Kaul | 2821 | LIMITATION (no ordinal) | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.title,.durationSeconds |
| 023 | b80by3Xk_A8 | (none) | CS224N NLP | Hugging Face Tutorial, Eric Frankel | 2877 | LIMITATION (no ordinal) | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.title,.durationSeconds |
| 024 | yaLEGZuIIgE | 1 | CS221 AI | Course Overview and AI Foundations | 3987 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.title,.durationSeconds |
| 025 | ypZJaTqrNdk | 2 | CS221 AI | Learning I | 4351 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.title,.durationSeconds |
| 026 | Mbe5ICIUw5Q | 3 | CS221 AI | Learning II | 4368 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.title,.durationSeconds |
| 027 | 89NND-Ca0yY | 4 | CS221 AI | Learning III | 4306 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.title,.durationSeconds |
| 028 | fPESauMaJYA | 5 | CS221 AI | Search I | 4904 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.title,.durationSeconds |
| 029 | 4Iu4KPVbnAY | 6 | CS221 AI | Search II | 4792 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.title,.durationSeconds |
| 030 | 2ZtF1j3n6XE | 7 | CS221 AI | Markov Decision Processes | 4820 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.title,.durationSeconds |
| 031 | 34Hk2v2kwg4 | 8 | CS221 AI | Reinforcement Learning | 4696 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.title,.durationSeconds |
| 032 | lOMNskWVeD8 | 9 | CS221 AI | Policy Gradient | 4442 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.title,.durationSeconds |
| 033 | SMOD_GiRzb8 | 10 | CS221 AI | Games I | 4405 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.title,.durationSeconds |
| 034 | 9CKRoKFdS5Y | 11 | CS221 AI | Games II | 4428 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.title,.durationSeconds |
| 035 | ec2rCf4iIqU | 12 | CS221 AI | Bayesian Networks I | 4656 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.title,.durationSeconds |
| 036 | Dk7Kqqehzjk | 13 | CS221 AI | Bayesian Networks and Gibbs Sampling | 4554 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.title,.durationSeconds |
| 037 | 4d9V6Sxa6gU | 14 | CS221 AI | Bayesian Networks and Learning | 4831 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.title,.durationSeconds |
| 038 | Q7V13XriJEc | 15 | CS221 AI | Logic I | 4406 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.title,.durationSeconds |
| 039 | x9Mbqu06OVo | 16 | CS221 AI | Logic II | 4547 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.title,.durationSeconds |
| 040 | 3orP3u2-jcg | 17 | CS221 AI | Language Models | 4786 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.title,.durationSeconds |
| 041 | 071zJXhvNfM | 18 | CS221 AI | AI & Society | 4330 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.title,.durationSeconds |
| 042 | lPx5PF1ttkc | 19 | CS221 AI | AI Supply Chains | 4476 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.title,.durationSeconds |
| 043 | 5u5I5jvWR5k | 20 | CS221 AI | Fireside Chat, Conclusion | 3529 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.title,.durationSeconds |
| 044 | pyX8kQ-JzHI | 1 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 2870 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.title,.durationSeconds |
| 045 | h96SW0PfQcg | 2 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 6274 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.title,.durationSeconds |
| 046 | 3YARPNZrcIY | 3 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 5742 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.title,.durationSeconds |
| 047 | FZDy_Dccv4s | 4 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 6603 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.title,.durationSeconds |
| 048 | ZpRpI0D7P7Y | 5 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 6470 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.title,.durationSeconds |
| 049 | 14Yhzbn96Bc | 6 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 6769 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.title,.durationSeconds |
| 050 | 0mcxUD53rrM | 7 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 7222 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.title,.durationSeconds |
| 051 | gUUbl444r74 | 8 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 6168 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.title,.durationSeconds |
| 052 | NhNBW8a8-lI | 9 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | 4885 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.title,.durationSeconds |
| 053 | JzhlfbWBuQ8 | 1 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 6671 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.title,.durationSeconds |
| 054 | KokditqpAJg | 2 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 6664 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.title,.durationSeconds |
| 055 | epzh76hNl8I | 3 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 7010 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.title,.durationSeconds |
| 056 | oWe9brUwO0Q | 4 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 7174 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.title,.durationSeconds |
| 057 | LBFBQr_xKEM | 5 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 6948 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.title,.durationSeconds |
| 058 | tKbzlOU_ETk | 6 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 6448 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.title,.durationSeconds |
| 059 | ktcMKnNHTt4 | 7 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 5897 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.title,.durationSeconds |
| 060 | tiXP6dND6SY | 8 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 5927 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.title,.durationSeconds |
| 061 | 7vzKUoBfWUY | 9 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 6472 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.title,.durationSeconds |
| 062 | JIuU3xnOx7g | 10 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | 6411 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.title,.durationSeconds |
| 063 | 0Eeuqh9QfNI | 1 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 5735 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.title,.durationSeconds |
| 064 | VtBRKw1Ab7E | 2 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 6519 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.title,.durationSeconds |
| 065 | CaTF4QZ94Fk | 3 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 6414 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.title,.durationSeconds |
| 066 | 5vfo512fvlE | 4 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 6847 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.title,.durationSeconds |
| 067 | XlLsTaJn9AQ | 5 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 6299 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.title,.durationSeconds |
| 068 | xXBx8_19nyw | 6 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 7153 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.title,.durationSeconds |
| 069 | F3viANPhfD0 | 7 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 6296 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.title,.durationSeconds |
| 070 | C1erB9p5414 | 8 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 6463 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.title,.durationSeconds |
| 071 | qg-95d6OJJM | 9 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | 5821 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.title,.durationSeconds |
| 072 | 3ZEYa7SRRsU | 1 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 6358 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.title,.durationSeconds |
| 073 | 3mfNey1Z53k | 2,3 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 5939 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.title,.durationSeconds |
| 074 | hmoLr5hHPN8 | 4 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 5972 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.title,.durationSeconds |
| 075 | niHEq9i3B-4 | 5 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 6891 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.title,.durationSeconds |
| 076 | YTGvPL2qbFI | 6 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 6972 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.title,.durationSeconds |
| 077 | LLzRyBX1wF0 | 7 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 6086 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.title,.durationSeconds |
| 078 | 6gRhmeTjadw | 8 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 7766 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.title,.durationSeconds |
| 079 | Jm0sT3t-rb0 | 9 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | 6967 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.title,.durationSeconds |
| 080 | BAurgxtOdxY | 1 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 6563 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.title,.durationSeconds |
| 081 | AbrSKDvRTro | 2 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 5924 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.title,.durationSeconds |
| 082 | z4xwBcdk-5Q | 3 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 5975 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.title,.durationSeconds |
| 083 | BjUJra50bcY | 4 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 6032 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.title,.durationSeconds |
| 084 | vvCeOncgSoA | 5 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 6252 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.title,.durationSeconds |
| 085 | mIx_3veuTok | 6 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 6051 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.title,.durationSeconds |
| 086 | t2drgkIuJGU | 7 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 6514 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.title,.durationSeconds |
| 087 | R3rcfXSqsZM | 8 | Modern Physics: Special Relativity | Modern Physics: Special Relativity | 6877 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.title,.durationSeconds |
| 088 | sGyXdCb0l50 | 9 | Special Relativity | Lecture 9 | 5992 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.title,.durationSeconds |
| 089 | maqbS8sSxYA | 10 | Special Relativity | Lecture 10 | 6885 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.title,.durationSeconds |
| 090 | hbmf0bB38h0 | 1 | Einstein's General Theory of Relativity | Lecture 1 | 5908 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.title,.durationSeconds |
| 091 | s8UrYIZhm60 | 2 | Einstein's General Theory of Relativity | Lecture 2 | 6457 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.title,.durationSeconds |
| 092 | hR7fWF_qBZI | 3 | Einstein's General Theory of Relativity | Lecture 3 | 6641 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.title,.durationSeconds |
| 093 | ttMI0dmmkrE | 4 | Einstein's General Theory of Relativity | Lecture 4 | 5952 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.title,.durationSeconds |
| 094 | WtPtxz3ef8U | 5 | Einstein's General Theory of Relativity | Lecture 5 | 6736 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.title,.durationSeconds |
| 095 | Pm5ROyoaMZA | 6 | Einstein's General Theory of Relativity | Lecture 6 | 6771 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.title,.durationSeconds |
| 096 | xOzVmC-4gpw | 7 | Einstein's General Theory of Relativity | Lecture 7 | 7004 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.title,.durationSeconds |
| 097 | AC3TMizGpB8 | 8 | Einstein's General Theory of Relativity | Lecture 8 | 6373 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.title,.durationSeconds |
| 098 | XG02Yw7u2mc | 9 | Einstein's General Theory of Relativity | Lecture 9 | 6308 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.title,.durationSeconds |
| 099 | VCRG1uzc9xg | 10 | Einstein's General Theory of Relativity | Lecture 10 | 7172 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.title,.durationSeconds |
| 100 | 6vdXlwDRRR8 | 11 | Einstein's General Theory of Relativity | Lecture 11 | 7147 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.title,.durationSeconds |
| 101 | fVqYlSNqSQk | 12 | Einstein's General Theory of Relativity | Lecture 12 | 8446 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.title,.durationSeconds |
| 102 | 32wIKaLkvc4 | 1 | Cosmology | Lecture 1 | 6183 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.title,.durationSeconds |
| 103 | ERjkSbdn6-4 | 2 | Cosmology | Lecture 2 | 7031 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.title,.durationSeconds |
| 104 | rYQTAJ50A44 | 3 | Cosmology | Lecture 3 | 7227 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.title,.durationSeconds |
| 105 | KdBrQMkkDz8 | 4 | Cosmology | Lecture 4 | 7959 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.title,.durationSeconds |
| 106 | H3D5HGZIP4s | 5 | Cosmology | Lecture 5 | 6256 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.title,.durationSeconds |
| 107 | di8egIk4cWY | 6 | Cosmology | Lecture 6 | 6283 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.title,.durationSeconds |
| 108 | KATSfJjZGVQ | 7 | Cosmology | Lecture 7 | 6578 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.title,.durationSeconds |
| 109 | 9R57sdG61tA | 8 | Cosmology | Lecture 8 | 7122 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.title,.durationSeconds |
| 110 | H1Zbp6__uNw | 1 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 7252 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.title,.durationSeconds |
| 111 | UeVm6U3tMFM | 2 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 2809 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.title,.durationSeconds |
| 112 | SmmGDn8OnTA | 3 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 6950 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.title,.durationSeconds |
| 113 | jny9W7NtlK4 | 4 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 5747 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.title,.durationSeconds |
| 114 | uEZWml2XYeo | 5 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 6464 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.title,.durationSeconds |
| 115 | DaDeF21kmMo | 6 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 4378 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.title,.durationSeconds |
| 116 | cU7bj4dNMwY | 7 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 5995 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.title,.durationSeconds |
| 117 | 830_4EVNu5M | 8 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 5852 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.title,.durationSeconds |
| 118 | ViKa9xZoMfo | 9 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 5552 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.title,.durationSeconds |
| 119 | YeS_eRfKSpU | 10 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | 6045 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.title,.durationSeconds |
| 120 | 2eFvVzNF24g | 1 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 6850 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.title,.durationSeconds |
| 121 | oT7bTr5YEO4 | 2 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 6635 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.title,.durationSeconds |
| 122 | UgPBUJRrYz8 | 3 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 7169 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.title,.durationSeconds |
| 123 | eA8X8IU_fWY | 4 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 6703 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.title,.durationSeconds |
| 124 | TshXa3lGqQ8 | 5 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 7107 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.title,.durationSeconds |
| 125 | wUySvFEwmj8 | 6 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 6124 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.title,.durationSeconds |
| 126 | e22G9U7OlOc | 7 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 6179 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.title,.durationSeconds |
| 127 | Xt09jVssi7k | 8 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 6371 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.title,.durationSeconds |
| 128 | D7yXoNAg3J8 | 9 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 7313 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.title,.durationSeconds |
| 129 | q-QaaKCvDUs | 10 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | 5691 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.title,.durationSeconds |
| 130 | Igl8hE3Eac0 | 1 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5837 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.title,.durationSeconds |
| 131 | yy989li6xgY | 2 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5909 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.title,.durationSeconds |
| 132 | DIEDkY2Y49s | 3 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 2950 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.title,.durationSeconds |
| 133 | n88Qe-aAAYE | 4 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 6092 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.title,.durationSeconds |
| 134 | 3g6RtyGjX3o | 5 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5682 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.title,.durationSeconds |
| 135 | 5rytN74EOi0 | 6 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5558 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.title,.durationSeconds |
| 136 | 7cKvhkFhXDk | 7 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 6488 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.title,.durationSeconds |
| 137 | fw4K3sgza04 | 8 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5040 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.title,.durationSeconds |
| 138 | qzGY-BrCUgA | 9 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5734 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.title,.durationSeconds |
| 139 | QD8SEcoFyAw | 10 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | 5900 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.title,.durationSeconds |
| 140 | 25haxRuZQUk | 1 | String Theory and M-Theory | String Theory and M-Theory | 6415 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.title,.durationSeconds |
| 141 | -BleG7PBwEA | 2 | String Theory and M-Theory | String Theory and M-Theory | 6487 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.title,.durationSeconds |
| 142 | gCyImLu0HSI | 3 | String Theory and M-Theory | String Theory and M-Theory | 6347 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.title,.durationSeconds |
| 143 | CdgDLaxe2Q4 | 4 | String Theory and M-Theory | String Theory and M-Theory | 5017 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.title,.durationSeconds |
| 144 | -I7PjKyCnI0 | 5 | String Theory and M-Theory | String Theory and M-Theory | 6049 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.title,.durationSeconds |
| 145 | qllX-dkGfYI | 6 | String Theory and M-Theory | String Theory and M-Theory | 5064 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.title,.durationSeconds |
| 146 | V8XBsPIPKDg | 7 | String Theory and M-Theory | String Theory and M-Theory | 4950 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.title,.durationSeconds |
| 147 | s43SMaZHa50 | 8 | String Theory and M-Theory | String Theory and M-Theory | 6266 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.title,.durationSeconds |
| 148 | Tsav_xnegTk | 9 | String Theory and M-Theory | String Theory and M-Theory | 6956 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.title,.durationSeconds |
| 149 | L1_3Xp3rT3c | 10 | String Theory and M-Theory | String Theory and M-Theory | 6469 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.title,.durationSeconds |
| 150 | NZ-ElsvYKyo | 1 | Topics in String Theory | Topics in String Theory | 5668 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.title,.durationSeconds |
| 151 | dmS5J6xM5s0 | 2 | Topics in String Theory | Topics in String Theory | 5677 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.title,.durationSeconds |
| 152 | i1s5eOJ3V6k | 3 | Topics in String Theory | Topics in String Theory | 6051 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.title,.durationSeconds |
| 153 | SkEvsxg5Tu4 | 4 | Topics in String Theory | Topics in String Theory | 5770 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.title,.durationSeconds |
| 154 | EJrgKI8aXgQ | 5 | Topics in String Theory | Topics in String Theory | 5371 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.title,.durationSeconds |
| 155 | 5p4PvLUHH88 | 6 | Topics in String Theory | Topics in String Theory | 3623 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.title,.durationSeconds |
| 156 | kL0Bnf7RMUQ | 7 | Topics in String Theory | Topics in String Theory | 6137 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.title,.durationSeconds |
| 157 | ieHX2bGTMQg | 8 | Topics in String Theory | Topics in String Theory | 6266 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.title,.durationSeconds |
| 158 | jnItLp3NR5I | 9 | Topics in String Theory | Topics in String Theory | 7556 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.title,.durationSeconds |
| 159 | iJfw6lDlTuA | 1 | The Theoretical Minimum | The Theoretical Minimum | 6393 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.title,.durationSeconds |
| 160 | a6ANMKRBjA8 | 2 | The Theoretical Minimum | The Theoretical Minimum | 7144 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.title,.durationSeconds |
| 161 | -GO3SL5n30k | 3 | The Theoretical Minimum | The Theoretical Minimum | 6039 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.title,.durationSeconds |
| 162 | tRWBoossG0Y | 4 | The Theoretical Minimum | The Theoretical Minimum | 6443 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.title,.durationSeconds |
| 163 | sgQafF7tLSo | 5 | The Theoretical Minimum | The Theoretical Minimum | 7427 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.title,.durationSeconds |
| 164 | 1cLZsUEzUDs | 6 | The Theoretical Minimum | The Theoretical Minimum | 6179 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.title,.durationSeconds |
| 165 | QuW24mTDB8s | 7 | The Theoretical Minimum | The Theoretical Minimum | 7882 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.title,.durationSeconds |
| 166 | x0m2sQuAr34 | 8 | The Theoretical Minimum | The Theoretical Minimum | 6692 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.title,.durationSeconds |
| 167 | fTRKMAj5q_4 | 9 | The Theoretical Minimum | The Theoretical Minimum | 5767 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.title,.durationSeconds |
| 168 | dYtyslPtK8Y | 10 | The Theoretical Minimum | The Theoretical Minimum | 6391 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.title,.durationSeconds |
| 169 | 8mi0PoPvLvs | 1 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 6006 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.title,.durationSeconds |
| 170 | 7O1NhGP07Xo | 2 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 6507 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.title,.durationSeconds |
| 171 | LKYs_xwWKY4 | 3 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 7056 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.title,.durationSeconds |
| 172 | ATxq2IEekk4 | 4 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 5927 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.title,.durationSeconds |
| 173 | A7PZftS7uOA | 5 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 6212 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.title,.durationSeconds |
| 174 | D36VXLx0hOc | 6 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 6596 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.title,.durationSeconds |
| 175 | l6vR825BR3c | 7 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 5237 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.title,.durationSeconds |
| 176 | 7G4C7scQX3A | 8 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 6099 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.title,.durationSeconds |
| 177 | 7a1hon7NJ1M | 9 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 6215 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.title,.durationSeconds |
| 178 | DQUJpT_iz8U | 10 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | 5017 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.title,.durationSeconds |
| 179 | JqNg819PiZY | (none) | Higgs Boson (single lecture) | Higgs Boson (single lecture) | 4508 | LIMITATION (no ordinal) | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.title,.durationSeconds |
| 180 | JuoVZkPBiKk | 1 | CS336 Language Modeling | Overview, Tokenization | 4762 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.title,.durationSeconds |
| 181 | kuYAsz7zspQ | 2 | CS336 Language Modeling | PyTorch (einops) | 4645 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.title,.durationSeconds |
| 182 | lVynu4bo1rY | 3 | CS336 Language Modeling | Architectures | 5354 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.title,.durationSeconds |
| 183 | cKSwj_qZ8Jg | 4 | CS336 Language Modeling | Attention Alternatives | 5181 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.title,.durationSeconds |
| 184 | izZba4UA7iY | 5 | CS336 Language Modeling | GPUs, TPUs | 4719 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.title,.durationSeconds |
| 185 | xnDHaNUvHBg | 6 | CS336 Language Modeling | Kernels, Triton, XLA | 5201 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.title,.durationSeconds |
| 186 | SzpOcwdIL0Y | 7 | CS336 Language Modeling | Parallelism | 4863 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.title,.durationSeconds |
| 187 | 6-cXp-aOmdg | 8 | CS336 Language Modeling | Parallelism | 4811 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.title,.durationSeconds |
| 188 | Q15rhEWZPQ4 | 9 | CS336 Language Modeling | Scaling Laws | 4677 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.title,.durationSeconds |
| 189 | EfM546A79aM | 10 | CS336 Language Modeling | Inference | 5130 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.title,.durationSeconds |
| 190 | vTfEyOyzV9E | 11 | CS336 Language Modeling | Scaling Laws | 4624 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.title,.durationSeconds |
| 191 | JpAxdTWQJxM | 12 | CS336 Language Modeling | Evaluation | 4714 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.title,.durationSeconds |
| 192 | -qm0ln33G24 | 13 | CS336 Language Modeling | Data (Sources, Datasets) | 4922 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.title,.durationSeconds |
| 193 | 5sxHosTLPF8 | 14 | CS336 Language Modeling | Data | 5086 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.title,.durationSeconds |
| 194 | 2oH6PWPrYFo | 15 | CS336 Language Modeling | Mid/Post-Training | 4795 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.title,.durationSeconds |
| 195 | dIFAi87Ws4E | 16 | CS336 Language Modeling | Post-Training - RLVR | 4551 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.title,.durationSeconds |
| 196 | 26FtD08ZpOU | 17 | CS336 Language Modeling | Alignment - Multimodality | 4660 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.title,.durationSeconds |
| 197 | 9EEm4iMAF5s | (none) | CS336 Language Modeling | Guest Lecture: Dan Fu | 4301 | LIMITATION (no ordinal) | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.title,.durationSeconds |
| 198 | DATnpGoGhM8 | 1 | CS229 Machine Learning | Introduction | 2219 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.title,.durationSeconds |
| 199 | cmNIMjPYdgM | 2 | CS229 Machine Learning | Supervised Learning Setup | 4690 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.title,.durationSeconds |
| 200 | uJF_gL3jhxI | 3 | CS229 Machine Learning | Weighted Least Squares | 3734 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.title,.durationSeconds |
| 201 | 8gVi4Rk21Eg | 4 | CS229 Machine Learning | Exponential Family, GLMs Classification | 4452 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.title,.durationSeconds |
| 202 | zRdE8A4UZes | 5 | CS229 Machine Learning | Gaussian Discriminant Analysis | 4898 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.title,.durationSeconds |
| 203 | llnEgyyuYkQ | 6 | CS229 Machine Learning | Dataset Split, ML Advice | 4707 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.title,.durationSeconds |
| 204 | fRM41w9jzQo | 7 | CS229 Machine Learning | Neural Networks 1 (Architecture) | 4828 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.title,.durationSeconds |
| 205 | ne2ngVAoMG8 | 8 | CS229 Machine Learning | Neural Networks 2 (Backprop) | 3733 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.title,.durationSeconds |
| 206 | bSmIGBCoffA | 9 | CS229 Machine Learning | K-Means and GMM (non-EM) | 4590 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.title,.durationSeconds |
| 207 | sUS-eTa0l6s | 10 | CS229 Machine Learning | GMM (EM), PCA | 4806 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.title,.durationSeconds |
| 208 | dqUMCzWjZSI | 11 | CS229 Machine Learning | Diffusion Models | 4951 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.title,.durationSeconds |
| 209 | _kREM2UAiJ8 | 12 | CS229 Machine Learning | Representation Learning | 4557 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.title,.durationSeconds |
| 210 | lNTajqxxOn4 | 13 | CS229 Machine Learning | LLMs, Next-Word Prediction Loss | 3642 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.title,.durationSeconds |
| 211 | pwQ0l4hFCVI | 14 | CS229 Machine Learning | Transformers, In-Context Learning | 4652 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.title,.durationSeconds |
| 212 | hHC-SF3utxg | 16 | CS229 Machine Learning | Basic Concept in RL, Policy Gradient | 4399 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.title,.durationSeconds |
| 213 | xveNBYVTrqw | 18 | CS229 Machine Learning | GMM (EM), PCA | 4585 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.title,.durationSeconds |
| 214 | J7CossjMvEg | 20 | CS229 Machine Learning | GMM (EM), PCA | 4736 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.title,.durationSeconds |
| 215 | Ub3GoFaUcds | 1 | CME295 Transformers & LLMs | Transformer | 6119 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.title,.durationSeconds |
| 216 | yT84Y5zCnaA | 2 | CME295 Transformers & LLMs | Transformer-Based Models & Tricks | 6440 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.title,.durationSeconds |
| 217 | Q5baLehv5So | 3 | CME295 Transformers & LLMs | Tranformers & Large Language Models | 6525 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.title,.durationSeconds |
| 218 | VlA_jt_3Qc4 | 4 | CME295 Transformers & LLMs | LLM Training | 6447 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.title,.durationSeconds |
| 219 | PmW_TMQ3l0I | 5 | CME295 Transformers & LLMs | LLM tuning | 6462 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.title,.durationSeconds |
| 220 | k5Fh-UgTuCo | 6 | CME295 Transformers & LLMs | LLM Reasoning | 6430 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.title,.durationSeconds |
| 221 | h-7S6HNq0Vg | 7 | CME295 Transformers & LLMs | Agentic LLMs | 6563 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.title,.durationSeconds |
| 222 | 8fNP4N46RRo | 8 | CME295 Transformers & LLMs | LLM Evaluation | 6565 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.title,.durationSeconds |
| 223 | Q86qzJ1K1Ss | 9 | CME295 Transformers & LLMs | Recap & Current Trends | 6691 | INFERRED (ordinal) | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.title,.durationSeconds |

## Reconstructed chains (INFERRED)

### Advanced Quantum Mechanics (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — 8mi0PoPvLvs — Advanced Quantum Mechanics — 1:40:06
2. 2 — 7O1NhGP07Xo — Advanced Quantum Mechanics — 1:48:27
3. 3 — LKYs_xwWKY4 — Advanced Quantum Mechanics — 1:57:36
4. 4 — ATxq2IEekk4 — Advanced Quantum Mechanics — 1:38:47
5. 5 — A7PZftS7uOA — Advanced Quantum Mechanics — 1:43:32
6. 6 — D36VXLx0hOc — Advanced Quantum Mechanics — 1:49:56
7. 7 — l6vR825BR3c — Advanced Quantum Mechanics — 1:27:17
8. 8 — 7G4C7scQX3A — Advanced Quantum Mechanics — 1:41:39
9. 9 — 7a1hon7NJ1M — Advanced Quantum Mechanics — 1:43:35
10. 10 — DQUJpT_iz8U — Advanced Quantum Mechanics — 1:23:37

Missing ordinals in title-derived chain: none.

### CME295 Transformers & LLMs (9 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — Ub3GoFaUcds — Transformer — 1:41:59
2. 2 — yT84Y5zCnaA — Transformer-Based Models & Tricks — 1:47:20
3. 3 — Q5baLehv5So — Tranformers & Large Language Models — 1:48:45
4. 4 — VlA_jt_3Qc4 — LLM Training — 1:47:27
5. 5 — PmW_TMQ3l0I — LLM tuning — 1:47:42
6. 6 — k5Fh-UgTuCo — LLM Reasoning — 1:47:10
7. 7 — h-7S6HNq0Vg — Agentic LLMs — 1:49:23
8. 8 — 8fNP4N46RRo — LLM Evaluation — 1:49:25
9. 9 — Q86qzJ1K1Ss — Recap & Current Trends — 1:51:31

Missing ordinals in title-derived chain: none.

### Cosmology (8 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — 32wIKaLkvc4 — Lecture 1 — 1:43:03
2. 2 — ERjkSbdn6-4 — Lecture 2 — 1:57:11
3. 3 — rYQTAJ50A44 — Lecture 3 — 2:00:27
4. 4 — KdBrQMkkDz8 — Lecture 4 — 2:12:39
5. 5 — H3D5HGZIP4s — Lecture 5 — 1:44:16
6. 6 — di8egIk4cWY — Lecture 6 — 1:44:43
7. 7 — KATSfJjZGVQ — Lecture 7 — 1:49:38
8. 8 — 9R57sdG61tA — Lecture 8 — 1:58:42

Missing ordinals in title-derived chain: none.

### CS221 AI (20 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — yaLEGZuIIgE — Course Overview and AI Foundations — 1:06:27
2. 2 — ypZJaTqrNdk — Learning I — 1:12:31
3. 3 — Mbe5ICIUw5Q — Learning II — 1:12:48
4. 4 — 89NND-Ca0yY — Learning III — 1:11:46
5. 5 — fPESauMaJYA — Search I — 1:21:44
6. 6 — 4Iu4KPVbnAY — Search II — 1:19:52
7. 7 — 2ZtF1j3n6XE — Markov Decision Processes — 1:20:20
8. 8 — 34Hk2v2kwg4 — Reinforcement Learning — 1:18:16
9. 9 — lOMNskWVeD8 — Policy Gradient — 1:14:02
10. 10 — SMOD_GiRzb8 — Games I — 1:13:25
11. 11 — 9CKRoKFdS5Y — Games II — 1:13:48
12. 12 — ec2rCf4iIqU — Bayesian Networks I — 1:17:36
13. 13 — Dk7Kqqehzjk — Bayesian Networks and Gibbs Sampling — 1:15:54
14. 14 — 4d9V6Sxa6gU — Bayesian Networks and Learning — 1:20:31
15. 15 — Q7V13XriJEc — Logic I — 1:13:26
16. 16 — x9Mbqu06OVo — Logic II — 1:15:47
17. 17 — 3orP3u2-jcg — Language Models — 1:19:46
18. 18 — 071zJXhvNfM — AI & Society — 1:12:10
19. 19 — lPx5PF1ttkc — AI Supply Chains — 1:14:36
20. 20 — 5u5I5jvWR5k — Fireside Chat, Conclusion — 58:49

Missing ordinals in title-derived chain: none.

### CS224N NLP (23 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — DzpHeXVSC5I — Intro and Word Vectors — 1:20:17
2. 2 — nBor4jfWetQ — Word Vectors and Language Models — 1:19:12
3. 3 — HnliVHU2g9U — Backpropagation, Neural Network — 1:13:27
4. 4 — KVKvde-_MYc — Dependency Parsing — 1:18:57
5. 5 — fyc0Jzr74y4 — Recurrent Neural Networks — 1:18:52
6. 6 — Ba6Fn1-Jsfw — Sequence to Sequence Models — 1:17:09
7. 7 — J7ruSOIzhrE — Attention, Final Projects and LLM Intro — 1:17:44
8. 8 — LWMzyfvuehA — Self-Attention and Transformers — 1:17:04
9. 9 — DGfCRXuNA2w — Pretraining — 1:18:46
10. 10 — 35X6zlhoCy4 — Post-training by Archit Sharma — 1:19:42
11. 11 — N9L32bFieEY — Natural Language Generation — 1:18:25
12. 11 — TO0CqzqiArM — Benchmarking by Yann Dubois — 1:24:24
13. 12 — UVX7SYGCKkA — Efficient Training, Shikhar Murty — 1:02:32
14. 13 — tfVgHsKpRC8 — Brain-Computer Interfaces, Chaofei Fan — 1:12:49
15. 14 — I0tj4Y7xaOQ — Reasoning and Agents by Shikhar Murty — 1:03:42
16. 15 — dnF463_Ar9I — After DPO by Nathan Lambert — 1:08:57
17. 16 — S8d-7v3f5MQ — ConvNets and TreeRNNs — 1:11:56
18. 16 — 5vfIT5LOkR0 — Multimodal Deep Learning, Douwe Kiela — 1:18:23
19. 18 — NxH0Y78xcF4 — NLP, Linguistics, Philosophy — 1:16:27
20. 19 — cd3pRpEtjLs — Model Interpretability & Editing, Been Kim — 1:11:42
21. no ordinal — Uv0AIRr3ptg — PyTorch Tutorial,  Drew Kaul — 47:01
22. no ordinal — 8j4wpU98Q74 — Python Tutorial, Manasi Sharma — 47:14
23. no ordinal — b80by3Xk_A8 — Hugging Face Tutorial, Eric Frankel — 47:57

Missing ordinals in title-derived chain: 17.

### CS229 Machine Learning (17 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — DATnpGoGhM8 — Introduction — 36:59
2. 2 — cmNIMjPYdgM — Supervised Learning Setup — 1:18:10
3. 3 — uJF_gL3jhxI — Weighted Least Squares — 1:02:14
4. 4 — 8gVi4Rk21Eg — Exponential Family, GLMs Classification — 1:14:12
5. 5 — zRdE8A4UZes — Gaussian Discriminant Analysis — 1:21:38
6. 6 — llnEgyyuYkQ — Dataset Split, ML Advice — 1:18:27
7. 7 — fRM41w9jzQo — Neural Networks 1 (Architecture) — 1:20:28
8. 8 — ne2ngVAoMG8 — Neural Networks 2 (Backprop) — 1:02:13
9. 9 — bSmIGBCoffA — K-Means and GMM (non-EM) — 1:16:30
10. 10 — sUS-eTa0l6s — GMM (EM), PCA — 1:20:06
11. 11 — dqUMCzWjZSI — Diffusion Models — 1:22:31
12. 12 — _kREM2UAiJ8 — Representation Learning — 1:15:57
13. 13 — lNTajqxxOn4 — LLMs, Next-Word Prediction Loss — 1:00:42
14. 14 — pwQ0l4hFCVI — Transformers, In-Context Learning — 1:17:32
15. 16 — hHC-SF3utxg — Basic Concept in RL, Policy Gradient — 1:13:19
16. 18 — xveNBYVTrqw — GMM (EM), PCA — 1:16:25
17. 20 — J7CossjMvEg — GMM (EM), PCA — 1:18:56

Missing ordinals in title-derived chain: 15, 17, 19.

### CS336 Language Modeling (18 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — JuoVZkPBiKk — Overview, Tokenization — 1:19:22
2. 2 — kuYAsz7zspQ — PyTorch (einops) — 1:17:25
3. 3 — lVynu4bo1rY — Architectures — 1:29:14
4. 4 — cKSwj_qZ8Jg — Attention Alternatives — 1:26:21
5. 5 — izZba4UA7iY — GPUs, TPUs — 1:18:39
6. 6 — xnDHaNUvHBg — Kernels, Triton, XLA — 1:26:41
7. 7 — SzpOcwdIL0Y — Parallelism — 1:21:03
8. 8 — 6-cXp-aOmdg — Parallelism — 1:20:11
9. 9 — Q15rhEWZPQ4 — Scaling Laws — 1:17:57
10. 10 — EfM546A79aM — Inference — 1:25:30
11. 11 — vTfEyOyzV9E — Scaling Laws — 1:17:04
12. 12 — JpAxdTWQJxM — Evaluation — 1:18:34
13. 13 — -qm0ln33G24 — Data (Sources, Datasets) — 1:22:02
14. 14 — 5sxHosTLPF8 — Data — 1:24:46
15. 15 — 2oH6PWPrYFo — Mid/Post-Training — 1:19:55
16. 16 — dIFAi87Ws4E — Post-Training - RLVR — 1:15:51
17. 17 — 26FtD08ZpOU — Alignment - Multimodality — 1:17:40
18. no ordinal — 9EEm4iMAF5s — Guest Lecture: Dan Fu — 1:11:41

Missing ordinals in title-derived chain: none.

### Einstein's General Theory of Relativity (12 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — hbmf0bB38h0 — Lecture 1 — 1:38:28
2. 2 — s8UrYIZhm60 — Lecture 2 — 1:47:37
3. 3 — hR7fWF_qBZI — Lecture 3 — 1:50:41
4. 4 — ttMI0dmmkrE — Lecture 4 — 1:39:12
5. 5 — WtPtxz3ef8U — Lecture 5 — 1:52:16
6. 6 — Pm5ROyoaMZA — Lecture 6 — 1:52:51
7. 7 — xOzVmC-4gpw — Lecture 7 — 1:56:44
8. 8 — AC3TMizGpB8 — Lecture 8 — 1:46:13
9. 9 — XG02Yw7u2mc — Lecture 9 — 1:45:08
10. 10 — VCRG1uzc9xg — Lecture 10 — 1:59:32
11. 11 — 6vdXlwDRRR8 — Lecture 11 — 1:59:07
12. 12 — fVqYlSNqSQk — Lecture 12 — 2:20:46

Missing ordinals in title-derived chain: none.

### Higgs Boson (single lecture) (1 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. no ordinal — JqNg819PiZY — Higgs Boson (single lecture) — 1:15:08

Missing ordinals in title-derived chain: none.

### Modern Physics: Classical Mechanics (9 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — pyX8kQ-JzHI — Modern Physics: Classical Mechanics — 47:50
2. 2 — h96SW0PfQcg — Modern Physics: Classical Mechanics — 1:44:34
3. 3 — 3YARPNZrcIY — Modern Physics: Classical Mechanics — 1:35:42
4. 4 — FZDy_Dccv4s — Modern Physics: Classical Mechanics — 1:50:03
5. 5 — ZpRpI0D7P7Y — Modern Physics: Classical Mechanics — 1:47:50
6. 6 — 14Yhzbn96Bc — Modern Physics: Classical Mechanics — 1:52:49
7. 7 — 0mcxUD53rrM — Modern Physics: Classical Mechanics — 2:00:22
8. 8 — gUUbl444r74 — Modern Physics: Classical Mechanics — 1:42:48
9. 9 — NhNBW8a8-lI — Modern Physics: Classical Mechanics — 1:21:25

Missing ordinals in title-derived chain: none.

### Modern Physics: Quantum Mechanics (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — JzhlfbWBuQ8 — Modern Physics: Quantum Mechanics — 1:51:11
2. 2 — KokditqpAJg — Modern Physics: Quantum Mechanics — 1:51:04
3. 3 — epzh76hNl8I — Modern Physics: Quantum Mechanics — 1:56:50
4. 4 — oWe9brUwO0Q — Modern Physics: Quantum Mechanics — 1:59:34
5. 5 — LBFBQr_xKEM — Modern Physics: Quantum Mechanics — 1:55:48
6. 6 — tKbzlOU_ETk — Modern Physics: Quantum Mechanics — 1:47:28
7. 7 — ktcMKnNHTt4 — Modern Physics: Quantum Mechanics — 1:38:17
8. 8 — tiXP6dND6SY — Modern Physics: Quantum Mechanics — 1:38:47
9. 9 — 7vzKUoBfWUY — Modern Physics: Quantum Mechanics — 1:47:52
10. 10 — JIuU3xnOx7g — Modern Physics: Quantum Mechanics — 1:46:51

Missing ordinals in title-derived chain: none.

### Modern Physics: Special Relativity (8 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — BAurgxtOdxY — Modern Physics: Special Relativity — 1:49:23
2. 2 — AbrSKDvRTro — Modern Physics: Special Relativity — 1:38:44
3. 3 — z4xwBcdk-5Q — Modern Physics: Special Relativity — 1:39:35
4. 4 — BjUJra50bcY — Modern Physics: Special Relativity — 1:40:32
5. 5 — vvCeOncgSoA — Modern Physics: Special Relativity — 1:44:12
6. 6 — mIx_3veuTok — Modern Physics: Special Relativity — 1:40:51
7. 7 — t2drgkIuJGU — Modern Physics: Special Relativity — 1:48:34
8. 8 — R3rcfXSqsZM — Modern Physics: Special Relativity — 1:54:37

Missing ordinals in title-derived chain: none.

### Modern Physics: Statistical Mechanics (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — H1Zbp6__uNw — Modern Physics: Statistical Mechanics — 2:00:52
2. 2 — UeVm6U3tMFM — Modern Physics: Statistical Mechanics — 46:49
3. 3 — SmmGDn8OnTA — Modern Physics: Statistical Mechanics — 1:55:50
4. 4 — jny9W7NtlK4 — Modern Physics: Statistical Mechanics — 1:35:47
5. 5 — uEZWml2XYeo — Modern Physics: Statistical Mechanics — 1:47:44
6. 6 — DaDeF21kmMo — Modern Physics: Statistical Mechanics — 1:12:58
7. 7 — cU7bj4dNMwY — Modern Physics: Statistical Mechanics — 1:39:55
8. 8 — 830_4EVNu5M — Modern Physics: Statistical Mechanics — 1:37:32
9. 9 — ViKa9xZoMfo — Modern Physics: Statistical Mechanics — 1:32:32
10. 10 — YeS_eRfKSpU — Modern Physics: Statistical Mechanics — 1:40:45

Missing ordinals in title-derived chain: none.

### New Revolutions in Particle Physics: Basic Concepts (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — 2eFvVzNF24g — New Revolutions in Particle Physics: Basic Concepts — 1:54:10
2. 2 — oT7bTr5YEO4 — New Revolutions in Particle Physics: Basic Concepts — 1:50:35
3. 3 — UgPBUJRrYz8 — New Revolutions in Particle Physics: Basic Concepts — 1:59:29
4. 4 — eA8X8IU_fWY — New Revolutions in Particle Physics: Basic Concepts — 1:51:43
5. 5 — TshXa3lGqQ8 — New Revolutions in Particle Physics: Basic Concepts — 1:58:27
6. 6 — wUySvFEwmj8 — New Revolutions in Particle Physics: Basic Concepts — 1:42:04
7. 7 — e22G9U7OlOc — New Revolutions in Particle Physics: Basic Concepts — 1:42:59
8. 8 — Xt09jVssi7k — New Revolutions in Particle Physics: Basic Concepts — 1:46:11
9. 9 — D7yXoNAg3J8 — New Revolutions in Particle Physics: Basic Concepts — 2:01:53
10. 10 — q-QaaKCvDUs — New Revolutions in Particle Physics: Basic Concepts — 1:34:51

Missing ordinals in title-derived chain: none.

### New Revolutions in Particle Physics: Standard Model (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — Igl8hE3Eac0 — New Revolutions in Particle Physics: Standard Model — 1:37:17
2. 2 — yy989li6xgY — New Revolutions in Particle Physics: Standard Model — 1:38:29
3. 3 — DIEDkY2Y49s — New Revolutions in Particle Physics: Standard Model — 49:10
4. 4 — n88Qe-aAAYE — New Revolutions in Particle Physics: Standard Model — 1:41:32
5. 5 — 3g6RtyGjX3o — New Revolutions in Particle Physics: Standard Model — 1:34:42
6. 6 — 5rytN74EOi0 — New Revolutions in Particle Physics: Standard Model — 1:32:38
7. 7 — 7cKvhkFhXDk — New Revolutions in Particle Physics: Standard Model — 1:48:08
8. 8 — fw4K3sgza04 — New Revolutions in Particle Physics: Standard Model — 1:24:00
9. 9 — qzGY-BrCUgA — New Revolutions in Particle Physics: Standard Model — 1:35:34
10. 10 — QD8SEcoFyAw — New Revolutions in Particle Physics: Standard Model — 1:38:20

Missing ordinals in title-derived chain: none.

### Quantum Entanglements, Part 1 (9 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — 0Eeuqh9QfNI — Quantum Entanglements, Part 1 — 1:35:35
2. 2 — VtBRKw1Ab7E — Quantum Entanglements, Part 1 — 1:48:39
3. 3 — CaTF4QZ94Fk — Quantum Entanglements, Part 1 — 1:46:54
4. 4 — 5vfo512fvlE — Quantum Entanglements, Part 1 — 1:54:07
5. 5 — XlLsTaJn9AQ — Quantum Entanglements, Part 1 — 1:44:59
6. 6 — xXBx8_19nyw — Quantum Entanglements, Part 1 — 1:59:13
7. 7 — F3viANPhfD0 — Quantum Entanglements, Part 1 — 1:44:56
8. 8 — C1erB9p5414 — Quantum Entanglements, Part 1 — 1:47:43
9. 9 — qg-95d6OJJM — Quantum Entanglements, Part 1 — 1:37:01

Missing ordinals in title-derived chain: none.

### Quantum Entanglements, Part 3 (8 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — 3ZEYa7SRRsU — Quantum Entanglements, Part 3 — 1:45:58
2. 2&3 — 3mfNey1Z53k — Quantum Entanglements, Part 3 — 1:38:59
3. 4 — hmoLr5hHPN8 — Quantum Entanglements, Part 3 — 1:39:32
4. 5 — niHEq9i3B-4 — Quantum Entanglements, Part 3 — 1:54:51
5. 6 — YTGvPL2qbFI — Quantum Entanglements, Part 3 — 1:56:12
6. 7 — LLzRyBX1wF0 — Quantum Entanglements, Part 3 — 1:41:26
7. 8 — 6gRhmeTjadw — Quantum Entanglements, Part 3 — 2:09:26
8. 9 — Jm0sT3t-rb0 — Quantum Entanglements, Part 3 — 1:56:07

Missing ordinals in title-derived chain: none.

### Special Relativity (2 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 9 — sGyXdCb0l50 — Lecture 9 — 1:39:52
2. 10 — maqbS8sSxYA — Lecture 10 — 1:54:45

Missing ordinals in title-derived chain: 1, 2, 3, 4, 5, 6, 7, 8.

### String Theory and M-Theory (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — 25haxRuZQUk — String Theory and M-Theory — 1:46:55
2. 2 — -BleG7PBwEA — String Theory and M-Theory — 1:48:07
3. 3 — gCyImLu0HSI — String Theory and M-Theory — 1:45:47
4. 4 — CdgDLaxe2Q4 — String Theory and M-Theory — 1:23:37
5. 5 — -I7PjKyCnI0 — String Theory and M-Theory — 1:40:49
6. 6 — qllX-dkGfYI — String Theory and M-Theory — 1:24:24
7. 7 — V8XBsPIPKDg — String Theory and M-Theory — 1:22:30
8. 8 — s43SMaZHa50 — String Theory and M-Theory — 1:44:26
9. 9 — Tsav_xnegTk — String Theory and M-Theory — 1:55:56
10. 10 — L1_3Xp3rT3c — String Theory and M-Theory — 1:47:49

Missing ordinals in title-derived chain: none.

### The Theoretical Minimum (10 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — iJfw6lDlTuA — The Theoretical Minimum — 1:46:33
2. 2 — a6ANMKRBjA8 — The Theoretical Minimum — 1:59:04
3. 3 — -GO3SL5n30k — The Theoretical Minimum — 1:40:39
4. 4 — tRWBoossG0Y — The Theoretical Minimum — 1:47:23
5. 5 — sgQafF7tLSo — The Theoretical Minimum — 2:03:47
6. 6 — 1cLZsUEzUDs — The Theoretical Minimum — 1:42:59
7. 7 — QuW24mTDB8s — The Theoretical Minimum — 2:11:22
8. 8 — x0m2sQuAr34 — The Theoretical Minimum — 1:51:32
9. 9 — fTRKMAj5q_4 — The Theoretical Minimum — 1:36:07
10. 10 — dYtyslPtK8Y — The Theoretical Minimum — 1:46:31

Missing ordinals in title-derived chain: none.

### Topics in String Theory (9 links)

INFERRED order from title ordinal, then durationSeconds as tiebreak, then packet index:

1. 1 — NZ-ElsvYKyo — Topics in String Theory — 1:34:28
2. 2 — dmS5J6xM5s0 — Topics in String Theory — 1:34:37
3. 3 — i1s5eOJ3V6k — Topics in String Theory — 1:40:51
4. 4 — SkEvsxg5Tu4 — Topics in String Theory — 1:36:10
5. 5 — EJrgKI8aXgQ — Topics in String Theory — 1:29:31
6. 6 — 5p4PvLUHH88 — Topics in String Theory — 1:00:23
7. 7 — kL0Bnf7RMUQ — Topics in String Theory — 1:42:17
8. 8 — ieHX2bGTMQg — Topics in String Theory — 1:44:26
9. 9 — jnItLp3NR5I — Topics in String Theory — 2:05:56

Missing ordinals in title-derived chain: none.

## Four evidentiary buckets

### Evidence (Seen)

- 218 titles contain explicit ordinals; 5 do not.
- DurationSeconds values are copied from the packet and used only as tiebreaks.

### Recovered Graph (Synthesised; INFERRED)

- Per-series chains above are synthesised from ordinals; gaps are reported, never filled with guessed lectures.
- "Prerequisite" in this dossier means "earlier in the title-derived chain", not a content-validated dependency.

### Limitations

- CS224N mixes Spring 2024 and 2023 titles and contains two distinct Lecture 11 entries; both are preserved (see 19-contradictions.md).
- CS229 omits ordinals 15, 17 and 19; Quantum Entanglements Part 2 is absent while Parts 1 and 3 are present.

### Unknowns

- True conceptual prerequisites: UNKNOWN. Resolution step: obtain official course syllabi or lecture content with an authenticated caption extraction.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Title ordinal as ordering key | ADOPT | Explicit in titles and reproducible. |
| Duration as tiebreak only | ADAPT | Measurable, but not a pedagogical signal. |
| Filling ordinal gaps with inferred lectures | AVOID | Would fabricate records not present in the packet. |
| Calling the chain a verified prerequisite graph | AVOID | No content or syllabus evidence. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Grouping key | playlist as series | 21 title-derived series | series regex pass |
| 2 | Ordering key | packet index only | ordinal first, duration tiebreak, index last | recomputed chains |
| 3 | Gap reporting | not reported | missing ordinals listed per series | set difference 1..maxOrd |

## Closing report

- **Done:** 223 sequence rows and 21 INFERRED chains emitted.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No prerequisite claim derived from content; no lecture invented to fill gaps.
- **Open gates:** No gate: curriculum sequencing only.
- **Next action:** Validate chains against official syllabi when obtainable.

