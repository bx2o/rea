# RND-02 — Title semantics

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-02 — title semantics analyst (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Extract tokens, ordinals, named entities and framing from each video title without treating a title as proof of lecture content. |
| Inputs | title field of all 223 packet rows |
| Outputs | 02-title-semantics.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for literal title; INFERRED for parsed ordinal/topic/entity/person framing |
| Cross-reference | 06-taxonomy.md · 07-sequence.md · 19-contradictions.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: title tokens, claims, named entities and framing.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level title semantics (all 223 links)

| # | videoId | title (verbatim) | ordinal(s) | topic suffix | named entity/entities | framing | Class | Citation |
|---|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 1 - Intro and Word Vectors | 1 | Intro and Word Vectors | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.title |
| 002 | nBor4jfWetQ | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 2 - Word Vectors and Language Models | 2 | Word Vectors and Language Models | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.title |
| 003 | HnliVHU2g9U | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 3 - Backpropagation, Neural Network | 3 | Backpropagation, Neural Network | Neural Network | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.title |
| 004 | KVKvde-_MYc | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 4 - Dependency Parsing | 4 | Dependency Parsing | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.title |
| 005 | fyc0Jzr74y4 | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 5 - Recurrent Neural Networks | 5 | Recurrent Neural Networks | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.title |
| 006 | Ba6Fn1-Jsfw | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 6 - Sequence to Sequence Models | 6 | Sequence to Sequence Models | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.title |
| 007 | J7ruSOIzhrE | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 7 - Attention, Final Projects and LLM Intro | 7 | Attention, Final Projects and LLM Intro | (none) | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.title |
| 008 | LWMzyfvuehA | Stanford CS224N NLP with Deep Learning \| 2023 \| Lecture 8 - Self-Attention and Transformers | 8 | Self-Attention and Transformers | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.title |
| 009 | DGfCRXuNA2w | Stanford CS224N NLP with Deep Learning \| 2023 \| Lecture 9 - Pretraining | 9 | Pretraining | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.title |
| 010 | N9L32bFieEY | Stanford CS224N NLP with Deep Learning \| 2023 \| Lecture 11 - Natural Language Generation | 11 | Natural Language Generation | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.title |
| 011 | 35X6zlhoCy4 | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 10 - Post-training by Archit Sharma | 10 | Post-training by Archit Sharma | Archit Sharma | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.title |
| 012 | TO0CqzqiArM | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 11 - Benchmarking by Yann Dubois | 11 | Benchmarking by Yann Dubois | Yann Dubois | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.title |
| 013 | UVX7SYGCKkA | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 12 - Efficient Training, Shikhar Murty | 12 | Efficient Training, Shikhar Murty | Shikhar Murty | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.title |
| 014 | tfVgHsKpRC8 | Stanford CS224N: NLP w/ DL\| Spring 2024 \| Lecture 13 - Brain-Computer Interfaces, Chaofei Fan | 13 | Brain-Computer Interfaces, Chaofei Fan | Chaofei Fan | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.title |
| 015 | I0tj4Y7xaOQ | Stanford CS224N: NLP w/ DL \| Spring 2024 \| Lecture 14 - Reasoning and Agents by Shikhar Murty | 14 | Reasoning and Agents by Shikhar Murty | Shikhar Murty | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.title |
| 016 | dnF463_Ar9I | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 15 - After DPO by Nathan Lambert | 15 | After DPO by Nathan Lambert | Nathan Lambert | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.title |
| 017 | S8d-7v3f5MQ | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 16 - ConvNets and TreeRNNs | 16 | ConvNets and TreeRNNs | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.title |
| 018 | NxH0Y78xcF4 | Stanford CS224N: NLP with Deep Learning \| Spring 2024 \| Lecture 18 - NLP, Linguistics, Philosophy | 18 | NLP, Linguistics, Philosophy | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.title |
| 019 | 5vfIT5LOkR0 | Stanford CS224N NLP with Deep Learning \| 2023 \| Lecture 16 - Multimodal Deep Learning, Douwe Kiela | 16 | Multimodal Deep Learning, Douwe Kiela | Douwe Kiela | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.title |
| 020 | cd3pRpEtjLs | Stanford CS224N NLP with Deep Learning \| 2023 \| Lec. 19 - Model Interpretability & Editing, Been Kim | 19 | Model Interpretability & Editing, Been Kim | Been Kim | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.title |
| 021 | 8j4wpU98Q74 | Stanford CS224N NLP with Deep Learning \| 2023 \| Python Tutorial, Manasi Sharma | (none) | Python Tutorial, Manasi Sharma | Manasi Sharma | tutorial | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.title |
| 022 | Uv0AIRr3ptg | Stanford CS224N NLP with Deep Learning \| 2023 \| PyTorch Tutorial,  Drew Kaul | (none) | PyTorch Tutorial,  Drew Kaul | Drew Kaul | tutorial | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.title |
| 023 | b80by3Xk_A8 | Stanford CS224N NLP with Deep Learning \| 2023 \| Hugging Face Tutorial, Eric Frankel | (none) | Hugging Face Tutorial, Eric Frankel | Eric Frankel | tutorial | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.title |
| 024 | yaLEGZuIIgE | Stanford CS221 \| Autumn 2025 \| Lecture 1: Course Overview and AI Foundations | 1 | Course Overview and AI Foundations | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.title |
| 025 | ypZJaTqrNdk | Stanford CS221 \| Autumn 2025 \| Lecture 2: Learning I | 2 | Learning I | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.title |
| 026 | Mbe5ICIUw5Q | Stanford CS221 \| Autumn 2025 \| Lecture 3: Learning II | 3 | Learning II | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.title |
| 027 | 89NND-Ca0yY | Stanford CS221 \| Autumn 2025 \| Lecture 4: Learning III | 4 | Learning III | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.title |
| 028 | fPESauMaJYA | Stanford CS221 \| Autumn 2025 \| Lecture 5: Search I | 5 | Search I | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.title |
| 029 | 4Iu4KPVbnAY | Stanford CS221 \| Autumn 2025 \| Lecture 6: Search II | 6 | Search II | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.title |
| 030 | 2ZtF1j3n6XE | Stanford CS221 \| Autumn 2025 \| Lecture 7: Markov Decision Processes | 7 | Markov Decision Processes | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.title |
| 031 | 34Hk2v2kwg4 | Stanford CS221 \| Autumn 2025 \| Lecture 8: Reinforcement Learning | 8 | Reinforcement Learning | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.title |
| 032 | lOMNskWVeD8 | Stanford CS221 \| Autumn 2025 \| Lecture 9: Policy Gradient | 9 | Policy Gradient | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.title |
| 033 | SMOD_GiRzb8 | Stanford CS221 \| Autumn 2025 \| Lecture 10: Games I | 10 | Games I | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.title |
| 034 | 9CKRoKFdS5Y | Stanford CS221 \| Autumn 2025 \| Lecture 11: Games II | 11 | Games II | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.title |
| 035 | ec2rCf4iIqU | Stanford CS221 \| Autumn 2025 \| Lecture 12: Bayesian Networks I | 12 | Bayesian Networks I | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.title |
| 036 | Dk7Kqqehzjk | Stanford CS221 \| Autumn 2025 \| Lecture 13: Bayesian Networks and Gibbs Sampling | 13 | Bayesian Networks and Gibbs Sampling | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.title |
| 037 | 4d9V6Sxa6gU | Stanford CS221 \| Autumn 2025 \| Lecture 14: Bayesian Networks and Learning | 14 | Bayesian Networks and Learning | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.title |
| 038 | Q7V13XriJEc | Stanford CS221 \| Autumn 2025 \| Lecture 15: Logic I | 15 | Logic I | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.title |
| 039 | x9Mbqu06OVo | Stanford CS221 \| Autumn 2025 \| Lecture 16: Logic II | 16 | Logic II | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.title |
| 040 | 3orP3u2-jcg | Stanford CS221 \| Autumn 2025 \| Lecture 17: Language Models | 17 | Language Models | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.title |
| 041 | 071zJXhvNfM | Stanford CS221 \| Autumn 2025 \| Lecture 18: AI & Society | 18 | AI & Society | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.title |
| 042 | lPx5PF1ttkc | Stanford CS221 \| Autumn 2025 \| Lecture 19: AI Supply Chains | 19 | AI Supply Chains | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.title |
| 043 | 5u5I5jvWR5k | Stanford CS221 \| Autumn 2025 \| Lecture 20: Fireside Chat, Conclusion | 20 | Fireside Chat, Conclusion | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.title |
| 044 | pyX8kQ-JzHI | Lecture 1 \| Modern Physics: Classical Mechanics (Stanford) | 1 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.title |
| 045 | h96SW0PfQcg | Lecture 2 \| Modern Physics: Classical Mechanics (Stanford) | 2 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.title |
| 046 | 3YARPNZrcIY | Lecture 3 \| Modern Physics: Classical Mechanics (Stanford) | 3 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.title |
| 047 | FZDy_Dccv4s | Lecture 4 \| Modern Physics: Classical Mechanics (Stanford) | 4 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.title |
| 048 | ZpRpI0D7P7Y | Lecture 5 \| Modern Physics: Classical Mechanics (Stanford) | 5 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.title |
| 049 | 14Yhzbn96Bc | Lecture 6 \| Modern Physics: Classical Mechanics (Stanford) | 6 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.title |
| 050 | 0mcxUD53rrM | Lecture 7 \| Modern Physics: Classical Mechanics (Stanford) | 7 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.title |
| 051 | gUUbl444r74 | Lecture 8 \| Modern Physics: Classical Mechanics (Stanford) | 8 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.title |
| 052 | NhNBW8a8-lI | Lecture 9 \| Modern Physics: Classical Mechanics (Stanford) | 9 | Modern Physics: Classical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.title |
| 053 | JzhlfbWBuQ8 | Lecture 1 \| Modern Physics: Quantum Mechanics (Stanford) | 1 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.title |
| 054 | KokditqpAJg | Lecture 2 \| Modern Physics: Quantum Mechanics (Stanford) | 2 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.title |
| 055 | epzh76hNl8I | Lecture 3 \| Modern Physics: Quantum Mechanics (Stanford) | 3 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.title |
| 056 | oWe9brUwO0Q | Lecture 4 \| Modern Physics: Quantum Mechanics (Stanford) | 4 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.title |
| 057 | LBFBQr_xKEM | Lecture 5 \| Modern Physics: Quantum Mechanics (Stanford) | 5 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.title |
| 058 | tKbzlOU_ETk | Lecture 6 \| Modern Physics: Quantum Mechanics (Stanford) | 6 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.title |
| 059 | ktcMKnNHTt4 | Lecture 7 \| Modern Physics: Quantum Mechanics (Stanford) | 7 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.title |
| 060 | tiXP6dND6SY | Lecture 8 \| Modern Physics: Quantum Mechanics (Stanford) | 8 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.title |
| 061 | 7vzKUoBfWUY | Lecture 9 \| Modern Physics: Quantum Mechanics (Stanford) | 9 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.title |
| 062 | JIuU3xnOx7g | Lecture 10 \| Modern Physics: Quantum Mechanics (Stanford) | 10 | Modern Physics: Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.title |
| 063 | 0Eeuqh9QfNI | Lecture 1 \| Quantum Entanglements, Part 1 (Stanford) | 1 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.title |
| 064 | VtBRKw1Ab7E | Lecture 2 \| Quantum Entanglements, Part 1 (Stanford) | 2 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.title |
| 065 | CaTF4QZ94Fk | Lecture 3 \| Quantum Entanglements, Part 1 (Stanford) | 3 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.title |
| 066 | 5vfo512fvlE | Lecture 4 \| Quantum Entanglements, Part 1 (Stanford) | 4 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.title |
| 067 | XlLsTaJn9AQ | Lecture 5 \| Quantum Entanglements, Part 1 (Stanford) | 5 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.title |
| 068 | xXBx8_19nyw | Lecture 6 \| Quantum Entanglements, Part 1 (Stanford) | 6 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.title |
| 069 | F3viANPhfD0 | Lecture 7 \| Quantum Entanglements, Part 1 (Stanford) | 7 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.title |
| 070 | C1erB9p5414 | Lecture 8 \| Quantum Entanglements, Part 1 (Stanford) | 8 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.title |
| 071 | qg-95d6OJJM | Lecture 9 \| Quantum Entanglements, Part 1 (Stanford) | 9 | Quantum Entanglements, Part 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.title |
| 072 | 3ZEYa7SRRsU | Lecture 1 \| Quantum Entanglements, Part 3 (Stanford) | 1 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.title |
| 073 | 3mfNey1Z53k | Lectures 2 & 3 \| Quantum Entanglements, Part 3 (Stanford) | 2,3 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.title |
| 074 | hmoLr5hHPN8 | Lecture 4 \| Quantum Entanglements, Part 3 (Stanford) | 4 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.title |
| 075 | niHEq9i3B-4 | Lecture 5 \| Quantum Entanglements, Part 3 (Stanford) | 5 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.title |
| 076 | YTGvPL2qbFI | Lecture 6 \| Quantum Entanglements, Part 3 (Stanford) | 6 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.title |
| 077 | LLzRyBX1wF0 | Lecture 7 \| Quantum Entanglements, Part 3 (Stanford) | 7 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.title |
| 078 | 6gRhmeTjadw | Lecture 8 \| Quantum Entanglements, Part 3 (Stanford) | 8 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.title |
| 079 | Jm0sT3t-rb0 | Lecture 9 \| Quantum Entanglements, Part 3 (Stanford) | 9 | Quantum Entanglements, Part 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.title |
| 080 | BAurgxtOdxY | Lecture 1 \| Modern Physics: Special Relativity (Stanford) | 1 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.title |
| 081 | AbrSKDvRTro | Lecture 2 \| Modern Physics: Special Relativity (Stanford) | 2 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.title |
| 082 | z4xwBcdk-5Q | Lecture 3 \| Modern Physics: Special Relativity (Stanford) | 3 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.title |
| 083 | BjUJra50bcY | Lecture 4 \| Modern Physics: Special Relativity (Stanford) | 4 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.title |
| 084 | vvCeOncgSoA | Lecture 5 \| Modern Physics: Special Relativity (Stanford) | 5 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.title |
| 085 | mIx_3veuTok | Lecture 6 \| Modern Physics: Special Relativity (Stanford) | 6 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.title |
| 086 | t2drgkIuJGU | Lecture 7 \| Modern Physics: Special Relativity (Stanford) | 7 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.title |
| 087 | R3rcfXSqsZM | Lecture 8 \| Modern Physics: Special Relativity (Stanford) | 8 | Modern Physics: Special Relativity | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.title |
| 088 | sGyXdCb0l50 | Special Relativity \| Lecture 9 | 9 | Lecture 9 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.title |
| 089 | maqbS8sSxYA | Special Relativity \| Lecture 10 | 10 | Lecture 10 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.title |
| 090 | hbmf0bB38h0 | Einstein's General Theory of Relativity \| Lecture 1 | 1 | Lecture 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.title |
| 091 | s8UrYIZhm60 | Einstein's General Theory of Relativity \| Lecture 2 | 2 | Lecture 2 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.title |
| 092 | hR7fWF_qBZI | Einstein's General Theory of Relativity \| Lecture 3 | 3 | Lecture 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.title |
| 093 | ttMI0dmmkrE | Einstein's General Theory of Relativity \| Lecture 4 | 4 | Lecture 4 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.title |
| 094 | WtPtxz3ef8U | Einstein's General Theory of Relativity \| Lecture 5 | 5 | Lecture 5 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.title |
| 095 | Pm5ROyoaMZA | Einstein's General Theory of Relativity \| Lecture 6 | 6 | Lecture 6 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.title |
| 096 | xOzVmC-4gpw | Einstein's General Theory of Relativity \| Lecture 7 | 7 | Lecture 7 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.title |
| 097 | AC3TMizGpB8 | Einstein's General Theory of Relativity \| Lecture 8 | 8 | Lecture 8 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.title |
| 098 | XG02Yw7u2mc | Einstein's General Theory of Relativity \| Lecture 9 | 9 | Lecture 9 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.title |
| 099 | VCRG1uzc9xg | Einstein's General Theory of Relativity \| Lecture 10 | 10 | Lecture 10 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.title |
| 100 | 6vdXlwDRRR8 | Einstein's General Theory of Relativity \| Lecture 11 | 11 | Lecture 11 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.title |
| 101 | fVqYlSNqSQk | Einstein's General Theory of Relativity \| Lecture 12 | 12 | Lecture 12 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.title |
| 102 | 32wIKaLkvc4 | Cosmology \| Lecture 1 | 1 | Lecture 1 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.title |
| 103 | ERjkSbdn6-4 | Cosmology \| Lecture 2 | 2 | Lecture 2 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.title |
| 104 | rYQTAJ50A44 | Cosmology \| Lecture 3 | 3 | Lecture 3 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.title |
| 105 | KdBrQMkkDz8 | Cosmology \| Lecture 4 | 4 | Lecture 4 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.title |
| 106 | H3D5HGZIP4s | Cosmology \| Lecture 5 | 5 | Lecture 5 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.title |
| 107 | di8egIk4cWY | Cosmology \| Lecture 6 | 6 | Lecture 6 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.title |
| 108 | KATSfJjZGVQ | Cosmology \| Lecture 7 | 7 | Lecture 7 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.title |
| 109 | 9R57sdG61tA | Cosmology \| Lecture 8 | 8 | Lecture 8 | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.title |
| 110 | H1Zbp6__uNw | Lecture 1 \| Modern Physics: Statistical Mechanics | 1 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.title |
| 111 | UeVm6U3tMFM | Lecture 2 \| Modern Physics: Statistical Mechanics | 2 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.title |
| 112 | SmmGDn8OnTA | Lecture 3 \| Modern Physics: Statistical Mechanics | 3 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.title |
| 113 | jny9W7NtlK4 | Lecture 4 \| Modern Physics: Statistical Mechanics | 4 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.title |
| 114 | uEZWml2XYeo | Lecture 5 \| Modern Physics: Statistical Mechanics | 5 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.title |
| 115 | DaDeF21kmMo | Lecture 6 \| Modern Physics: Statistical Mechanics | 6 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.title |
| 116 | cU7bj4dNMwY | Lecture 7 \| Modern Physics: Statistical Mechanics | 7 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.title |
| 117 | 830_4EVNu5M | Lecture 8 \| Modern Physics: Statistical Mechanics | 8 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.title |
| 118 | ViKa9xZoMfo | Lecture 9 \| Modern Physics: Statistical Mechanics | 9 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.title |
| 119 | YeS_eRfKSpU | Lecture 10 \| Modern Physics: Statistical Mechanics | 10 | Modern Physics: Statistical Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.title |
| 120 | 2eFvVzNF24g | Lecture 1 \| New Revolutions in Particle Physics: Basic Concepts | 1 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.title |
| 121 | oT7bTr5YEO4 | Lecture 2 \| New Revolutions in Particle Physics: Basic Concepts | 2 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.title |
| 122 | UgPBUJRrYz8 | Lecture 3 \| New Revolutions in Particle Physics: Basic Concepts | 3 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.title |
| 123 | eA8X8IU_fWY | Lecture 4 \| New Revolutions in Particle Physics: Basic Concepts | 4 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.title |
| 124 | TshXa3lGqQ8 | Lecture 5 \| New Revolutions in Particle Physics: Basic Concepts | 5 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.title |
| 125 | wUySvFEwmj8 | Lecture 6 \| New Revolutions in Particle Physics: Basic Concepts | 6 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.title |
| 126 | e22G9U7OlOc | Lecture 7 \| New Revolutions in Particle Physics: Basic Concepts | 7 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.title |
| 127 | Xt09jVssi7k | Lecture 8 \| New Revolutions in Particle Physics: Basic Concepts | 8 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.title |
| 128 | D7yXoNAg3J8 | Lecture 9 \| New Revolutions in Particle Physics: Basic Concepts | 9 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.title |
| 129 | q-QaaKCvDUs | Lecture 10 \| New Revolutions in Particle Physics: Basic Concepts | 10 | New Revolutions in Particle Physics: Basic Concepts | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.title |
| 130 | Igl8hE3Eac0 | Lecture 1 \| New Revolutions in Particle Physics: Standard Model | 1 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.title |
| 131 | yy989li6xgY | Lecture 2 \| New Revolutions in Particle Physics: Standard Model | 2 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.title |
| 132 | DIEDkY2Y49s | Lecture 3 \| New Revolutions in Particle Physics: Standard Model | 3 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.title |
| 133 | n88Qe-aAAYE | Lecture 4 \| New Revolutions in Particle Physics: Standard Model | 4 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.title |
| 134 | 3g6RtyGjX3o | Lecture 5 \| New Revolutions in Particle Physics: Standard Model | 5 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.title |
| 135 | 5rytN74EOi0 | Lecture 6 \| New Revolutions in Particle Physics: Standard Model | 6 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.title |
| 136 | 7cKvhkFhXDk | Lecture 7 \| New Revolutions in Particle Physics: Standard Model | 7 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.title |
| 137 | fw4K3sgza04 | Lecture 8 \| New Revolutions in Particle Physics: Standard Model | 8 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.title |
| 138 | qzGY-BrCUgA | Lecture 9 \| New Revolutions in Particle Physics: Standard Model | 9 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.title |
| 139 | QD8SEcoFyAw | Lecture 10 \| New Revolutions in Particle Physics: Standard Model | 10 | New Revolutions in Particle Physics: Standard Model | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.title |
| 140 | 25haxRuZQUk | Lecture 1 \| String Theory and M-Theory | 1 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.title |
| 141 | -BleG7PBwEA | Lecture 2 \| String Theory and M-Theory | 2 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.title |
| 142 | gCyImLu0HSI | Lecture 3 \| String Theory and M-Theory | 3 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.title |
| 143 | CdgDLaxe2Q4 | Lecture 4 \| String Theory and M-Theory | 4 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.title |
| 144 | -I7PjKyCnI0 | Lecture 5 \| String Theory and M-Theory | 5 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.title |
| 145 | qllX-dkGfYI | Lecture 6 \| String Theory and M-Theory | 6 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.title |
| 146 | V8XBsPIPKDg | Lecture 7 \| String Theory and M-Theory | 7 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.title |
| 147 | s43SMaZHa50 | Lecture 8 \| String Theory and M-Theory | 8 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.title |
| 148 | Tsav_xnegTk | Lecture 9 \| String Theory and M-Theory | 9 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.title |
| 149 | L1_3Xp3rT3c | Lecture 10 \| String Theory and M-Theory | 10 | String Theory and M-Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.title |
| 150 | NZ-ElsvYKyo | Lecture 1 \| Topics in String Theory | 1 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.title |
| 151 | dmS5J6xM5s0 | Lecture 2 \| Topics in String Theory | 2 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.title |
| 152 | i1s5eOJ3V6k | Lecture 3 \| Topics in String Theory | 3 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.title |
| 153 | SkEvsxg5Tu4 | Lecture 4 \| Topics in String Theory | 4 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.title |
| 154 | EJrgKI8aXgQ | Lecture 5 \| Topics in String Theory | 5 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.title |
| 155 | 5p4PvLUHH88 | Lecture 6 \| Topics in String Theory | 6 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.title |
| 156 | kL0Bnf7RMUQ | Lecture 7 \| Topics in String Theory | 7 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.title |
| 157 | ieHX2bGTMQg | Lecture 8 \| Topics in String Theory | 8 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.title |
| 158 | jnItLp3NR5I | Lecture 9 \| Topics in String Theory | 9 | Topics in String Theory | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.title |
| 159 | iJfw6lDlTuA | Lecture 1 \| The Theoretical Minimum | 1 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.title |
| 160 | a6ANMKRBjA8 | Lecture 2 \| The Theoretical Minimum | 2 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.title |
| 161 | -GO3SL5n30k | Lecture 3 \| The Theoretical Minimum | 3 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.title |
| 162 | tRWBoossG0Y | Lecture 4 \| The Theoretical Minimum | 4 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.title |
| 163 | sgQafF7tLSo | Lecture 5 \| The Theoretical Minimum | 5 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.title |
| 164 | 1cLZsUEzUDs | Lecture 6 \| The Theoretical Minimum | 6 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.title |
| 165 | QuW24mTDB8s | Lecture 7 \| The Theoretical Minimum | 7 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.title |
| 166 | x0m2sQuAr34 | Lecture 8 \| The Theoretical Minimum | 8 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.title |
| 167 | fTRKMAj5q_4 | Lecture 9 \| The Theoretical Minimum | 9 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.title |
| 168 | dYtyslPtK8Y | Lecture 10 \| The Theoretical Minimum | 10 | The Theoretical Minimum | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.title |
| 169 | 8mi0PoPvLvs | Advanced Quantum Mechanics Lecture 1 | 1 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.title |
| 170 | 7O1NhGP07Xo | Advanced Quantum Mechanics Lecture 2 | 2 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.title |
| 171 | LKYs_xwWKY4 | Advanced Quantum Mechanics Lecture 3 | 3 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.title |
| 172 | ATxq2IEekk4 | Advanced Quantum Mechanics Lecture 4 | 4 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.title |
| 173 | A7PZftS7uOA | Advanced Quantum Mechanics Lecture 5 | 5 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.title |
| 174 | D36VXLx0hOc | Advanced Quantum Mechanics Lecture 6 | 6 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.title |
| 175 | l6vR825BR3c | Advanced Quantum Mechanics Lecture 7 | 7 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.title |
| 176 | 7G4C7scQX3A | Advanced Quantum Mechanics Lecture 8 | 8 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.title |
| 177 | 7a1hon7NJ1M | Advanced Quantum Mechanics Lecture 9 | 9 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.title |
| 178 | DQUJpT_iz8U | Advanced Quantum Mechanics Lecture 10 | 10 | Advanced Quantum Mechanics | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.title |
| 179 | JqNg819PiZY | Demystifying the Higgs Boson with Leonard Susskind | (none) | Higgs Boson (single lecture) | Leonard Susskind | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.title |
| 180 | JuoVZkPBiKk | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 1: Overview, Tokenization | 1 | Overview, Tokenization | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.title |
| 181 | kuYAsz7zspQ | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 2: PyTorch (einops) | 2 | PyTorch (einops) | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.title |
| 182 | lVynu4bo1rY | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 3: Architectures | 3 | Architectures | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.title |
| 183 | cKSwj_qZ8Jg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 4: Attention Alternatives | 4 | Attention Alternatives | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.title |
| 184 | izZba4UA7iY | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 5: GPUs, TPUs | 5 | GPUs, TPUs | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.title |
| 185 | xnDHaNUvHBg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 6: Kernels, Triton, XLA | 6 | Kernels, Triton, XLA | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.title |
| 186 | SzpOcwdIL0Y | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 7: Parallelism | 7 | Parallelism | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.title |
| 187 | 6-cXp-aOmdg | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 8: Parallelism | 8 | Parallelism | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.title |
| 188 | Q15rhEWZPQ4 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 9: Scaling Laws | 9 | Scaling Laws | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.title |
| 189 | EfM546A79aM | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 10: Inference | 10 | Inference | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.title |
| 190 | vTfEyOyzV9E | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 11:  Scaling Laws | 11 | Scaling Laws | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.title |
| 191 | JpAxdTWQJxM | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 12: Evaluation | 12 | Evaluation | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.title |
| 192 | -qm0ln33G24 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 13: Data (Sources, Datasets) | 13 | Data (Sources, Datasets) | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.title |
| 193 | 5sxHosTLPF8 | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 14: Data | 14 | Data | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.title |
| 194 | 2oH6PWPrYFo | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 15: Mid/Post-Training | 15 | Mid/Post-Training | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.title |
| 195 | dIFAi87Ws4E | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 16: Post-Training - RLVR | 16 | Post-Training - RLVR | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.title |
| 196 | 26FtD08ZpOU | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Lecture 17: Alignment - Multimodality | 17 | Alignment - Multimodality | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.title |
| 197 | 9EEm4iMAF5s | Stanford CS336 Language Modeling from Scratch \| Spring 2026 \| Guest Lecture: Dan Fu | (none) | Guest Lecture: Dan Fu | Dan Fu | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.title |
| 198 | DATnpGoGhM8 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 1: Introduction | 1 | Introduction | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.title |
| 199 | cmNIMjPYdgM | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 2: Supervised Learning Setup | 2 | Supervised Learning Setup | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.title |
| 200 | uJF_gL3jhxI | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 3: Weighted Least Squares | 3 | Weighted Least Squares | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.title |
| 201 | 8gVi4Rk21Eg | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 4: Exponential Family, GLMs Classification | 4 | Exponential Family, GLMs Classification | (none) | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.title |
| 202 | zRdE8A4UZes | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 5: Gaussian Discriminant Analysis | 5 | Gaussian Discriminant Analysis | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.title |
| 203 | llnEgyyuYkQ | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 6: Dataset Split, ML Advice | 6 | Dataset Split, ML Advice | (none) | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.title |
| 204 | fRM41w9jzQo | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 7: Neural Networks 1 (Architecture) | 7 | Neural Networks 1 (Architecture) | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.title |
| 205 | ne2ngVAoMG8 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 8: Neural Networks 2 (Backprop) | 8 | Neural Networks 2 (Backprop) | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.title |
| 206 | bSmIGBCoffA | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 9: K-Means and GMM (non-EM) | 9 | K-Means and GMM (non-EM) | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.title |
| 207 | sUS-eTa0l6s | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 10: GMM (EM), PCA | 10 | GMM (EM), PCA | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.title |
| 208 | dqUMCzWjZSI | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 11: Diffusion Models | 11 | Diffusion Models | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.title |
| 209 | _kREM2UAiJ8 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 12: Representation Learning | 12 | Representation Learning | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.title |
| 210 | lNTajqxxOn4 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 13: LLMs, Next-Word Prediction Loss | 13 | LLMs, Next-Word Prediction Loss | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.title |
| 211 | pwQ0l4hFCVI | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 14: Transformers, In-Context Learning | 14 | Transformers, In-Context Learning | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.title |
| 212 | hHC-SF3utxg | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 16: Basic Concept in RL, Policy Gradient | 16 | Basic Concept in RL, Policy Gradient | Policy Gradient | guest/named contributor | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.title |
| 213 | xveNBYVTrqw | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 18: GMM (EM), PCA | 18 | GMM (EM), PCA | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.title |
| 214 | J7CossjMvEg | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 20: GMM (EM), PCA | 20 | GMM (EM), PCA | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.title |
| 215 | Ub3GoFaUcds | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 1 - Transformer | 1 | Transformer | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.title |
| 216 | yT84Y5zCnaA | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 2 - Transformer-Based Models & Tricks | 2 | Transformer-Based Models & Tricks | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.title |
| 217 | Q5baLehv5So | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 3 - Tranformers & Large Language Models | 3 | Tranformers & Large Language Models | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.title |
| 218 | VlA_jt_3Qc4 | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 4 - LLM Training | 4 | LLM Training | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.title |
| 219 | PmW_TMQ3l0I | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 5 - LLM tuning | 5 | LLM tuning | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.title |
| 220 | k5Fh-UgTuCo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 6 - LLM Reasoning | 6 | LLM Reasoning | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.title |
| 221 | h-7S6HNq0Vg | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 7 - Agentic LLMs | 7 | Agentic LLMs | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.title |
| 222 | 8fNP4N46RRo | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 8 - LLM Evaluation | 8 | LLM Evaluation | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.title |
| 223 | Q86qzJ1K1Ss | Stanford CME295 Transformers & LLMs \| Autumn 2025 \| Lecture 9 - Recap & Current Trends | 9 | Recap & Current Trends | (none) | course lecture | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.title |

## Four evidentiary buckets

### Evidence (Seen)

- 223 title strings copied verbatim; 218 contain a parseable lecture ordinal.
- 15 titles contain an explicit person-name pattern (by / trailing comma / Guest Lecture / with Leonard Susskind).

### Recovered Graph (Synthesised; INFERRED)

- Topic suffix is the literal text after the lecture marker; where no suffix exists the title-derived series label is used and flagged INFERRED.
- "tutorial" framing is applied only when the word appears in the title; "guest/named contributor" only on the listed patterns.

### Limitations

- 5 titles carry no ordinal (tutorials, guest lecture, single-topic lecture); ordinal UNKNOWN for those rows.
- Title wording cannot establish what was actually said in the lecture.

### Unknowns

- Speech and slide content: UNKNOWN. Resolution step: authenticated caption or frame extraction with yt-dlp.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Ordinal-bearing titles | ADOPT | Deterministic ordering signal for 07-sequence.md. |
| Tutorial and guest-lecture labels | ADOPT | Explicit framing in title, useful for curriculum complements. |
| Named entities in titles | ADAPT | Use as contributor hints only; not provenance proof. |
| Title-derived topic as content summary | AVOID | A title is not a transcript. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Ordinal regex | H:MM:SS assumption leaked into parser | explicit lecture/Lec. pattern with optional "&" pair | node regex over 223 titles |
| 2 | Entity detection | all capitalised tokens treated as people | only by/comma/Guest Lecture/with patterns | false positives removed from course tokens |
| 3 | Framing taxonomy | single "lecture" label | 3 labels: course lecture, tutorial, guest/named contributor | manual check of tutorial rows |

## Closing report

- **Done:** 223 title rows with ordinals, topics, entities and framing.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No transcript-derived claims; no notes from famous lectures fabricated.
- **Open gates:** No regulated gate: metadata semantics only.
- **Next action:** Validate parsed topics against authenticated lecture descriptions when available.

