# RND-05 — Thumbnail evidence

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-05 — thumbnail evidence engineer (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Archive-level thumbnail forensics: verify every archived image file and visually grade a disclosed sample; never promote an uninspected image to SEEN. |
| Inputs | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json (223 entries) + 223 files + visual-observations.json (23 direct reads) |
| Outputs | 05-thumbnail-evidence.md (223 rows) + thumbnails/ (pre-existing archive, not modified) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for file/http/bytes and sampled motif; UNKNOWN for uninspected motif |
| Cross-reference | 01-link-inventory.md · 09-artifact-hunt.md · visual-observations.json |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: thumbnail URL, downloaded image and visual motif.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level thumbnail records (all 223 links)

| # | videoId | archived file | http | bytes | visual motif | Class | Citation |
|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | thumbnails/stanford-lectures/DzpHeXVSC5I.jpg | 200 | 5800 | Lecturer in a pink shirt standing at a lectern with an open laptop; projection screen on the right; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/DzpHeXVSC5I.jpg |
| 002 | nBor4jfWetQ | thumbnails/stanford-lectures/nBor4jfWetQ.jpg | 200 | 8086 | Lecturer in a light purple shirt behind a lectern with a laptop; whiteboard with handwriting behind; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/nBor4jfWetQ.jpg |
| 003 | HnliVHU2g9U | thumbnails/stanford-lectures/HnliVHU2g9U.jpg | 200 | 9400 | Lecturer in a blue shirt beside a whiteboard carrying sketched notation and a drawn arrow; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/HnliVHU2g9U.jpg |
| 004 | KVKvde-_MYc | thumbnails/stanford-lectures/KVKvde-_MYc.jpg | 200 | 7804 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#KVKvde-_MYc (existence only) |
| 005 | fyc0Jzr74y4 | thumbnails/stanford-lectures/fyc0Jzr74y4.jpg | 200 | 6478 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#fyc0Jzr74y4 (existence only) |
| 006 | Ba6Fn1-Jsfw | thumbnails/stanford-lectures/Ba6Fn1-Jsfw.jpg | 200 | 5438 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Ba6Fn1-Jsfw (existence only) |
| 007 | J7ruSOIzhrE | thumbnails/stanford-lectures/J7ruSOIzhrE.jpg | 200 | 4424 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#J7ruSOIzhrE (existence only) |
| 008 | LWMzyfvuehA | thumbnails/stanford-lectures/LWMzyfvuehA.jpg | 200 | 7006 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#LWMzyfvuehA (existence only) |
| 009 | DGfCRXuNA2w | thumbnails/stanford-lectures/DGfCRXuNA2w.jpg | 200 | 8006 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#DGfCRXuNA2w (existence only) |
| 010 | N9L32bFieEY | thumbnails/stanford-lectures/N9L32bFieEY.jpg | 200 | 7050 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#N9L32bFieEY (existence only) |
| 011 | 35X6zlhoCy4 | thumbnails/stanford-lectures/35X6zlhoCy4.jpg | 200 | 6288 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#35X6zlhoCy4 (existence only) |
| 012 | TO0CqzqiArM | thumbnails/stanford-lectures/TO0CqzqiArM.jpg | 200 | 4966 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#TO0CqzqiArM (existence only) |
| 013 | UVX7SYGCKkA | thumbnails/stanford-lectures/UVX7SYGCKkA.jpg | 200 | 5992 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#UVX7SYGCKkA (existence only) |
| 014 | tfVgHsKpRC8 | thumbnails/stanford-lectures/tfVgHsKpRC8.jpg | 200 | 6800 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#tfVgHsKpRC8 (existence only) |
| 015 | I0tj4Y7xaOQ | thumbnails/stanford-lectures/I0tj4Y7xaOQ.jpg | 200 | 7912 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#I0tj4Y7xaOQ (existence only) |
| 016 | dnF463_Ar9I | thumbnails/stanford-lectures/dnF463_Ar9I.jpg | 200 | 8544 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#dnF463_Ar9I (existence only) |
| 017 | S8d-7v3f5MQ | thumbnails/stanford-lectures/S8d-7v3f5MQ.jpg | 200 | 6762 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#S8d-7v3f5MQ (existence only) |
| 018 | NxH0Y78xcF4 | thumbnails/stanford-lectures/NxH0Y78xcF4.jpg | 200 | 6518 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#NxH0Y78xcF4 (existence only) |
| 019 | 5vfIT5LOkR0 | thumbnails/stanford-lectures/5vfIT5LOkR0.jpg | 200 | 6852 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#5vfIT5LOkR0 (existence only) |
| 020 | cd3pRpEtjLs | thumbnails/stanford-lectures/cd3pRpEtjLs.jpg | 200 | 9144 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#cd3pRpEtjLs (existence only) |
| 021 | 8j4wpU98Q74 | thumbnails/stanford-lectures/8j4wpU98Q74.jpg | 200 | 7812 | Woman seated at a desk with a laptop and cup, hands raised in a gesture; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/8j4wpU98Q74.jpg |
| 022 | Uv0AIRr3ptg | thumbnails/stanford-lectures/Uv0AIRr3ptg.jpg | 200 | 5252 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Uv0AIRr3ptg (existence only) |
| 023 | b80by3Xk_A8 | thumbnails/stanford-lectures/b80by3Xk_A8.jpg | 200 | 6600 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#b80by3Xk_A8 (existence only) |
| 024 | yaLEGZuIIgE | thumbnails/stanford-lectures/yaLEGZuIIgE.jpg | 200 | 6096 | Lecturer in a light shirt behind a lectern with a laptop; projection screen at right; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/yaLEGZuIIgE.jpg |
| 025 | ypZJaTqrNdk | thumbnails/stanford-lectures/ypZJaTqrNdk.jpg | 200 | 6410 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ypZJaTqrNdk (existence only) |
| 026 | Mbe5ICIUw5Q | thumbnails/stanford-lectures/Mbe5ICIUw5Q.jpg | 200 | 6900 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Mbe5ICIUw5Q (existence only) |
| 027 | 89NND-Ca0yY | thumbnails/stanford-lectures/89NND-Ca0yY.jpg | 200 | 7478 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#89NND-Ca0yY (existence only) |
| 028 | fPESauMaJYA | thumbnails/stanford-lectures/fPESauMaJYA.jpg | 200 | 7046 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#fPESauMaJYA (existence only) |
| 029 | 4Iu4KPVbnAY | thumbnails/stanford-lectures/4Iu4KPVbnAY.jpg | 200 | 6764 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#4Iu4KPVbnAY (existence only) |
| 030 | 2ZtF1j3n6XE | thumbnails/stanford-lectures/2ZtF1j3n6XE.jpg | 200 | 8290 | Lecturer in a blue shirt at a lectern with a laptop, one hand raised; whiteboard behind; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/2ZtF1j3n6XE.jpg |
| 031 | 34Hk2v2kwg4 | thumbnails/stanford-lectures/34Hk2v2kwg4.jpg | 200 | 6306 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#34Hk2v2kwg4 (existence only) |
| 032 | lOMNskWVeD8 | thumbnails/stanford-lectures/lOMNskWVeD8.jpg | 200 | 6186 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#lOMNskWVeD8 (existence only) |
| 033 | SMOD_GiRzb8 | thumbnails/stanford-lectures/SMOD_GiRzb8.jpg | 200 | 8354 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#SMOD_GiRzb8 (existence only) |
| 034 | 9CKRoKFdS5Y | thumbnails/stanford-lectures/9CKRoKFdS5Y.jpg | 200 | 6636 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#9CKRoKFdS5Y (existence only) |
| 035 | ec2rCf4iIqU | thumbnails/stanford-lectures/ec2rCf4iIqU.jpg | 200 | 7560 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ec2rCf4iIqU (existence only) |
| 036 | Dk7Kqqehzjk | thumbnails/stanford-lectures/Dk7Kqqehzjk.jpg | 200 | 6536 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Dk7Kqqehzjk (existence only) |
| 037 | 4d9V6Sxa6gU | thumbnails/stanford-lectures/4d9V6Sxa6gU.jpg | 200 | 6712 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#4d9V6Sxa6gU (existence only) |
| 038 | Q7V13XriJEc | thumbnails/stanford-lectures/Q7V13XriJEc.jpg | 200 | 5968 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Q7V13XriJEc (existence only) |
| 039 | x9Mbqu06OVo | thumbnails/stanford-lectures/x9Mbqu06OVo.jpg | 200 | 5398 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#x9Mbqu06OVo (existence only) |
| 040 | 3orP3u2-jcg | thumbnails/stanford-lectures/3orP3u2-jcg.jpg | 200 | 5556 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#3orP3u2-jcg (existence only) |
| 041 | 071zJXhvNfM | thumbnails/stanford-lectures/071zJXhvNfM.jpg | 200 | 5828 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#071zJXhvNfM (existence only) |
| 042 | lPx5PF1ttkc | thumbnails/stanford-lectures/lPx5PF1ttkc.jpg | 200 | 6434 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#lPx5PF1ttkc (existence only) |
| 043 | 5u5I5jvWR5k | thumbnails/stanford-lectures/5u5I5jvWR5k.jpg | 200 | 9162 | Two people seated in chairs in conversation; one holds a microphone and notes; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/5u5I5jvWR5k.jpg |
| 044 | pyX8kQ-JzHI | thumbnails/stanford-lectures/pyX8kQ-JzHI.jpg | 200 | 3696 | Lecturer in a dark jacket beside a whiteboard with handwritten symbols; no visible channel watermark. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/pyX8kQ-JzHI.jpg |
| 045 | h96SW0PfQcg | thumbnails/stanford-lectures/h96SW0PfQcg.jpg | 200 | 4758 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#h96SW0PfQcg (existence only) |
| 046 | 3YARPNZrcIY | thumbnails/stanford-lectures/3YARPNZrcIY.jpg | 200 | 4238 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#3YARPNZrcIY (existence only) |
| 047 | FZDy_Dccv4s | thumbnails/stanford-lectures/FZDy_Dccv4s.jpg | 200 | 6004 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#FZDy_Dccv4s (existence only) |
| 048 | ZpRpI0D7P7Y | thumbnails/stanford-lectures/ZpRpI0D7P7Y.jpg | 200 | 6420 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ZpRpI0D7P7Y (existence only) |
| 049 | 14Yhzbn96Bc | thumbnails/stanford-lectures/14Yhzbn96Bc.jpg | 200 | 7348 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#14Yhzbn96Bc (existence only) |
| 050 | 0mcxUD53rrM | thumbnails/stanford-lectures/0mcxUD53rrM.jpg | 200 | 5540 | Lecturer in a striped dark polo pointing toward a hand-drawn sketch on a whiteboard. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/0mcxUD53rrM.jpg |
| 051 | gUUbl444r74 | thumbnails/stanford-lectures/gUUbl444r74.jpg | 200 | 5754 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#gUUbl444r74 (existence only) |
| 052 | NhNBW8a8-lI | thumbnails/stanford-lectures/NhNBW8a8-lI.jpg | 200 | 1136 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#NhNBW8a8-lI (existence only) |
| 053 | JzhlfbWBuQ8 | thumbnails/stanford-lectures/JzhlfbWBuQ8.jpg | 200 | 4750 | Lecturer in a dark top standing in front of a whiteboard with a drawn curve and small handwritten notes. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/JzhlfbWBuQ8.jpg |
| 054 | KokditqpAJg | thumbnails/stanford-lectures/KokditqpAJg.jpg | 200 | 3744 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#KokditqpAJg (existence only) |
| 055 | epzh76hNl8I | thumbnails/stanford-lectures/epzh76hNl8I.jpg | 200 | 5028 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#epzh76hNl8I (existence only) |
| 056 | oWe9brUwO0Q | thumbnails/stanford-lectures/oWe9brUwO0Q.jpg | 200 | 6406 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#oWe9brUwO0Q (existence only) |
| 057 | LBFBQr_xKEM | thumbnails/stanford-lectures/LBFBQr_xKEM.jpg | 200 | 4928 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#LBFBQr_xKEM (existence only) |
| 058 | tKbzlOU_ETk | thumbnails/stanford-lectures/tKbzlOU_ETk.jpg | 200 | 8170 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#tKbzlOU_ETk (existence only) |
| 059 | ktcMKnNHTt4 | thumbnails/stanford-lectures/ktcMKnNHTt4.jpg | 200 | 5846 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ktcMKnNHTt4 (existence only) |
| 060 | tiXP6dND6SY | thumbnails/stanford-lectures/tiXP6dND6SY.jpg | 200 | 4522 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#tiXP6dND6SY (existence only) |
| 061 | 7vzKUoBfWUY | thumbnails/stanford-lectures/7vzKUoBfWUY.jpg | 200 | 5150 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#7vzKUoBfWUY (existence only) |
| 062 | JIuU3xnOx7g | thumbnails/stanford-lectures/JIuU3xnOx7g.jpg | 200 | 6876 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#JIuU3xnOx7g (existence only) |
| 063 | 0Eeuqh9QfNI | thumbnails/stanford-lectures/0Eeuqh9QfNI.jpg | 200 | 2150 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#0Eeuqh9QfNI (existence only) |
| 064 | VtBRKw1Ab7E | thumbnails/stanford-lectures/VtBRKw1Ab7E.jpg | 200 | 7232 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#VtBRKw1Ab7E (existence only) |
| 065 | CaTF4QZ94Fk | thumbnails/stanford-lectures/CaTF4QZ94Fk.jpg | 200 | 6028 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#CaTF4QZ94Fk (existence only) |
| 066 | 5vfo512fvlE | thumbnails/stanford-lectures/5vfo512fvlE.jpg | 200 | 7830 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#5vfo512fvlE (existence only) |
| 067 | XlLsTaJn9AQ | thumbnails/stanford-lectures/XlLsTaJn9AQ.jpg | 200 | 2362 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#XlLsTaJn9AQ (existence only) |
| 068 | xXBx8_19nyw | thumbnails/stanford-lectures/xXBx8_19nyw.jpg | 200 | 5152 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#xXBx8_19nyw (existence only) |
| 069 | F3viANPhfD0 | thumbnails/stanford-lectures/F3viANPhfD0.jpg | 200 | 1918 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#F3viANPhfD0 (existence only) |
| 070 | C1erB9p5414 | thumbnails/stanford-lectures/C1erB9p5414.jpg | 200 | 6544 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#C1erB9p5414 (existence only) |
| 071 | qg-95d6OJJM | thumbnails/stanford-lectures/qg-95d6OJJM.jpg | 200 | 5572 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#qg-95d6OJJM (existence only) |
| 072 | 3ZEYa7SRRsU | thumbnails/stanford-lectures/3ZEYa7SRRsU.jpg | 200 | 6822 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#3ZEYa7SRRsU (existence only) |
| 073 | 3mfNey1Z53k | thumbnails/stanford-lectures/3mfNey1Z53k.jpg | 200 | 6482 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#3mfNey1Z53k (existence only) |
| 074 | hmoLr5hHPN8 | thumbnails/stanford-lectures/hmoLr5hHPN8.jpg | 200 | 4230 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#hmoLr5hHPN8 (existence only) |
| 075 | niHEq9i3B-4 | thumbnails/stanford-lectures/niHEq9i3B-4.jpg | 200 | 4268 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#niHEq9i3B-4 (existence only) |
| 076 | YTGvPL2qbFI | thumbnails/stanford-lectures/YTGvPL2qbFI.jpg | 200 | 4262 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#YTGvPL2qbFI (existence only) |
| 077 | LLzRyBX1wF0 | thumbnails/stanford-lectures/LLzRyBX1wF0.jpg | 200 | 2482 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#LLzRyBX1wF0 (existence only) |
| 078 | 6gRhmeTjadw | thumbnails/stanford-lectures/6gRhmeTjadw.jpg | 200 | 6680 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#6gRhmeTjadw (existence only) |
| 079 | Jm0sT3t-rb0 | thumbnails/stanford-lectures/Jm0sT3t-rb0.jpg | 200 | 5000 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Jm0sT3t-rb0 (existence only) |
| 080 | BAurgxtOdxY | thumbnails/stanford-lectures/BAurgxtOdxY.jpg | 200 | 4956 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#BAurgxtOdxY (existence only) |
| 081 | AbrSKDvRTro | thumbnails/stanford-lectures/AbrSKDvRTro.jpg | 200 | 6524 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#AbrSKDvRTro (existence only) |
| 082 | z4xwBcdk-5Q | thumbnails/stanford-lectures/z4xwBcdk-5Q.jpg | 200 | 6968 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#z4xwBcdk-5Q (existence only) |
| 083 | BjUJra50bcY | thumbnails/stanford-lectures/BjUJra50bcY.jpg | 200 | 5906 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#BjUJra50bcY (existence only) |
| 084 | vvCeOncgSoA | thumbnails/stanford-lectures/vvCeOncgSoA.jpg | 200 | 5434 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#vvCeOncgSoA (existence only) |
| 085 | mIx_3veuTok | thumbnails/stanford-lectures/mIx_3veuTok.jpg | 200 | 8048 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#mIx_3veuTok (existence only) |
| 086 | t2drgkIuJGU | thumbnails/stanford-lectures/t2drgkIuJGU.jpg | 200 | 6590 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#t2drgkIuJGU (existence only) |
| 087 | R3rcfXSqsZM | thumbnails/stanford-lectures/R3rcfXSqsZM.jpg | 200 | 5738 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#R3rcfXSqsZM (existence only) |
| 088 | sGyXdCb0l50 | thumbnails/stanford-lectures/sGyXdCb0l50.jpg | 200 | 6826 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#sGyXdCb0l50 (existence only) |
| 089 | maqbS8sSxYA | thumbnails/stanford-lectures/maqbS8sSxYA.jpg | 200 | 8266 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#maqbS8sSxYA (existence only) |
| 090 | hbmf0bB38h0 | thumbnails/stanford-lectures/hbmf0bB38h0.jpg | 200 | 5102 | Lecturer in a black shirt pointing at a whiteboard with handwritten equations including a summation expression. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/hbmf0bB38h0.jpg |
| 091 | s8UrYIZhm60 | thumbnails/stanford-lectures/s8UrYIZhm60.jpg | 200 | 4220 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#s8UrYIZhm60 (existence only) |
| 092 | hR7fWF_qBZI | thumbnails/stanford-lectures/hR7fWF_qBZI.jpg | 200 | 4062 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#hR7fWF_qBZI (existence only) |
| 093 | ttMI0dmmkrE | thumbnails/stanford-lectures/ttMI0dmmkrE.jpg | 200 | 3162 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ttMI0dmmkrE (existence only) |
| 094 | WtPtxz3ef8U | thumbnails/stanford-lectures/WtPtxz3ef8U.jpg | 200 | 4470 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#WtPtxz3ef8U (existence only) |
| 095 | Pm5ROyoaMZA | thumbnails/stanford-lectures/Pm5ROyoaMZA.jpg | 200 | 5816 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Pm5ROyoaMZA (existence only) |
| 096 | xOzVmC-4gpw | thumbnails/stanford-lectures/xOzVmC-4gpw.jpg | 200 | 6172 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#xOzVmC-4gpw (existence only) |
| 097 | AC3TMizGpB8 | thumbnails/stanford-lectures/AC3TMizGpB8.jpg | 200 | 6528 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#AC3TMizGpB8 (existence only) |
| 098 | XG02Yw7u2mc | thumbnails/stanford-lectures/XG02Yw7u2mc.jpg | 200 | 3460 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#XG02Yw7u2mc (existence only) |
| 099 | VCRG1uzc9xg | thumbnails/stanford-lectures/VCRG1uzc9xg.jpg | 200 | 5694 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#VCRG1uzc9xg (existence only) |
| 100 | 6vdXlwDRRR8 | thumbnails/stanford-lectures/6vdXlwDRRR8.jpg | 200 | 4874 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#6vdXlwDRRR8 (existence only) |
| 101 | fVqYlSNqSQk | thumbnails/stanford-lectures/fVqYlSNqSQk.jpg | 200 | 4258 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#fVqYlSNqSQk (existence only) |
| 102 | 32wIKaLkvc4 | thumbnails/stanford-lectures/32wIKaLkvc4.jpg | 200 | 6596 | Lecturer in a dark shirt in front of a whiteboard with handwritten expressions including a=log t, v=l/t and V=HD. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/32wIKaLkvc4.jpg |
| 103 | ERjkSbdn6-4 | thumbnails/stanford-lectures/ERjkSbdn6-4.jpg | 200 | 5508 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ERjkSbdn6-4 (existence only) |
| 104 | rYQTAJ50A44 | thumbnails/stanford-lectures/rYQTAJ50A44.jpg | 200 | 4618 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#rYQTAJ50A44 (existence only) |
| 105 | KdBrQMkkDz8 | thumbnails/stanford-lectures/KdBrQMkkDz8.jpg | 200 | 3934 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#KdBrQMkkDz8 (existence only) |
| 106 | H3D5HGZIP4s | thumbnails/stanford-lectures/H3D5HGZIP4s.jpg | 200 | 3860 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#H3D5HGZIP4s (existence only) |
| 107 | di8egIk4cWY | thumbnails/stanford-lectures/di8egIk4cWY.jpg | 200 | 5892 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#di8egIk4cWY (existence only) |
| 108 | KATSfJjZGVQ | thumbnails/stanford-lectures/KATSfJjZGVQ.jpg | 200 | 3642 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#KATSfJjZGVQ (existence only) |
| 109 | 9R57sdG61tA | thumbnails/stanford-lectures/9R57sdG61tA.jpg | 200 | 5430 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#9R57sdG61tA (existence only) |
| 110 | H1Zbp6__uNw | thumbnails/stanford-lectures/H1Zbp6__uNw.jpg | 200 | 7970 | Lecturer in a black shirt pointing at a whiteboard covered by a graph-like sketch with labels and arrows. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/H1Zbp6__uNw.jpg |
| 111 | UeVm6U3tMFM | thumbnails/stanford-lectures/UeVm6U3tMFM.jpg | 200 | 4830 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#UeVm6U3tMFM (existence only) |
| 112 | SmmGDn8OnTA | thumbnails/stanford-lectures/SmmGDn8OnTA.jpg | 200 | 6844 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#SmmGDn8OnTA (existence only) |
| 113 | jny9W7NtlK4 | thumbnails/stanford-lectures/jny9W7NtlK4.jpg | 200 | 5268 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#jny9W7NtlK4 (existence only) |
| 114 | uEZWml2XYeo | thumbnails/stanford-lectures/uEZWml2XYeo.jpg | 200 | 4220 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#uEZWml2XYeo (existence only) |
| 115 | DaDeF21kmMo | thumbnails/stanford-lectures/DaDeF21kmMo.jpg | 200 | 6026 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#DaDeF21kmMo (existence only) |
| 116 | cU7bj4dNMwY | thumbnails/stanford-lectures/cU7bj4dNMwY.jpg | 200 | 7320 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#cU7bj4dNMwY (existence only) |
| 117 | 830_4EVNu5M | thumbnails/stanford-lectures/830_4EVNu5M.jpg | 200 | 4252 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#830_4EVNu5M (existence only) |
| 118 | ViKa9xZoMfo | thumbnails/stanford-lectures/ViKa9xZoMfo.jpg | 200 | 6182 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ViKa9xZoMfo (existence only) |
| 119 | YeS_eRfKSpU | thumbnails/stanford-lectures/YeS_eRfKSpU.jpg | 200 | 4760 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#YeS_eRfKSpU (existence only) |
| 120 | 2eFvVzNF24g | thumbnails/stanford-lectures/2eFvVzNF24g.jpg | 200 | 4780 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#2eFvVzNF24g (existence only) |
| 121 | oT7bTr5YEO4 | thumbnails/stanford-lectures/oT7bTr5YEO4.jpg | 200 | 7648 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#oT7bTr5YEO4 (existence only) |
| 122 | UgPBUJRrYz8 | thumbnails/stanford-lectures/UgPBUJRrYz8.jpg | 200 | 5010 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#UgPBUJRrYz8 (existence only) |
| 123 | eA8X8IU_fWY | thumbnails/stanford-lectures/eA8X8IU_fWY.jpg | 200 | 5620 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#eA8X8IU_fWY (existence only) |
| 124 | TshXa3lGqQ8 | thumbnails/stanford-lectures/TshXa3lGqQ8.jpg | 200 | 5454 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#TshXa3lGqQ8 (existence only) |
| 125 | wUySvFEwmj8 | thumbnails/stanford-lectures/wUySvFEwmj8.jpg | 200 | 4832 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#wUySvFEwmj8 (existence only) |
| 126 | e22G9U7OlOc | thumbnails/stanford-lectures/e22G9U7OlOc.jpg | 200 | 5846 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#e22G9U7OlOc (existence only) |
| 127 | Xt09jVssi7k | thumbnails/stanford-lectures/Xt09jVssi7k.jpg | 200 | 5900 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Xt09jVssi7k (existence only) |
| 128 | D7yXoNAg3J8 | thumbnails/stanford-lectures/D7yXoNAg3J8.jpg | 200 | 6242 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#D7yXoNAg3J8 (existence only) |
| 129 | q-QaaKCvDUs | thumbnails/stanford-lectures/q-QaaKCvDUs.jpg | 200 | 4278 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#q-QaaKCvDUs (existence only) |
| 130 | Igl8hE3Eac0 | thumbnails/stanford-lectures/Igl8hE3Eac0.jpg | 200 | 4422 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Igl8hE3Eac0 (existence only) |
| 131 | yy989li6xgY | thumbnails/stanford-lectures/yy989li6xgY.jpg | 200 | 3898 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#yy989li6xgY (existence only) |
| 132 | DIEDkY2Y49s | thumbnails/stanford-lectures/DIEDkY2Y49s.jpg | 200 | 4942 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#DIEDkY2Y49s (existence only) |
| 133 | n88Qe-aAAYE | thumbnails/stanford-lectures/n88Qe-aAAYE.jpg | 200 | 3576 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#n88Qe-aAAYE (existence only) |
| 134 | 3g6RtyGjX3o | thumbnails/stanford-lectures/3g6RtyGjX3o.jpg | 200 | 5796 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#3g6RtyGjX3o (existence only) |
| 135 | 5rytN74EOi0 | thumbnails/stanford-lectures/5rytN74EOi0.jpg | 200 | 6260 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#5rytN74EOi0 (existence only) |
| 136 | 7cKvhkFhXDk | thumbnails/stanford-lectures/7cKvhkFhXDk.jpg | 200 | 4942 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#7cKvhkFhXDk (existence only) |
| 137 | fw4K3sgza04 | thumbnails/stanford-lectures/fw4K3sgza04.jpg | 200 | 6392 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#fw4K3sgza04 (existence only) |
| 138 | qzGY-BrCUgA | thumbnails/stanford-lectures/qzGY-BrCUgA.jpg | 200 | 7642 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#qzGY-BrCUgA (existence only) |
| 139 | QD8SEcoFyAw | thumbnails/stanford-lectures/QD8SEcoFyAw.jpg | 200 | 6004 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#QD8SEcoFyAw (existence only) |
| 140 | 25haxRuZQUk | thumbnails/stanford-lectures/25haxRuZQUk.jpg | 200 | 5452 | Close view of a whiteboard with a large handwritten expression beginning E = Σ; a person's head is in the foreground. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/25haxRuZQUk.jpg |
| 141 | -BleG7PBwEA | thumbnails/stanford-lectures/-BleG7PBwEA.jpg | 200 | 4140 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#-BleG7PBwEA (existence only) |
| 142 | gCyImLu0HSI | thumbnails/stanford-lectures/gCyImLu0HSI.jpg | 200 | 6502 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#gCyImLu0HSI (existence only) |
| 143 | CdgDLaxe2Q4 | thumbnails/stanford-lectures/CdgDLaxe2Q4.jpg | 200 | 6748 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#CdgDLaxe2Q4 (existence only) |
| 144 | -I7PjKyCnI0 | thumbnails/stanford-lectures/-I7PjKyCnI0.jpg | 200 | 7476 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#-I7PjKyCnI0 (existence only) |
| 145 | qllX-dkGfYI | thumbnails/stanford-lectures/qllX-dkGfYI.jpg | 200 | 6358 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#qllX-dkGfYI (existence only) |
| 146 | V8XBsPIPKDg | thumbnails/stanford-lectures/V8XBsPIPKDg.jpg | 200 | 5330 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#V8XBsPIPKDg (existence only) |
| 147 | s43SMaZHa50 | thumbnails/stanford-lectures/s43SMaZHa50.jpg | 200 | 6034 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#s43SMaZHa50 (existence only) |
| 148 | Tsav_xnegTk | thumbnails/stanford-lectures/Tsav_xnegTk.jpg | 200 | 7816 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Tsav_xnegTk (existence only) |
| 149 | L1_3Xp3rT3c | thumbnails/stanford-lectures/L1_3Xp3rT3c.jpg | 200 | 5196 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#L1_3Xp3rT3c (existence only) |
| 150 | NZ-ElsvYKyo | thumbnails/stanford-lectures/NZ-ElsvYKyo.jpg | 200 | 6794 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#NZ-ElsvYKyo (existence only) |
| 151 | dmS5J6xM5s0 | thumbnails/stanford-lectures/dmS5J6xM5s0.jpg | 200 | 5686 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#dmS5J6xM5s0 (existence only) |
| 152 | i1s5eOJ3V6k | thumbnails/stanford-lectures/i1s5eOJ3V6k.jpg | 200 | 6018 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#i1s5eOJ3V6k (existence only) |
| 153 | SkEvsxg5Tu4 | thumbnails/stanford-lectures/SkEvsxg5Tu4.jpg | 200 | 6570 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#SkEvsxg5Tu4 (existence only) |
| 154 | EJrgKI8aXgQ | thumbnails/stanford-lectures/EJrgKI8aXgQ.jpg | 200 | 5544 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#EJrgKI8aXgQ (existence only) |
| 155 | 5p4PvLUHH88 | thumbnails/stanford-lectures/5p4PvLUHH88.jpg | 200 | 5396 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#5p4PvLUHH88 (existence only) |
| 156 | kL0Bnf7RMUQ | thumbnails/stanford-lectures/kL0Bnf7RMUQ.jpg | 200 | 6384 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#kL0Bnf7RMUQ (existence only) |
| 157 | ieHX2bGTMQg | thumbnails/stanford-lectures/ieHX2bGTMQg.jpg | 200 | 4644 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ieHX2bGTMQg (existence only) |
| 158 | jnItLp3NR5I | thumbnails/stanford-lectures/jnItLp3NR5I.jpg | 200 | 6910 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#jnItLp3NR5I (existence only) |
| 159 | iJfw6lDlTuA | thumbnails/stanford-lectures/iJfw6lDlTuA.jpg | 200 | 5932 | Lecturer in a dark shirt pointing at whiteboard notation written partly in green. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/iJfw6lDlTuA.jpg |
| 160 | a6ANMKRBjA8 | thumbnails/stanford-lectures/a6ANMKRBjA8.jpg | 200 | 5706 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#a6ANMKRBjA8 (existence only) |
| 161 | -GO3SL5n30k | thumbnails/stanford-lectures/-GO3SL5n30k.jpg | 200 | 5550 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#-GO3SL5n30k (existence only) |
| 162 | tRWBoossG0Y | thumbnails/stanford-lectures/tRWBoossG0Y.jpg | 200 | 6090 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#tRWBoossG0Y (existence only) |
| 163 | sgQafF7tLSo | thumbnails/stanford-lectures/sgQafF7tLSo.jpg | 200 | 5984 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#sgQafF7tLSo (existence only) |
| 164 | 1cLZsUEzUDs | thumbnails/stanford-lectures/1cLZsUEzUDs.jpg | 200 | 7568 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#1cLZsUEzUDs (existence only) |
| 165 | QuW24mTDB8s | thumbnails/stanford-lectures/QuW24mTDB8s.jpg | 200 | 5004 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#QuW24mTDB8s (existence only) |
| 166 | x0m2sQuAr34 | thumbnails/stanford-lectures/x0m2sQuAr34.jpg | 200 | 6816 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#x0m2sQuAr34 (existence only) |
| 167 | fTRKMAj5q_4 | thumbnails/stanford-lectures/fTRKMAj5q_4.jpg | 200 | 4812 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#fTRKMAj5q_4 (existence only) |
| 168 | dYtyslPtK8Y | thumbnails/stanford-lectures/dYtyslPtK8Y.jpg | 200 | 9746 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#dYtyslPtK8Y (existence only) |
| 169 | 8mi0PoPvLvs | thumbnails/stanford-lectures/8mi0PoPvLvs.jpg | 200 | 7288 | Lecturer in a striped shirt pointing at a whiteboard with handwritten text and arrow marks. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/8mi0PoPvLvs.jpg |
| 170 | 7O1NhGP07Xo | thumbnails/stanford-lectures/7O1NhGP07Xo.jpg | 200 | 7074 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#7O1NhGP07Xo (existence only) |
| 171 | LKYs_xwWKY4 | thumbnails/stanford-lectures/LKYs_xwWKY4.jpg | 200 | 7030 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#LKYs_xwWKY4 (existence only) |
| 172 | ATxq2IEekk4 | thumbnails/stanford-lectures/ATxq2IEekk4.jpg | 200 | 8418 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ATxq2IEekk4 (existence only) |
| 173 | A7PZftS7uOA | thumbnails/stanford-lectures/A7PZftS7uOA.jpg | 200 | 7520 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#A7PZftS7uOA (existence only) |
| 174 | D36VXLx0hOc | thumbnails/stanford-lectures/D36VXLx0hOc.jpg | 200 | 7452 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#D36VXLx0hOc (existence only) |
| 175 | l6vR825BR3c | thumbnails/stanford-lectures/l6vR825BR3c.jpg | 200 | 5104 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#l6vR825BR3c (existence only) |
| 176 | 7G4C7scQX3A | thumbnails/stanford-lectures/7G4C7scQX3A.jpg | 200 | 5322 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#7G4C7scQX3A (existence only) |
| 177 | 7a1hon7NJ1M | thumbnails/stanford-lectures/7a1hon7NJ1M.jpg | 200 | 8382 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#7a1hon7NJ1M (existence only) |
| 178 | DQUJpT_iz8U | thumbnails/stanford-lectures/DQUJpT_iz8U.jpg | 200 | 9214 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#DQUJpT_iz8U (existence only) |
| 179 | JqNg819PiZY | thumbnails/stanford-lectures/JqNg819PiZY.jpg | 200 | 7498 | Lecturer in a dark shirt standing before a whiteboard with green and red handwritten notation; loose papers on a table in front. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/JqNg819PiZY.jpg |
| 180 | JuoVZkPBiKk | thumbnails/stanford-lectures/JuoVZkPBiKk.jpg | 200 | 7194 | Lecturer in a checked shirt behind a lectern with a laptop; projection screen on the right; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/JuoVZkPBiKk.jpg |
| 181 | kuYAsz7zspQ | thumbnails/stanford-lectures/kuYAsz7zspQ.jpg | 200 | 8142 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#kuYAsz7zspQ (existence only) |
| 182 | lVynu4bo1rY | thumbnails/stanford-lectures/lVynu4bo1rY.jpg | 200 | 9344 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#lVynu4bo1rY (existence only) |
| 183 | cKSwj_qZ8Jg | thumbnails/stanford-lectures/cKSwj_qZ8Jg.jpg | 200 | 10840 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#cKSwj_qZ8Jg (existence only) |
| 184 | izZba4UA7iY | thumbnails/stanford-lectures/izZba4UA7iY.jpg | 200 | 9458 | Lecturer in a dark jacket at a lectern with a laptop; dense handwritten equations on the whiteboard behind; Stanford watermark. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/izZba4UA7iY.jpg |
| 185 | xnDHaNUvHBg | thumbnails/stanford-lectures/xnDHaNUvHBg.jpg | 200 | 10368 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#xnDHaNUvHBg (existence only) |
| 186 | SzpOcwdIL0Y | thumbnails/stanford-lectures/SzpOcwdIL0Y.jpg | 200 | 8578 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#SzpOcwdIL0Y (existence only) |
| 187 | 6-cXp-aOmdg | thumbnails/stanford-lectures/6-cXp-aOmdg.jpg | 200 | 5772 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#6-cXp-aOmdg (existence only) |
| 188 | Q15rhEWZPQ4 | thumbnails/stanford-lectures/Q15rhEWZPQ4.jpg | 200 | 6512 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Q15rhEWZPQ4 (existence only) |
| 189 | EfM546A79aM | thumbnails/stanford-lectures/EfM546A79aM.jpg | 200 | 8936 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#EfM546A79aM (existence only) |
| 190 | vTfEyOyzV9E | thumbnails/stanford-lectures/vTfEyOyzV9E.jpg | 200 | 5940 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#vTfEyOyzV9E (existence only) |
| 191 | JpAxdTWQJxM | thumbnails/stanford-lectures/JpAxdTWQJxM.jpg | 200 | 6134 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#JpAxdTWQJxM (existence only) |
| 192 | -qm0ln33G24 | thumbnails/stanford-lectures/-qm0ln33G24.jpg | 200 | 9328 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#-qm0ln33G24 (existence only) |
| 193 | 5sxHosTLPF8 | thumbnails/stanford-lectures/5sxHosTLPF8.jpg | 200 | 7450 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#5sxHosTLPF8 (existence only) |
| 194 | 2oH6PWPrYFo | thumbnails/stanford-lectures/2oH6PWPrYFo.jpg | 200 | 7784 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#2oH6PWPrYFo (existence only) |
| 195 | dIFAi87Ws4E | thumbnails/stanford-lectures/dIFAi87Ws4E.jpg | 200 | 7478 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#dIFAi87Ws4E (existence only) |
| 196 | 26FtD08ZpOU | thumbnails/stanford-lectures/26FtD08ZpOU.jpg | 200 | 8116 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#26FtD08ZpOU (existence only) |
| 197 | 9EEm4iMAF5s | thumbnails/stanford-lectures/9EEm4iMAF5s.jpg | 200 | 7354 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#9EEm4iMAF5s (existence only) |
| 198 | DATnpGoGhM8 | thumbnails/stanford-lectures/DATnpGoGhM8.jpg | 200 | 6182 | Lecturer in a dark jacket at a lectern with a laptop; projection screen on the right; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/DATnpGoGhM8.jpg |
| 199 | cmNIMjPYdgM | thumbnails/stanford-lectures/cmNIMjPYdgM.jpg | 200 | 5764 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#cmNIMjPYdgM (existence only) |
| 200 | uJF_gL3jhxI | thumbnails/stanford-lectures/uJF_gL3jhxI.jpg | 200 | 5970 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#uJF_gL3jhxI (existence only) |
| 201 | 8gVi4Rk21Eg | thumbnails/stanford-lectures/8gVi4Rk21Eg.jpg | 200 | 5996 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#8gVi4Rk21Eg (existence only) |
| 202 | zRdE8A4UZes | thumbnails/stanford-lectures/zRdE8A4UZes.jpg | 200 | 5624 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#zRdE8A4UZes (existence only) |
| 203 | llnEgyyuYkQ | thumbnails/stanford-lectures/llnEgyyuYkQ.jpg | 200 | 5408 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#llnEgyyuYkQ (existence only) |
| 204 | fRM41w9jzQo | thumbnails/stanford-lectures/fRM41w9jzQo.jpg | 200 | 7806 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#fRM41w9jzQo (existence only) |
| 205 | ne2ngVAoMG8 | thumbnails/stanford-lectures/ne2ngVAoMG8.jpg | 200 | 9722 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#ne2ngVAoMG8 (existence only) |
| 206 | bSmIGBCoffA | thumbnails/stanford-lectures/bSmIGBCoffA.jpg | 200 | 6200 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#bSmIGBCoffA (existence only) |
| 207 | sUS-eTa0l6s | thumbnails/stanford-lectures/sUS-eTa0l6s.jpg | 200 | 5716 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#sUS-eTa0l6s (existence only) |
| 208 | dqUMCzWjZSI | thumbnails/stanford-lectures/dqUMCzWjZSI.jpg | 200 | 7560 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#dqUMCzWjZSI (existence only) |
| 209 | _kREM2UAiJ8 | thumbnails/stanford-lectures/_kREM2UAiJ8.jpg | 200 | 9102 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#_kREM2UAiJ8 (existence only) |
| 210 | lNTajqxxOn4 | thumbnails/stanford-lectures/lNTajqxxOn4.jpg | 200 | 7746 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#lNTajqxxOn4 (existence only) |
| 211 | pwQ0l4hFCVI | thumbnails/stanford-lectures/pwQ0l4hFCVI.jpg | 200 | 9354 | Lecturer in a white T-shirt pointing at a whiteboard with handwritten notation; Stanford watermark at lower right. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/pwQ0l4hFCVI.jpg |
| 212 | hHC-SF3utxg | thumbnails/stanford-lectures/hHC-SF3utxg.jpg | 200 | 9552 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#hHC-SF3utxg (existence only) |
| 213 | xveNBYVTrqw | thumbnails/stanford-lectures/xveNBYVTrqw.jpg | 200 | 7566 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#xveNBYVTrqw (existence only) |
| 214 | J7CossjMvEg | thumbnails/stanford-lectures/J7CossjMvEg.jpg | 200 | 11576 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#J7CossjMvEg (existence only) |
| 215 | Ub3GoFaUcds | thumbnails/stanford-lectures/Ub3GoFaUcds.jpg | 200 | 9560 | Split graphic: red left panel with Stanford crest, 'Lecture 1', 'Transformers', 'End-to-end walkthrough' and 'CME 295'; right panel shows a lecturer in a maroon T-shirt against a dark board. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/Ub3GoFaUcds.jpg |
| 216 | yT84Y5zCnaA | thumbnails/stanford-lectures/yT84Y5zCnaA.jpg | 200 | 9876 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#yT84Y5zCnaA (existence only) |
| 217 | Q5baLehv5So | thumbnails/stanford-lectures/Q5baLehv5So.jpg | 200 | 10222 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#Q5baLehv5So (existence only) |
| 218 | VlA_jt_3Qc4 | thumbnails/stanford-lectures/VlA_jt_3Qc4.jpg | 200 | 9630 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#VlA_jt_3Qc4 (existence only) |
| 219 | PmW_TMQ3l0I | thumbnails/stanford-lectures/PmW_TMQ3l0I.jpg | 200 | 9510 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#PmW_TMQ3l0I (existence only) |
| 220 | k5Fh-UgTuCo | thumbnails/stanford-lectures/k5Fh-UgTuCo.jpg | 200 | 9874 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#k5Fh-UgTuCo (existence only) |
| 221 | h-7S6HNq0Vg | thumbnails/stanford-lectures/h-7S6HNq0Vg.jpg | 200 | 11356 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#h-7S6HNq0Vg (existence only) |
| 222 | 8fNP4N46RRo | thumbnails/stanford-lectures/8fNP4N46RRo.jpg | 200 | 11400 | not visually inspected in this pass | UNKNOWN | docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json#8fNP4N46RRo (existence only) |
| 223 | Q86qzJ1K1Ss | thumbnails/stanford-lectures/Q86qzJ1K1Ss.jpg | 200 | 10970 | Split graphic: red left panel with Stanford crest, 'Lecture 9', 'LLM overview', 'Class recap, trending topics' and 'CME 295'; right panel shows a lecturer in a navy T-shirt. | SEEN (file cited) | docs/research/playlists/thumbnails/stanford-lectures/Q86qzJ1K1Ss.jpg |

## Four evidentiary buckets

### Evidence (Seen)

- 223/223 image files exist at the paths cited in docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json; all archived entries report HTTP 200.
- 223/223 files ending in .jpg actually contain RIFF/WEBP payload bytes (SEEN from magic-byte read).
- 23 thumbnails were opened directly; motifs are recorded verbatim in visual-observations.json with a cited file path.

### Recovered Graph (Synthesised; INFERRED)

- Recurring observed motifs in the sample: lecturer at lectern/laptop with Stanford watermark (CS courses); lecturer at whiteboard with handwritten notation (physics); designed red split-panel card (CME295 sample).
- These motif groupings are INFERRED from the 23 sampled images only.

### Limitations

- 200 image files were not visually inspected in this pass; no motif claim is made for them.
- File byte size is an archive property, not a visual property.

### Unknowns

- Visual content of uninspected thumbnails: UNKNOWN. Resolution step: open the cited image file and record only directly visible elements.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Archived thumbnail corpus | ADOPT | Complete 223/223 archive with HTTP 200 and files present. |
| Sampled visual motifs | ADAPT | 23 direct reads support limited motif grouping only. |
| Uninspected visual motifs | AVOID | No SEEN claim without a cited file read. |
| Thumbnail as proof of lecture content | AVOID | A still frame cannot establish speech or derivation. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Archive completeness | assumed partial archive | 223/223 files verified | filesystem check |
| 2 | Visual grading | 0 direct reads | 23 direct reads with cited motifs | visual-observations.json |
| 3 | Class discipline | all thumbnails marked SEEN | 23 SEEN motifs, 200 UNKNOWN | ledger audit |

## Closing report

- **Done:** 223 thumbnail rows with archive facts and disclosed visual sample.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** 200 images not visually inspected; no content inferred from any image.
- **Open gates:** No gate: archived image files contain no PII beyond public lecture imagery.
- **Next action:** Visually inspect the remaining image files if motif-level taxonomy is required.

