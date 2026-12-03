# 04 — Duration & pacing analyst (RND-04)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** web3-blockchain · **Owner:** RND-04 / C13 Web3 · **Date:** 2026-12-03 · **Canonical status:** UnConsolidated research packet (derived view; `.stremiium/` wins on conflict)
**Evidence convention:** `SEEN` = copied from cited packet/index field or directly opened thumbnail · `INFERRED` = deterministic rule over cited fields · `LIMITATION` = boundary + workaround · `UNKNOWN` = absent capability + named resolution step. No in-video speech, code, contract or diagram content is claimed.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Measure duration distribution and cohort pacing per link; no claim about within-video pacing is made. |
| Inputs | `duration`, `durationSeconds` of 629 packet rows |
| Outputs | `04-duration-pacing.md` |
| Owning council | RND-04 / C13 Web3 — C13 Web3 (accountable); C12 Security consulted on all security-tagged rows; C03 record custody |
| Evidence class | duration values SEEN; buckets/outliers INFERRED by fixed thresholds |
| Cross-reference | RND-12 cost; RND-07 sequence |

## Step log (single-focus loop)

1. `node -e 'JSON.parse(fs.readFileSync(...))'` → packet parsed: 629 link rows, 6 playlists, 361 unique videoIds (`SEEN`, `docs/research/playlists/web3-blockchain.json`).
2. `node _build/generate.js` → built 629 row objects and 629 link ledger entries; derived fields tagged `INFERRED` with rule source (see `_build/generate.js`).
3. `read` on 19 archived thumbnail files → visual motifs `SEEN` for 19 IDs covering 35 link rows; all other motifs `UNKNOWN` with `Open the archived thumbnail file at the cited path in an image viewer and record the visual motif verbatim (as done for the 19 sampled IDs).`.
4. `VERIFY` — ordinal set 1…629 checked against packet `totalLinks=629`; counts quoted by axis.
5. `IMPROVE` — one dimension per pass: row coverage → field-copy fidelity → duplicate detection → motif sampling → ledger conformance. See `18-optimisation-log.md`.

## Cohort distribution (axis = 629 link rows)

| bucket | rows | share |
| --- | --- | --- |
| A: 0–5 min | 252 | 40.1% |
| B: 5–15 min | 230 | 36.6% |
| C: 15–30 min | 72 | 11.4% |
| D: 30–60 min | 33 | 5.2% |
| E: 60 min+ | 42 | 6.7% |
Sum of durations = 180.8 hours across 629 link rows; min 38 s; max 76667 s (pUWmJ86X_do, 21:17:47). Unique-video sum would double-count the 268 duplicate rows, so only the link-row axis is quoted here.

## Item-level duration rows — 629

