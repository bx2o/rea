# RND-15 — Evidence registrar

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-15 — evidence registrar (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Register one ledger entry per claim and verify schema validity and class discipline over the whole dossier set. |
| Inputs | ledger built by generate-dossiers.mjs from packet + thumbnail index + visual observations |
| Outputs | evidence-ledger.json (4037 entries) + 15-evidence-ledger.json.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for structural counts; INFERRED for class-discipline conclusions |
| Cross-reference | ALL dossiers · AAA-REVIEW.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: ledger schema validity and class discipline.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Ledger entry index by link (all 223 links)

| # | videoId | entries | first ledgerId | last ledgerId | classes | schema rule | Citation |
|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | 18 | SL-LED-00024 | SL-LED-00041 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#DzpHeXVSC5I |
| 002 | nBor4jfWetQ | 18 | SL-LED-00042 | SL-LED-00059 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#nBor4jfWetQ |
| 003 | HnliVHU2g9U | 18 | SL-LED-00060 | SL-LED-00077 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#HnliVHU2g9U |
| 004 | KVKvde-_MYc | 18 | SL-LED-00078 | SL-LED-00095 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#KVKvde-_MYc |
| 005 | fyc0Jzr74y4 | 18 | SL-LED-00096 | SL-LED-00113 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#fyc0Jzr74y4 |
| 006 | Ba6Fn1-Jsfw | 18 | SL-LED-00114 | SL-LED-00131 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Ba6Fn1-Jsfw |
| 007 | J7ruSOIzhrE | 18 | SL-LED-00132 | SL-LED-00149 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#J7ruSOIzhrE |
| 008 | LWMzyfvuehA | 18 | SL-LED-00150 | SL-LED-00167 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#LWMzyfvuehA |
| 009 | DGfCRXuNA2w | 18 | SL-LED-00168 | SL-LED-00185 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#DGfCRXuNA2w |
| 010 | N9L32bFieEY | 18 | SL-LED-00186 | SL-LED-00203 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#N9L32bFieEY |
| 011 | 35X6zlhoCy4 | 18 | SL-LED-00204 | SL-LED-00221 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#35X6zlhoCy4 |
| 012 | TO0CqzqiArM | 18 | SL-LED-00222 | SL-LED-00239 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#TO0CqzqiArM |
| 013 | UVX7SYGCKkA | 18 | SL-LED-00240 | SL-LED-00257 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#UVX7SYGCKkA |
| 014 | tfVgHsKpRC8 | 18 | SL-LED-00258 | SL-LED-00275 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#tfVgHsKpRC8 |
| 015 | I0tj4Y7xaOQ | 18 | SL-LED-00276 | SL-LED-00293 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#I0tj4Y7xaOQ |
| 016 | dnF463_Ar9I | 18 | SL-LED-00294 | SL-LED-00311 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#dnF463_Ar9I |
| 017 | S8d-7v3f5MQ | 18 | SL-LED-00312 | SL-LED-00329 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#S8d-7v3f5MQ |
| 018 | NxH0Y78xcF4 | 18 | SL-LED-00330 | SL-LED-00347 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#NxH0Y78xcF4 |
| 019 | 5vfIT5LOkR0 | 18 | SL-LED-00348 | SL-LED-00365 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#5vfIT5LOkR0 |
| 020 | cd3pRpEtjLs | 18 | SL-LED-00366 | SL-LED-00383 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#cd3pRpEtjLs |
| 021 | 8j4wpU98Q74 | 18 | SL-LED-00384 | SL-LED-00401 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#8j4wpU98Q74 |
| 022 | Uv0AIRr3ptg | 18 | SL-LED-00402 | SL-LED-00419 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Uv0AIRr3ptg |
| 023 | b80by3Xk_A8 | 18 | SL-LED-00420 | SL-LED-00437 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#b80by3Xk_A8 |
| 024 | yaLEGZuIIgE | 18 | SL-LED-00438 | SL-LED-00455 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#yaLEGZuIIgE |
| 025 | ypZJaTqrNdk | 18 | SL-LED-00456 | SL-LED-00473 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ypZJaTqrNdk |
| 026 | Mbe5ICIUw5Q | 18 | SL-LED-00474 | SL-LED-00491 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Mbe5ICIUw5Q |
| 027 | 89NND-Ca0yY | 18 | SL-LED-00492 | SL-LED-00509 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#89NND-Ca0yY |
| 028 | fPESauMaJYA | 18 | SL-LED-00510 | SL-LED-00527 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#fPESauMaJYA |
| 029 | 4Iu4KPVbnAY | 18 | SL-LED-00528 | SL-LED-00545 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#4Iu4KPVbnAY |
| 030 | 2ZtF1j3n6XE | 18 | SL-LED-00546 | SL-LED-00563 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#2ZtF1j3n6XE |
| 031 | 34Hk2v2kwg4 | 18 | SL-LED-00564 | SL-LED-00581 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#34Hk2v2kwg4 |
| 032 | lOMNskWVeD8 | 18 | SL-LED-00582 | SL-LED-00599 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#lOMNskWVeD8 |
| 033 | SMOD_GiRzb8 | 18 | SL-LED-00600 | SL-LED-00617 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#SMOD_GiRzb8 |
| 034 | 9CKRoKFdS5Y | 18 | SL-LED-00618 | SL-LED-00635 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#9CKRoKFdS5Y |
| 035 | ec2rCf4iIqU | 18 | SL-LED-00636 | SL-LED-00653 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ec2rCf4iIqU |
| 036 | Dk7Kqqehzjk | 18 | SL-LED-00654 | SL-LED-00671 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Dk7Kqqehzjk |
| 037 | 4d9V6Sxa6gU | 18 | SL-LED-00672 | SL-LED-00689 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#4d9V6Sxa6gU |
| 038 | Q7V13XriJEc | 18 | SL-LED-00690 | SL-LED-00707 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Q7V13XriJEc |
| 039 | x9Mbqu06OVo | 18 | SL-LED-00708 | SL-LED-00725 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#x9Mbqu06OVo |
| 040 | 3orP3u2-jcg | 18 | SL-LED-00726 | SL-LED-00743 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#3orP3u2-jcg |
| 041 | 071zJXhvNfM | 18 | SL-LED-00744 | SL-LED-00761 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#071zJXhvNfM |
| 042 | lPx5PF1ttkc | 18 | SL-LED-00762 | SL-LED-00779 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#lPx5PF1ttkc |
| 043 | 5u5I5jvWR5k | 18 | SL-LED-00780 | SL-LED-00797 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#5u5I5jvWR5k |
| 044 | pyX8kQ-JzHI | 18 | SL-LED-00798 | SL-LED-00815 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#pyX8kQ-JzHI |
| 045 | h96SW0PfQcg | 18 | SL-LED-00816 | SL-LED-00833 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#h96SW0PfQcg |
| 046 | 3YARPNZrcIY | 18 | SL-LED-00834 | SL-LED-00851 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#3YARPNZrcIY |
| 047 | FZDy_Dccv4s | 18 | SL-LED-00852 | SL-LED-00869 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#FZDy_Dccv4s |
| 048 | ZpRpI0D7P7Y | 18 | SL-LED-00870 | SL-LED-00887 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ZpRpI0D7P7Y |
| 049 | 14Yhzbn96Bc | 18 | SL-LED-00888 | SL-LED-00905 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#14Yhzbn96Bc |
| 050 | 0mcxUD53rrM | 18 | SL-LED-00906 | SL-LED-00923 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#0mcxUD53rrM |
| 051 | gUUbl444r74 | 18 | SL-LED-00924 | SL-LED-00941 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#gUUbl444r74 |
| 052 | NhNBW8a8-lI | 18 | SL-LED-00942 | SL-LED-00959 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#NhNBW8a8-lI |
| 053 | JzhlfbWBuQ8 | 18 | SL-LED-00960 | SL-LED-00977 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#JzhlfbWBuQ8 |
| 054 | KokditqpAJg | 18 | SL-LED-00978 | SL-LED-00995 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#KokditqpAJg |
| 055 | epzh76hNl8I | 18 | SL-LED-00996 | SL-LED-01013 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#epzh76hNl8I |
| 056 | oWe9brUwO0Q | 18 | SL-LED-01014 | SL-LED-01031 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#oWe9brUwO0Q |
| 057 | LBFBQr_xKEM | 18 | SL-LED-01032 | SL-LED-01049 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#LBFBQr_xKEM |
| 058 | tKbzlOU_ETk | 18 | SL-LED-01050 | SL-LED-01067 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#tKbzlOU_ETk |
| 059 | ktcMKnNHTt4 | 18 | SL-LED-01068 | SL-LED-01085 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ktcMKnNHTt4 |
| 060 | tiXP6dND6SY | 18 | SL-LED-01086 | SL-LED-01103 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#tiXP6dND6SY |
| 061 | 7vzKUoBfWUY | 18 | SL-LED-01104 | SL-LED-01121 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#7vzKUoBfWUY |
| 062 | JIuU3xnOx7g | 18 | SL-LED-01122 | SL-LED-01139 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#JIuU3xnOx7g |
| 063 | 0Eeuqh9QfNI | 18 | SL-LED-01140 | SL-LED-01157 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#0Eeuqh9QfNI |
| 064 | VtBRKw1Ab7E | 18 | SL-LED-01158 | SL-LED-01175 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#VtBRKw1Ab7E |
| 065 | CaTF4QZ94Fk | 18 | SL-LED-01176 | SL-LED-01193 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#CaTF4QZ94Fk |
| 066 | 5vfo512fvlE | 18 | SL-LED-01194 | SL-LED-01211 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#5vfo512fvlE |
| 067 | XlLsTaJn9AQ | 18 | SL-LED-01212 | SL-LED-01229 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#XlLsTaJn9AQ |
| 068 | xXBx8_19nyw | 18 | SL-LED-01230 | SL-LED-01247 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#xXBx8_19nyw |
| 069 | F3viANPhfD0 | 18 | SL-LED-01248 | SL-LED-01265 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#F3viANPhfD0 |
| 070 | C1erB9p5414 | 18 | SL-LED-01266 | SL-LED-01283 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#C1erB9p5414 |
| 071 | qg-95d6OJJM | 18 | SL-LED-01284 | SL-LED-01301 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#qg-95d6OJJM |
| 072 | 3ZEYa7SRRsU | 18 | SL-LED-01302 | SL-LED-01319 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#3ZEYa7SRRsU |
| 073 | 3mfNey1Z53k | 18 | SL-LED-01320 | SL-LED-01337 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#3mfNey1Z53k |
| 074 | hmoLr5hHPN8 | 18 | SL-LED-01338 | SL-LED-01355 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#hmoLr5hHPN8 |
| 075 | niHEq9i3B-4 | 18 | SL-LED-01356 | SL-LED-01373 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#niHEq9i3B-4 |
| 076 | YTGvPL2qbFI | 18 | SL-LED-01374 | SL-LED-01391 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#YTGvPL2qbFI |
| 077 | LLzRyBX1wF0 | 18 | SL-LED-01392 | SL-LED-01409 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#LLzRyBX1wF0 |
| 078 | 6gRhmeTjadw | 18 | SL-LED-01410 | SL-LED-01427 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#6gRhmeTjadw |
| 079 | Jm0sT3t-rb0 | 18 | SL-LED-01428 | SL-LED-01445 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Jm0sT3t-rb0 |
| 080 | BAurgxtOdxY | 18 | SL-LED-01446 | SL-LED-01463 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#BAurgxtOdxY |
| 081 | AbrSKDvRTro | 18 | SL-LED-01464 | SL-LED-01481 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#AbrSKDvRTro |
| 082 | z4xwBcdk-5Q | 18 | SL-LED-01482 | SL-LED-01499 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#z4xwBcdk-5Q |
| 083 | BjUJra50bcY | 18 | SL-LED-01500 | SL-LED-01517 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#BjUJra50bcY |
| 084 | vvCeOncgSoA | 18 | SL-LED-01518 | SL-LED-01535 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#vvCeOncgSoA |
| 085 | mIx_3veuTok | 18 | SL-LED-01536 | SL-LED-01553 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#mIx_3veuTok |
| 086 | t2drgkIuJGU | 18 | SL-LED-01554 | SL-LED-01571 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#t2drgkIuJGU |
| 087 | R3rcfXSqsZM | 18 | SL-LED-01572 | SL-LED-01589 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#R3rcfXSqsZM |
| 088 | sGyXdCb0l50 | 18 | SL-LED-01590 | SL-LED-01607 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#sGyXdCb0l50 |
| 089 | maqbS8sSxYA | 18 | SL-LED-01608 | SL-LED-01625 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#maqbS8sSxYA |
| 090 | hbmf0bB38h0 | 18 | SL-LED-01626 | SL-LED-01643 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#hbmf0bB38h0 |
| 091 | s8UrYIZhm60 | 18 | SL-LED-01644 | SL-LED-01661 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#s8UrYIZhm60 |
| 092 | hR7fWF_qBZI | 18 | SL-LED-01662 | SL-LED-01679 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#hR7fWF_qBZI |
| 093 | ttMI0dmmkrE | 18 | SL-LED-01680 | SL-LED-01697 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ttMI0dmmkrE |
| 094 | WtPtxz3ef8U | 18 | SL-LED-01698 | SL-LED-01715 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#WtPtxz3ef8U |
| 095 | Pm5ROyoaMZA | 18 | SL-LED-01716 | SL-LED-01733 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Pm5ROyoaMZA |
| 096 | xOzVmC-4gpw | 18 | SL-LED-01734 | SL-LED-01751 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#xOzVmC-4gpw |
| 097 | AC3TMizGpB8 | 18 | SL-LED-01752 | SL-LED-01769 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#AC3TMizGpB8 |
| 098 | XG02Yw7u2mc | 18 | SL-LED-01770 | SL-LED-01787 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#XG02Yw7u2mc |
| 099 | VCRG1uzc9xg | 18 | SL-LED-01788 | SL-LED-01805 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#VCRG1uzc9xg |
| 100 | 6vdXlwDRRR8 | 18 | SL-LED-01806 | SL-LED-01823 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#6vdXlwDRRR8 |
| 101 | fVqYlSNqSQk | 18 | SL-LED-01824 | SL-LED-01841 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#fVqYlSNqSQk |
| 102 | 32wIKaLkvc4 | 18 | SL-LED-01842 | SL-LED-01859 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#32wIKaLkvc4 |
| 103 | ERjkSbdn6-4 | 18 | SL-LED-01860 | SL-LED-01877 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ERjkSbdn6-4 |
| 104 | rYQTAJ50A44 | 18 | SL-LED-01878 | SL-LED-01895 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#rYQTAJ50A44 |
| 105 | KdBrQMkkDz8 | 18 | SL-LED-01896 | SL-LED-01913 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#KdBrQMkkDz8 |
| 106 | H3D5HGZIP4s | 18 | SL-LED-01914 | SL-LED-01931 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#H3D5HGZIP4s |
| 107 | di8egIk4cWY | 18 | SL-LED-01932 | SL-LED-01949 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#di8egIk4cWY |
| 108 | KATSfJjZGVQ | 18 | SL-LED-01950 | SL-LED-01967 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#KATSfJjZGVQ |
| 109 | 9R57sdG61tA | 18 | SL-LED-01968 | SL-LED-01985 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#9R57sdG61tA |
| 110 | H1Zbp6__uNw | 18 | SL-LED-01986 | SL-LED-02003 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#H1Zbp6__uNw |
| 111 | UeVm6U3tMFM | 18 | SL-LED-02004 | SL-LED-02021 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#UeVm6U3tMFM |
| 112 | SmmGDn8OnTA | 18 | SL-LED-02022 | SL-LED-02039 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#SmmGDn8OnTA |
| 113 | jny9W7NtlK4 | 18 | SL-LED-02040 | SL-LED-02057 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#jny9W7NtlK4 |
| 114 | uEZWml2XYeo | 18 | SL-LED-02058 | SL-LED-02075 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#uEZWml2XYeo |
| 115 | DaDeF21kmMo | 18 | SL-LED-02076 | SL-LED-02093 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#DaDeF21kmMo |
| 116 | cU7bj4dNMwY | 18 | SL-LED-02094 | SL-LED-02111 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#cU7bj4dNMwY |
| 117 | 830_4EVNu5M | 18 | SL-LED-02112 | SL-LED-02129 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#830_4EVNu5M |
| 118 | ViKa9xZoMfo | 18 | SL-LED-02130 | SL-LED-02147 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ViKa9xZoMfo |
| 119 | YeS_eRfKSpU | 18 | SL-LED-02148 | SL-LED-02165 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#YeS_eRfKSpU |
| 120 | 2eFvVzNF24g | 18 | SL-LED-02166 | SL-LED-02183 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#2eFvVzNF24g |
| 121 | oT7bTr5YEO4 | 18 | SL-LED-02184 | SL-LED-02201 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#oT7bTr5YEO4 |
| 122 | UgPBUJRrYz8 | 18 | SL-LED-02202 | SL-LED-02219 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#UgPBUJRrYz8 |
| 123 | eA8X8IU_fWY | 18 | SL-LED-02220 | SL-LED-02237 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#eA8X8IU_fWY |
| 124 | TshXa3lGqQ8 | 18 | SL-LED-02238 | SL-LED-02255 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#TshXa3lGqQ8 |
| 125 | wUySvFEwmj8 | 18 | SL-LED-02256 | SL-LED-02273 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#wUySvFEwmj8 |
| 126 | e22G9U7OlOc | 18 | SL-LED-02274 | SL-LED-02291 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#e22G9U7OlOc |
| 127 | Xt09jVssi7k | 18 | SL-LED-02292 | SL-LED-02309 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Xt09jVssi7k |
| 128 | D7yXoNAg3J8 | 18 | SL-LED-02310 | SL-LED-02327 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#D7yXoNAg3J8 |
| 129 | q-QaaKCvDUs | 18 | SL-LED-02328 | SL-LED-02345 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#q-QaaKCvDUs |
| 130 | Igl8hE3Eac0 | 18 | SL-LED-02346 | SL-LED-02363 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Igl8hE3Eac0 |
| 131 | yy989li6xgY | 18 | SL-LED-02364 | SL-LED-02381 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#yy989li6xgY |
| 132 | DIEDkY2Y49s | 18 | SL-LED-02382 | SL-LED-02399 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#DIEDkY2Y49s |
| 133 | n88Qe-aAAYE | 18 | SL-LED-02400 | SL-LED-02417 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#n88Qe-aAAYE |
| 134 | 3g6RtyGjX3o | 18 | SL-LED-02418 | SL-LED-02435 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#3g6RtyGjX3o |
| 135 | 5rytN74EOi0 | 18 | SL-LED-02436 | SL-LED-02453 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#5rytN74EOi0 |
| 136 | 7cKvhkFhXDk | 18 | SL-LED-02454 | SL-LED-02471 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#7cKvhkFhXDk |
| 137 | fw4K3sgza04 | 18 | SL-LED-02472 | SL-LED-02489 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#fw4K3sgza04 |
| 138 | qzGY-BrCUgA | 18 | SL-LED-02490 | SL-LED-02507 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#qzGY-BrCUgA |
| 139 | QD8SEcoFyAw | 18 | SL-LED-02508 | SL-LED-02525 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#QD8SEcoFyAw |
| 140 | 25haxRuZQUk | 18 | SL-LED-02526 | SL-LED-02543 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#25haxRuZQUk |
| 141 | -BleG7PBwEA | 18 | SL-LED-02544 | SL-LED-02561 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#-BleG7PBwEA |
| 142 | gCyImLu0HSI | 18 | SL-LED-02562 | SL-LED-02579 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#gCyImLu0HSI |
| 143 | CdgDLaxe2Q4 | 18 | SL-LED-02580 | SL-LED-02597 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#CdgDLaxe2Q4 |
| 144 | -I7PjKyCnI0 | 18 | SL-LED-02598 | SL-LED-02615 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#-I7PjKyCnI0 |
| 145 | qllX-dkGfYI | 18 | SL-LED-02616 | SL-LED-02633 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#qllX-dkGfYI |
| 146 | V8XBsPIPKDg | 18 | SL-LED-02634 | SL-LED-02651 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#V8XBsPIPKDg |
| 147 | s43SMaZHa50 | 18 | SL-LED-02652 | SL-LED-02669 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#s43SMaZHa50 |
| 148 | Tsav_xnegTk | 18 | SL-LED-02670 | SL-LED-02687 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Tsav_xnegTk |
| 149 | L1_3Xp3rT3c | 18 | SL-LED-02688 | SL-LED-02705 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#L1_3Xp3rT3c |
| 150 | NZ-ElsvYKyo | 18 | SL-LED-02706 | SL-LED-02723 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#NZ-ElsvYKyo |
| 151 | dmS5J6xM5s0 | 18 | SL-LED-02724 | SL-LED-02741 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#dmS5J6xM5s0 |
| 152 | i1s5eOJ3V6k | 18 | SL-LED-02742 | SL-LED-02759 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#i1s5eOJ3V6k |
| 153 | SkEvsxg5Tu4 | 18 | SL-LED-02760 | SL-LED-02777 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#SkEvsxg5Tu4 |
| 154 | EJrgKI8aXgQ | 18 | SL-LED-02778 | SL-LED-02795 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#EJrgKI8aXgQ |
| 155 | 5p4PvLUHH88 | 18 | SL-LED-02796 | SL-LED-02813 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#5p4PvLUHH88 |
| 156 | kL0Bnf7RMUQ | 18 | SL-LED-02814 | SL-LED-02831 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#kL0Bnf7RMUQ |
| 157 | ieHX2bGTMQg | 18 | SL-LED-02832 | SL-LED-02849 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ieHX2bGTMQg |
| 158 | jnItLp3NR5I | 18 | SL-LED-02850 | SL-LED-02867 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#jnItLp3NR5I |
| 159 | iJfw6lDlTuA | 18 | SL-LED-02868 | SL-LED-02885 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#iJfw6lDlTuA |
| 160 | a6ANMKRBjA8 | 18 | SL-LED-02886 | SL-LED-02903 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#a6ANMKRBjA8 |
| 161 | -GO3SL5n30k | 18 | SL-LED-02904 | SL-LED-02921 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#-GO3SL5n30k |
| 162 | tRWBoossG0Y | 18 | SL-LED-02922 | SL-LED-02939 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#tRWBoossG0Y |
| 163 | sgQafF7tLSo | 18 | SL-LED-02940 | SL-LED-02957 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#sgQafF7tLSo |
| 164 | 1cLZsUEzUDs | 18 | SL-LED-02958 | SL-LED-02975 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#1cLZsUEzUDs |
| 165 | QuW24mTDB8s | 18 | SL-LED-02976 | SL-LED-02993 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#QuW24mTDB8s |
| 166 | x0m2sQuAr34 | 18 | SL-LED-02994 | SL-LED-03011 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#x0m2sQuAr34 |
| 167 | fTRKMAj5q_4 | 18 | SL-LED-03012 | SL-LED-03029 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#fTRKMAj5q_4 |
| 168 | dYtyslPtK8Y | 18 | SL-LED-03030 | SL-LED-03047 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#dYtyslPtK8Y |
| 169 | 8mi0PoPvLvs | 18 | SL-LED-03048 | SL-LED-03065 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#8mi0PoPvLvs |
| 170 | 7O1NhGP07Xo | 18 | SL-LED-03066 | SL-LED-03083 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#7O1NhGP07Xo |
| 171 | LKYs_xwWKY4 | 18 | SL-LED-03084 | SL-LED-03101 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#LKYs_xwWKY4 |
| 172 | ATxq2IEekk4 | 18 | SL-LED-03102 | SL-LED-03119 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ATxq2IEekk4 |
| 173 | A7PZftS7uOA | 18 | SL-LED-03120 | SL-LED-03137 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#A7PZftS7uOA |
| 174 | D36VXLx0hOc | 18 | SL-LED-03138 | SL-LED-03155 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#D36VXLx0hOc |
| 175 | l6vR825BR3c | 18 | SL-LED-03156 | SL-LED-03173 | SEEN,LIMITATION,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#l6vR825BR3c |
| 176 | 7G4C7scQX3A | 18 | SL-LED-03174 | SL-LED-03191 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#7G4C7scQX3A |
| 177 | 7a1hon7NJ1M | 18 | SL-LED-03192 | SL-LED-03209 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#7a1hon7NJ1M |
| 178 | DQUJpT_iz8U | 18 | SL-LED-03210 | SL-LED-03227 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#DQUJpT_iz8U |
| 179 | JqNg819PiZY | 18 | SL-LED-03228 | SL-LED-03245 | SEEN,UNKNOWN,LIMITATION,INFERRED | one claim per ledger entry | evidence-ledger.json#JqNg819PiZY |
| 180 | JuoVZkPBiKk | 18 | SL-LED-03246 | SL-LED-03263 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#JuoVZkPBiKk |
| 181 | kuYAsz7zspQ | 18 | SL-LED-03264 | SL-LED-03281 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#kuYAsz7zspQ |
| 182 | lVynu4bo1rY | 18 | SL-LED-03282 | SL-LED-03299 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#lVynu4bo1rY |
| 183 | cKSwj_qZ8Jg | 18 | SL-LED-03300 | SL-LED-03317 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#cKSwj_qZ8Jg |
| 184 | izZba4UA7iY | 18 | SL-LED-03318 | SL-LED-03335 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#izZba4UA7iY |
| 185 | xnDHaNUvHBg | 18 | SL-LED-03336 | SL-LED-03353 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#xnDHaNUvHBg |
| 186 | SzpOcwdIL0Y | 18 | SL-LED-03354 | SL-LED-03371 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#SzpOcwdIL0Y |
| 187 | 6-cXp-aOmdg | 18 | SL-LED-03372 | SL-LED-03389 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#6-cXp-aOmdg |
| 188 | Q15rhEWZPQ4 | 18 | SL-LED-03390 | SL-LED-03407 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Q15rhEWZPQ4 |
| 189 | EfM546A79aM | 18 | SL-LED-03408 | SL-LED-03425 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#EfM546A79aM |
| 190 | vTfEyOyzV9E | 18 | SL-LED-03426 | SL-LED-03443 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#vTfEyOyzV9E |
| 191 | JpAxdTWQJxM | 18 | SL-LED-03444 | SL-LED-03461 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#JpAxdTWQJxM |
| 192 | -qm0ln33G24 | 18 | SL-LED-03462 | SL-LED-03479 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#-qm0ln33G24 |
| 193 | 5sxHosTLPF8 | 18 | SL-LED-03480 | SL-LED-03497 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#5sxHosTLPF8 |
| 194 | 2oH6PWPrYFo | 18 | SL-LED-03498 | SL-LED-03515 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#2oH6PWPrYFo |
| 195 | dIFAi87Ws4E | 18 | SL-LED-03516 | SL-LED-03533 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#dIFAi87Ws4E |
| 196 | 26FtD08ZpOU | 18 | SL-LED-03534 | SL-LED-03551 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#26FtD08ZpOU |
| 197 | 9EEm4iMAF5s | 18 | SL-LED-03552 | SL-LED-03569 | SEEN,UNKNOWN,LIMITATION,INFERRED | one claim per ledger entry | evidence-ledger.json#9EEm4iMAF5s |
| 198 | DATnpGoGhM8 | 18 | SL-LED-03570 | SL-LED-03587 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#DATnpGoGhM8 |
| 199 | cmNIMjPYdgM | 18 | SL-LED-03588 | SL-LED-03605 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#cmNIMjPYdgM |
| 200 | uJF_gL3jhxI | 18 | SL-LED-03606 | SL-LED-03623 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#uJF_gL3jhxI |
| 201 | 8gVi4Rk21Eg | 18 | SL-LED-03624 | SL-LED-03641 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#8gVi4Rk21Eg |
| 202 | zRdE8A4UZes | 18 | SL-LED-03642 | SL-LED-03659 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#zRdE8A4UZes |
| 203 | llnEgyyuYkQ | 18 | SL-LED-03660 | SL-LED-03677 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#llnEgyyuYkQ |
| 204 | fRM41w9jzQo | 18 | SL-LED-03678 | SL-LED-03695 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#fRM41w9jzQo |
| 205 | ne2ngVAoMG8 | 18 | SL-LED-03696 | SL-LED-03713 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#ne2ngVAoMG8 |
| 206 | bSmIGBCoffA | 18 | SL-LED-03714 | SL-LED-03731 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#bSmIGBCoffA |
| 207 | sUS-eTa0l6s | 18 | SL-LED-03732 | SL-LED-03749 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#sUS-eTa0l6s |
| 208 | dqUMCzWjZSI | 18 | SL-LED-03750 | SL-LED-03767 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#dqUMCzWjZSI |
| 209 | _kREM2UAiJ8 | 18 | SL-LED-03768 | SL-LED-03785 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#_kREM2UAiJ8 |
| 210 | lNTajqxxOn4 | 18 | SL-LED-03786 | SL-LED-03803 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#lNTajqxxOn4 |
| 211 | pwQ0l4hFCVI | 18 | SL-LED-03804 | SL-LED-03821 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#pwQ0l4hFCVI |
| 212 | hHC-SF3utxg | 18 | SL-LED-03822 | SL-LED-03839 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#hHC-SF3utxg |
| 213 | xveNBYVTrqw | 18 | SL-LED-03840 | SL-LED-03857 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#xveNBYVTrqw |
| 214 | J7CossjMvEg | 18 | SL-LED-03858 | SL-LED-03875 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#J7CossjMvEg |
| 215 | Ub3GoFaUcds | 18 | SL-LED-03876 | SL-LED-03893 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Ub3GoFaUcds |
| 216 | yT84Y5zCnaA | 18 | SL-LED-03894 | SL-LED-03911 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#yT84Y5zCnaA |
| 217 | Q5baLehv5So | 18 | SL-LED-03912 | SL-LED-03929 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Q5baLehv5So |
| 218 | VlA_jt_3Qc4 | 18 | SL-LED-03930 | SL-LED-03947 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#VlA_jt_3Qc4 |
| 219 | PmW_TMQ3l0I | 18 | SL-LED-03948 | SL-LED-03965 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#PmW_TMQ3l0I |
| 220 | k5Fh-UgTuCo | 18 | SL-LED-03966 | SL-LED-03983 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#k5Fh-UgTuCo |
| 221 | h-7S6HNq0Vg | 18 | SL-LED-03984 | SL-LED-04001 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#h-7S6HNq0Vg |
| 222 | 8fNP4N46RRo | 18 | SL-LED-04002 | SL-LED-04019 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#8fNP4N46RRo |
| 223 | Q86qzJ1K1Ss | 18 | SL-LED-04020 | SL-LED-04037 | SEEN,UNKNOWN,INFERRED | one claim per ledger entry | evidence-ledger.json#Q86qzJ1K1Ss |

## Ledger totals

| Class | Entries |
|---|---|
| SEEN | 2790 |
| INFERRED | 664 |
| UNKNOWN | 423 |
| LIMITATION | 160 |

- Total entries: 4037. Required keys: ledgerId, dossier, focus, videoId, playlistId, position, field, claim, evidenceClass, citation, resolutionStep.
## Four evidentiary buckets

### Evidence (Seen)

- 4037 entries written with unique sequential ledgerIds and non-empty claim/citation strings.
- Every harvested-field entry cites docs/research/playlists/stanford-lectures.json#PLx.videoId; thumbnail entries cite the archived index or directly read image file.

### Recovered Graph (Synthesised; INFERRED)

- Class distribution above is a derived audit of the generated ledger.
- 423 UNKNOWN entries each name a resolution step.

### Limitations

- Entries whose field is absent or capability-blocked are not silently reclassified.
- Dossier-level entries coexist with link-level entries and are marked with videoId=null.

### Unknowns

- Whether a claim would survive transcript verification: UNKNOWN for content-level entries. Resolution step: named authenticated extraction.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| One claim per ledger entry | ADOPT | Deterministic and auditable. |
| UNKNOWN with resolution step | ADOPT | Fail-closed rule satisfied. |
| Merging field entries into one link blob | AVOID | Would hide class differences. |
| Promoting an uninspected thumbnail to SEEN | AVOID | Citation rule violated. |
| Coverage gap: adapt decision for this focus | ADAPT | Reuse with the stated evidence-class boundary retained. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Schema | ad hoc rows | 11-key fixed schema | node writer |
| 2 | Class discipline | mixed classes per field | one class per claim with citation | ledger audit |
| 3 | Resolution coverage | UNKNOWN entries without next step | all UNKNOWN entries carry resolutionStep | node check |

## Closing report

- **Done:** 4037 ledger entries emitted and indexed by link.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No external ledger consumer was executed.
- **Open gates:** No gate: evidence bookkeeping only.
- **Next action:** Run verify-dossiers.mjs and review AAA-REVIEW.md before any downstream consumption.

