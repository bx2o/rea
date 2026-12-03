# RND-06 — Category taxonomy

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-06 — category taxonomist (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Assign each link a title-derived sub-theme and detect overlap inside the stanford-lectures category. |
| Inputs | title strings and enclosing playlist titles for all 223 links |
| Outputs | 06-taxonomy.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | INFERRED for all taxonomy assignments |
| Cross-reference | 02-title-semantics.md · 07-sequence.md · 19-contradictions.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: category fit, sub-theme and overlap.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level taxonomy (all 223 links)

| # | videoId | topic | series | sub-theme | role | category fit | Class | Citation |
|---|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | Intro and Word Vectors | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.title |
| 002 | nBor4jfWetQ | Word Vectors and Language Models | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.title |
| 003 | HnliVHU2g9U | Backpropagation, Neural Network | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.title |
| 004 | KVKvde-_MYc | Dependency Parsing | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.title |
| 005 | fyc0Jzr74y4 | Recurrent Neural Networks | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.title |
| 006 | Ba6Fn1-Jsfw | Sequence to Sequence Models | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.title |
| 007 | J7ruSOIzhrE | Attention, Final Projects and LLM Intro | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.title |
| 008 | LWMzyfvuehA | Self-Attention and Transformers | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.title |
| 009 | DGfCRXuNA2w | Pretraining | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.title |
| 010 | N9L32bFieEY | Natural Language Generation | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.title |
| 011 | 35X6zlhoCy4 | Post-training by Archit Sharma | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.title |
| 012 | TO0CqzqiArM | Benchmarking by Yann Dubois | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.title |
| 013 | UVX7SYGCKkA | Efficient Training, Shikhar Murty | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.title |
| 014 | tfVgHsKpRC8 | Brain-Computer Interfaces, Chaofei Fan | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.title |
| 015 | I0tj4Y7xaOQ | Reasoning and Agents by Shikhar Murty | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.title |
| 016 | dnF463_Ar9I | After DPO by Nathan Lambert | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.title |
| 017 | S8d-7v3f5MQ | ConvNets and TreeRNNs | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.title |
| 018 | NxH0Y78xcF4 | NLP, Linguistics, Philosophy | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.title |
| 019 | 5vfIT5LOkR0 | Multimodal Deep Learning, Douwe Kiela | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.title |
| 020 | cd3pRpEtjLs | Model Interpretability & Editing, Been Kim | CS224N NLP | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.title |
| 021 | 8j4wpU98Q74 | Python Tutorial, Manasi Sharma | CS224N NLP | language-model/attention | tutorial complement |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.title |
| 022 | Uv0AIRr3ptg | PyTorch Tutorial,  Drew Kaul | CS224N NLP | language-model/attention | tutorial complement |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.title |
| 023 | b80by3Xk_A8 | Hugging Face Tutorial, Eric Frankel | CS224N NLP | language-model/attention | tutorial complement |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.title |
| 024 | yaLEGZuIIgE | Course Overview and AI Foundations | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.title |
| 025 | ypZJaTqrNdk | Learning I | CS221 AI | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.title |
| 026 | Mbe5ICIUw5Q | Learning II | CS221 AI | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.title |
| 027 | 89NND-Ca0yY | Learning III | CS221 AI | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.title |
| 028 | fPESauMaJYA | Search I | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.title |
| 029 | 4Iu4KPVbnAY | Search II | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.title |
| 030 | 2ZtF1j3n6XE | Markov Decision Processes | CS221 AI | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.title |
| 031 | 34Hk2v2kwg4 | Reinforcement Learning | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.title |
| 032 | lOMNskWVeD8 | Policy Gradient | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.title |
| 033 | SMOD_GiRzb8 | Games I | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.title |
| 034 | 9CKRoKFdS5Y | Games II | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.title |
| 035 | ec2rCf4iIqU | Bayesian Networks I | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.title |
| 036 | Dk7Kqqehzjk | Bayesian Networks and Gibbs Sampling | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.title |
| 037 | 4d9V6Sxa6gU | Bayesian Networks and Learning | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.title |
| 038 | Q7V13XriJEc | Logic I | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.title |
| 039 | x9Mbqu06OVo | Logic II | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.title |
| 040 | 3orP3u2-jcg | Language Models | CS221 AI | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.title |
| 041 | 071zJXhvNfM | AI & Society | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.title |
| 042 | lPx5PF1ttkc | AI Supply Chains | CS221 AI | AI-foundations | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.title |
| 043 | 5u5I5jvWR5k | Fireside Chat, Conclusion | CS221 AI | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.title |
| 044 | pyX8kQ-JzHI | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.title |
| 045 | h96SW0PfQcg | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.title |
| 046 | 3YARPNZrcIY | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.title |
| 047 | FZDy_Dccv4s | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.title |
| 048 | ZpRpI0D7P7Y | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.title |
| 049 | 14Yhzbn96Bc | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.title |
| 050 | 0mcxUD53rrM | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.title |
| 051 | gUUbl444r74 | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.title |
| 052 | NhNBW8a8-lI | Modern Physics: Classical Mechanics | Modern Physics: Classical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.title |
| 053 | JzhlfbWBuQ8 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.title |
| 054 | KokditqpAJg | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.title |
| 055 | epzh76hNl8I | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.title |
| 056 | oWe9brUwO0Q | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.title |
| 057 | LBFBQr_xKEM | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.title |
| 058 | tKbzlOU_ETk | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.title |
| 059 | ktcMKnNHTt4 | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.title |
| 060 | tiXP6dND6SY | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.title |
| 061 | 7vzKUoBfWUY | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.title |
| 062 | JIuU3xnOx7g | Modern Physics: Quantum Mechanics | Modern Physics: Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.title |
| 063 | 0Eeuqh9QfNI | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.title |
| 064 | VtBRKw1Ab7E | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.title |
| 065 | CaTF4QZ94Fk | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.title |
| 066 | 5vfo512fvlE | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.title |
| 067 | XlLsTaJn9AQ | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.title |
| 068 | xXBx8_19nyw | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.title |
| 069 | F3viANPhfD0 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.title |
| 070 | C1erB9p5414 | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.title |
| 071 | qg-95d6OJJM | Quantum Entanglements, Part 1 | Quantum Entanglements, Part 1 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.title |
| 072 | 3ZEYa7SRRsU | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.title |
| 073 | 3mfNey1Z53k | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.title |
| 074 | hmoLr5hHPN8 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.title |
| 075 | niHEq9i3B-4 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.title |
| 076 | YTGvPL2qbFI | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.title |
| 077 | LLzRyBX1wF0 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.title |
| 078 | 6gRhmeTjadw | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.title |
| 079 | Jm0sT3t-rb0 | Quantum Entanglements, Part 3 | Quantum Entanglements, Part 3 | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.title |
| 080 | BAurgxtOdxY | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.title |
| 081 | AbrSKDvRTro | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.title |
| 082 | z4xwBcdk-5Q | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.title |
| 083 | BjUJra50bcY | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.title |
| 084 | vvCeOncgSoA | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.title |
| 085 | mIx_3veuTok | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.title |
| 086 | t2drgkIuJGU | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.title |
| 087 | R3rcfXSqsZM | Modern Physics: Special Relativity | Modern Physics: Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.title |
| 088 | sGyXdCb0l50 | Lecture 9 | Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.title |
| 089 | maqbS8sSxYA | Lecture 10 | Special Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.title |
| 090 | hbmf0bB38h0 | Lecture 1 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.title |
| 091 | s8UrYIZhm60 | Lecture 2 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.title |
| 092 | hR7fWF_qBZI | Lecture 3 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.title |
| 093 | ttMI0dmmkrE | Lecture 4 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.title |
| 094 | WtPtxz3ef8U | Lecture 5 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.title |
| 095 | Pm5ROyoaMZA | Lecture 6 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.title |
| 096 | xOzVmC-4gpw | Lecture 7 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.title |
| 097 | AC3TMizGpB8 | Lecture 8 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.title |
| 098 | XG02Yw7u2mc | Lecture 9 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.title |
| 099 | VCRG1uzc9xg | Lecture 10 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.title |
| 100 | 6vdXlwDRRR8 | Lecture 11 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.title |
| 101 | fVqYlSNqSQk | Lecture 12 | Einstein's General Theory of Relativity | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.title |
| 102 | 32wIKaLkvc4 | Lecture 1 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.title |
| 103 | ERjkSbdn6-4 | Lecture 2 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.title |
| 104 | rYQTAJ50A44 | Lecture 3 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.title |
| 105 | KdBrQMkkDz8 | Lecture 4 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.title |
| 106 | H3D5HGZIP4s | Lecture 5 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.title |
| 107 | di8egIk4cWY | Lecture 6 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.title |
| 108 | KATSfJjZGVQ | Lecture 7 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.title |
| 109 | 9R57sdG61tA | Lecture 8 | Cosmology | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.title |
| 110 | H1Zbp6__uNw | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.title |
| 111 | UeVm6U3tMFM | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.title |
| 112 | SmmGDn8OnTA | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.title |
| 113 | jny9W7NtlK4 | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.title |
| 114 | uEZWml2XYeo | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.title |
| 115 | DaDeF21kmMo | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.title |
| 116 | cU7bj4dNMwY | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.title |
| 117 | 830_4EVNu5M | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.title |
| 118 | ViKa9xZoMfo | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.title |
| 119 | YeS_eRfKSpU | Modern Physics: Statistical Mechanics | Modern Physics: Statistical Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.title |
| 120 | 2eFvVzNF24g | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.title |
| 121 | oT7bTr5YEO4 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.title |
| 122 | UgPBUJRrYz8 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.title |
| 123 | eA8X8IU_fWY | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.title |
| 124 | TshXa3lGqQ8 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.title |
| 125 | wUySvFEwmj8 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.title |
| 126 | e22G9U7OlOc | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.title |
| 127 | Xt09jVssi7k | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.title |
| 128 | D7yXoNAg3J8 | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.title |
| 129 | q-QaaKCvDUs | New Revolutions in Particle Physics: Basic Concepts | New Revolutions in Particle Physics: Basic Concepts | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.title |
| 130 | Igl8hE3Eac0 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.title |
| 131 | yy989li6xgY | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.title |
| 132 | DIEDkY2Y49s | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.title |
| 133 | n88Qe-aAAYE | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.title |
| 134 | 3g6RtyGjX3o | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.title |
| 135 | 5rytN74EOi0 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.title |
| 136 | 7cKvhkFhXDk | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.title |
| 137 | fw4K3sgza04 | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.title |
| 138 | qzGY-BrCUgA | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.title |
| 139 | QD8SEcoFyAw | New Revolutions in Particle Physics: Standard Model | New Revolutions in Particle Physics: Standard Model | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.title |
| 140 | 25haxRuZQUk | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.title |
| 141 | -BleG7PBwEA | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.title |
| 142 | gCyImLu0HSI | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.title |
| 143 | CdgDLaxe2Q4 | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.title |
| 144 | -I7PjKyCnI0 | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.title |
| 145 | qllX-dkGfYI | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.title |
| 146 | V8XBsPIPKDg | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.title |
| 147 | s43SMaZHa50 | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.title |
| 148 | Tsav_xnegTk | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.title |
| 149 | L1_3Xp3rT3c | String Theory and M-Theory | String Theory and M-Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.title |
| 150 | NZ-ElsvYKyo | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.title |
| 151 | dmS5J6xM5s0 | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.title |
| 152 | i1s5eOJ3V6k | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.title |
| 153 | SkEvsxg5Tu4 | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.title |
| 154 | EJrgKI8aXgQ | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.title |
| 155 | 5p4PvLUHH88 | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.title |
| 156 | kL0Bnf7RMUQ | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.title |
| 157 | ieHX2bGTMQg | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.title |
| 158 | jnItLp3NR5I | Topics in String Theory | Topics in String Theory | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.title |
| 159 | iJfw6lDlTuA | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.title |
| 160 | a6ANMKRBjA8 | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.title |
| 161 | -GO3SL5n30k | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.title |
| 162 | tRWBoossG0Y | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.title |
| 163 | sgQafF7tLSo | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.title |
| 164 | 1cLZsUEzUDs | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.title |
| 165 | QuW24mTDB8s | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.title |
| 166 | x0m2sQuAr34 | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.title |
| 167 | fTRKMAj5q_4 | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.title |
| 168 | dYtyslPtK8Y | The Theoretical Minimum | The Theoretical Minimum | other | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.title |
| 169 | 8mi0PoPvLvs | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.title |
| 170 | 7O1NhGP07Xo | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.title |
| 171 | LKYs_xwWKY4 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.title |
| 172 | ATxq2IEekk4 | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.title |
| 173 | A7PZftS7uOA | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.title |
| 174 | D36VXLx0hOc | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.title |
| 175 | l6vR825BR3c | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.title |
| 176 | 7G4C7scQX3A | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.title |
| 177 | 7a1hon7NJ1M | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.title |
| 178 | DQUJpT_iz8U | Advanced Quantum Mechanics | Advanced Quantum Mechanics | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.title |
| 179 | JqNg819PiZY | Higgs Boson (single lecture) | Higgs Boson (single lecture) | physics | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.title |
| 180 | JuoVZkPBiKk | Overview, Tokenization | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.title |
| 181 | kuYAsz7zspQ | PyTorch (einops) | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.title |
| 182 | lVynu4bo1rY | Architectures | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.title |
| 183 | cKSwj_qZ8Jg | Attention Alternatives | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.title |
| 184 | izZba4UA7iY | GPUs, TPUs | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.title |
| 185 | xnDHaNUvHBg | Kernels, Triton, XLA | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.title |
| 186 | SzpOcwdIL0Y | Parallelism | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.title |
| 187 | 6-cXp-aOmdg | Parallelism | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.title |
| 188 | Q15rhEWZPQ4 | Scaling Laws | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.title |
| 189 | EfM546A79aM | Inference | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.title |
| 190 | vTfEyOyzV9E | Scaling Laws | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.title |
| 191 | JpAxdTWQJxM | Evaluation | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.title |
| 192 | -qm0ln33G24 | Data (Sources, Datasets) | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.title |
| 193 | 5sxHosTLPF8 | Data | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.title |
| 194 | 2oH6PWPrYFo | Mid/Post-Training | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.title |
| 195 | dIFAi87Ws4E | Post-Training - RLVR | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.title |
| 196 | 26FtD08ZpOU | Alignment - Multimodality | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.title |
| 197 | 9EEm4iMAF5s | Guest Lecture: Dan Fu | CS336 Language Modeling | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.title |
| 198 | DATnpGoGhM8 | Introduction | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.title |
| 199 | cmNIMjPYdgM | Supervised Learning Setup | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.title |
| 200 | uJF_gL3jhxI | Weighted Least Squares | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.title |
| 201 | 8gVi4Rk21Eg | Exponential Family, GLMs Classification | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.title |
| 202 | zRdE8A4UZes | Gaussian Discriminant Analysis | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.title |
| 203 | llnEgyyuYkQ | Dataset Split, ML Advice | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.title |
| 204 | fRM41w9jzQo | Neural Networks 1 (Architecture) | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.title |
| 205 | ne2ngVAoMG8 | Neural Networks 2 (Backprop) | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.title |
| 206 | bSmIGBCoffA | K-Means and GMM (non-EM) | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.title |
| 207 | sUS-eTa0l6s | GMM (EM), PCA | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.title |
| 208 | dqUMCzWjZSI | Diffusion Models | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.title |
| 209 | _kREM2UAiJ8 | Representation Learning | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.title |
| 210 | lNTajqxxOn4 | LLMs, Next-Word Prediction Loss | CS229 Machine Learning | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.title |
| 211 | pwQ0l4hFCVI | Transformers, In-Context Learning | CS229 Machine Learning | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.title |
| 212 | hHC-SF3utxg | Basic Concept in RL, Policy Gradient | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.title |
| 213 | xveNBYVTrqw | GMM (EM), PCA | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.title |
| 214 | J7CossjMvEg | GMM (EM), PCA | CS229 Machine Learning | machine-learning | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.title |
| 215 | Ub3GoFaUcds | Transformer | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.title |
| 216 | yT84Y5zCnaA | Transformer-Based Models & Tricks | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.title |
| 217 | Q5baLehv5So | Tranformers & Large Language Models | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.title |
| 218 | VlA_jt_3Qc4 | LLM Training | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.title |
| 219 | PmW_TMQ3l0I | LLM tuning | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.title |
| 220 | k5Fh-UgTuCo | LLM Reasoning | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.title |
| 221 | h-7S6HNq0Vg | Agentic LLMs | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.title |
| 222 | 8fNP4N46RRo | LLM Evaluation | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.title |
| 223 | Q86qzJ1K1Ss | Recap & Current Trends | CME295 Transformers & LLMs | language-model/attention | series lecture |  stanford-lectures | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.title |

## Series sizes (INFERRED from title strings)

| Series | Links |
|---|---|
| CS224N NLP | 23 |
| CS221 AI | 20 |
| CS336 Language Modeling | 18 |
| CS229 Machine Learning | 17 |
| Einstein's General Theory of Relativity | 12 |
| Modern Physics: Quantum Mechanics | 10 |
| Modern Physics: Statistical Mechanics | 10 |
| New Revolutions in Particle Physics: Basic Concepts | 10 |
| New Revolutions in Particle Physics: Standard Model | 10 |
| String Theory and M-Theory | 10 |
| The Theoretical Minimum | 10 |
| Advanced Quantum Mechanics | 10 |
| Modern Physics: Classical Mechanics | 9 |
| Quantum Entanglements, Part 1 | 9 |
| Topics in String Theory | 9 |
| CME295 Transformers & LLMs | 9 |
| Quantum Entanglements, Part 3 | 8 |
| Modern Physics: Special Relativity | 8 |
| Cosmology | 8 |
| Special Relativity | 2 |
| Higgs Boson (single lecture) | 1 |

## Four evidentiary buckets

### Evidence (Seen)

- 223 titles and 6 playlist titles are copied verbatim in 01-link-inventory.md.
- Topic strings are literal suffixes after the lecture marker.

### Recovered Graph (Synthesised; INFERRED)

- 21 distinct title-derived series labels; dominant series: CS224N NLP (23).
- Overlap candidates (INFERRED from topic words only): transformers/attention appears in CS224N L8, CS336 L3/L4, CS229 L14 and CME295 L1–L3; GMM/PCA repeats in CS229 L10/L18/L20.

### Limitations

- Sub-theme rules are keyword-based; they are not validated against course syllabi.
- A single link may fit more than one sub-theme; the table records one primary label.

### Unknowns

- Actual syllabus alignment: UNKNOWN. Resolution step: obtain the official course syllabus and compare topic lists.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Series-based taxonomy | ADOPT | Deterministic and reproducible from titles. |
| Keyword sub-themes | ADAPT | Useful for discovery; not authoritative. |
| Overlap detection from repeated topic strings | ADOPT | Surfaces probable redundancy without claiming content. |
| Merging overlapping lectures | AVOID | Distinct videoIds and ordinals must remain distinct records. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Series labels | playlist title used as series | title-derived series with physics sub-series | node regex mapping |
| 2 | Sub-theme rules | 2 broad labels | 4 labels plus role | keyword rule refinement |
| 3 | Overlap scan | not measured | transformer and GMM/PCA clusters surfaced | topic-word scan |

## Closing report

- **Done:** 223 taxonomy rows and series histogram emitted.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No syllabus validation; no merge of overlapping records.
- **Open gates:** No gate: taxonomy metadata only.
- **Next action:** Validate sub-themes against official course syllabi when available.