| # | videoId | duration (SEEN) | seconds (SEEN) | bucket (INFERRED) | outlier flag | citation |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | vIJYy9jXQOs | 7:53 | 473 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#vIJYy9jXQOs |
| 2 | H-131Tcj8DU | 7:49 | 469 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#H-131Tcj8DU |
| 3 | 5g-Hzw5ind8 | 24:52 | 1492 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#5g-Hzw5ind8 |
| 4 | sbR2XkcvOiI | 6:14 | 374 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#sbR2XkcvOiI |
| 5 | GgwUpSZRiiU | 7:40 | 460 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GgwUpSZRiiU |
| 6 | C_orWHTGTbo | 21:20 | 1280 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#C_orWHTGTbo |
| 7 | 3J9zTHGgq1k | 25:10 | 1510 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#3J9zTHGgq1k |
| 8 | Uv16B0V0WMA | 13:54 | 834 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Uv16B0V0WMA |
| 9 | mPMp75bphHA | 8:46 | 526 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mPMp75bphHA |
| 10 | TichhHxQ0zs | 14:50 | 890 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#TichhHxQ0zs |
| 11 | etKUT_GUGJ0 | 11:41 | 701 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#etKUT_GUGJ0 |
| 12 | 7pHBl-qmCDU | 5:36 | 336 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7pHBl-qmCDU |
| 13 | oujkHzAH4_Q | 7:20 | 440 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#oujkHzAH4_Q |
| 14 | pUWmJ86X_do | 21:17:47 | 76667 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#pUWmJ86X_do |
| 15 | LLJQOYMGYu4 | 10:03 | 603 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#LLJQOYMGYu4 |
| 16 | XatbwCQ_HDY | 23:43 | 1423 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#XatbwCQ_HDY |
| 17 | KU6bvciWgRE | 1:09 | 69 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#KU6bvciWgRE |
| 18 | a9_HPYlhCug | 6:00 | 360 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#a9_HPYlhCug |
| 19 | QdG9xsOolJ4 | 14:06 | 846 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#QdG9xsOolJ4 |
| 20 | hcTPjpPvas8 | 17:10 | 1030 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#hcTPjpPvas8 |
| 21 | L5Au5DY8eL4 | 10:14 | 614 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#L5Au5DY8eL4 |
| 22 | U-5FHKq7weo | 10:09 | 609 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#U-5FHKq7weo |
| 23 | gfXewa4xmYE | 12:02 | 722 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#gfXewa4xmYE |
| 24 | qdDcXLxbxK0 | 9:30 | 570 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#qdDcXLxbxK0 |
| 25 | d_0LYO7EByk | 8:34 | 514 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#d_0LYO7EByk |
| 26 | wq56EAYZqGg | 2:27 | 147 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#wq56EAYZqGg |
| 27 | zlK4f7gjXhk | 5:30 | 330 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#zlK4f7gjXhk |
| 28 | b4GbXzB7PYo | 4:05 | 245 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#b4GbXzB7PYo |
| 29 | hXUZt9Yj3EM | 8:43 | 523 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#hXUZt9Yj3EM |
| 30 | WbZdyDN_SE4 | 5:00 | 300 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#WbZdyDN_SE4 |
| 31 | 1Nn5ivjXocE | 5:32 | 332 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#1Nn5ivjXocE |
| 32 | dFtPqMPnYVo | 8:36 | 516 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#dFtPqMPnYVo |
| 33 | Jog-tS7o3XI | 8:04 | 484 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Jog-tS7o3XI |
| 34 | eBtiBbxs3Ek | 7:32 | 452 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#eBtiBbxs3Ek |
| 35 | 5QxHV_LuBSY | 4:00 | 240 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#5QxHV_LuBSY |
| 36 | 3wrUIVO9jyM | 6:33 | 393 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#3wrUIVO9jyM |
| 37 | go8MaJvWlkw | 2:07 | 127 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#go8MaJvWlkw |
| 38 | xG4Y0LeG1Qc | 7:24 | 444 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#xG4Y0LeG1Qc |
| 39 | oR-nA3w9z_Q | 5:52 | 352 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#oR-nA3w9z_Q |
| 40 | J-GGfq9itkY | 2:45 | 165 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#J-GGfq9itkY |
| 41 | 4abbRARt4gY | 3:02 | 182 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#4abbRARt4gY |
| 42 | wdBHAi7C-hg | 9:48 | 588 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#wdBHAi7C-hg |
| 43 | cMK8jZ8RZjI | 5:18 | 318 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#cMK8jZ8RZjI |
| 44 | uCJSzzEXeNg | 4:12 | 252 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#uCJSzzEXeNg |
| 45 | DMNVHYyGuGU | 9:27 | 567 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#DMNVHYyGuGU |
| 46 | 7vVfvq7NnMU | 7:49 | 469 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7vVfvq7NnMU |
| 47 | O2-5gG_BfCk | 7:43 | 463 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#O2-5gG_BfCk |
| 48 | UfI4ghTndf0 | 8:10 | 490 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#UfI4ghTndf0 |
| 49 | rfJ6RWqzHHQ | 6:39 | 399 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#rfJ6RWqzHHQ |
| 50 | UsYi75l1efg | 3:41 | 221 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#UsYi75l1efg |
| 51 | GrIudQW_i_U | 8:38 | 518 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GrIudQW_i_U |
| 52 | zmLYb6snSmY | 3:24 | 204 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#zmLYb6snSmY |
| 53 | sVm6uq74O00 | 6:12 | 372 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#sVm6uq74O00 |
| 54 | UjN0TShhrNc | 5:23 | 323 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#UjN0TShhrNc |
| 55 | a3gVBpCvRp4 | 3:54 | 234 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#a3gVBpCvRp4 |
| 56 | B1qrV7lSlN8 | 6:44 | 404 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#B1qrV7lSlN8 |
| 57 | QZahsEBPt28 | 9:01 | 541 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#QZahsEBPt28 |
| 58 | QPzBmqY3Zuk | 4:08 | 248 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#QPzBmqY3Zuk |
| 59 | NQzgo88Vyuo | 2:22 | 142 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#NQzgo88Vyuo |
| 60 | JdRMpDvQ4_s | 4:56 | 296 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#JdRMpDvQ4_s |
| 61 | ujXcfjJfOB0 | 5:27 | 327 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#ujXcfjJfOB0 |
| 62 | l1bhlqPe9x8 | 4:09 | 249 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#l1bhlqPe9x8 |
| 63 | h_CH2vIa5UA | 2:06 | 126 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#h_CH2vIa5UA |
| 64 | 1UWFXoygS-o | 5:37 | 337 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#1UWFXoygS-o |
| 65 | 6OLaIMLqUF8 | 3:51 | 231 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6OLaIMLqUF8 |
| 66 | 4TjBJJb4sRg | 6:24 | 384 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#4TjBJJb4sRg |
| 67 | NOri0y7L7-4 | 6:11 | 371 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#NOri0y7L7-4 |
| 68 | sNepnTIawZQ | 7:46 | 466 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#sNepnTIawZQ |
| 69 | Fo-6IHkVpME | 6:02 | 362 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Fo-6IHkVpME |
| 70 | R4_eVtElKtI | 4:51 | 291 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#R4_eVtElKtI |
| 71 | g2NOUos4ExE | 5:52 | 352 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#g2NOUos4ExE |
| 72 | yeHRSdy7zes | 11:25 | 685 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#yeHRSdy7zes |
| 73 | 0ggxtV8fLGI | 3:31 | 211 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#0ggxtV8fLGI |
| 74 | BF7cPfBV06U | 4:38 | 278 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#BF7cPfBV06U |
| 75 | dJqTJhrZchs | 6:51 | 411 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#dJqTJhrZchs |
| 76 | wj-S781SpB4 | 4:55 | 295 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#wj-S781SpB4 |
| 77 | VsA6DXBP9qM | 9:02 | 542 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#VsA6DXBP9qM |
| 78 | jNnsWPo1wq4 | 8:33 | 513 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#jNnsWPo1wq4 |
| 79 | K9iGagZ8css | 6:08 | 368 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#K9iGagZ8css |
| 80 | _7O1qYMdGGA | 11:25 | 685 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#_7O1qYMdGGA |
| 81 | CnRuVUTgy7E | 7:21 | 441 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CnRuVUTgy7E |
| 82 | GBuO_OXvY8c | 12:16 | 736 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GBuO_OXvY8c |
| 83 | X5Nq1-hyxBc | 6:35 | 395 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#X5Nq1-hyxBc |
| 84 | H-TZ2pL_41s | 4:08 | 248 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#H-TZ2pL_41s |
| 85 | 2Zp-CaDoy6E | 11:08 | 668 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#2Zp-CaDoy6E |
| 86 | 9POBiWPesfA | 6:53 | 413 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#9POBiWPesfA |
| 87 | qXCsNHpV4Q8 | 4:12 | 252 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#qXCsNHpV4Q8 |
| 88 | 6w2PwzsGoZk | 8:51 | 531 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#6w2PwzsGoZk |
| 89 | k8uteFnZY_Y | 7:39 | 459 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#k8uteFnZY_Y |
| 90 | QbIYmnkrTwk | 10:27 | 627 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#QbIYmnkrTwk |
| 91 | -giCZpv9Da0 | 11:20 | 680 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#-giCZpv9Da0 |
| 92 | dDMwguBDiwA | 17:46 | 1066 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#dDMwguBDiwA |
| 93 | CYGQAnd-Qx4 | 14:25 | 865 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CYGQAnd-Qx4 |
| 94 | TnEQGnrJJpE | 20:07 | 1207 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#TnEQGnrJJpE |
| 95 | M_9vhiduvuo | 20:30 | 1230 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#M_9vhiduvuo |
| 96 | 04G8lpdEQR4 | 21:23 | 1283 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#04G8lpdEQR4 |
| 97 | BzdzgoSYA-Y | 1:38:12 | 5892 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#BzdzgoSYA-Y |
| 98 | H_EDTd34JIE | 3:45 | 225 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#H_EDTd34JIE |
| 99 | dB9NohVK04Q | 3:10 | 190 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dB9NohVK04Q |
| 100 | uV6naPoReUA | 2:41 | 161 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#uV6naPoReUA |
| 101 | kftK1wcjyBw | 2:31 | 151 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#kftK1wcjyBw |
| 102 | Yaz4jluuHdk | 2:29 | 149 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Yaz4jluuHdk |
| 103 | sspJ0hjvtZ4 | 2:24 | 144 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#sspJ0hjvtZ4 |
| 104 | O02EP0hoG1A | 2:00 | 120 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#O02EP0hoG1A |
| 105 | mcHFgb3LLn8 | 1:52 | 112 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#mcHFgb3LLn8 |
| 106 | _uc2PKNVZHU | 1:47 | 107 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#_uc2PKNVZHU |
| 107 | Q26FK82EdsI | 1:45 | 105 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Q26FK82EdsI |
| 108 | 6uHCjckzY04 | 1:38 | 98 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6uHCjckzY04 |
| 109 | xmsXAthug6Y | 1:17 | 77 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#xmsXAthug6Y |
| 110 | 76mR6I7-sOU | 4:57 | 297 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#76mR6I7-sOU |
| 111 | 4BVZ8PBhSoM | 1:21 | 81 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#4BVZ8PBhSoM |
| 112 | 2i_oul68FZY | 24:02 | 1442 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#2i_oul68FZY |
| 113 | YZY8R2QWLaw | 9:58 | 598 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#YZY8R2QWLaw |
| 114 | RrZDO7WgZyo | 10:35 | 635 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#RrZDO7WgZyo |
| 115 | 5BYg79J4fC0 | 18:32 | 1112 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#5BYg79J4fC0 |
| 116 | rpnFJMYb_Cc | 17:58 | 1078 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#rpnFJMYb_Cc |
| 117 | Bpt2Yn9AlIU | 5:57 | 357 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Bpt2Yn9AlIU |
| 118 | RRZt1j0rRnA | 1:07:56 | 4076 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#RRZt1j0rRnA |
| 119 | MnVIwDLJ37U | 4:04 | 244 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#MnVIwDLJ37U |
| 120 | zQnHQ3B7AII | 7:18 | 438 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#zQnHQ3B7AII |
| 121 | DfRtl_gYCm4 | 2:00 | 120 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#DfRtl_gYCm4 |
| 122 | OesSJoNS6tY | 2:52 | 172 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#OesSJoNS6tY |
| 123 | djh5rD5uscA | 1:33 | 93 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#djh5rD5uscA |
| 124 | Mdmx365X7jg | 3:39 | 219 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Mdmx365X7jg |
| 125 | CNwLCySyd4o | 3:29 | 209 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#CNwLCySyd4o |
| 126 | Zf1tWIQ2vh8 | 1:46:51 | 6411 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#Zf1tWIQ2vh8 |
| 127 | fmEUsM8qj8w | 1:40 | 100 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#fmEUsM8qj8w |
| 128 | LLiC8So_egA | 13:32 | 812 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#LLiC8So_egA |
| 129 | f_IxgeW-nVg | 3:07 | 187 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#f_IxgeW-nVg |
| 130 | 6mg028zYpqk | 2:54 | 174 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6mg028zYpqk |
| 131 | 6icKwPkbeQE | 7:41 | 461 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#6icKwPkbeQE |
| 132 | 4E2iIiKaEOk | 7:10 | 430 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#4E2iIiKaEOk |
| 133 | mfZB4m7rcM8 | 4:02 | 242 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#mfZB4m7rcM8 |
| 134 | t6x8m0y6Nj0 | 1:04:14 | 3854 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#t6x8m0y6Nj0 |
| 135 | 1LHBKtu4b5c | 7:06 | 426 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#1LHBKtu4b5c |
| 136 | pty2LNcep8I | 6:53 | 413 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#pty2LNcep8I |
| 137 | yCj4H6BVJoc | 1:55 | 115 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#yCj4H6BVJoc |
| 138 | tjdE3vzp4BA | 4:00 | 240 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#tjdE3vzp4BA |
| 139 | GvNEJSFalZs | 12:48 | 768 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GvNEJSFalZs |
| 140 | blq2t1fpQPU | 3:07 | 187 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#blq2t1fpQPU |
| 141 | YNZ-3l4S4M0 | 14:24 | 864 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#YNZ-3l4S4M0 |
| 142 | jhgdhZrnWU4 | 5:49 | 349 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#jhgdhZrnWU4 |
| 143 | M2ReTgYJVH8 | 3:14 | 194 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#M2ReTgYJVH8 |
| 144 | fyKadW-iLsQ | 16:56 | 1016 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#fyKadW-iLsQ |
| 145 | MWm-2ww9POc | 2:18 | 138 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#MWm-2ww9POc |
| 146 | _iBEUsr9WW0 | 4:43 | 283 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#_iBEUsr9WW0 |
| 147 | zE3w_Lok4tE | 4:22 | 262 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#zE3w_Lok4tE |
| 148 | oPkRCkBDwws | 3:30 | 210 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#oPkRCkBDwws |
| 149 | NY8opLvxGWo | 2:50 | 170 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#NY8opLvxGWo |
| 150 | wZ3YerTXyDY | 2:56 | 176 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#wZ3YerTXyDY |
| 151 | 4JmqHnkSlFI | 2:17:43 | 8263 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#4JmqHnkSlFI |
| 152 | XVQLSeGTJ_M | 5:25 | 325 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#XVQLSeGTJ_M |
| 153 | A7fReDJVBgs | 3:36 | 216 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#A7fReDJVBgs |
| 154 | ssqjWX96Smc | 12:51 | 771 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#ssqjWX96Smc |
| 155 | 8ON0Vpo7zls | 6:11 | 371 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#8ON0Vpo7zls |
| 156 | ElkDaAuLOcA | 6:06 | 366 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#ElkDaAuLOcA |
| 157 | RpgtOmQeMHs | 3:15 | 195 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#RpgtOmQeMHs |
| 158 | yaiUnKsidn0 | 4:28 | 268 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#yaiUnKsidn0 |
| 159 | Jhn1nTlEuUQ | 4:26 | 266 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Jhn1nTlEuUQ |
| 160 | 4Gb4xtCHMsY | 4:59 | 299 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#4Gb4xtCHMsY |
| 161 | gCz-Cr-nNiA | 2:00 | 120 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#gCz-Cr-nNiA |
| 162 | JPyhfk5Bkgw | 3:12 | 192 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#JPyhfk5Bkgw |
| 163 | riUI9CnUkJg | 3:42 | 222 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#riUI9CnUkJg |
| 164 | CfR1CcO8lEI | 8:44 | 524 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CfR1CcO8lEI |
| 165 | P-A0gra4p-I | 11:42 | 702 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#P-A0gra4p-I |
| 166 | auSH4nRL3pU | 13:02 | 782 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#auSH4nRL3pU |
| 167 | IIBK7pw5-Y8 | 3:18 | 198 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IIBK7pw5-Y8 |
| 168 | uqmE6ZHFzTQ | 1:42 | 102 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#uqmE6ZHFzTQ |
| 169 | SssTj52WYNM | 26:30 | 1590 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#SssTj52WYNM |
| 170 | dRqJHcNpK3g | 4:25 | 265 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dRqJHcNpK3g |
| 171 | 2tFlcH5k-jk | 20:23 | 1223 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#2tFlcH5k-jk |
| 172 | HuycYh8Ka_Q | 1:21 | 81 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#HuycYh8Ka_Q |
| 173 | jnpAaxabj3M | 8:03 | 483 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#jnpAaxabj3M |
| 174 | wDM6O-L2o1Q | 4:34 | 274 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#wDM6O-L2o1Q |
| 175 | peU1zuq6pXw | 4:31 | 271 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#peU1zuq6pXw |
| 176 | CMRaTqjLUfc | 12:47 | 767 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CMRaTqjLUfc |
| 177 | RAbSvx_WkXo | 3:56 | 236 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#RAbSvx_WkXo |
| 178 | C-GRDhA9B9U | 1:49:41 | 6581 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#C-GRDhA9B9U |
| 179 | IVVnI_mYZj0 | 4:39 | 279 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IVVnI_mYZj0 |
| 180 | W73F610FAkw | 3:00 | 180 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#W73F610FAkw |
| 181 | my98tDMqSso | 2:43 | 163 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#my98tDMqSso |
| 182 | HRrDgOUodFg | 23:51 | 1431 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#HRrDgOUodFg |
| 183 | C2BeHKd8Lwc | 2:13 | 133 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#C2BeHKd8Lwc |
| 184 | X7XA9ogDdpo | 11:44 | 704 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#X7XA9ogDdpo |
| 185 | _FYbWZF0pWo | 4:54 | 294 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#_FYbWZF0pWo |
| 186 | QmCEbtYnlhE | 4:55 | 295 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#QmCEbtYnlhE |
| 187 | IOsc7roT5L8 | 1:52 | 112 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IOsc7roT5L8 |
| 188 | dDgMc6gwk0U | 2:05 | 125 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dDgMc6gwk0U |
| 189 | Yfdp7fMFcRw | 0:38 | 38 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Yfdp7fMFcRw |
| 190 | ylPd6kRuGVs | 2:54 | 174 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ylPd6kRuGVs |
| 191 | nRdPZj5zF_8 | 12:36 | 756 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#nRdPZj5zF_8 |
| 192 | qM5OOwq0Y_4 | 0:48 | 48 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#qM5OOwq0Y_4 |
| 193 | aauHaF_EC1k | 1:28 | 88 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#aauHaF_EC1k |
| 194 | NQ2sCeAwmkU | 1:37 | 97 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#NQ2sCeAwmkU |
| 195 | 5jXzc2hS6g8 | 2:07 | 127 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#5jXzc2hS6g8 |
| 196 | upUsq4eJ2-E | 22:00 | 1320 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#upUsq4eJ2-E |
| 197 | CFWweCOPZyo | 4:14 | 254 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#CFWweCOPZyo |
| 198 | Ild-N0ADrkI | 19:49 | 1189 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#Ild-N0ADrkI |
| 199 | mPvCpPVbX5A | 1:05:15 | 3915 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#mPvCpPVbX5A |
| 200 | zT5uNbGPaJ4 | 33:44 | 2024 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#zT5uNbGPaJ4 |
| 201 | _2RHyMMLR9A | 35:50 | 2150 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#_2RHyMMLR9A |
| 202 | W2UMx6nK0VE | 1:15:50 | 4550 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#W2UMx6nK0VE |
| 203 | q3iHn74lw6k | 3:04 | 184 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#q3iHn74lw6k |
| 204 | 9g8G4MOK2VI | 1:50 | 110 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9g8G4MOK2VI |
| 205 | AwpIieRynmY | 2:30 | 150 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#AwpIieRynmY |
| 206 | KLV8TQPdzzE | 3:09 | 189 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#KLV8TQPdzzE |
| 207 | VHddcEVh5Ck | 2:36 | 156 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#VHddcEVh5Ck |
| 208 | g-CI8NweGu4 | 1:50 | 110 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#g-CI8NweGu4 |
| 209 | F4kqItXHDb0 | 34:51 | 2091 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#F4kqItXHDb0 |
| 210 | 7pf3COTx708 | 31:50 | 1910 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#7pf3COTx708 |
| 211 | ecYTmC6tUXI | 32:14 | 1934 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#ecYTmC6tUXI |
| 212 | 5OEhj8ZvwOw | 1:54:28 | 6868 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#5OEhj8ZvwOw |
| 213 | ev2gsYlhXTE | 4:56 | 296 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ev2gsYlhXTE |
| 214 | ceJ4EEQp_tM | 3:17 | 197 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ceJ4EEQp_tM |
| 215 | 03kH6sPzoVg | 4:02 | 242 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#03kH6sPzoVg |
| 216 | qMeVj_Nuugc | 3:14 | 194 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#qMeVj_Nuugc |
| 217 | udB5MS2GoKg | 2:01 | 121 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#udB5MS2GoKg |
| 218 | iZAPQUF1s4M | 44:15 | 2655 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#iZAPQUF1s4M |
| 219 | TgtRCjFACDk | 40:37 | 2437 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#TgtRCjFACDk |
| 220 | 4NasnjZF1Ts | 22:32 | 1352 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#4NasnjZF1Ts |
| 221 | Ht2lVEtuMdc | 4:27 | 267 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Ht2lVEtuMdc |
| 222 | mLwTPrYy9mQ | 1:56:45 | 7005 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#mLwTPrYy9mQ |
| 223 | 6am7r6qEeEo | 4:30 | 270 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6am7r6qEeEo |
| 224 | Fz3-Y45FT5Q | 3:12 | 192 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Fz3-Y45FT5Q |
| 225 | GXKNQdohTJU | 2:38 | 158 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#GXKNQdohTJU |
| 226 | EnIO4skozE8 | 2:31 | 151 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#EnIO4skozE8 |
| 227 | c1R18ami2t4 | 1:28:27 | 5307 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#c1R18ami2t4 |
| 228 | WYZwnUEqeeY | 3:12 | 192 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#WYZwnUEqeeY |
| 229 | tnU5zvQ6KDE | 4:44 | 284 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#tnU5zvQ6KDE |
| 230 | o-y51iqbwjU | 3:22 | 202 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#o-y51iqbwjU |
| 231 | kHRYmgA8KXs | 1:56 | 116 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#kHRYmgA8KXs |
| 232 | 6MMXlFa38UU | 6:17 | 377 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#6MMXlFa38UU |
| 233 | AFsrB3Pq6Fw | 1:58 | 118 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#AFsrB3Pq6Fw |
| 234 | 7C38nK13p3Q | 12:38 | 758 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7C38nK13p3Q |
| 235 | Yjmi6kB4P-Q | 1:11:12 | 4272 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#Yjmi6kB4P-Q |
| 236 | g5Obbl0cAwk | 1:47:41 | 6461 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#g5Obbl0cAwk |
| 237 | EFrVKSWeMtk | 38:22 | 2302 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#EFrVKSWeMtk |
| 238 | mQQFgWbSXyg | 12:07 | 727 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mQQFgWbSXyg |
| 239 | hbLuyGCSCkQ | 9:54 | 594 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#hbLuyGCSCkQ |
| 240 | Av7NwWb2t2M | 12:10 | 730 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Av7NwWb2t2M |
| 241 | kTeYaR-B4Bg | 12:18 | 738 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#kTeYaR-B4Bg |
| 242 | UWy-CcnulCA | 26:25 | 1585 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#UWy-CcnulCA |
| 243 | 02uda3XpQfg | 16:19 | 979 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#02uda3XpQfg |
| 244 | uuMcXhBGv7g | 12:18 | 738 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#uuMcXhBGv7g |
| 245 | hfCHaTR12SM | 1:54:36 | 6876 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#hfCHaTR12SM |
| 246 | sCV9w1aNurQ | 2:04 | 124 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#sCV9w1aNurQ |
| 247 | fEKXBGTn5Zw | 6:41 | 401 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#fEKXBGTn5Zw |
| 248 | 0aQrz-xvycc | 0:57 | 57 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#0aQrz-xvycc |
| 249 | 7yQifpNKiD8 | 2:20 | 140 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#7yQifpNKiD8 |
| 250 | m4jxsMp29aY | 10:49 | 649 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#m4jxsMp29aY |
| 251 | Z9XvQ4Gh9L0 | 11:50 | 710 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Z9XvQ4Gh9L0 |
| 252 | 1Soh7MQ5J94 | 12:35 | 755 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#1Soh7MQ5J94 |
| 253 | e0scQF7EtBM | 19:01 | 1141 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#e0scQF7EtBM |
| 254 | 9JsX4dqHa_M | 1:04 | 64 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9JsX4dqHa_M |
| 255 | oEs3M2dzkXc | 5:21 | 321 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#oEs3M2dzkXc |
| 256 | 9Ek89j7SX9k | 9:20 | 560 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#9Ek89j7SX9k |
| 257 | evsP2MCProU | 9:36 | 576 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#evsP2MCProU |
| 258 | fdB548QscXs | 3:52 | 232 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#fdB548QscXs |
| 259 | XTyGvGLinqE | 2:50 | 170 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#XTyGvGLinqE |
| 260 | GISGpnX-VU0 | 7:11 | 431 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GISGpnX-VU0 |
| 261 | zR1P2MYo4GU | 34:14 | 2054 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#zR1P2MYo4GU |
| 262 | XB8X02lcVY4 | 1:05:06 | 3906 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#XB8X02lcVY4 |
| 263 | 5cxLza1zBpI | 2:20 | 140 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#5cxLza1zBpI |
| 264 | DfLR60kHQVg | 8:01 | 481 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#DfLR60kHQVg |
| 265 | RDEGer0HNHk | 2:11 | 131 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#RDEGer0HNHk |
| 266 | W_blWH5xH5Y | 8:00 | 480 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#W_blWH5xH5Y |
| 267 | 3e0qBViRZq0 | 6:18 | 378 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#3e0qBViRZq0 |
| 268 | EgXHRI4Dxs0 | 8:19 | 499 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#EgXHRI4Dxs0 |
| 269 | FzjNeLpaqGg | 8:36 | 516 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#FzjNeLpaqGg |
| 270 | EUZ5idn462E | 5:21 | 321 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#EUZ5idn462E |
| 271 | CCryK-TgZH0 | 13:32 | 812 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CCryK-TgZH0 |
| 272 | 7POpw3wcOrE | 5:29 | 329 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7POpw3wcOrE |
| 273 | x1fByAFncus | 4:07 | 247 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#x1fByAFncus |
| 274 | 1LqoGq6pHQU | 3:54 | 234 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#1LqoGq6pHQU |
| 275 | U_kYUVQ9JSg | 2:29 | 149 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#U_kYUVQ9JSg |
| 276 | q5oi59rznR8 | 1:32 | 92 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#q5oi59rznR8 |
| 277 | a6J5wmfVxho | 5:23 | 323 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#a6J5wmfVxho |
| 278 | oYQHCLN64eQ | 1:55:16 | 6916 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#oYQHCLN64eQ |
| 279 | FneNdlfXesk | 7:36 | 456 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#FneNdlfXesk |
| 280 | mR8DvtfyvI8 | 1:12:46 | 4366 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#mR8DvtfyvI8 |
| 281 | J03-rNzKbXU | 23:44 | 1424 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#J03-rNzKbXU |
| 282 | Exxos6iGn_Q | 3:27 | 207 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Exxos6iGn_Q |
| 283 | 9qdu-JCusco | 15:36 | 936 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#9qdu-JCusco |
| 284 | mtXl4rMkf4c | 6:25 | 385 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mtXl4rMkf4c |
| 285 | IYeGt4NPEEA | 2:28 | 148 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IYeGt4NPEEA |
| 286 | GgwUpSZRiiU | 7:40 | 460 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GgwUpSZRiiU |
| 287 | 0gd7ss9VSec | 2:01 | 121 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#0gd7ss9VSec |
| 288 | m_DXfjTulLI | 8:15 | 495 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#m_DXfjTulLI |
| 289 | 9A2Fd_GnGtg | 3:27 | 207 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9A2Fd_GnGtg |
| 290 | 2e6mbiSL5RE | 4:38 | 278 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#2e6mbiSL5RE |
| 291 | XWgRHoOmt3k | 1:31:57 | 5517 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#XWgRHoOmt3k |
| 292 | qMHmkNwrI4Q | 5:13 | 313 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#qMHmkNwrI4Q |
| 293 | MyXaFPhJ1Hk | 9:17 | 557 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#MyXaFPhJ1Hk |
| 294 | f2numPMZFSI | 46:25 | 2785 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#f2numPMZFSI |
| 295 | 5A2DSM-fjdA | 2:40 | 160 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#5A2DSM-fjdA |
| 296 | Hniy80igma4 | 1:59 | 119 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Hniy80igma4 |
| 297 | yds7LgMfTfE | 1:21 | 81 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#yds7LgMfTfE |
| 298 | TIdhigKkZtM | 16:02 | 962 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#TIdhigKkZtM |
| 299 | iY3ZCcRlKfQ | 45:47 | 2747 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#iY3ZCcRlKfQ |
| 300 | ernvhJHN9AE | 2:07 | 127 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ernvhJHN9AE |
| 301 | X9YdVgRaHUA | 1:20 | 80 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#X9YdVgRaHUA |
| 302 | 1o9jAQx9FJk | 3:14 | 194 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#1o9jAQx9FJk |
| 303 | 9JLJwzY__M4 | 3:27 | 207 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9JLJwzY__M4 |
| 304 | z5G4Pnt4Htk | 5:30 | 330 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#z5G4Pnt4Htk |
| 305 | 98PA9cNxckQ | 3:58 | 238 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#98PA9cNxckQ |
| 306 | CZOS1n6aSCA | 6:32 | 392 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CZOS1n6aSCA |
| 307 | eaL1LE9KG80 | 1:36 | 96 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#eaL1LE9KG80 |
| 308 | FEXteAdaqVQ | 1:53 | 113 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#FEXteAdaqVQ |
| 309 | SrOqrQUkVrE | 3:23 | 203 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#SrOqrQUkVrE |
| 310 | omWpeh8ZKmU | 5:15 | 315 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#omWpeh8ZKmU |
| 311 | dCDoT_inmJI | 3:10 | 190 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dCDoT_inmJI |
| 312 | AeCn4t55QQA | 5:52 | 352 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#AeCn4t55QQA |
| 313 | IjoB0wVuENA | 21:32 | 1292 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#IjoB0wVuENA |
| 314 | RleUrzgO5Bk | 10:52 | 652 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#RleUrzgO5Bk |
| 315 | CZFA5M8RGEA | 16:20 | 980 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#CZFA5M8RGEA |
| 316 | 5GM0jIBlfZg | 1:50:55 | 6655 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#5GM0jIBlfZg |
| 317 | r45H_uh7uYU | 18:10 | 1090 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#r45H_uh7uYU |
| 318 | C_orWHTGTbo | 21:20 | 1280 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#C_orWHTGTbo |
| 319 | JWnRYVebIGs | 26:58 | 1618 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#JWnRYVebIGs |
| 320 | DlSXQj_dy10 | 52:54 | 3174 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#DlSXQj_dy10 |
| 321 | OmNE0CGig8Y | 7:37 | 457 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#OmNE0CGig8Y |
| 322 | 3sXnseyizxw | 13:47 | 827 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#3sXnseyizxw |
| 323 | wJcb6vQ8I-A | 10:31 | 631 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#wJcb6vQ8I-A |
| 324 | IXt-jGaEpW0 | 8:43 | 523 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#IXt-jGaEpW0 |
| 325 | Uv16B0V0WMA | 13:54 | 834 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Uv16B0V0WMA |
| 326 | GoGlbL4_HLc | 12:50 | 770 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GoGlbL4_HLc |
| 327 | nJP4pw6TDTM | 3:32 | 212 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#nJP4pw6TDTM |
| 328 | T7_CgKcY3l4 | 18:45 | 1125 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#T7_CgKcY3l4 |
| 329 | BQ7yfyzphkk | 24:28 | 1468 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#BQ7yfyzphkk |
| 330 | 0b_x_QdG764 | 15:34 | 934 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#0b_x_QdG764 |
| 331 | Y4zG8dmWe7M | 14:58 | 898 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Y4zG8dmWe7M |
| 332 | 5wpuCo_-RPw | 19:18 | 1158 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#5wpuCo_-RPw |
| 333 | etKUT_GUGJ0 | 11:41 | 701 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#etKUT_GUGJ0 |
| 334 | zi3Mr0ufpy8 | 11:23 | 683 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#zi3Mr0ufpy8 |
| 335 | rpVcP4FjcHY | 14:47 | 887 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#rpVcP4FjcHY |
| 336 | cxFH9U1NTrM | 15:37 | 937 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#cxFH9U1NTrM |
| 337 | QzmNM40eeKs | 14:30 | 870 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#QzmNM40eeKs |
| 338 | mPMp75bphHA | 8:46 | 526 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mPMp75bphHA |
| 339 | kRlZx6OfI3s | 14:26 | 866 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#kRlZx6OfI3s |
| 340 | 7pHBl-qmCDU | 5:36 | 336 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7pHBl-qmCDU |
| 341 | 54pmqeqH8T0 | 8:48 | 528 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#54pmqeqH8T0 |
| 342 | oujkHzAH4_Q | 7:20 | 440 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#oujkHzAH4_Q |
| 343 | MjYpUkyz9Cw | 9:27 | 567 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#MjYpUkyz9Cw |
| 344 | SxmbQe44pWM | 3:04 | 184 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#SxmbQe44pWM |
| 345 | LLJQOYMGYu4 | 10:03 | 603 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#LLJQOYMGYu4 |
| 346 | sbR2XkcvOiI | 6:14 | 374 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#sbR2XkcvOiI |
| 347 | H-131Tcj8DU | 7:49 | 469 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#H-131Tcj8DU |
| 348 | tvaZ2k80Ixs | 6:28 | 388 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#tvaZ2k80Ixs |
| 349 | vIJYy9jXQOs | 7:53 | 473 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#vIJYy9jXQOs |
| 350 | gfjqP7h8G0Q | 7:14 | 434 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#gfjqP7h8G0Q |
| 351 | QbIYmnkrTwk | 10:27 | 627 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#QbIYmnkrTwk |
| 352 | -giCZpv9Da0 | 11:20 | 680 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#-giCZpv9Da0 |
| 353 | dDMwguBDiwA | 17:46 | 1066 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#dDMwguBDiwA |
| 354 | CYGQAnd-Qx4 | 14:25 | 865 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CYGQAnd-Qx4 |
| 355 | TnEQGnrJJpE | 20:07 | 1207 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#TnEQGnrJJpE |
| 356 | M_9vhiduvuo | 20:30 | 1230 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#M_9vhiduvuo |
| 357 | 04G8lpdEQR4 | 21:23 | 1283 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#04G8lpdEQR4 |
| 358 | BzdzgoSYA-Y | 1:38:12 | 5892 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#BzdzgoSYA-Y |
| 359 | H_EDTd34JIE | 3:45 | 225 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#H_EDTd34JIE |
| 360 | dB9NohVK04Q | 3:10 | 190 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dB9NohVK04Q |
| 361 | uV6naPoReUA | 2:41 | 161 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#uV6naPoReUA |
| 362 | kftK1wcjyBw | 2:31 | 151 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#kftK1wcjyBw |
| 363 | sspJ0hjvtZ4 | 2:24 | 144 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#sspJ0hjvtZ4 |
| 364 | mcHFgb3LLn8 | 1:52 | 112 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#mcHFgb3LLn8 |
| 365 | _uc2PKNVZHU | 1:47 | 107 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#_uc2PKNVZHU |
| 366 | Q26FK82EdsI | 1:45 | 105 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Q26FK82EdsI |
| 367 | 6uHCjckzY04 | 1:38 | 98 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6uHCjckzY04 |
| 368 | xmsXAthug6Y | 1:17 | 77 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#xmsXAthug6Y |
| 369 | 76mR6I7-sOU | 4:57 | 297 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#76mR6I7-sOU |
| 370 | 4BVZ8PBhSoM | 1:21 | 81 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#4BVZ8PBhSoM |
| 371 | 2i_oul68FZY | 24:02 | 1442 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#2i_oul68FZY |
| 372 | eUkMnNclzr4 | 4:24 | 264 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#eUkMnNclzr4 |
| 373 | YZY8R2QWLaw | 9:58 | 598 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#YZY8R2QWLaw |
| 374 | RrZDO7WgZyo | 10:35 | 635 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#RrZDO7WgZyo |
| 375 | 5BYg79J4fC0 | 18:32 | 1112 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#5BYg79J4fC0 |
| 376 | rpnFJMYb_Cc | 17:58 | 1078 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#rpnFJMYb_Cc |
| 377 | Bpt2Yn9AlIU | 5:57 | 357 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Bpt2Yn9AlIU |
| 378 | RRZt1j0rRnA | 1:07:56 | 4076 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#RRZt1j0rRnA |
| 379 | MnVIwDLJ37U | 4:04 | 244 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#MnVIwDLJ37U |
| 380 | zQnHQ3B7AII | 7:18 | 438 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#zQnHQ3B7AII |
| 381 | DfRtl_gYCm4 | 2:00 | 120 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#DfRtl_gYCm4 |
| 382 | OesSJoNS6tY | 2:52 | 172 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#OesSJoNS6tY |
| 383 | djh5rD5uscA | 1:33 | 93 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#djh5rD5uscA |
| 384 | Mdmx365X7jg | 3:39 | 219 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Mdmx365X7jg |
| 385 | CNwLCySyd4o | 3:29 | 209 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#CNwLCySyd4o |
| 386 | Zf1tWIQ2vh8 | 1:46:51 | 6411 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#Zf1tWIQ2vh8 |
| 387 | fmEUsM8qj8w | 1:40 | 100 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#fmEUsM8qj8w |
| 388 | LLiC8So_egA | 13:32 | 812 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#LLiC8So_egA |
| 389 | f_IxgeW-nVg | 3:07 | 187 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#f_IxgeW-nVg |
| 390 | 6mg028zYpqk | 2:54 | 174 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6mg028zYpqk |
| 391 | 6icKwPkbeQE | 7:41 | 461 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#6icKwPkbeQE |
| 392 | 4E2iIiKaEOk | 7:10 | 430 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#4E2iIiKaEOk |
| 393 | mfZB4m7rcM8 | 4:02 | 242 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#mfZB4m7rcM8 |
| 394 | t6x8m0y6Nj0 | 1:04:14 | 3854 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#t6x8m0y6Nj0 |
| 395 | 1LHBKtu4b5c | 7:06 | 426 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#1LHBKtu4b5c |
| 396 | pty2LNcep8I | 6:53 | 413 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#pty2LNcep8I |
| 397 | yCj4H6BVJoc | 1:55 | 115 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#yCj4H6BVJoc |
| 398 | tjdE3vzp4BA | 4:00 | 240 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#tjdE3vzp4BA |
| 399 | GvNEJSFalZs | 12:48 | 768 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GvNEJSFalZs |
| 400 | blq2t1fpQPU | 3:07 | 187 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#blq2t1fpQPU |
| 401 | YNZ-3l4S4M0 | 14:24 | 864 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#YNZ-3l4S4M0 |
| 402 | jhgdhZrnWU4 | 5:49 | 349 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#jhgdhZrnWU4 |
| 403 | XWEq8no2Dys | 14:52 | 892 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#XWEq8no2Dys |
| 404 | M2ReTgYJVH8 | 3:14 | 194 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#M2ReTgYJVH8 |
| 405 | fyKadW-iLsQ | 16:56 | 1016 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#fyKadW-iLsQ |
| 406 | MWm-2ww9POc | 2:18 | 138 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#MWm-2ww9POc |
| 407 | _iBEUsr9WW0 | 4:43 | 283 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#_iBEUsr9WW0 |
| 408 | zE3w_Lok4tE | 4:22 | 262 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#zE3w_Lok4tE |
| 409 | oPkRCkBDwws | 3:30 | 210 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#oPkRCkBDwws |
| 410 | NY8opLvxGWo | 2:50 | 170 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#NY8opLvxGWo |
| 411 | wZ3YerTXyDY | 2:56 | 176 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#wZ3YerTXyDY |
| 412 | 4JmqHnkSlFI | 2:17:43 | 8263 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#4JmqHnkSlFI |
| 413 | XVQLSeGTJ_M | 5:25 | 325 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#XVQLSeGTJ_M |
| 414 | A7fReDJVBgs | 3:36 | 216 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#A7fReDJVBgs |
| 415 | ssqjWX96Smc | 12:51 | 771 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#ssqjWX96Smc |
| 416 | 8ON0Vpo7zls | 6:11 | 371 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#8ON0Vpo7zls |
| 417 | ElkDaAuLOcA | 6:06 | 366 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#ElkDaAuLOcA |
| 418 | RpgtOmQeMHs | 3:15 | 195 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#RpgtOmQeMHs |
| 419 | yaiUnKsidn0 | 4:28 | 268 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#yaiUnKsidn0 |
| 420 | Jhn1nTlEuUQ | 4:26 | 266 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Jhn1nTlEuUQ |
| 421 | 4Gb4xtCHMsY | 4:59 | 299 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#4Gb4xtCHMsY |
| 422 | gCz-Cr-nNiA | 2:00 | 120 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#gCz-Cr-nNiA |
| 423 | JPyhfk5Bkgw | 3:12 | 192 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#JPyhfk5Bkgw |
| 424 | riUI9CnUkJg | 3:42 | 222 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#riUI9CnUkJg |
| 425 | CfR1CcO8lEI | 8:44 | 524 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CfR1CcO8lEI |
| 426 | P-A0gra4p-I | 11:42 | 702 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#P-A0gra4p-I |
| 427 | auSH4nRL3pU | 13:02 | 782 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#auSH4nRL3pU |
| 428 | IIBK7pw5-Y8 | 3:18 | 198 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IIBK7pw5-Y8 |
| 429 | uqmE6ZHFzTQ | 1:42 | 102 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#uqmE6ZHFzTQ |
| 430 | SssTj52WYNM | 26:30 | 1590 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#SssTj52WYNM |
| 431 | dRqJHcNpK3g | 4:25 | 265 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dRqJHcNpK3g |
| 432 | 2tFlcH5k-jk | 20:23 | 1223 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#2tFlcH5k-jk |
| 433 | HuycYh8Ka_Q | 1:21 | 81 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#HuycYh8Ka_Q |
| 434 | jnpAaxabj3M | 8:03 | 483 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#jnpAaxabj3M |
| 435 | wDM6O-L2o1Q | 4:34 | 274 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#wDM6O-L2o1Q |
| 436 | peU1zuq6pXw | 4:31 | 271 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#peU1zuq6pXw |
| 437 | CMRaTqjLUfc | 12:47 | 767 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CMRaTqjLUfc |
| 438 | RAbSvx_WkXo | 3:56 | 236 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#RAbSvx_WkXo |
| 439 | C-GRDhA9B9U | 1:49:41 | 6581 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#C-GRDhA9B9U |
| 440 | IVVnI_mYZj0 | 4:39 | 279 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IVVnI_mYZj0 |
| 441 | W73F610FAkw | 3:00 | 180 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#W73F610FAkw |
| 442 | my98tDMqSso | 2:43 | 163 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#my98tDMqSso |
| 443 | HRrDgOUodFg | 23:51 | 1431 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#HRrDgOUodFg |
| 444 | C2BeHKd8Lwc | 2:13 | 133 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#C2BeHKd8Lwc |
| 445 | X7XA9ogDdpo | 11:44 | 704 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#X7XA9ogDdpo |
| 446 | _FYbWZF0pWo | 4:54 | 294 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#_FYbWZF0pWo |
| 447 | QmCEbtYnlhE | 4:55 | 295 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#QmCEbtYnlhE |
| 448 | IOsc7roT5L8 | 1:52 | 112 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IOsc7roT5L8 |
| 449 | dDgMc6gwk0U | 2:05 | 125 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dDgMc6gwk0U |
| 450 | Yfdp7fMFcRw | 0:38 | 38 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Yfdp7fMFcRw |
| 451 | ylPd6kRuGVs | 2:54 | 174 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ylPd6kRuGVs |
| 452 | nRdPZj5zF_8 | 12:36 | 756 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#nRdPZj5zF_8 |
| 453 | qM5OOwq0Y_4 | 0:48 | 48 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#qM5OOwq0Y_4 |
| 454 | aauHaF_EC1k | 1:28 | 88 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#aauHaF_EC1k |
| 455 | upUsq4eJ2-E | 22:00 | 1320 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#upUsq4eJ2-E |
| 456 | CFWweCOPZyo | 4:14 | 254 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#CFWweCOPZyo |
| 457 | Ild-N0ADrkI | 19:49 | 1189 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#Ild-N0ADrkI |
| 458 | mPvCpPVbX5A | 1:05:15 | 3915 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#mPvCpPVbX5A |
| 459 | zT5uNbGPaJ4 | 33:44 | 2024 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#zT5uNbGPaJ4 |
| 460 | _2RHyMMLR9A | 35:50 | 2150 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#_2RHyMMLR9A |
| 461 | W2UMx6nK0VE | 1:15:50 | 4550 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#W2UMx6nK0VE |
| 462 | q3iHn74lw6k | 3:04 | 184 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#q3iHn74lw6k |
| 463 | 9g8G4MOK2VI | 1:50 | 110 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9g8G4MOK2VI |
| 464 | AwpIieRynmY | 2:30 | 150 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#AwpIieRynmY |
| 465 | KLV8TQPdzzE | 3:09 | 189 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#KLV8TQPdzzE |
| 466 | VHddcEVh5Ck | 2:36 | 156 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#VHddcEVh5Ck |
| 467 | g-CI8NweGu4 | 1:50 | 110 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#g-CI8NweGu4 |
| 468 | F4kqItXHDb0 | 34:51 | 2091 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#F4kqItXHDb0 |
| 469 | 7pf3COTx708 | 31:50 | 1910 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#7pf3COTx708 |
| 470 | ecYTmC6tUXI | 32:14 | 1934 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#ecYTmC6tUXI |
| 471 | 5OEhj8ZvwOw | 1:54:28 | 6868 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#5OEhj8ZvwOw |
| 472 | ev2gsYlhXTE | 4:56 | 296 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ev2gsYlhXTE |
| 473 | ceJ4EEQp_tM | 3:17 | 197 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ceJ4EEQp_tM |
| 474 | 03kH6sPzoVg | 4:02 | 242 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#03kH6sPzoVg |
| 475 | qMeVj_Nuugc | 3:14 | 194 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#qMeVj_Nuugc |
| 476 | udB5MS2GoKg | 2:01 | 121 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#udB5MS2GoKg |
| 477 | iZAPQUF1s4M | 44:15 | 2655 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#iZAPQUF1s4M |
| 478 | TgtRCjFACDk | 40:37 | 2437 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#TgtRCjFACDk |
| 479 | 4NasnjZF1Ts | 22:32 | 1352 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#4NasnjZF1Ts |
| 480 | Ht2lVEtuMdc | 4:27 | 267 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Ht2lVEtuMdc |
| 481 | mLwTPrYy9mQ | 1:56:45 | 7005 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#mLwTPrYy9mQ |
| 482 | 6am7r6qEeEo | 4:30 | 270 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#6am7r6qEeEo |
| 483 | Fz3-Y45FT5Q | 3:12 | 192 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Fz3-Y45FT5Q |
| 484 | GXKNQdohTJU | 2:38 | 158 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#GXKNQdohTJU |
| 485 | EnIO4skozE8 | 2:31 | 151 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#EnIO4skozE8 |
| 486 | c1R18ami2t4 | 1:28:27 | 5307 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#c1R18ami2t4 |
| 487 | WYZwnUEqeeY | 3:12 | 192 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#WYZwnUEqeeY |
| 488 | tnU5zvQ6KDE | 4:44 | 284 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#tnU5zvQ6KDE |
| 489 | o-y51iqbwjU | 3:22 | 202 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#o-y51iqbwjU |
| 490 | kHRYmgA8KXs | 1:56 | 116 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#kHRYmgA8KXs |
| 491 | 6MMXlFa38UU | 6:17 | 377 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#6MMXlFa38UU |
| 492 | AFsrB3Pq6Fw | 1:58 | 118 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#AFsrB3Pq6Fw |
| 493 | 7C38nK13p3Q | 12:38 | 758 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7C38nK13p3Q |
| 494 | Yjmi6kB4P-Q | 1:11:12 | 4272 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#Yjmi6kB4P-Q |
| 495 | g5Obbl0cAwk | 1:47:41 | 6461 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#g5Obbl0cAwk |
| 496 | EFrVKSWeMtk | 38:22 | 2302 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#EFrVKSWeMtk |
| 497 | mQQFgWbSXyg | 12:07 | 727 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mQQFgWbSXyg |
| 498 | hbLuyGCSCkQ | 9:54 | 594 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#hbLuyGCSCkQ |
| 499 | Av7NwWb2t2M | 12:10 | 730 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Av7NwWb2t2M |
| 500 | kTeYaR-B4Bg | 12:18 | 738 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#kTeYaR-B4Bg |
| 501 | UWy-CcnulCA | 26:25 | 1585 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#UWy-CcnulCA |
| 502 | 02uda3XpQfg | 16:19 | 979 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#02uda3XpQfg |
| 503 | uuMcXhBGv7g | 12:18 | 738 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#uuMcXhBGv7g |
| 504 | hfCHaTR12SM | 1:54:36 | 6876 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#hfCHaTR12SM |
| 505 | sCV9w1aNurQ | 2:04 | 124 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#sCV9w1aNurQ |
| 506 | fEKXBGTn5Zw | 6:41 | 401 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#fEKXBGTn5Zw |
| 507 | 0aQrz-xvycc | 0:57 | 57 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#0aQrz-xvycc |
| 508 | 7yQifpNKiD8 | 2:20 | 140 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#7yQifpNKiD8 |
| 509 | m4jxsMp29aY | 10:49 | 649 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#m4jxsMp29aY |
| 510 | Z9XvQ4Gh9L0 | 11:50 | 710 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Z9XvQ4Gh9L0 |
| 511 | 1Soh7MQ5J94 | 12:35 | 755 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#1Soh7MQ5J94 |
| 512 | e0scQF7EtBM | 19:01 | 1141 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#e0scQF7EtBM |
| 513 | 9JsX4dqHa_M | 1:04 | 64 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9JsX4dqHa_M |
| 514 | oEs3M2dzkXc | 5:21 | 321 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#oEs3M2dzkXc |
| 515 | 9Ek89j7SX9k | 9:20 | 560 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#9Ek89j7SX9k |
| 516 | evsP2MCProU | 9:36 | 576 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#evsP2MCProU |
| 517 | fdB548QscXs | 3:52 | 232 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#fdB548QscXs |
| 518 | XTyGvGLinqE | 2:50 | 170 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#XTyGvGLinqE |
| 519 | GISGpnX-VU0 | 7:11 | 431 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GISGpnX-VU0 |
| 520 | zR1P2MYo4GU | 34:14 | 2054 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#zR1P2MYo4GU |
| 521 | XB8X02lcVY4 | 1:05:06 | 3906 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#XB8X02lcVY4 |
| 522 | 5cxLza1zBpI | 2:20 | 140 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#5cxLza1zBpI |
| 523 | DfLR60kHQVg | 8:01 | 481 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#DfLR60kHQVg |
| 524 | RDEGer0HNHk | 2:11 | 131 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#RDEGer0HNHk |
| 525 | W_blWH5xH5Y | 8:00 | 480 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#W_blWH5xH5Y |
| 526 | 3e0qBViRZq0 | 6:18 | 378 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#3e0qBViRZq0 |
| 527 | EgXHRI4Dxs0 | 8:19 | 499 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#EgXHRI4Dxs0 |
| 528 | FzjNeLpaqGg | 8:36 | 516 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#FzjNeLpaqGg |
| 529 | EUZ5idn462E | 5:21 | 321 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#EUZ5idn462E |
| 530 | CCryK-TgZH0 | 13:32 | 812 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CCryK-TgZH0 |
| 531 | 7POpw3wcOrE | 5:29 | 329 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7POpw3wcOrE |
| 532 | x1fByAFncus | 4:07 | 247 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#x1fByAFncus |
| 533 | 1LqoGq6pHQU | 3:54 | 234 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#1LqoGq6pHQU |
| 534 | U_kYUVQ9JSg | 2:29 | 149 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#U_kYUVQ9JSg |
| 535 | q5oi59rznR8 | 1:32 | 92 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#q5oi59rznR8 |
| 536 | a6J5wmfVxho | 5:23 | 323 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#a6J5wmfVxho |
| 537 | oYQHCLN64eQ | 1:55:16 | 6916 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#oYQHCLN64eQ |
| 538 | FneNdlfXesk | 7:36 | 456 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#FneNdlfXesk |
| 539 | mR8DvtfyvI8 | 1:12:46 | 4366 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#mR8DvtfyvI8 |
| 540 | J03-rNzKbXU | 23:44 | 1424 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#J03-rNzKbXU |
| 541 | Exxos6iGn_Q | 3:27 | 207 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Exxos6iGn_Q |
| 542 | 9qdu-JCusco | 15:36 | 936 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#9qdu-JCusco |
| 543 | mtXl4rMkf4c | 6:25 | 385 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mtXl4rMkf4c |
| 544 | IYeGt4NPEEA | 2:28 | 148 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#IYeGt4NPEEA |
| 545 | GgwUpSZRiiU | 7:40 | 460 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GgwUpSZRiiU |
| 546 | 0gd7ss9VSec | 2:01 | 121 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#0gd7ss9VSec |
| 547 | m_DXfjTulLI | 8:15 | 495 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#m_DXfjTulLI |
| 548 | 9A2Fd_GnGtg | 3:27 | 207 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9A2Fd_GnGtg |
| 549 | 2e6mbiSL5RE | 4:38 | 278 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#2e6mbiSL5RE |
| 550 | XWgRHoOmt3k | 1:31:57 | 5517 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#XWgRHoOmt3k |
| 551 | qMHmkNwrI4Q | 5:13 | 313 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#qMHmkNwrI4Q |
| 552 | MyXaFPhJ1Hk | 9:17 | 557 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#MyXaFPhJ1Hk |
| 553 | f2numPMZFSI | 46:25 | 2785 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#f2numPMZFSI |
| 554 | 5A2DSM-fjdA | 2:40 | 160 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#5A2DSM-fjdA |
| 555 | Hniy80igma4 | 1:59 | 119 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#Hniy80igma4 |
| 556 | yds7LgMfTfE | 1:21 | 81 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#yds7LgMfTfE |
| 557 | TIdhigKkZtM | 16:02 | 962 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#TIdhigKkZtM |
| 558 | iY3ZCcRlKfQ | 45:47 | 2747 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#iY3ZCcRlKfQ |
| 559 | ernvhJHN9AE | 2:07 | 127 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#ernvhJHN9AE |
| 560 | X9YdVgRaHUA | 1:20 | 80 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#X9YdVgRaHUA |
| 561 | 1o9jAQx9FJk | 3:14 | 194 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#1o9jAQx9FJk |
| 562 | 9JLJwzY__M4 | 3:27 | 207 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#9JLJwzY__M4 |
| 563 | z5G4Pnt4Htk | 5:30 | 330 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#z5G4Pnt4Htk |
| 564 | 98PA9cNxckQ | 3:58 | 238 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#98PA9cNxckQ |
| 565 | CZOS1n6aSCA | 6:32 | 392 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#CZOS1n6aSCA |
| 566 | eaL1LE9KG80 | 1:36 | 96 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#eaL1LE9KG80 |
| 567 | FEXteAdaqVQ | 1:53 | 113 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#FEXteAdaqVQ |
| 568 | SrOqrQUkVrE | 3:23 | 203 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#SrOqrQUkVrE |
| 569 | omWpeh8ZKmU | 5:15 | 315 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#omWpeh8ZKmU |
| 570 | dCDoT_inmJI | 3:10 | 190 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#dCDoT_inmJI |
| 571 | AeCn4t55QQA | 5:52 | 352 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#AeCn4t55QQA |
| 572 | IjoB0wVuENA | 21:32 | 1292 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#IjoB0wVuENA |
| 573 | RleUrzgO5Bk | 10:52 | 652 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#RleUrzgO5Bk |
| 574 | CZFA5M8RGEA | 16:20 | 980 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#CZFA5M8RGEA |
| 575 | 5GM0jIBlfZg | 1:50:55 | 6655 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#5GM0jIBlfZg |
| 576 | r45H_uh7uYU | 18:10 | 1090 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#r45H_uh7uYU |
| 577 | C_orWHTGTbo | 21:20 | 1280 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#C_orWHTGTbo |
| 578 | JWnRYVebIGs | 26:58 | 1618 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#JWnRYVebIGs |
| 579 | DlSXQj_dy10 | 52:54 | 3174 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#DlSXQj_dy10 |
| 580 | OmNE0CGig8Y | 7:37 | 457 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#OmNE0CGig8Y |
| 581 | 3sXnseyizxw | 13:47 | 827 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#3sXnseyizxw |
| 582 | wJcb6vQ8I-A | 10:31 | 631 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#wJcb6vQ8I-A |
| 583 | IXt-jGaEpW0 | 8:43 | 523 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#IXt-jGaEpW0 |
| 584 | Uv16B0V0WMA | 13:54 | 834 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Uv16B0V0WMA |
| 585 | GoGlbL4_HLc | 12:50 | 770 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#GoGlbL4_HLc |
| 586 | nJP4pw6TDTM | 3:32 | 212 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#nJP4pw6TDTM |
| 587 | T7_CgKcY3l4 | 18:45 | 1125 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#T7_CgKcY3l4 |
| 588 | BQ7yfyzphkk | 24:28 | 1468 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#BQ7yfyzphkk |
| 589 | 0b_x_QdG764 | 15:34 | 934 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#0b_x_QdG764 |
| 590 | Y4zG8dmWe7M | 14:58 | 898 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#Y4zG8dmWe7M |
| 591 | 5wpuCo_-RPw | 19:18 | 1158 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#5wpuCo_-RPw |
| 592 | etKUT_GUGJ0 | 11:41 | 701 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#etKUT_GUGJ0 |
| 593 | zi3Mr0ufpy8 | 11:23 | 683 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#zi3Mr0ufpy8 |
| 594 | rpVcP4FjcHY | 14:47 | 887 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#rpVcP4FjcHY |
| 595 | cxFH9U1NTrM | 15:37 | 937 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#cxFH9U1NTrM |
| 596 | QzmNM40eeKs | 14:30 | 870 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#QzmNM40eeKs |
| 597 | mPMp75bphHA | 8:46 | 526 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#mPMp75bphHA |
| 598 | kRlZx6OfI3s | 14:26 | 866 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#kRlZx6OfI3s |
| 599 | 7pHBl-qmCDU | 5:36 | 336 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#7pHBl-qmCDU |
| 600 | 54pmqeqH8T0 | 8:48 | 528 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#54pmqeqH8T0 |
| 601 | oujkHzAH4_Q | 7:20 | 440 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#oujkHzAH4_Q |
| 602 | MjYpUkyz9Cw | 9:27 | 567 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#MjYpUkyz9Cw |
| 603 | SxmbQe44pWM | 3:04 | 184 | A: 0–5 min | no | docs/research/playlists/web3-blockchain.json#SxmbQe44pWM |
| 604 | LLJQOYMGYu4 | 10:03 | 603 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#LLJQOYMGYu4 |
| 605 | sbR2XkcvOiI | 6:14 | 374 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#sbR2XkcvOiI |
| 606 | H-131Tcj8DU | 7:49 | 469 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#H-131Tcj8DU |
| 607 | tvaZ2k80Ixs | 6:28 | 388 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#tvaZ2k80Ixs |
| 608 | vIJYy9jXQOs | 7:53 | 473 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#vIJYy9jXQOs |
| 609 | gfjqP7h8G0Q | 7:14 | 434 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#gfjqP7h8G0Q |
| 610 | k8dy0HvbTic | 20:14 | 1214 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#k8dy0HvbTic |
| 611 | A0pXrwPIDwM | 44:29 | 2669 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#A0pXrwPIDwM |
| 612 | FbrNou3fxwU | 1:26:52 | 5212 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#FbrNou3fxwU |
| 613 | lZ2ZVEyvj4c | 37:54 | 2274 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#lZ2ZVEyvj4c |
| 614 | DG3DN_Q3_nQ | 52:41 | 3161 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#DG3DN_Q3_nQ |
| 615 | EYUdJ8jrhr8 | 26:23 | 1583 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#EYUdJ8jrhr8 |
| 616 | JaYc_SufuUI | 39:02 | 2342 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#JaYc_SufuUI |
| 617 | z5y-WVZmjig | 54:20 | 3260 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#z5y-WVZmjig |
| 618 | Fbv_dv4i8lg | 23:44 | 1424 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#Fbv_dv4i8lg |
| 619 | VQ7DriFE-l4 | 1:49:08 | 6548 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#VQ7DriFE-l4 |
| 620 | yzbDGVva2Dc | 29:25 | 1765 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#yzbDGVva2Dc |
| 621 | mlmOcGi6hsc | 26:49 | 1609 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#mlmOcGi6hsc |
| 622 | lSzqM3i3kw4 | 44:00 | 2640 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#lSzqM3i3kw4 |
| 623 | QVINWzg9qC4 | 30:11 | 1811 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#QVINWzg9qC4 |
| 624 | dNLULKbj_OU | 54:39 | 3279 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#dNLULKbj_OU |
| 625 | O3Hc1_Io3b0 | 46:25 | 2785 | D: 30–60 min | no | docs/research/playlists/web3-blockchain.json#O3Hc1_Io3b0 |
| 626 | 9jZ95re5GuQ | 25:47 | 1547 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#9jZ95re5GuQ |
| 627 | OKA7WIelhIw | 1:30:13 | 5413 | E: 60 min+ | yes — ≥60 min | docs/research/playlists/web3-blockchain.json#OKA7WIelhIw |
| 628 | OVE-rkWq9BU | 22:57 | 1377 | C: 15–30 min | no | docs/research/playlists/web3-blockchain.json#OVE-rkWq9BU |
| 629 | KRHzF7JkHwg | 13:16 | 796 | B: 5–15 min | no | docs/research/playlists/web3-blockchain.json#KRHzF7JkHwg |
## Four evidentiary buckets

### Evidence (Seen)
- All 629 duration pairs copied verbatim (`SEEN`).

### Recovered Graph (Synthesised)
- Bucket thresholds 300/900/1800/3600 s are declared in `_build/generate.js` (`INFERRED`).

### Limitations
- A 21 h value is plausible for a full-course/livestream recording but its start/end is not verified here (`LIMITATION`).

### Unknowns
- Actual pacing, editing rhythm and topic timing inside each video: `UNKNOWN`; resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then open the video frame or transcript; no such capability is available in this sandbox.

## Strategic filter

- **ADOPT** — the 5–15 min and 0–5 min cohorts as default study units.
- **ADAPT** — marathon videos into chaptered prerequisites only after transcript verification.
- **AVOID** — treating the 180.8 h link-row sum as 180.8 h of unique material.

