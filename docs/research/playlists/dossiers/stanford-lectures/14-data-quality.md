# RND-14 — Data quality

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-14 — data-quality auditor (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Audit duplicates, missing fields, count mismatches, format inconsistency and numbering anomalies without silently repairing the harvest. |
| Inputs | packet + thumbnail index + parsed derivations |
| Outputs | 14-data-quality.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for field facts; INFERRED for anomaly classification |
| Cross-reference | 01-link-inventory.md · 18-optimisation-log.md · 19-contradictions.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: duplicates, missing fields and count mismatches.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level data-quality rows (all 223 links)

| # | videoId | channel | channelUrl | duration format | seconds match | ordinal(s) | flags | Citation |
|---|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | 339K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I |
| 002 | nBor4jfWetQ | 99K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ |
| 003 | HnliVHU2g9U | 44K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U |
| 004 | KVKvde-_MYc | 34K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc |
| 005 | fyc0Jzr74y4 | 35K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4 |
| 006 | Ba6Fn1-Jsfw | 31K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw |
| 007 | J7ruSOIzhrE | 33K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE |
| 008 | LWMzyfvuehA | 143K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA |
| 009 | DGfCRXuNA2w | 82K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w |
| 010 | N9L32bFieEY | 57K | absent | H:MM:SS | ok | 11 | channelUrl absent; channel looks like views; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY |
| 011 | 35X6zlhoCy4 | 30K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4 |
| 012 | TO0CqzqiArM | 26K | absent | H:MM:SS | ok | 11 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM |
| 013 | UVX7SYGCKkA | 15K | absent | H:MM:SS | ok | 12 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA |
| 014 | tfVgHsKpRC8 | 9.3K | absent | H:MM:SS | ok | 13 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8 |
| 015 | I0tj4Y7xaOQ | 27K | absent | H:MM:SS | ok | 14 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ |
| 016 | dnF463_Ar9I | 16K | absent | H:MM:SS | ok | 15 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I |
| 017 | S8d-7v3f5MQ | 9.8K | absent | H:MM:SS | ok | 16 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ |
| 018 | NxH0Y78xcF4 | 10K | absent | H:MM:SS | ok | 18 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4 |
| 019 | 5vfIT5LOkR0 | 48K | absent | H:MM:SS | ok | 16 | channelUrl absent; channel looks like views; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0 |
| 020 | cd3pRpEtjLs | 35K | absent | H:MM:SS | ok | 19 | channelUrl absent; channel looks like views; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs |
| 021 | 8j4wpU98Q74 | 33K | absent | MM:SS | ok | (none) | channelUrl absent; channel looks like views; MM:SS format; no ordinal; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74 |
| 022 | Uv0AIRr3ptg | 43K | absent | MM:SS | ok | (none) | channelUrl absent; channel looks like views; MM:SS format; no ordinal; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg |
| 023 | b80by3Xk_A8 | 76K | absent | MM:SS | ok | (none) | channelUrl absent; channel looks like views; MM:SS format; no ordinal; 2023 title in Spring-2024 playlist | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8 |
| 024 | yaLEGZuIIgE | Stanford Online | present | H:MM:SS | ok | 1 | none | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE |
| 025 | ypZJaTqrNdk | Stanford Online | present | H:MM:SS | ok | 2 | none | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk |
| 026 | Mbe5ICIUw5Q | Stanford Online | present | H:MM:SS | ok | 3 | none | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q |
| 027 | 89NND-Ca0yY | Stanford Online | present | H:MM:SS | ok | 4 | none | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY |
| 028 | fPESauMaJYA | Stanford Online | present | H:MM:SS | ok | 5 | none | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA |
| 029 | 4Iu4KPVbnAY | Stanford Online | present | H:MM:SS | ok | 6 | none | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY |
| 030 | 2ZtF1j3n6XE | Stanford Online | present | H:MM:SS | ok | 7 | none | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE |
| 031 | 34Hk2v2kwg4 | Stanford Online | present | H:MM:SS | ok | 8 | none | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4 |
| 032 | lOMNskWVeD8 | Stanford Online | present | H:MM:SS | ok | 9 | none | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8 |
| 033 | SMOD_GiRzb8 | Stanford Online | present | H:MM:SS | ok | 10 | none | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8 |
| 034 | 9CKRoKFdS5Y | Stanford Online | present | H:MM:SS | ok | 11 | none | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y |
| 035 | ec2rCf4iIqU | Stanford Online | present | H:MM:SS | ok | 12 | none | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU |
| 036 | Dk7Kqqehzjk | Stanford Online | present | H:MM:SS | ok | 13 | none | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk |
| 037 | 4d9V6Sxa6gU | Stanford Online | present | H:MM:SS | ok | 14 | none | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU |
| 038 | Q7V13XriJEc | Stanford Online | present | H:MM:SS | ok | 15 | none | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc |
| 039 | x9Mbqu06OVo | Stanford Online | present | H:MM:SS | ok | 16 | none | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo |
| 040 | 3orP3u2-jcg | Stanford Online | present | H:MM:SS | ok | 17 | none | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg |
| 041 | 071zJXhvNfM | Stanford Online | present | H:MM:SS | ok | 18 | none | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM |
| 042 | lPx5PF1ttkc | Stanford Online | present | H:MM:SS | ok | 19 | none | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc |
| 043 | 5u5I5jvWR5k | Stanford Online | present | MM:SS | ok | 20 | MM:SS format | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k |
| 044 | pyX8kQ-JzHI | 1.3M | absent | MM:SS | ok | 1 | channelUrl absent; channel looks like views; MM:SS format | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI |
| 045 | h96SW0PfQcg | 427K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg |
| 046 | 3YARPNZrcIY | 225K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY |
| 047 | FZDy_Dccv4s | 169K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s |
| 048 | ZpRpI0D7P7Y | 109K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y |
| 049 | 14Yhzbn96Bc | 106K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc |
| 050 | 0mcxUD53rrM | 92K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM |
| 051 | gUUbl444r74 | 77K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74 |
| 052 | NhNBW8a8-lI | 78K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI |
| 053 | JzhlfbWBuQ8 | 1.9M | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8 |
| 054 | KokditqpAJg | 637K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg |
| 055 | epzh76hNl8I | 394K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I |
| 056 | oWe9brUwO0Q | 357K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q |
| 057 | LBFBQr_xKEM | 232K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM |
| 058 | tKbzlOU_ETk | 177K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk |
| 059 | ktcMKnNHTt4 | 144K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4 |
| 060 | tiXP6dND6SY | 134K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY |
| 061 | 7vzKUoBfWUY | 150K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY |
| 062 | JIuU3xnOx7g | 160K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g |
| 063 | 0Eeuqh9QfNI | 1.4M | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI |
| 064 | VtBRKw1Ab7E | 568K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E |
| 065 | CaTF4QZ94Fk | 336K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk |
| 066 | 5vfo512fvlE | 276K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE |
| 067 | XlLsTaJn9AQ | 187K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ |
| 068 | xXBx8_19nyw | 140K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw |
| 069 | F3viANPhfD0 | 114K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0 |
| 070 | C1erB9p5414 | 108K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414 |
| 071 | qg-95d6OJJM | 95K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM |
| 072 | 3ZEYa7SRRsU | 125K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU |
| 073 | 3mfNey1Z53k | 49K | absent | H:MM:SS | ok | 2,3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k |
| 074 | hmoLr5hHPN8 | 37K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8 |
| 075 | niHEq9i3B-4 | 32K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4 |
| 076 | YTGvPL2qbFI | 29K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI |
| 077 | LLzRyBX1wF0 | 29K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0 |
| 078 | 6gRhmeTjadw | 29K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw |
| 079 | Jm0sT3t-rb0 | 34K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0 |
| 080 | BAurgxtOdxY | 751K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY |
| 081 | AbrSKDvRTro | 138K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro |
| 082 | z4xwBcdk-5Q | 86K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q |
| 083 | BjUJra50bcY | 70K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY |
| 084 | vvCeOncgSoA | 55K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA |
| 085 | mIx_3veuTok | 50K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok |
| 086 | t2drgkIuJGU | 54K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU |
| 087 | R3rcfXSqsZM | 61K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM |
| 088 | sGyXdCb0l50 | 131K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50 |
| 089 | maqbS8sSxYA | 127K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA |
| 090 | hbmf0bB38h0 | 7.2M | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0 |
| 091 | s8UrYIZhm60 | 1.2M | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60 |
| 092 | hR7fWF_qBZI | 648K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI |
| 093 | ttMI0dmmkrE | 351K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE |
| 094 | WtPtxz3ef8U | 282K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U |
| 095 | Pm5ROyoaMZA | 231K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA |
| 096 | xOzVmC-4gpw | 213K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw |
| 097 | AC3TMizGpB8 | 188K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8 |
| 098 | XG02Yw7u2mc | 142K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc |
| 099 | VCRG1uzc9xg | 247K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg |
| 100 | 6vdXlwDRRR8 | 162K | absent | H:MM:SS | ok | 11 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8 |
| 101 | fVqYlSNqSQk | 213K | absent | H:MM:SS | ok | 12 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk |
| 102 | 32wIKaLkvc4 | 562K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4 |
| 103 | ERjkSbdn6-4 | 220K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4 |
| 104 | rYQTAJ50A44 | 182K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44 |
| 105 | KdBrQMkkDz8 | 225K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8 |
| 106 | H3D5HGZIP4s | 110K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s |
| 107 | di8egIk4cWY | 94K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY |
| 108 | KATSfJjZGVQ | 92K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ |
| 109 | 9R57sdG61tA | 107K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA |
| 110 | H1Zbp6__uNw | 312K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw |
| 111 | UeVm6U3tMFM | 81K | absent | MM:SS | ok | 2 | channelUrl absent; channel looks like views; MM:SS format | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM |
| 112 | SmmGDn8OnTA | 103K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA |
| 113 | jny9W7NtlK4 | 65K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4 |
| 114 | uEZWml2XYeo | 51K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo |
| 115 | DaDeF21kmMo | 51K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo |
| 116 | cU7bj4dNMwY | 44K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY |
| 117 | 830_4EVNu5M | 42K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M |
| 118 | ViKa9xZoMfo | 37K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo |
| 119 | YeS_eRfKSpU | 40K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU |
| 120 | 2eFvVzNF24g | 882K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g |
| 121 | oT7bTr5YEO4 | 294K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4 |
| 122 | UgPBUJRrYz8 | 185K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8 |
| 123 | eA8X8IU_fWY | 136K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY |
| 124 | TshXa3lGqQ8 | 117K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8 |
| 125 | wUySvFEwmj8 | 96K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8 |
| 126 | e22G9U7OlOc | 85K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc |
| 127 | Xt09jVssi7k | 102K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k |
| 128 | D7yXoNAg3J8 | 92K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8 |
| 129 | q-QaaKCvDUs | 79K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs |
| 130 | Igl8hE3Eac0 | 255K | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0 |
| 131 | yy989li6xgY | 127K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY |
| 132 | DIEDkY2Y49s | Stanford | present | MM:SS | ok | 3 | MM:SS format | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s |
| 133 | n88Qe-aAAYE | 80K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE |
| 134 | 3g6RtyGjX3o | 70K | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o |
| 135 | 5rytN74EOi0 | 62K | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0 |
| 136 | 7cKvhkFhXDk | 78K | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk |
| 137 | fw4K3sgza04 | 65K | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04 |
| 138 | qzGY-BrCUgA | 61K | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA |
| 139 | QD8SEcoFyAw | 65K | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw |
| 140 | 25haxRuZQUk | 2.4M | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk |
| 141 | -BleG7PBwEA | 347K | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA |
| 142 | gCyImLu0HSI | 190K | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI |
| 143 | CdgDLaxe2Q4 | 120K | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4 |
| 144 | -I7PjKyCnI0 | 112K views | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0 |
| 145 | qllX-dkGfYI | 91K views | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI |
| 146 | V8XBsPIPKDg | 82K views | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg |
| 147 | s43SMaZHa50 | 81K views | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50 |
| 148 | Tsav_xnegTk | 95K views | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk |
| 149 | L1_3Xp3rT3c | 100K views | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c |
| 150 | NZ-ElsvYKyo | 181K views | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo |
| 151 | dmS5J6xM5s0 | 62K views | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0 |
| 152 | i1s5eOJ3V6k | 51K views | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k |
| 153 | SkEvsxg5Tu4 | 45K views | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4 |
| 154 | EJrgKI8aXgQ | 39K views | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ |
| 155 | 5p4PvLUHH88 | 29K views | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88 |
| 156 | kL0Bnf7RMUQ | 34K views | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ |
| 157 | ieHX2bGTMQg | 32K views | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg |
| 158 | jnItLp3NR5I | 106K views | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I |
| 159 | iJfw6lDlTuA | 978K views | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA |
| 160 | a6ANMKRBjA8 | 317K views | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8 |
| 161 | -GO3SL5n30k | 190K views | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k |
| 162 | tRWBoossG0Y | 142K views | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y |
| 163 | sgQafF7tLSo | 133K views | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo |
| 164 | 1cLZsUEzUDs | 101K views | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs |
| 165 | QuW24mTDB8s | 111K views | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s |
| 166 | x0m2sQuAr34 | 74K views | absent | H:MM:SS | ok | 8 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34 |
| 167 | fTRKMAj5q_4 | 66K views | absent | H:MM:SS | ok | 9 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4 |
| 168 | dYtyslPtK8Y | 75K views | absent | H:MM:SS | ok | 10 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y |
| 169 | 8mi0PoPvLvs | 500K views | absent | H:MM:SS | ok | 1 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs |
| 170 | 7O1NhGP07Xo | 169K views | absent | H:MM:SS | ok | 2 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo |
| 171 | LKYs_xwWKY4 | 374K views | absent | H:MM:SS | ok | 3 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4 |
| 172 | ATxq2IEekk4 | 160K views | absent | H:MM:SS | ok | 4 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4 |
| 173 | A7PZftS7uOA | 118K views | absent | H:MM:SS | ok | 5 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA |
| 174 | D36VXLx0hOc | 126K views | absent | H:MM:SS | ok | 6 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc |
| 175 | l6vR825BR3c | 154K views | absent | H:MM:SS | ok | 7 | channelUrl absent; channel looks like views | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c |
| 176 | 7G4C7scQX3A | Stanford | present | H:MM:SS | ok | 8 | none | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A |
| 177 | 7a1hon7NJ1M | Stanford | present | H:MM:SS | ok | 9 | none | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M |
| 178 | DQUJpT_iz8U | Stanford | present | H:MM:SS | ok | 10 | none | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U |
| 179 | JqNg819PiZY | Stanford | present | H:MM:SS | ok | (none) | no ordinal | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY |
| 180 | JuoVZkPBiKk | Stanford Online | present | H:MM:SS | ok | 1 | none | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk |
| 181 | kuYAsz7zspQ | Stanford Online | present | H:MM:SS | ok | 2 | none | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ |
| 182 | lVynu4bo1rY | Stanford Online | present | H:MM:SS | ok | 3 | none | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY |
| 183 | cKSwj_qZ8Jg | Stanford Online | present | H:MM:SS | ok | 4 | none | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg |
| 184 | izZba4UA7iY | Stanford Online | present | H:MM:SS | ok | 5 | none | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY |
| 185 | xnDHaNUvHBg | Stanford Online | present | H:MM:SS | ok | 6 | none | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg |
| 186 | SzpOcwdIL0Y | Stanford Online | present | H:MM:SS | ok | 7 | none | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y |
| 187 | 6-cXp-aOmdg | Stanford Online | present | H:MM:SS | ok | 8 | none | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg |
| 188 | Q15rhEWZPQ4 | Stanford Online | present | H:MM:SS | ok | 9 | none | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4 |
| 189 | EfM546A79aM | Stanford Online | present | H:MM:SS | ok | 10 | none | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM |
| 190 | vTfEyOyzV9E | Stanford Online | present | H:MM:SS | ok | 11 | none | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E |
| 191 | JpAxdTWQJxM | Stanford Online | present | H:MM:SS | ok | 12 | none | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM |
| 192 | -qm0ln33G24 | Stanford Online | present | H:MM:SS | ok | 13 | none | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24 |
| 193 | 5sxHosTLPF8 | Stanford Online | present | H:MM:SS | ok | 14 | none | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8 |
| 194 | 2oH6PWPrYFo | Stanford Online | present | H:MM:SS | ok | 15 | none | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo |
| 195 | dIFAi87Ws4E | Stanford Online | present | H:MM:SS | ok | 16 | none | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E |
| 196 | 26FtD08ZpOU | Stanford Online | present | H:MM:SS | ok | 17 | none | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU |
| 197 | 9EEm4iMAF5s | Stanford Online | present | H:MM:SS | ok | (none) | no ordinal | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s |
| 198 | DATnpGoGhM8 | Stanford Online | present | MM:SS | ok | 1 | MM:SS format | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8 |
| 199 | cmNIMjPYdgM | Stanford Online | present | H:MM:SS | ok | 2 | none | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM |
| 200 | uJF_gL3jhxI | Stanford Online | present | H:MM:SS | ok | 3 | none | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI |
| 201 | 8gVi4Rk21Eg | Stanford Online | present | H:MM:SS | ok | 4 | none | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg |
| 202 | zRdE8A4UZes | Stanford Online | present | H:MM:SS | ok | 5 | none | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes |
| 203 | llnEgyyuYkQ | Stanford Online | present | H:MM:SS | ok | 6 | none | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ |
| 204 | fRM41w9jzQo | Stanford Online | present | H:MM:SS | ok | 7 | none | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo |
| 205 | ne2ngVAoMG8 | Stanford Online | present | H:MM:SS | ok | 8 | none | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8 |
| 206 | bSmIGBCoffA | Stanford Online | present | H:MM:SS | ok | 9 | none | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA |
| 207 | sUS-eTa0l6s | Stanford Online | present | H:MM:SS | ok | 10 | none | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s |
| 208 | dqUMCzWjZSI | Stanford Online | present | H:MM:SS | ok | 11 | none | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI |
| 209 | _kREM2UAiJ8 | Stanford Online | present | H:MM:SS | ok | 12 | none | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8 |
| 210 | lNTajqxxOn4 | Stanford Online | present | H:MM:SS | ok | 13 | none | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4 |
| 211 | pwQ0l4hFCVI | Stanford Online | present | H:MM:SS | ok | 14 | none | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI |
| 212 | hHC-SF3utxg | Stanford Online | present | H:MM:SS | ok | 16 | none | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg |
| 213 | xveNBYVTrqw | Stanford Online | present | H:MM:SS | ok | 18 | none | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw |
| 214 | J7CossjMvEg | Stanford Online | present | H:MM:SS | ok | 20 | none | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg |
| 215 | Ub3GoFaUcds | Stanford Online | present | H:MM:SS | ok | 1 | none | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds |
| 216 | yT84Y5zCnaA | Stanford Online | present | H:MM:SS | ok | 2 | none | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA |
| 217 | Q5baLehv5So | Stanford Online | present | H:MM:SS | ok | 3 | none | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So |
| 218 | VlA_jt_3Qc4 | Stanford Online | present | H:MM:SS | ok | 4 | none | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4 |
| 219 | PmW_TMQ3l0I | Stanford Online | present | H:MM:SS | ok | 5 | none | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I |
| 220 | k5Fh-UgTuCo | Stanford Online | present | H:MM:SS | ok | 6 | none | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo |
| 221 | h-7S6HNq0Vg | Stanford Online | present | H:MM:SS | ok | 7 | none | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg |
| 222 | 8fNP4N46RRo | Stanford Online | present | H:MM:SS | ok | 8 | none | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo |
| 223 | Q86qzJ1K1Ss | Stanford Online | present | H:MM:SS | ok | 9 | none | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss |

## Audit totals

| Check | Result |
|---|---|
| Packet totalLinks vs parsed links | 223 vs 223 |
| Playlists parsed | 6 (declared playlistCount=6) |
| Duplicate videoIds | 0 |
| Duplicate titles | 0 |
| channelUrl present / absent | 69 / 154 |
| View-token channel values | 154 |
| MM:SS duration strings | 8 |
| durationSeconds consistency | 223/223 |
| Thumbnail entries / files present | 223 / 223 |
| Files with .jpg name but WebP payload | 223/223 |
| Playlists with advertisedCount=0 | 6/6 |

## Four evidentiary buckets

### Evidence (Seen)

- Declared and parsed link counts agree at 223; all videoIds and all titles are unique.
- 223/223 durations normalise exactly to durationSeconds.

### Recovered Graph (Synthesised; INFERRED)

- Mixed duration formats are reconcilable by a two-/three-component parser; this is a derived finding, not a correction to the packet.
- Anomalies are queued to contradictions rather than harmonised.

### Limitations

- 154 channelUrl fields absent; 154 channel values are view-count tokens.
- 6 playlists advertise 0 while extractedCount is positive.
- CS224N playlist mixes 2023 and Spring 2024 titles; CS229 skips ordinals 15/17/19; CS336 repeats topic names.

### Unknowns

- Whether any anomaly reflects an upstream harvesting bug: UNKNOWN. Resolution step: inspect the harvester source and re-harvest the affected playlist rows.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Count and ID integrity | ADOPT | 223/223 with zero duplicates. |
| Mixed duration format | ADAPT | Normalise at read time, retain raw string. |
| Ambiguous channel field | AVOID | Do not use as channel identity. |
| Silent repair of packet anomalies | AVOID | Record contradictions; keep source bytes intact. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Count check | assumed mismatch | declared 223 = parsed 223 | node count |
| 2 | Duration parse | 8 false mismatches | 0 true mismatches | format-aware parser |
| 3 | Channel semantics | field treated as name | 154 view tokens flagged | regex audit |
| 4 | Numbering anomalies | not checked | gaps and duplicate topics listed in 19-contradictions.md | ordinal set scan |

## Closing report

- **Done:** 223 data-quality rows and audit totals emitted.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No upstream harvester inspection; no packet modification.
- **Open gates:** No gate: data-quality audit only.
- **Next action:** Queue the listed contradictions to crd-research-ops for upstream resolution.

