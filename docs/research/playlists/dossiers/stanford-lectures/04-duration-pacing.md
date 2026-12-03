# RND-04 — Duration & pacing

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-04 — duration & pacing analyst (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Measure duration distribution and pacing cohorts using only the two duration fields in the packet. |
| Inputs | duration and durationSeconds for all 223 links |
| Outputs | 04-duration-pacing.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for raw strings; INFERRED for normalisation and buckets |
| Cross-reference | 01-link-inventory.md · 12-cost.md · 14-data-quality.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: duration, durationSeconds and cohort distribution.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level duration records (all 223 links)

| # | videoId | duration (verbatim) | durationSeconds | normalised s | format | bucket | consistency | Class | Citation |
|---|---|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | 1:20:17 | 4817 | 4817 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I.duration,.durationSeconds |
| 002 | nBor4jfWetQ | 1:19:12 | 4752 | 4752 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ.duration,.durationSeconds |
| 003 | HnliVHU2g9U | 1:13:27 | 4407 | 4407 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U.duration,.durationSeconds |
| 004 | KVKvde-_MYc | 1:18:57 | 4737 | 4737 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc.duration,.durationSeconds |
| 005 | fyc0Jzr74y4 | 1:18:52 | 4732 | 4732 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4.duration,.durationSeconds |
| 006 | Ba6Fn1-Jsfw | 1:17:09 | 4629 | 4629 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw.duration,.durationSeconds |
| 007 | J7ruSOIzhrE | 1:17:44 | 4664 | 4664 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE.duration,.durationSeconds |
| 008 | LWMzyfvuehA | 1:17:04 | 4624 | 4624 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA.duration,.durationSeconds |
| 009 | DGfCRXuNA2w | 1:18:46 | 4726 | 4726 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w.duration,.durationSeconds |
| 010 | N9L32bFieEY | 1:18:25 | 4705 | 4705 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY.duration,.durationSeconds |
| 011 | 35X6zlhoCy4 | 1:19:42 | 4782 | 4782 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4.duration,.durationSeconds |
| 012 | TO0CqzqiArM | 1:24:24 | 5064 | 5064 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM.duration,.durationSeconds |
| 013 | UVX7SYGCKkA | 1:02:32 | 3752 | 3752 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA.duration,.durationSeconds |
| 014 | tfVgHsKpRC8 | 1:12:49 | 4369 | 4369 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8.duration,.durationSeconds |
| 015 | I0tj4Y7xaOQ | 1:03:42 | 3822 | 3822 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ.duration,.durationSeconds |
| 016 | dnF463_Ar9I | 1:08:57 | 4137 | 4137 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I.duration,.durationSeconds |
| 017 | S8d-7v3f5MQ | 1:11:56 | 4316 | 4316 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ.duration,.durationSeconds |
| 018 | NxH0Y78xcF4 | 1:16:27 | 4587 | 4587 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4.duration,.durationSeconds |
| 019 | 5vfIT5LOkR0 | 1:18:23 | 4703 | 4703 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0.duration,.durationSeconds |
| 020 | cd3pRpEtjLs | 1:11:42 | 4302 | 4302 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs.duration,.durationSeconds |
| 021 | 8j4wpU98Q74 | 47:14 | 2834 | 2834 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74.duration,.durationSeconds |
| 022 | Uv0AIRr3ptg | 47:01 | 2821 | 2821 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg.duration,.durationSeconds |
| 023 | b80by3Xk_A8 | 47:57 | 2877 | 2877 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8.duration,.durationSeconds |
| 024 | yaLEGZuIIgE | 1:06:27 | 3987 | 3987 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE.duration,.durationSeconds |
| 025 | ypZJaTqrNdk | 1:12:31 | 4351 | 4351 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk.duration,.durationSeconds |
| 026 | Mbe5ICIUw5Q | 1:12:48 | 4368 | 4368 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q.duration,.durationSeconds |
| 027 | 89NND-Ca0yY | 1:11:46 | 4306 | 4306 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY.duration,.durationSeconds |
| 028 | fPESauMaJYA | 1:21:44 | 4904 | 4904 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA.duration,.durationSeconds |
| 029 | 4Iu4KPVbnAY | 1:19:52 | 4792 | 4792 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY.duration,.durationSeconds |
| 030 | 2ZtF1j3n6XE | 1:20:20 | 4820 | 4820 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE.duration,.durationSeconds |
| 031 | 34Hk2v2kwg4 | 1:18:16 | 4696 | 4696 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4.duration,.durationSeconds |
| 032 | lOMNskWVeD8 | 1:14:02 | 4442 | 4442 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8.duration,.durationSeconds |
| 033 | SMOD_GiRzb8 | 1:13:25 | 4405 | 4405 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8.duration,.durationSeconds |
| 034 | 9CKRoKFdS5Y | 1:13:48 | 4428 | 4428 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y.duration,.durationSeconds |
| 035 | ec2rCf4iIqU | 1:17:36 | 4656 | 4656 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU.duration,.durationSeconds |
| 036 | Dk7Kqqehzjk | 1:15:54 | 4554 | 4554 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk.duration,.durationSeconds |
| 037 | 4d9V6Sxa6gU | 1:20:31 | 4831 | 4831 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU.duration,.durationSeconds |
| 038 | Q7V13XriJEc | 1:13:26 | 4406 | 4406 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc.duration,.durationSeconds |
| 039 | x9Mbqu06OVo | 1:15:47 | 4547 | 4547 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo.duration,.durationSeconds |
| 040 | 3orP3u2-jcg | 1:19:46 | 4786 | 4786 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg.duration,.durationSeconds |
| 041 | 071zJXhvNfM | 1:12:10 | 4330 | 4330 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM.duration,.durationSeconds |
| 042 | lPx5PF1ttkc | 1:14:36 | 4476 | 4476 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc.duration,.durationSeconds |
| 043 | 5u5I5jvWR5k | 58:49 | 3529 | 3529 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k.duration,.durationSeconds |
| 044 | pyX8kQ-JzHI | 47:50 | 2870 | 2870 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI.duration,.durationSeconds |
| 045 | h96SW0PfQcg | 1:44:34 | 6274 | 6274 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg.duration,.durationSeconds |
| 046 | 3YARPNZrcIY | 1:35:42 | 5742 | 5742 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY.duration,.durationSeconds |
| 047 | FZDy_Dccv4s | 1:50:03 | 6603 | 6603 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s.duration,.durationSeconds |
| 048 | ZpRpI0D7P7Y | 1:47:50 | 6470 | 6470 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y.duration,.durationSeconds |
| 049 | 14Yhzbn96Bc | 1:52:49 | 6769 | 6769 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc.duration,.durationSeconds |
| 050 | 0mcxUD53rrM | 2:00:22 | 7222 | 7222 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM.duration,.durationSeconds |
| 051 | gUUbl444r74 | 1:42:48 | 6168 | 6168 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74.duration,.durationSeconds |
| 052 | NhNBW8a8-lI | 1:21:25 | 4885 | 4885 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI.duration,.durationSeconds |
| 053 | JzhlfbWBuQ8 | 1:51:11 | 6671 | 6671 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8.duration,.durationSeconds |
| 054 | KokditqpAJg | 1:51:04 | 6664 | 6664 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg.duration,.durationSeconds |
| 055 | epzh76hNl8I | 1:56:50 | 7010 | 7010 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I.duration,.durationSeconds |
| 056 | oWe9brUwO0Q | 1:59:34 | 7174 | 7174 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q.duration,.durationSeconds |
| 057 | LBFBQr_xKEM | 1:55:48 | 6948 | 6948 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM.duration,.durationSeconds |
| 058 | tKbzlOU_ETk | 1:47:28 | 6448 | 6448 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk.duration,.durationSeconds |
| 059 | ktcMKnNHTt4 | 1:38:17 | 5897 | 5897 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4.duration,.durationSeconds |
| 060 | tiXP6dND6SY | 1:38:47 | 5927 | 5927 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY.duration,.durationSeconds |
| 061 | 7vzKUoBfWUY | 1:47:52 | 6472 | 6472 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY.duration,.durationSeconds |
| 062 | JIuU3xnOx7g | 1:46:51 | 6411 | 6411 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g.duration,.durationSeconds |
| 063 | 0Eeuqh9QfNI | 1:35:35 | 5735 | 5735 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI.duration,.durationSeconds |
| 064 | VtBRKw1Ab7E | 1:48:39 | 6519 | 6519 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E.duration,.durationSeconds |
| 065 | CaTF4QZ94Fk | 1:46:54 | 6414 | 6414 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk.duration,.durationSeconds |
| 066 | 5vfo512fvlE | 1:54:07 | 6847 | 6847 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE.duration,.durationSeconds |
| 067 | XlLsTaJn9AQ | 1:44:59 | 6299 | 6299 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ.duration,.durationSeconds |
| 068 | xXBx8_19nyw | 1:59:13 | 7153 | 7153 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw.duration,.durationSeconds |
| 069 | F3viANPhfD0 | 1:44:56 | 6296 | 6296 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0.duration,.durationSeconds |
| 070 | C1erB9p5414 | 1:47:43 | 6463 | 6463 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414.duration,.durationSeconds |
| 071 | qg-95d6OJJM | 1:37:01 | 5821 | 5821 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM.duration,.durationSeconds |
| 072 | 3ZEYa7SRRsU | 1:45:58 | 6358 | 6358 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU.duration,.durationSeconds |
| 073 | 3mfNey1Z53k | 1:38:59 | 5939 | 5939 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k.duration,.durationSeconds |
| 074 | hmoLr5hHPN8 | 1:39:32 | 5972 | 5972 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8.duration,.durationSeconds |
| 075 | niHEq9i3B-4 | 1:54:51 | 6891 | 6891 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4.duration,.durationSeconds |
| 076 | YTGvPL2qbFI | 1:56:12 | 6972 | 6972 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI.duration,.durationSeconds |
| 077 | LLzRyBX1wF0 | 1:41:26 | 6086 | 6086 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0.duration,.durationSeconds |
| 078 | 6gRhmeTjadw | 2:09:26 | 7766 | 7766 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw.duration,.durationSeconds |
| 079 | Jm0sT3t-rb0 | 1:56:07 | 6967 | 6967 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0.duration,.durationSeconds |
| 080 | BAurgxtOdxY | 1:49:23 | 6563 | 6563 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY.duration,.durationSeconds |
| 081 | AbrSKDvRTro | 1:38:44 | 5924 | 5924 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro.duration,.durationSeconds |
| 082 | z4xwBcdk-5Q | 1:39:35 | 5975 | 5975 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q.duration,.durationSeconds |
| 083 | BjUJra50bcY | 1:40:32 | 6032 | 6032 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY.duration,.durationSeconds |
| 084 | vvCeOncgSoA | 1:44:12 | 6252 | 6252 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA.duration,.durationSeconds |
| 085 | mIx_3veuTok | 1:40:51 | 6051 | 6051 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok.duration,.durationSeconds |
| 086 | t2drgkIuJGU | 1:48:34 | 6514 | 6514 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU.duration,.durationSeconds |
| 087 | R3rcfXSqsZM | 1:54:37 | 6877 | 6877 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM.duration,.durationSeconds |
| 088 | sGyXdCb0l50 | 1:39:52 | 5992 | 5992 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50.duration,.durationSeconds |
| 089 | maqbS8sSxYA | 1:54:45 | 6885 | 6885 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA.duration,.durationSeconds |
| 090 | hbmf0bB38h0 | 1:38:28 | 5908 | 5908 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0.duration,.durationSeconds |
| 091 | s8UrYIZhm60 | 1:47:37 | 6457 | 6457 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60.duration,.durationSeconds |
| 092 | hR7fWF_qBZI | 1:50:41 | 6641 | 6641 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI.duration,.durationSeconds |
| 093 | ttMI0dmmkrE | 1:39:12 | 5952 | 5952 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE.duration,.durationSeconds |
| 094 | WtPtxz3ef8U | 1:52:16 | 6736 | 6736 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U.duration,.durationSeconds |
| 095 | Pm5ROyoaMZA | 1:52:51 | 6771 | 6771 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA.duration,.durationSeconds |
| 096 | xOzVmC-4gpw | 1:56:44 | 7004 | 7004 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw.duration,.durationSeconds |
| 097 | AC3TMizGpB8 | 1:46:13 | 6373 | 6373 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8.duration,.durationSeconds |
| 098 | XG02Yw7u2mc | 1:45:08 | 6308 | 6308 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc.duration,.durationSeconds |
| 099 | VCRG1uzc9xg | 1:59:32 | 7172 | 7172 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg.duration,.durationSeconds |
| 100 | 6vdXlwDRRR8 | 1:59:07 | 7147 | 7147 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8.duration,.durationSeconds |
| 101 | fVqYlSNqSQk | 2:20:46 | 8446 | 8446 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk.duration,.durationSeconds |
| 102 | 32wIKaLkvc4 | 1:43:03 | 6183 | 6183 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4.duration,.durationSeconds |
| 103 | ERjkSbdn6-4 | 1:57:11 | 7031 | 7031 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4.duration,.durationSeconds |
| 104 | rYQTAJ50A44 | 2:00:27 | 7227 | 7227 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44.duration,.durationSeconds |
| 105 | KdBrQMkkDz8 | 2:12:39 | 7959 | 7959 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8.duration,.durationSeconds |
| 106 | H3D5HGZIP4s | 1:44:16 | 6256 | 6256 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s.duration,.durationSeconds |
| 107 | di8egIk4cWY | 1:44:43 | 6283 | 6283 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY.duration,.durationSeconds |
| 108 | KATSfJjZGVQ | 1:49:38 | 6578 | 6578 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ.duration,.durationSeconds |
| 109 | 9R57sdG61tA | 1:58:42 | 7122 | 7122 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA.duration,.durationSeconds |
| 110 | H1Zbp6__uNw | 2:00:52 | 7252 | 7252 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw.duration,.durationSeconds |
| 111 | UeVm6U3tMFM | 46:49 | 2809 | 2809 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM.duration,.durationSeconds |
| 112 | SmmGDn8OnTA | 1:55:50 | 6950 | 6950 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA.duration,.durationSeconds |
| 113 | jny9W7NtlK4 | 1:35:47 | 5747 | 5747 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4.duration,.durationSeconds |
| 114 | uEZWml2XYeo | 1:47:44 | 6464 | 6464 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo.duration,.durationSeconds |
| 115 | DaDeF21kmMo | 1:12:58 | 4378 | 4378 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo.duration,.durationSeconds |
| 116 | cU7bj4dNMwY | 1:39:55 | 5995 | 5995 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY.duration,.durationSeconds |
| 117 | 830_4EVNu5M | 1:37:32 | 5852 | 5852 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M.duration,.durationSeconds |
| 118 | ViKa9xZoMfo | 1:32:32 | 5552 | 5552 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo.duration,.durationSeconds |
| 119 | YeS_eRfKSpU | 1:40:45 | 6045 | 6045 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU.duration,.durationSeconds |
| 120 | 2eFvVzNF24g | 1:54:10 | 6850 | 6850 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g.duration,.durationSeconds |
| 121 | oT7bTr5YEO4 | 1:50:35 | 6635 | 6635 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4.duration,.durationSeconds |
| 122 | UgPBUJRrYz8 | 1:59:29 | 7169 | 7169 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8.duration,.durationSeconds |
| 123 | eA8X8IU_fWY | 1:51:43 | 6703 | 6703 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY.duration,.durationSeconds |
| 124 | TshXa3lGqQ8 | 1:58:27 | 7107 | 7107 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8.duration,.durationSeconds |
| 125 | wUySvFEwmj8 | 1:42:04 | 6124 | 6124 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8.duration,.durationSeconds |
| 126 | e22G9U7OlOc | 1:42:59 | 6179 | 6179 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc.duration,.durationSeconds |
| 127 | Xt09jVssi7k | 1:46:11 | 6371 | 6371 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k.duration,.durationSeconds |
| 128 | D7yXoNAg3J8 | 2:01:53 | 7313 | 7313 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8.duration,.durationSeconds |
| 129 | q-QaaKCvDUs | 1:34:51 | 5691 | 5691 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs.duration,.durationSeconds |
| 130 | Igl8hE3Eac0 | 1:37:17 | 5837 | 5837 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0.duration,.durationSeconds |
| 131 | yy989li6xgY | 1:38:29 | 5909 | 5909 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY.duration,.durationSeconds |
| 132 | DIEDkY2Y49s | 49:10 | 2950 | 2950 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s.duration,.durationSeconds |
| 133 | n88Qe-aAAYE | 1:41:32 | 6092 | 6092 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE.duration,.durationSeconds |
| 134 | 3g6RtyGjX3o | 1:34:42 | 5682 | 5682 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o.duration,.durationSeconds |
| 135 | 5rytN74EOi0 | 1:32:38 | 5558 | 5558 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0.duration,.durationSeconds |
| 136 | 7cKvhkFhXDk | 1:48:08 | 6488 | 6488 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk.duration,.durationSeconds |
| 137 | fw4K3sgza04 | 1:24:00 | 5040 | 5040 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04.duration,.durationSeconds |
| 138 | qzGY-BrCUgA | 1:35:34 | 5734 | 5734 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA.duration,.durationSeconds |
| 139 | QD8SEcoFyAw | 1:38:20 | 5900 | 5900 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw.duration,.durationSeconds |
| 140 | 25haxRuZQUk | 1:46:55 | 6415 | 6415 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk.duration,.durationSeconds |
| 141 | -BleG7PBwEA | 1:48:07 | 6487 | 6487 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA.duration,.durationSeconds |
| 142 | gCyImLu0HSI | 1:45:47 | 6347 | 6347 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI.duration,.durationSeconds |
| 143 | CdgDLaxe2Q4 | 1:23:37 | 5017 | 5017 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4.duration,.durationSeconds |
| 144 | -I7PjKyCnI0 | 1:40:49 | 6049 | 6049 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0.duration,.durationSeconds |
| 145 | qllX-dkGfYI | 1:24:24 | 5064 | 5064 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI.duration,.durationSeconds |
| 146 | V8XBsPIPKDg | 1:22:30 | 4950 | 4950 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg.duration,.durationSeconds |
| 147 | s43SMaZHa50 | 1:44:26 | 6266 | 6266 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50.duration,.durationSeconds |
| 148 | Tsav_xnegTk | 1:55:56 | 6956 | 6956 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk.duration,.durationSeconds |
| 149 | L1_3Xp3rT3c | 1:47:49 | 6469 | 6469 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c.duration,.durationSeconds |
| 150 | NZ-ElsvYKyo | 1:34:28 | 5668 | 5668 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo.duration,.durationSeconds |
| 151 | dmS5J6xM5s0 | 1:34:37 | 5677 | 5677 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0.duration,.durationSeconds |
| 152 | i1s5eOJ3V6k | 1:40:51 | 6051 | 6051 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k.duration,.durationSeconds |
| 153 | SkEvsxg5Tu4 | 1:36:10 | 5770 | 5770 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4.duration,.durationSeconds |
| 154 | EJrgKI8aXgQ | 1:29:31 | 5371 | 5371 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ.duration,.durationSeconds |
| 155 | 5p4PvLUHH88 | 1:00:23 | 3623 | 3623 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88.duration,.durationSeconds |
| 156 | kL0Bnf7RMUQ | 1:42:17 | 6137 | 6137 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ.duration,.durationSeconds |
| 157 | ieHX2bGTMQg | 1:44:26 | 6266 | 6266 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg.duration,.durationSeconds |
| 158 | jnItLp3NR5I | 2:05:56 | 7556 | 7556 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I.duration,.durationSeconds |
| 159 | iJfw6lDlTuA | 1:46:33 | 6393 | 6393 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA.duration,.durationSeconds |
| 160 | a6ANMKRBjA8 | 1:59:04 | 7144 | 7144 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8.duration,.durationSeconds |
| 161 | -GO3SL5n30k | 1:40:39 | 6039 | 6039 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k.duration,.durationSeconds |
| 162 | tRWBoossG0Y | 1:47:23 | 6443 | 6443 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y.duration,.durationSeconds |
| 163 | sgQafF7tLSo | 2:03:47 | 7427 | 7427 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo.duration,.durationSeconds |
| 164 | 1cLZsUEzUDs | 1:42:59 | 6179 | 6179 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs.duration,.durationSeconds |
| 165 | QuW24mTDB8s | 2:11:22 | 7882 | 7882 | H:MM:SS | XL (>=2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s.duration,.durationSeconds |
| 166 | x0m2sQuAr34 | 1:51:32 | 6692 | 6692 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34.duration,.durationSeconds |
| 167 | fTRKMAj5q_4 | 1:36:07 | 5767 | 5767 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4.duration,.durationSeconds |
| 168 | dYtyslPtK8Y | 1:46:31 | 6391 | 6391 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y.duration,.durationSeconds |
| 169 | 8mi0PoPvLvs | 1:40:06 | 6006 | 6006 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs.duration,.durationSeconds |
| 170 | 7O1NhGP07Xo | 1:48:27 | 6507 | 6507 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo.duration,.durationSeconds |
| 171 | LKYs_xwWKY4 | 1:57:36 | 7056 | 7056 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4.duration,.durationSeconds |
| 172 | ATxq2IEekk4 | 1:38:47 | 5927 | 5927 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4.duration,.durationSeconds |
| 173 | A7PZftS7uOA | 1:43:32 | 6212 | 6212 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA.duration,.durationSeconds |
| 174 | D36VXLx0hOc | 1:49:56 | 6596 | 6596 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc.duration,.durationSeconds |
| 175 | l6vR825BR3c | 1:27:17 | 5237 | 5237 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c.duration,.durationSeconds |
| 176 | 7G4C7scQX3A | 1:41:39 | 6099 | 6099 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A.duration,.durationSeconds |
| 177 | 7a1hon7NJ1M | 1:43:35 | 6215 | 6215 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M.duration,.durationSeconds |
| 178 | DQUJpT_iz8U | 1:23:37 | 5017 | 5017 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U.duration,.durationSeconds |
| 179 | JqNg819PiZY | 1:15:08 | 4508 | 4508 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY.duration,.durationSeconds |
| 180 | JuoVZkPBiKk | 1:19:22 | 4762 | 4762 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk.duration,.durationSeconds |
| 181 | kuYAsz7zspQ | 1:17:25 | 4645 | 4645 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ.duration,.durationSeconds |
| 182 | lVynu4bo1rY | 1:29:14 | 5354 | 5354 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY.duration,.durationSeconds |
| 183 | cKSwj_qZ8Jg | 1:26:21 | 5181 | 5181 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg.duration,.durationSeconds |
| 184 | izZba4UA7iY | 1:18:39 | 4719 | 4719 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY.duration,.durationSeconds |
| 185 | xnDHaNUvHBg | 1:26:41 | 5201 | 5201 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg.duration,.durationSeconds |
| 186 | SzpOcwdIL0Y | 1:21:03 | 4863 | 4863 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y.duration,.durationSeconds |
| 187 | 6-cXp-aOmdg | 1:20:11 | 4811 | 4811 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg.duration,.durationSeconds |
| 188 | Q15rhEWZPQ4 | 1:17:57 | 4677 | 4677 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4.duration,.durationSeconds |
| 189 | EfM546A79aM | 1:25:30 | 5130 | 5130 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM.duration,.durationSeconds |
| 190 | vTfEyOyzV9E | 1:17:04 | 4624 | 4624 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E.duration,.durationSeconds |
| 191 | JpAxdTWQJxM | 1:18:34 | 4714 | 4714 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM.duration,.durationSeconds |
| 192 | -qm0ln33G24 | 1:22:02 | 4922 | 4922 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24.duration,.durationSeconds |
| 193 | 5sxHosTLPF8 | 1:24:46 | 5086 | 5086 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8.duration,.durationSeconds |
| 194 | 2oH6PWPrYFo | 1:19:55 | 4795 | 4795 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo.duration,.durationSeconds |
| 195 | dIFAi87Ws4E | 1:15:51 | 4551 | 4551 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E.duration,.durationSeconds |
| 196 | 26FtD08ZpOU | 1:17:40 | 4660 | 4660 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU.duration,.durationSeconds |
| 197 | 9EEm4iMAF5s | 1:11:41 | 4301 | 4301 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s.duration,.durationSeconds |
| 198 | DATnpGoGhM8 | 36:59 | 2219 | 2219 | MM:SS | S (<1h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8.duration,.durationSeconds |
| 199 | cmNIMjPYdgM | 1:18:10 | 4690 | 4690 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM.duration,.durationSeconds |
| 200 | uJF_gL3jhxI | 1:02:14 | 3734 | 3734 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI.duration,.durationSeconds |
| 201 | 8gVi4Rk21Eg | 1:14:12 | 4452 | 4452 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg.duration,.durationSeconds |
| 202 | zRdE8A4UZes | 1:21:38 | 4898 | 4898 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes.duration,.durationSeconds |
| 203 | llnEgyyuYkQ | 1:18:27 | 4707 | 4707 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ.duration,.durationSeconds |
| 204 | fRM41w9jzQo | 1:20:28 | 4828 | 4828 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo.duration,.durationSeconds |
| 205 | ne2ngVAoMG8 | 1:02:13 | 3733 | 3733 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8.duration,.durationSeconds |
| 206 | bSmIGBCoffA | 1:16:30 | 4590 | 4590 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA.duration,.durationSeconds |
| 207 | sUS-eTa0l6s | 1:20:06 | 4806 | 4806 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s.duration,.durationSeconds |
| 208 | dqUMCzWjZSI | 1:22:31 | 4951 | 4951 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI.duration,.durationSeconds |
| 209 | _kREM2UAiJ8 | 1:15:57 | 4557 | 4557 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8.duration,.durationSeconds |
| 210 | lNTajqxxOn4 | 1:00:42 | 3642 | 3642 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4.duration,.durationSeconds |
| 211 | pwQ0l4hFCVI | 1:17:32 | 4652 | 4652 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI.duration,.durationSeconds |
| 212 | hHC-SF3utxg | 1:13:19 | 4399 | 4399 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg.duration,.durationSeconds |
| 213 | xveNBYVTrqw | 1:16:25 | 4585 | 4585 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw.duration,.durationSeconds |
| 214 | J7CossjMvEg | 1:18:56 | 4736 | 4736 | H:MM:SS | M (1h-1.5h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg.duration,.durationSeconds |
| 215 | Ub3GoFaUcds | 1:41:59 | 6119 | 6119 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds.duration,.durationSeconds |
| 216 | yT84Y5zCnaA | 1:47:20 | 6440 | 6440 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA.duration,.durationSeconds |
| 217 | Q5baLehv5So | 1:48:45 | 6525 | 6525 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So.duration,.durationSeconds |
| 218 | VlA_jt_3Qc4 | 1:47:27 | 6447 | 6447 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4.duration,.durationSeconds |
| 219 | PmW_TMQ3l0I | 1:47:42 | 6462 | 6462 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I.duration,.durationSeconds |
| 220 | k5Fh-UgTuCo | 1:47:10 | 6430 | 6430 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo.duration,.durationSeconds |
| 221 | h-7S6HNq0Vg | 1:49:23 | 6563 | 6563 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg.duration,.durationSeconds |
| 222 | 8fNP4N46RRo | 1:49:25 | 6565 | 6565 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo.duration,.durationSeconds |
| 223 | Q86qzJ1K1Ss | 1:51:31 | 6691 | 6691 | H:MM:SS | L (1.5h-2h) | match | INFERRED | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss.duration,.durationSeconds |

## Cohort distribution (INFERRED from the two duration fields)

| Bucket | Links | Share |
|---|---|---|
| S (<1h) | 8 | 3.6% |
| M (1h-1.5h) | 84 | 37.7% |
| L (1.5h-2h) | 121 | 54.3% |
| XL (>=2h) | 10 | 4.5% |

- Total harvested playback time: 1258184 s (349.50 h), INFERRED by summing durationSeconds.
## Four evidentiary buckets

### Evidence (Seen)

- 223 raw duration strings and 223 durationSeconds integers copied from the packet.
- 223/223 rows normalise to the declared durationSeconds using a format-aware parser.

### Recovered Graph (Synthesised; INFERRED)

- Buckets S/M/L/XL are a derived taxonomy, not a claim about lecture content or perceived pacing.
- 8 durations use MM:SS; the remainder use H:MM:SS.

### Limitations

- A naive three-component parse creates 8 false mismatches; see 18-optimisation-log.md.
- Duration does not reveal topic difficulty or prerequisite depth.

### Unknowns

- Actual playback pacing, pauses and topic timing: UNKNOWN. Resolution step: frame-level analysis with yt-dlp/ffmpeg.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| durationSeconds as primary cost field | ADOPT | Integer seconds avoid mixed string formats. |
| MM:SS strings without normalisation | AVOID | Naive parsing produces false mismatches. |
| Cohort buckets for planning | ADAPT | Useful for effort estimates, not for pedagogical claims. |
| Duration as difficulty proxy | AVOID | No content evidence supports that inference. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Duration parsing | 8 apparent mismatches under three-component parse | 0 mismatches with 2-/3-component aware parser | before/after in 18-optimisation-log.md |
| 2 | Bucket thresholds | two arbitrary buckets | 4 buckets S/M/L/XL with explicit boundaries | distribution recomputed |
| 3 | Consistency check | assumed single format | 223/223 verified consistent | node arithmetic |

## Closing report

- **Done:** 223 duration rows and cohort distribution emitted.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No frame-level pacing analysis; tools absent.
- **Open gates:** No gate: duration arithmetic only.
- **Next action:** Re-run with frame extraction if playback-level pacing becomes necessary.

