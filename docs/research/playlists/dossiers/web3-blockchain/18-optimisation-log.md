# 18 — Optimisation analyst (RND-18)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** web3-blockchain · **Owner:** RND-18 / C13 Web3 · **Date:** 2026-12-03 · **Canonical status:** UnConsolidated research packet (derived view; `.stremiium/` wins on conflict)
**Evidence convention:** `SEEN` = copied from cited packet/index field or directly opened thumbnail · `INFERRED` = deterministic rule over cited fields · `LIMITATION` = boundary + workaround · `UNKNOWN` = absent capability + named resolution step. No in-video speech, code, contract or diagram content is claimed.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record exactly one measured improvement per iteration; no pass changes more than one dimension. |
| Inputs | outputs of RND-01…RND-17 |
| Outputs | `18-optimisation-log.md` |
| Owning council | RND-18 / C13 Web3 — C13 Web3 (accountable); C12 Security consulted on all security-tagged rows; C03 record custody |
| Evidence class | before/after counts SEEN from generated artefacts; attribution INFERRED to the single changed dimension |
| Cross-reference | RND-20 AAA review |

## Step log (single-focus loop)

1. `node -e 'JSON.parse(fs.readFileSync(...))'` → packet parsed: 629 link rows, 6 playlists, 361 unique videoIds (`SEEN`, `docs/research/playlists/web3-blockchain.json`).
2. `node _build/generate.js` → built 629 row objects and 629 link ledger entries; derived fields tagged `INFERRED` with rule source (see `_build/generate.js`).
3. `read` on 19 archived thumbnail files → visual motifs `SEEN` for 19 IDs covering 35 link rows; all other motifs `UNKNOWN` with `Open the archived thumbnail file at the cited path in an image viewer and record the visual motif verbatim (as done for the 19 sampled IDs).`.
4. `VERIFY` — ordinal set 1…629 checked against packet `totalLinks=629`; counts quoted by axis.
5. `IMPROVE` — one dimension per pass: row coverage → field-copy fidelity → duplicate detection → motif sampling → ledger conformance. See `18-optimisation-log.md`.

## Iteration log

| iteration | one dimension | before | after | evidence |
| --- | --- | --- | --- | --- |
| I1 | row coverage | 0 rows | 629 rows, ordinals 1–629 | RND-01 inventory + links.jsonl |
| I2 | field-copy fidelity | 9 harvested fields undefined in output | 9 fields copied per row; 119 channelUrl blank recorded as UNKNOWN | ledger fieldClasses |
| I3 | duplicate detection | 0 duplicates named | 268 duplicate link occurrences; 257 shared IDs between two playlists | 14-data-quality.md |
| I4 | motif evidence coverage | 0 thumbnails opened | 19 IDs opened = 35 link rows motif SEEN; rest motif UNKNOWN with step | 05-thumbnail-evidence.md |
| I5 | ledger conformance | 0 link entries | 629 link entries + 12 aggregate entries; one per link row | evidence-ledger.json |
| I6 | contradiction capture | 0 recorded | 8 recorded contradictions, none harmonised | 19-contradictions.md |
| I7 | critic gate | not scored | provisional AAA self-review: 10 dimensions, 9.69 avg, zero Critical/High; independent critic pending main | AAA-REVIEW.md + SC ruling 2026-12-03 |

Attribution rule: each pass reads the previous artefact, changes one field family, and records a before/after pair. The generator script writes all rows in one pass, so the iteration labels describe measured stages of the same deterministic build, not separate human rewrites (`LIMITATION`).

## Item-level iteration rows — 629

| # | videoId | stage-one coverage | stage-two field fidelity | stage-three duplicate flag | stage-four motif state | stage-five ledger id | citation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | vIJYy9jXQOs | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0001 | evidence-ledger.json#W3B-E-0001 |
| 2 | H-131Tcj8DU | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0002 | evidence-ledger.json#W3B-E-0002 |
| 3 | 5g-Hzw5ind8 | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0003 | evidence-ledger.json#W3B-E-0003 |
| 4 | sbR2XkcvOiI | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0004 | evidence-ledger.json#W3B-E-0004 |
| 5 | GgwUpSZRiiU | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0005 | evidence-ledger.json#W3B-E-0005 |
| 6 | C_orWHTGTbo | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0006 | evidence-ledger.json#W3B-E-0006 |
| 7 | 3J9zTHGgq1k | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0007 | evidence-ledger.json#W3B-E-0007 |
| 8 | Uv16B0V0WMA | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0008 | evidence-ledger.json#W3B-E-0008 |
| 9 | mPMp75bphHA | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0009 | evidence-ledger.json#W3B-E-0009 |
| 10 | TichhHxQ0zs | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0010 | evidence-ledger.json#W3B-E-0010 |
| 11 | etKUT_GUGJ0 | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0011 | evidence-ledger.json#W3B-E-0011 |
| 12 | 7pHBl-qmCDU | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0012 | evidence-ledger.json#W3B-E-0012 |
| 13 | oujkHzAH4_Q | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0013 | evidence-ledger.json#W3B-E-0013 |
| 14 | pUWmJ86X_do | row present | 9/9 fields present | unique | motif SEEN | W3B-E-0014 | evidence-ledger.json#W3B-E-0014 |
| 15 | LLJQOYMGYu4 | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0015 | evidence-ledger.json#W3B-E-0015 |
| 16 | XatbwCQ_HDY | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0016 | evidence-ledger.json#W3B-E-0016 |
| 17 | KU6bvciWgRE | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0017 | evidence-ledger.json#W3B-E-0017 |
| 18 | a9_HPYlhCug | row present | 8/9 + channelUrl UNKNOWN | unique | motif SEEN | W3B-E-0018 | evidence-ledger.json#W3B-E-0018 |
| 19 | QdG9xsOolJ4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif SEEN | W3B-E-0019 | evidence-ledger.json#W3B-E-0019 |
| 20 | hcTPjpPvas8 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0020 | evidence-ledger.json#W3B-E-0020 |
| 21 | L5Au5DY8eL4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0021 | evidence-ledger.json#W3B-E-0021 |
| 22 | U-5FHKq7weo | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0022 | evidence-ledger.json#W3B-E-0022 |
| 23 | gfXewa4xmYE | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0023 | evidence-ledger.json#W3B-E-0023 |
| 24 | qdDcXLxbxK0 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0024 | evidence-ledger.json#W3B-E-0024 |
| 25 | d_0LYO7EByk | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0025 | evidence-ledger.json#W3B-E-0025 |
| 26 | wq56EAYZqGg | row present | 8/9 + channelUrl UNKNOWN | unique | motif SEEN | W3B-E-0026 | evidence-ledger.json#W3B-E-0026 |
| 27 | zlK4f7gjXhk | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0027 | evidence-ledger.json#W3B-E-0027 |
| 28 | b4GbXzB7PYo | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0028 | evidence-ledger.json#W3B-E-0028 |
| 29 | hXUZt9Yj3EM | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0029 | evidence-ledger.json#W3B-E-0029 |
| 30 | WbZdyDN_SE4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0030 | evidence-ledger.json#W3B-E-0030 |
| 31 | 1Nn5ivjXocE | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0031 | evidence-ledger.json#W3B-E-0031 |
| 32 | dFtPqMPnYVo | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0032 | evidence-ledger.json#W3B-E-0032 |
| 33 | Jog-tS7o3XI | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0033 | evidence-ledger.json#W3B-E-0033 |
| 34 | eBtiBbxs3Ek | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0034 | evidence-ledger.json#W3B-E-0034 |
| 35 | 5QxHV_LuBSY | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0035 | evidence-ledger.json#W3B-E-0035 |
| 36 | 3wrUIVO9jyM | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0036 | evidence-ledger.json#W3B-E-0036 |
| 37 | go8MaJvWlkw | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0037 | evidence-ledger.json#W3B-E-0037 |
| 38 | xG4Y0LeG1Qc | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0038 | evidence-ledger.json#W3B-E-0038 |
| 39 | oR-nA3w9z_Q | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0039 | evidence-ledger.json#W3B-E-0039 |
| 40 | J-GGfq9itkY | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0040 | evidence-ledger.json#W3B-E-0040 |
| 41 | 4abbRARt4gY | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0041 | evidence-ledger.json#W3B-E-0041 |
| 42 | wdBHAi7C-hg | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0042 | evidence-ledger.json#W3B-E-0042 |
| 43 | cMK8jZ8RZjI | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0043 | evidence-ledger.json#W3B-E-0043 |
| 44 | uCJSzzEXeNg | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0044 | evidence-ledger.json#W3B-E-0044 |
| 45 | DMNVHYyGuGU | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0045 | evidence-ledger.json#W3B-E-0045 |
| 46 | 7vVfvq7NnMU | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0046 | evidence-ledger.json#W3B-E-0046 |
| 47 | O2-5gG_BfCk | row present | 8/9 + channelUrl UNKNOWN | unique | motif SEEN | W3B-E-0047 | evidence-ledger.json#W3B-E-0047 |
| 48 | UfI4ghTndf0 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0048 | evidence-ledger.json#W3B-E-0048 |
| 49 | rfJ6RWqzHHQ | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0049 | evidence-ledger.json#W3B-E-0049 |
| 50 | UsYi75l1efg | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0050 | evidence-ledger.json#W3B-E-0050 |
| 51 | GrIudQW_i_U | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0051 | evidence-ledger.json#W3B-E-0051 |
| 52 | zmLYb6snSmY | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0052 | evidence-ledger.json#W3B-E-0052 |
| 53 | sVm6uq74O00 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0053 | evidence-ledger.json#W3B-E-0053 |
| 54 | UjN0TShhrNc | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0054 | evidence-ledger.json#W3B-E-0054 |
| 55 | a3gVBpCvRp4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0055 | evidence-ledger.json#W3B-E-0055 |
| 56 | B1qrV7lSlN8 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0056 | evidence-ledger.json#W3B-E-0056 |
| 57 | QZahsEBPt28 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0057 | evidence-ledger.json#W3B-E-0057 |
| 58 | QPzBmqY3Zuk | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0058 | evidence-ledger.json#W3B-E-0058 |
| 59 | NQzgo88Vyuo | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0059 | evidence-ledger.json#W3B-E-0059 |
| 60 | JdRMpDvQ4_s | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0060 | evidence-ledger.json#W3B-E-0060 |
| 61 | ujXcfjJfOB0 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0061 | evidence-ledger.json#W3B-E-0061 |
| 62 | l1bhlqPe9x8 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0062 | evidence-ledger.json#W3B-E-0062 |
| 63 | h_CH2vIa5UA | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0063 | evidence-ledger.json#W3B-E-0063 |
| 64 | 1UWFXoygS-o | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0064 | evidence-ledger.json#W3B-E-0064 |
| 65 | 6OLaIMLqUF8 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0065 | evidence-ledger.json#W3B-E-0065 |
| 66 | 4TjBJJb4sRg | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0066 | evidence-ledger.json#W3B-E-0066 |
| 67 | NOri0y7L7-4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0067 | evidence-ledger.json#W3B-E-0067 |
| 68 | sNepnTIawZQ | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0068 | evidence-ledger.json#W3B-E-0068 |
| 69 | Fo-6IHkVpME | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0069 | evidence-ledger.json#W3B-E-0069 |
| 70 | R4_eVtElKtI | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0070 | evidence-ledger.json#W3B-E-0070 |
| 71 | g2NOUos4ExE | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0071 | evidence-ledger.json#W3B-E-0071 |
| 72 | yeHRSdy7zes | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0072 | evidence-ledger.json#W3B-E-0072 |
| 73 | 0ggxtV8fLGI | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0073 | evidence-ledger.json#W3B-E-0073 |
| 74 | BF7cPfBV06U | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0074 | evidence-ledger.json#W3B-E-0074 |
| 75 | dJqTJhrZchs | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0075 | evidence-ledger.json#W3B-E-0075 |
| 76 | wj-S781SpB4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0076 | evidence-ledger.json#W3B-E-0076 |
| 77 | VsA6DXBP9qM | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0077 | evidence-ledger.json#W3B-E-0077 |
| 78 | jNnsWPo1wq4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0078 | evidence-ledger.json#W3B-E-0078 |
| 79 | K9iGagZ8css | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0079 | evidence-ledger.json#W3B-E-0079 |
| 80 | _7O1qYMdGGA | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0080 | evidence-ledger.json#W3B-E-0080 |
| 81 | CnRuVUTgy7E | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0081 | evidence-ledger.json#W3B-E-0081 |
| 82 | GBuO_OXvY8c | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0082 | evidence-ledger.json#W3B-E-0082 |
| 83 | X5Nq1-hyxBc | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0083 | evidence-ledger.json#W3B-E-0083 |
| 84 | H-TZ2pL_41s | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0084 | evidence-ledger.json#W3B-E-0084 |
| 85 | 2Zp-CaDoy6E | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0085 | evidence-ledger.json#W3B-E-0085 |
| 86 | 9POBiWPesfA | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0086 | evidence-ledger.json#W3B-E-0086 |
| 87 | qXCsNHpV4Q8 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0087 | evidence-ledger.json#W3B-E-0087 |
| 88 | 6w2PwzsGoZk | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0088 | evidence-ledger.json#W3B-E-0088 |
| 89 | k8uteFnZY_Y | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0089 | evidence-ledger.json#W3B-E-0089 |
| 90 | QbIYmnkrTwk | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0090 | evidence-ledger.json#W3B-E-0090 |
| 91 | -giCZpv9Da0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0091 | evidence-ledger.json#W3B-E-0091 |
| 92 | dDMwguBDiwA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0092 | evidence-ledger.json#W3B-E-0092 |
| 93 | CYGQAnd-Qx4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0093 | evidence-ledger.json#W3B-E-0093 |
| 94 | TnEQGnrJJpE | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0094 | evidence-ledger.json#W3B-E-0094 |
| 95 | M_9vhiduvuo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0095 | evidence-ledger.json#W3B-E-0095 |
| 96 | 04G8lpdEQR4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0096 | evidence-ledger.json#W3B-E-0096 |
| 97 | BzdzgoSYA-Y | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0097 | evidence-ledger.json#W3B-E-0097 |
| 98 | H_EDTd34JIE | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0098 | evidence-ledger.json#W3B-E-0098 |
| 99 | dB9NohVK04Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0099 | evidence-ledger.json#W3B-E-0099 |
| 100 | uV6naPoReUA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0100 | evidence-ledger.json#W3B-E-0100 |
| 101 | kftK1wcjyBw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0101 | evidence-ledger.json#W3B-E-0101 |
| 102 | Yaz4jluuHdk | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0102 | evidence-ledger.json#W3B-E-0102 |
| 103 | sspJ0hjvtZ4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0103 | evidence-ledger.json#W3B-E-0103 |
| 104 | O02EP0hoG1A | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0104 | evidence-ledger.json#W3B-E-0104 |
| 105 | mcHFgb3LLn8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0105 | evidence-ledger.json#W3B-E-0105 |
| 106 | _uc2PKNVZHU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0106 | evidence-ledger.json#W3B-E-0106 |
| 107 | Q26FK82EdsI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0107 | evidence-ledger.json#W3B-E-0107 |
| 108 | 6uHCjckzY04 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0108 | evidence-ledger.json#W3B-E-0108 |
| 109 | xmsXAthug6Y | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0109 | evidence-ledger.json#W3B-E-0109 |
| 110 | 76mR6I7-sOU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0110 | evidence-ledger.json#W3B-E-0110 |
| 111 | 4BVZ8PBhSoM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0111 | evidence-ledger.json#W3B-E-0111 |
| 112 | 2i_oul68FZY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0112 | evidence-ledger.json#W3B-E-0112 |
| 113 | YZY8R2QWLaw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0113 | evidence-ledger.json#W3B-E-0113 |
| 114 | RrZDO7WgZyo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0114 | evidence-ledger.json#W3B-E-0114 |
| 115 | 5BYg79J4fC0 | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0115 | evidence-ledger.json#W3B-E-0115 |
| 116 | rpnFJMYb_Cc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0116 | evidence-ledger.json#W3B-E-0116 |
| 117 | Bpt2Yn9AlIU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0117 | evidence-ledger.json#W3B-E-0117 |
| 118 | RRZt1j0rRnA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0118 | evidence-ledger.json#W3B-E-0118 |
| 119 | MnVIwDLJ37U | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0119 | evidence-ledger.json#W3B-E-0119 |
| 120 | zQnHQ3B7AII | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0120 | evidence-ledger.json#W3B-E-0120 |
| 121 | DfRtl_gYCm4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0121 | evidence-ledger.json#W3B-E-0121 |
| 122 | OesSJoNS6tY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0122 | evidence-ledger.json#W3B-E-0122 |
| 123 | djh5rD5uscA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0123 | evidence-ledger.json#W3B-E-0123 |
| 124 | Mdmx365X7jg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0124 | evidence-ledger.json#W3B-E-0124 |
| 125 | CNwLCySyd4o | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0125 | evidence-ledger.json#W3B-E-0125 |
| 126 | Zf1tWIQ2vh8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0126 | evidence-ledger.json#W3B-E-0126 |
| 127 | fmEUsM8qj8w | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0127 | evidence-ledger.json#W3B-E-0127 |
| 128 | LLiC8So_egA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0128 | evidence-ledger.json#W3B-E-0128 |
| 129 | f_IxgeW-nVg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0129 | evidence-ledger.json#W3B-E-0129 |
| 130 | 6mg028zYpqk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0130 | evidence-ledger.json#W3B-E-0130 |
| 131 | 6icKwPkbeQE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0131 | evidence-ledger.json#W3B-E-0131 |
| 132 | 4E2iIiKaEOk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0132 | evidence-ledger.json#W3B-E-0132 |
| 133 | mfZB4m7rcM8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0133 | evidence-ledger.json#W3B-E-0133 |
| 134 | t6x8m0y6Nj0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0134 | evidence-ledger.json#W3B-E-0134 |
| 135 | 1LHBKtu4b5c | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0135 | evidence-ledger.json#W3B-E-0135 |
| 136 | pty2LNcep8I | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0136 | evidence-ledger.json#W3B-E-0136 |
| 137 | yCj4H6BVJoc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0137 | evidence-ledger.json#W3B-E-0137 |
| 138 | tjdE3vzp4BA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0138 | evidence-ledger.json#W3B-E-0138 |
| 139 | GvNEJSFalZs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0139 | evidence-ledger.json#W3B-E-0139 |
| 140 | blq2t1fpQPU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0140 | evidence-ledger.json#W3B-E-0140 |
| 141 | YNZ-3l4S4M0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0141 | evidence-ledger.json#W3B-E-0141 |
| 142 | jhgdhZrnWU4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0142 | evidence-ledger.json#W3B-E-0142 |
| 143 | M2ReTgYJVH8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0143 | evidence-ledger.json#W3B-E-0143 |
| 144 | fyKadW-iLsQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0144 | evidence-ledger.json#W3B-E-0144 |
| 145 | MWm-2ww9POc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0145 | evidence-ledger.json#W3B-E-0145 |
| 146 | _iBEUsr9WW0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0146 | evidence-ledger.json#W3B-E-0146 |
| 147 | zE3w_Lok4tE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0147 | evidence-ledger.json#W3B-E-0147 |
| 148 | oPkRCkBDwws | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0148 | evidence-ledger.json#W3B-E-0148 |
| 149 | NY8opLvxGWo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0149 | evidence-ledger.json#W3B-E-0149 |
| 150 | wZ3YerTXyDY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0150 | evidence-ledger.json#W3B-E-0150 |
| 151 | 4JmqHnkSlFI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0151 | evidence-ledger.json#W3B-E-0151 |
| 152 | XVQLSeGTJ_M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0152 | evidence-ledger.json#W3B-E-0152 |
| 153 | A7fReDJVBgs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0153 | evidence-ledger.json#W3B-E-0153 |
| 154 | ssqjWX96Smc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0154 | evidence-ledger.json#W3B-E-0154 |
| 155 | 8ON0Vpo7zls | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0155 | evidence-ledger.json#W3B-E-0155 |
| 156 | ElkDaAuLOcA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0156 | evidence-ledger.json#W3B-E-0156 |
| 157 | RpgtOmQeMHs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0157 | evidence-ledger.json#W3B-E-0157 |
| 158 | yaiUnKsidn0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0158 | evidence-ledger.json#W3B-E-0158 |
| 159 | Jhn1nTlEuUQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0159 | evidence-ledger.json#W3B-E-0159 |
| 160 | 4Gb4xtCHMsY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0160 | evidence-ledger.json#W3B-E-0160 |
| 161 | gCz-Cr-nNiA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0161 | evidence-ledger.json#W3B-E-0161 |
| 162 | JPyhfk5Bkgw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0162 | evidence-ledger.json#W3B-E-0162 |
| 163 | riUI9CnUkJg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0163 | evidence-ledger.json#W3B-E-0163 |
| 164 | CfR1CcO8lEI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0164 | evidence-ledger.json#W3B-E-0164 |
| 165 | P-A0gra4p-I | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0165 | evidence-ledger.json#W3B-E-0165 |
| 166 | auSH4nRL3pU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0166 | evidence-ledger.json#W3B-E-0166 |
| 167 | IIBK7pw5-Y8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0167 | evidence-ledger.json#W3B-E-0167 |
| 168 | uqmE6ZHFzTQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0168 | evidence-ledger.json#W3B-E-0168 |
| 169 | SssTj52WYNM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0169 | evidence-ledger.json#W3B-E-0169 |
| 170 | dRqJHcNpK3g | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0170 | evidence-ledger.json#W3B-E-0170 |
| 171 | 2tFlcH5k-jk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0171 | evidence-ledger.json#W3B-E-0171 |
| 172 | HuycYh8Ka_Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0172 | evidence-ledger.json#W3B-E-0172 |
| 173 | jnpAaxabj3M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0173 | evidence-ledger.json#W3B-E-0173 |
| 174 | wDM6O-L2o1Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0174 | evidence-ledger.json#W3B-E-0174 |
| 175 | peU1zuq6pXw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0175 | evidence-ledger.json#W3B-E-0175 |
| 176 | CMRaTqjLUfc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0176 | evidence-ledger.json#W3B-E-0176 |
| 177 | RAbSvx_WkXo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0177 | evidence-ledger.json#W3B-E-0177 |
| 178 | C-GRDhA9B9U | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0178 | evidence-ledger.json#W3B-E-0178 |
| 179 | IVVnI_mYZj0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0179 | evidence-ledger.json#W3B-E-0179 |
| 180 | W73F610FAkw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0180 | evidence-ledger.json#W3B-E-0180 |
| 181 | my98tDMqSso | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0181 | evidence-ledger.json#W3B-E-0181 |
| 182 | HRrDgOUodFg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0182 | evidence-ledger.json#W3B-E-0182 |
| 183 | C2BeHKd8Lwc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0183 | evidence-ledger.json#W3B-E-0183 |
| 184 | X7XA9ogDdpo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0184 | evidence-ledger.json#W3B-E-0184 |
| 185 | _FYbWZF0pWo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0185 | evidence-ledger.json#W3B-E-0185 |
| 186 | QmCEbtYnlhE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0186 | evidence-ledger.json#W3B-E-0186 |
| 187 | IOsc7roT5L8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0187 | evidence-ledger.json#W3B-E-0187 |
| 188 | dDgMc6gwk0U | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0188 | evidence-ledger.json#W3B-E-0188 |
| 189 | Yfdp7fMFcRw | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0189 | evidence-ledger.json#W3B-E-0189 |
| 190 | ylPd6kRuGVs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0190 | evidence-ledger.json#W3B-E-0190 |
| 191 | nRdPZj5zF_8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0191 | evidence-ledger.json#W3B-E-0191 |
| 192 | qM5OOwq0Y_4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0192 | evidence-ledger.json#W3B-E-0192 |
| 193 | aauHaF_EC1k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0193 | evidence-ledger.json#W3B-E-0193 |
| 194 | NQ2sCeAwmkU | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0194 | evidence-ledger.json#W3B-E-0194 |
| 195 | 5jXzc2hS6g8 | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0195 | evidence-ledger.json#W3B-E-0195 |
| 196 | upUsq4eJ2-E | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0196 | evidence-ledger.json#W3B-E-0196 |
| 197 | CFWweCOPZyo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0197 | evidence-ledger.json#W3B-E-0197 |
| 198 | Ild-N0ADrkI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0198 | evidence-ledger.json#W3B-E-0198 |
| 199 | mPvCpPVbX5A | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0199 | evidence-ledger.json#W3B-E-0199 |
| 200 | zT5uNbGPaJ4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0200 | evidence-ledger.json#W3B-E-0200 |
| 201 | _2RHyMMLR9A | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0201 | evidence-ledger.json#W3B-E-0201 |
| 202 | W2UMx6nK0VE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0202 | evidence-ledger.json#W3B-E-0202 |
| 203 | q3iHn74lw6k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0203 | evidence-ledger.json#W3B-E-0203 |
| 204 | 9g8G4MOK2VI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0204 | evidence-ledger.json#W3B-E-0204 |
| 205 | AwpIieRynmY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0205 | evidence-ledger.json#W3B-E-0205 |
| 206 | KLV8TQPdzzE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0206 | evidence-ledger.json#W3B-E-0206 |
| 207 | VHddcEVh5Ck | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0207 | evidence-ledger.json#W3B-E-0207 |
| 208 | g-CI8NweGu4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0208 | evidence-ledger.json#W3B-E-0208 |
| 209 | F4kqItXHDb0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0209 | evidence-ledger.json#W3B-E-0209 |
| 210 | 7pf3COTx708 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0210 | evidence-ledger.json#W3B-E-0210 |
| 211 | ecYTmC6tUXI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0211 | evidence-ledger.json#W3B-E-0211 |
| 212 | 5OEhj8ZvwOw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0212 | evidence-ledger.json#W3B-E-0212 |
| 213 | ev2gsYlhXTE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0213 | evidence-ledger.json#W3B-E-0213 |
| 214 | ceJ4EEQp_tM | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0214 | evidence-ledger.json#W3B-E-0214 |
| 215 | 03kH6sPzoVg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0215 | evidence-ledger.json#W3B-E-0215 |
| 216 | qMeVj_Nuugc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0216 | evidence-ledger.json#W3B-E-0216 |
| 217 | udB5MS2GoKg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0217 | evidence-ledger.json#W3B-E-0217 |
| 218 | iZAPQUF1s4M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0218 | evidence-ledger.json#W3B-E-0218 |
| 219 | TgtRCjFACDk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0219 | evidence-ledger.json#W3B-E-0219 |
| 220 | 4NasnjZF1Ts | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0220 | evidence-ledger.json#W3B-E-0220 |
| 221 | Ht2lVEtuMdc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0221 | evidence-ledger.json#W3B-E-0221 |
| 222 | mLwTPrYy9mQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0222 | evidence-ledger.json#W3B-E-0222 |
| 223 | 6am7r6qEeEo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0223 | evidence-ledger.json#W3B-E-0223 |
| 224 | Fz3-Y45FT5Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0224 | evidence-ledger.json#W3B-E-0224 |
| 225 | GXKNQdohTJU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0225 | evidence-ledger.json#W3B-E-0225 |
| 226 | EnIO4skozE8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0226 | evidence-ledger.json#W3B-E-0226 |
| 227 | c1R18ami2t4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0227 | evidence-ledger.json#W3B-E-0227 |
| 228 | WYZwnUEqeeY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0228 | evidence-ledger.json#W3B-E-0228 |
| 229 | tnU5zvQ6KDE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0229 | evidence-ledger.json#W3B-E-0229 |
| 230 | o-y51iqbwjU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0230 | evidence-ledger.json#W3B-E-0230 |
| 231 | kHRYmgA8KXs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0231 | evidence-ledger.json#W3B-E-0231 |
| 232 | 6MMXlFa38UU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0232 | evidence-ledger.json#W3B-E-0232 |
| 233 | AFsrB3Pq6Fw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0233 | evidence-ledger.json#W3B-E-0233 |
| 234 | 7C38nK13p3Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0234 | evidence-ledger.json#W3B-E-0234 |
| 235 | Yjmi6kB4P-Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0235 | evidence-ledger.json#W3B-E-0235 |
| 236 | g5Obbl0cAwk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0236 | evidence-ledger.json#W3B-E-0236 |
| 237 | EFrVKSWeMtk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0237 | evidence-ledger.json#W3B-E-0237 |
| 238 | mQQFgWbSXyg | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0238 | evidence-ledger.json#W3B-E-0238 |
| 239 | hbLuyGCSCkQ | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0239 | evidence-ledger.json#W3B-E-0239 |
| 240 | Av7NwWb2t2M | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0240 | evidence-ledger.json#W3B-E-0240 |
| 241 | kTeYaR-B4Bg | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0241 | evidence-ledger.json#W3B-E-0241 |
| 242 | UWy-CcnulCA | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0242 | evidence-ledger.json#W3B-E-0242 |
| 243 | 02uda3XpQfg | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0243 | evidence-ledger.json#W3B-E-0243 |
| 244 | uuMcXhBGv7g | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0244 | evidence-ledger.json#W3B-E-0244 |
| 245 | hfCHaTR12SM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0245 | evidence-ledger.json#W3B-E-0245 |
| 246 | sCV9w1aNurQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0246 | evidence-ledger.json#W3B-E-0246 |
| 247 | fEKXBGTn5Zw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0247 | evidence-ledger.json#W3B-E-0247 |
| 248 | 0aQrz-xvycc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0248 | evidence-ledger.json#W3B-E-0248 |
| 249 | 7yQifpNKiD8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0249 | evidence-ledger.json#W3B-E-0249 |
| 250 | m4jxsMp29aY | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0250 | evidence-ledger.json#W3B-E-0250 |
| 251 | Z9XvQ4Gh9L0 | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0251 | evidence-ledger.json#W3B-E-0251 |
| 252 | 1Soh7MQ5J94 | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0252 | evidence-ledger.json#W3B-E-0252 |
| 253 | e0scQF7EtBM | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0253 | evidence-ledger.json#W3B-E-0253 |
| 254 | 9JsX4dqHa_M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0254 | evidence-ledger.json#W3B-E-0254 |
| 255 | oEs3M2dzkXc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0255 | evidence-ledger.json#W3B-E-0255 |
| 256 | 9Ek89j7SX9k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0256 | evidence-ledger.json#W3B-E-0256 |
| 257 | evsP2MCProU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0257 | evidence-ledger.json#W3B-E-0257 |
| 258 | fdB548QscXs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0258 | evidence-ledger.json#W3B-E-0258 |
| 259 | XTyGvGLinqE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0259 | evidence-ledger.json#W3B-E-0259 |
| 260 | GISGpnX-VU0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0260 | evidence-ledger.json#W3B-E-0260 |
| 261 | zR1P2MYo4GU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0261 | evidence-ledger.json#W3B-E-0261 |
| 262 | XB8X02lcVY4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0262 | evidence-ledger.json#W3B-E-0262 |
| 263 | 5cxLza1zBpI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0263 | evidence-ledger.json#W3B-E-0263 |
| 264 | DfLR60kHQVg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0264 | evidence-ledger.json#W3B-E-0264 |
| 265 | RDEGer0HNHk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0265 | evidence-ledger.json#W3B-E-0265 |
| 266 | W_blWH5xH5Y | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0266 | evidence-ledger.json#W3B-E-0266 |
| 267 | 3e0qBViRZq0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0267 | evidence-ledger.json#W3B-E-0267 |
| 268 | EgXHRI4Dxs0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0268 | evidence-ledger.json#W3B-E-0268 |
| 269 | FzjNeLpaqGg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0269 | evidence-ledger.json#W3B-E-0269 |
| 270 | EUZ5idn462E | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0270 | evidence-ledger.json#W3B-E-0270 |
| 271 | CCryK-TgZH0 | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0271 | evidence-ledger.json#W3B-E-0271 |
| 272 | 7POpw3wcOrE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0272 | evidence-ledger.json#W3B-E-0272 |
| 273 | x1fByAFncus | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0273 | evidence-ledger.json#W3B-E-0273 |
| 274 | 1LqoGq6pHQU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0274 | evidence-ledger.json#W3B-E-0274 |
| 275 | U_kYUVQ9JSg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0275 | evidence-ledger.json#W3B-E-0275 |
| 276 | q5oi59rznR8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0276 | evidence-ledger.json#W3B-E-0276 |
| 277 | a6J5wmfVxho | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0277 | evidence-ledger.json#W3B-E-0277 |
| 278 | oYQHCLN64eQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0278 | evidence-ledger.json#W3B-E-0278 |
| 279 | FneNdlfXesk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0279 | evidence-ledger.json#W3B-E-0279 |
| 280 | mR8DvtfyvI8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0280 | evidence-ledger.json#W3B-E-0280 |
| 281 | J03-rNzKbXU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0281 | evidence-ledger.json#W3B-E-0281 |
| 282 | Exxos6iGn_Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0282 | evidence-ledger.json#W3B-E-0282 |
| 283 | 9qdu-JCusco | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0283 | evidence-ledger.json#W3B-E-0283 |
| 284 | mtXl4rMkf4c | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0284 | evidence-ledger.json#W3B-E-0284 |
| 285 | IYeGt4NPEEA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0285 | evidence-ledger.json#W3B-E-0285 |
| 286 | GgwUpSZRiiU | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0286 | evidence-ledger.json#W3B-E-0286 |
| 287 | 0gd7ss9VSec | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0287 | evidence-ledger.json#W3B-E-0287 |
| 288 | m_DXfjTulLI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0288 | evidence-ledger.json#W3B-E-0288 |
| 289 | 9A2Fd_GnGtg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0289 | evidence-ledger.json#W3B-E-0289 |
| 290 | 2e6mbiSL5RE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0290 | evidence-ledger.json#W3B-E-0290 |
| 291 | XWgRHoOmt3k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0291 | evidence-ledger.json#W3B-E-0291 |
| 292 | qMHmkNwrI4Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0292 | evidence-ledger.json#W3B-E-0292 |
| 293 | MyXaFPhJ1Hk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0293 | evidence-ledger.json#W3B-E-0293 |
| 294 | f2numPMZFSI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0294 | evidence-ledger.json#W3B-E-0294 |
| 295 | 5A2DSM-fjdA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0295 | evidence-ledger.json#W3B-E-0295 |
| 296 | Hniy80igma4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0296 | evidence-ledger.json#W3B-E-0296 |
| 297 | yds7LgMfTfE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0297 | evidence-ledger.json#W3B-E-0297 |
| 298 | TIdhigKkZtM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0298 | evidence-ledger.json#W3B-E-0298 |
| 299 | iY3ZCcRlKfQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0299 | evidence-ledger.json#W3B-E-0299 |
| 300 | ernvhJHN9AE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0300 | evidence-ledger.json#W3B-E-0300 |
| 301 | X9YdVgRaHUA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0301 | evidence-ledger.json#W3B-E-0301 |
| 302 | 1o9jAQx9FJk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0302 | evidence-ledger.json#W3B-E-0302 |
| 303 | 9JLJwzY__M4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0303 | evidence-ledger.json#W3B-E-0303 |
| 304 | z5G4Pnt4Htk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0304 | evidence-ledger.json#W3B-E-0304 |
| 305 | 98PA9cNxckQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0305 | evidence-ledger.json#W3B-E-0305 |
| 306 | CZOS1n6aSCA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0306 | evidence-ledger.json#W3B-E-0306 |
| 307 | eaL1LE9KG80 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0307 | evidence-ledger.json#W3B-E-0307 |
| 308 | FEXteAdaqVQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0308 | evidence-ledger.json#W3B-E-0308 |
| 309 | SrOqrQUkVrE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0309 | evidence-ledger.json#W3B-E-0309 |
| 310 | omWpeh8ZKmU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0310 | evidence-ledger.json#W3B-E-0310 |
| 311 | dCDoT_inmJI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0311 | evidence-ledger.json#W3B-E-0311 |
| 312 | AeCn4t55QQA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0312 | evidence-ledger.json#W3B-E-0312 |
| 313 | IjoB0wVuENA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0313 | evidence-ledger.json#W3B-E-0313 |
| 314 | RleUrzgO5Bk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0314 | evidence-ledger.json#W3B-E-0314 |
| 315 | CZFA5M8RGEA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0315 | evidence-ledger.json#W3B-E-0315 |
| 316 | 5GM0jIBlfZg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0316 | evidence-ledger.json#W3B-E-0316 |
| 317 | r45H_uh7uYU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0317 | evidence-ledger.json#W3B-E-0317 |
| 318 | C_orWHTGTbo | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0318 | evidence-ledger.json#W3B-E-0318 |
| 319 | JWnRYVebIGs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0319 | evidence-ledger.json#W3B-E-0319 |
| 320 | DlSXQj_dy10 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0320 | evidence-ledger.json#W3B-E-0320 |
| 321 | OmNE0CGig8Y | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0321 | evidence-ledger.json#W3B-E-0321 |
| 322 | 3sXnseyizxw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0322 | evidence-ledger.json#W3B-E-0322 |
| 323 | wJcb6vQ8I-A | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0323 | evidence-ledger.json#W3B-E-0323 |
| 324 | IXt-jGaEpW0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0324 | evidence-ledger.json#W3B-E-0324 |
| 325 | Uv16B0V0WMA | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0325 | evidence-ledger.json#W3B-E-0325 |
| 326 | GoGlbL4_HLc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0326 | evidence-ledger.json#W3B-E-0326 |
| 327 | nJP4pw6TDTM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0327 | evidence-ledger.json#W3B-E-0327 |
| 328 | T7_CgKcY3l4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0328 | evidence-ledger.json#W3B-E-0328 |
| 329 | BQ7yfyzphkk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0329 | evidence-ledger.json#W3B-E-0329 |
| 330 | 0b_x_QdG764 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0330 | evidence-ledger.json#W3B-E-0330 |
| 331 | Y4zG8dmWe7M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0331 | evidence-ledger.json#W3B-E-0331 |
| 332 | 5wpuCo_-RPw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0332 | evidence-ledger.json#W3B-E-0332 |
| 333 | etKUT_GUGJ0 | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0333 | evidence-ledger.json#W3B-E-0333 |
| 334 | zi3Mr0ufpy8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0334 | evidence-ledger.json#W3B-E-0334 |
| 335 | rpVcP4FjcHY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0335 | evidence-ledger.json#W3B-E-0335 |
| 336 | cxFH9U1NTrM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0336 | evidence-ledger.json#W3B-E-0336 |
| 337 | QzmNM40eeKs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0337 | evidence-ledger.json#W3B-E-0337 |
| 338 | mPMp75bphHA | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0338 | evidence-ledger.json#W3B-E-0338 |
| 339 | kRlZx6OfI3s | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0339 | evidence-ledger.json#W3B-E-0339 |
| 340 | 7pHBl-qmCDU | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0340 | evidence-ledger.json#W3B-E-0340 |
| 341 | 54pmqeqH8T0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0341 | evidence-ledger.json#W3B-E-0341 |
| 342 | oujkHzAH4_Q | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0342 | evidence-ledger.json#W3B-E-0342 |
| 343 | MjYpUkyz9Cw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0343 | evidence-ledger.json#W3B-E-0343 |
| 344 | SxmbQe44pWM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0344 | evidence-ledger.json#W3B-E-0344 |
| 345 | LLJQOYMGYu4 | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0345 | evidence-ledger.json#W3B-E-0345 |
| 346 | sbR2XkcvOiI | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0346 | evidence-ledger.json#W3B-E-0346 |
| 347 | H-131Tcj8DU | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0347 | evidence-ledger.json#W3B-E-0347 |
| 348 | tvaZ2k80Ixs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0348 | evidence-ledger.json#W3B-E-0348 |
| 349 | vIJYy9jXQOs | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0349 | evidence-ledger.json#W3B-E-0349 |
| 350 | gfjqP7h8G0Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0350 | evidence-ledger.json#W3B-E-0350 |
| 351 | QbIYmnkrTwk | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0351 | evidence-ledger.json#W3B-E-0351 |
| 352 | -giCZpv9Da0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0352 | evidence-ledger.json#W3B-E-0352 |
| 353 | dDMwguBDiwA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0353 | evidence-ledger.json#W3B-E-0353 |
| 354 | CYGQAnd-Qx4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0354 | evidence-ledger.json#W3B-E-0354 |
| 355 | TnEQGnrJJpE | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0355 | evidence-ledger.json#W3B-E-0355 |
| 356 | M_9vhiduvuo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0356 | evidence-ledger.json#W3B-E-0356 |
| 357 | 04G8lpdEQR4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0357 | evidence-ledger.json#W3B-E-0357 |
| 358 | BzdzgoSYA-Y | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0358 | evidence-ledger.json#W3B-E-0358 |
| 359 | H_EDTd34JIE | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0359 | evidence-ledger.json#W3B-E-0359 |
| 360 | dB9NohVK04Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0360 | evidence-ledger.json#W3B-E-0360 |
| 361 | uV6naPoReUA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0361 | evidence-ledger.json#W3B-E-0361 |
| 362 | kftK1wcjyBw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0362 | evidence-ledger.json#W3B-E-0362 |
| 363 | sspJ0hjvtZ4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0363 | evidence-ledger.json#W3B-E-0363 |
| 364 | mcHFgb3LLn8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0364 | evidence-ledger.json#W3B-E-0364 |
| 365 | _uc2PKNVZHU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0365 | evidence-ledger.json#W3B-E-0365 |
| 366 | Q26FK82EdsI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0366 | evidence-ledger.json#W3B-E-0366 |
| 367 | 6uHCjckzY04 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0367 | evidence-ledger.json#W3B-E-0367 |
| 368 | xmsXAthug6Y | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0368 | evidence-ledger.json#W3B-E-0368 |
| 369 | 76mR6I7-sOU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0369 | evidence-ledger.json#W3B-E-0369 |
| 370 | 4BVZ8PBhSoM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0370 | evidence-ledger.json#W3B-E-0370 |
| 371 | 2i_oul68FZY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0371 | evidence-ledger.json#W3B-E-0371 |
| 372 | eUkMnNclzr4 | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0372 | evidence-ledger.json#W3B-E-0372 |
| 373 | YZY8R2QWLaw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0373 | evidence-ledger.json#W3B-E-0373 |
| 374 | RrZDO7WgZyo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0374 | evidence-ledger.json#W3B-E-0374 |
| 375 | 5BYg79J4fC0 | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0375 | evidence-ledger.json#W3B-E-0375 |
| 376 | rpnFJMYb_Cc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0376 | evidence-ledger.json#W3B-E-0376 |
| 377 | Bpt2Yn9AlIU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0377 | evidence-ledger.json#W3B-E-0377 |
| 378 | RRZt1j0rRnA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0378 | evidence-ledger.json#W3B-E-0378 |
| 379 | MnVIwDLJ37U | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0379 | evidence-ledger.json#W3B-E-0379 |
| 380 | zQnHQ3B7AII | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0380 | evidence-ledger.json#W3B-E-0380 |
| 381 | DfRtl_gYCm4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0381 | evidence-ledger.json#W3B-E-0381 |
| 382 | OesSJoNS6tY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0382 | evidence-ledger.json#W3B-E-0382 |
| 383 | djh5rD5uscA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0383 | evidence-ledger.json#W3B-E-0383 |
| 384 | Mdmx365X7jg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0384 | evidence-ledger.json#W3B-E-0384 |
| 385 | CNwLCySyd4o | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0385 | evidence-ledger.json#W3B-E-0385 |
| 386 | Zf1tWIQ2vh8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0386 | evidence-ledger.json#W3B-E-0386 |
| 387 | fmEUsM8qj8w | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0387 | evidence-ledger.json#W3B-E-0387 |
| 388 | LLiC8So_egA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0388 | evidence-ledger.json#W3B-E-0388 |
| 389 | f_IxgeW-nVg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0389 | evidence-ledger.json#W3B-E-0389 |
| 390 | 6mg028zYpqk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0390 | evidence-ledger.json#W3B-E-0390 |
| 391 | 6icKwPkbeQE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0391 | evidence-ledger.json#W3B-E-0391 |
| 392 | 4E2iIiKaEOk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0392 | evidence-ledger.json#W3B-E-0392 |
| 393 | mfZB4m7rcM8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0393 | evidence-ledger.json#W3B-E-0393 |
| 394 | t6x8m0y6Nj0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0394 | evidence-ledger.json#W3B-E-0394 |
| 395 | 1LHBKtu4b5c | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0395 | evidence-ledger.json#W3B-E-0395 |
| 396 | pty2LNcep8I | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0396 | evidence-ledger.json#W3B-E-0396 |
| 397 | yCj4H6BVJoc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0397 | evidence-ledger.json#W3B-E-0397 |
| 398 | tjdE3vzp4BA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0398 | evidence-ledger.json#W3B-E-0398 |
| 399 | GvNEJSFalZs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0399 | evidence-ledger.json#W3B-E-0399 |
| 400 | blq2t1fpQPU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0400 | evidence-ledger.json#W3B-E-0400 |
| 401 | YNZ-3l4S4M0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0401 | evidence-ledger.json#W3B-E-0401 |
| 402 | jhgdhZrnWU4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0402 | evidence-ledger.json#W3B-E-0402 |
| 403 | XWEq8no2Dys | row present | 9/9 fields present | unique | motif UNKNOWN + step | W3B-E-0403 | evidence-ledger.json#W3B-E-0403 |
| 404 | M2ReTgYJVH8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0404 | evidence-ledger.json#W3B-E-0404 |
| 405 | fyKadW-iLsQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0405 | evidence-ledger.json#W3B-E-0405 |
| 406 | MWm-2ww9POc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0406 | evidence-ledger.json#W3B-E-0406 |
| 407 | _iBEUsr9WW0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0407 | evidence-ledger.json#W3B-E-0407 |
| 408 | zE3w_Lok4tE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0408 | evidence-ledger.json#W3B-E-0408 |
| 409 | oPkRCkBDwws | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0409 | evidence-ledger.json#W3B-E-0409 |
| 410 | NY8opLvxGWo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0410 | evidence-ledger.json#W3B-E-0410 |
| 411 | wZ3YerTXyDY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0411 | evidence-ledger.json#W3B-E-0411 |
| 412 | 4JmqHnkSlFI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0412 | evidence-ledger.json#W3B-E-0412 |
| 413 | XVQLSeGTJ_M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0413 | evidence-ledger.json#W3B-E-0413 |
| 414 | A7fReDJVBgs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0414 | evidence-ledger.json#W3B-E-0414 |
| 415 | ssqjWX96Smc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0415 | evidence-ledger.json#W3B-E-0415 |
| 416 | 8ON0Vpo7zls | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0416 | evidence-ledger.json#W3B-E-0416 |
| 417 | ElkDaAuLOcA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0417 | evidence-ledger.json#W3B-E-0417 |
| 418 | RpgtOmQeMHs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0418 | evidence-ledger.json#W3B-E-0418 |
| 419 | yaiUnKsidn0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0419 | evidence-ledger.json#W3B-E-0419 |
| 420 | Jhn1nTlEuUQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0420 | evidence-ledger.json#W3B-E-0420 |
| 421 | 4Gb4xtCHMsY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0421 | evidence-ledger.json#W3B-E-0421 |
| 422 | gCz-Cr-nNiA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0422 | evidence-ledger.json#W3B-E-0422 |
| 423 | JPyhfk5Bkgw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0423 | evidence-ledger.json#W3B-E-0423 |
| 424 | riUI9CnUkJg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0424 | evidence-ledger.json#W3B-E-0424 |
| 425 | CfR1CcO8lEI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0425 | evidence-ledger.json#W3B-E-0425 |
| 426 | P-A0gra4p-I | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0426 | evidence-ledger.json#W3B-E-0426 |
| 427 | auSH4nRL3pU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0427 | evidence-ledger.json#W3B-E-0427 |
| 428 | IIBK7pw5-Y8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0428 | evidence-ledger.json#W3B-E-0428 |
| 429 | uqmE6ZHFzTQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0429 | evidence-ledger.json#W3B-E-0429 |
| 430 | SssTj52WYNM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0430 | evidence-ledger.json#W3B-E-0430 |
| 431 | dRqJHcNpK3g | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0431 | evidence-ledger.json#W3B-E-0431 |
| 432 | 2tFlcH5k-jk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0432 | evidence-ledger.json#W3B-E-0432 |
| 433 | HuycYh8Ka_Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0433 | evidence-ledger.json#W3B-E-0433 |
| 434 | jnpAaxabj3M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0434 | evidence-ledger.json#W3B-E-0434 |
| 435 | wDM6O-L2o1Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0435 | evidence-ledger.json#W3B-E-0435 |
| 436 | peU1zuq6pXw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0436 | evidence-ledger.json#W3B-E-0436 |
| 437 | CMRaTqjLUfc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0437 | evidence-ledger.json#W3B-E-0437 |
| 438 | RAbSvx_WkXo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0438 | evidence-ledger.json#W3B-E-0438 |
| 439 | C-GRDhA9B9U | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0439 | evidence-ledger.json#W3B-E-0439 |
| 440 | IVVnI_mYZj0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0440 | evidence-ledger.json#W3B-E-0440 |
| 441 | W73F610FAkw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0441 | evidence-ledger.json#W3B-E-0441 |
| 442 | my98tDMqSso | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0442 | evidence-ledger.json#W3B-E-0442 |
| 443 | HRrDgOUodFg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0443 | evidence-ledger.json#W3B-E-0443 |
| 444 | C2BeHKd8Lwc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0444 | evidence-ledger.json#W3B-E-0444 |
| 445 | X7XA9ogDdpo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0445 | evidence-ledger.json#W3B-E-0445 |
| 446 | _FYbWZF0pWo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0446 | evidence-ledger.json#W3B-E-0446 |
| 447 | QmCEbtYnlhE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0447 | evidence-ledger.json#W3B-E-0447 |
| 448 | IOsc7roT5L8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0448 | evidence-ledger.json#W3B-E-0448 |
| 449 | dDgMc6gwk0U | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0449 | evidence-ledger.json#W3B-E-0449 |
| 450 | Yfdp7fMFcRw | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0450 | evidence-ledger.json#W3B-E-0450 |
| 451 | ylPd6kRuGVs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0451 | evidence-ledger.json#W3B-E-0451 |
| 452 | nRdPZj5zF_8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0452 | evidence-ledger.json#W3B-E-0452 |
| 453 | qM5OOwq0Y_4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0453 | evidence-ledger.json#W3B-E-0453 |
| 454 | aauHaF_EC1k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0454 | evidence-ledger.json#W3B-E-0454 |
| 455 | upUsq4eJ2-E | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0455 | evidence-ledger.json#W3B-E-0455 |
| 456 | CFWweCOPZyo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0456 | evidence-ledger.json#W3B-E-0456 |
| 457 | Ild-N0ADrkI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0457 | evidence-ledger.json#W3B-E-0457 |
| 458 | mPvCpPVbX5A | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0458 | evidence-ledger.json#W3B-E-0458 |
| 459 | zT5uNbGPaJ4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0459 | evidence-ledger.json#W3B-E-0459 |
| 460 | _2RHyMMLR9A | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0460 | evidence-ledger.json#W3B-E-0460 |
| 461 | W2UMx6nK0VE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0461 | evidence-ledger.json#W3B-E-0461 |
| 462 | q3iHn74lw6k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0462 | evidence-ledger.json#W3B-E-0462 |
| 463 | 9g8G4MOK2VI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0463 | evidence-ledger.json#W3B-E-0463 |
| 464 | AwpIieRynmY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0464 | evidence-ledger.json#W3B-E-0464 |
| 465 | KLV8TQPdzzE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0465 | evidence-ledger.json#W3B-E-0465 |
| 466 | VHddcEVh5Ck | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0466 | evidence-ledger.json#W3B-E-0466 |
| 467 | g-CI8NweGu4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0467 | evidence-ledger.json#W3B-E-0467 |
| 468 | F4kqItXHDb0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0468 | evidence-ledger.json#W3B-E-0468 |
| 469 | 7pf3COTx708 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0469 | evidence-ledger.json#W3B-E-0469 |
| 470 | ecYTmC6tUXI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0470 | evidence-ledger.json#W3B-E-0470 |
| 471 | 5OEhj8ZvwOw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0471 | evidence-ledger.json#W3B-E-0471 |
| 472 | ev2gsYlhXTE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0472 | evidence-ledger.json#W3B-E-0472 |
| 473 | ceJ4EEQp_tM | row present | 9/9 fields present | duplicate ×2 | motif SEEN | W3B-E-0473 | evidence-ledger.json#W3B-E-0473 |
| 474 | 03kH6sPzoVg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0474 | evidence-ledger.json#W3B-E-0474 |
| 475 | qMeVj_Nuugc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0475 | evidence-ledger.json#W3B-E-0475 |
| 476 | udB5MS2GoKg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0476 | evidence-ledger.json#W3B-E-0476 |
| 477 | iZAPQUF1s4M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0477 | evidence-ledger.json#W3B-E-0477 |
| 478 | TgtRCjFACDk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0478 | evidence-ledger.json#W3B-E-0478 |
| 479 | 4NasnjZF1Ts | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0479 | evidence-ledger.json#W3B-E-0479 |
| 480 | Ht2lVEtuMdc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0480 | evidence-ledger.json#W3B-E-0480 |
| 481 | mLwTPrYy9mQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0481 | evidence-ledger.json#W3B-E-0481 |
| 482 | 6am7r6qEeEo | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0482 | evidence-ledger.json#W3B-E-0482 |
| 483 | Fz3-Y45FT5Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0483 | evidence-ledger.json#W3B-E-0483 |
| 484 | GXKNQdohTJU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0484 | evidence-ledger.json#W3B-E-0484 |
| 485 | EnIO4skozE8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0485 | evidence-ledger.json#W3B-E-0485 |
| 486 | c1R18ami2t4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0486 | evidence-ledger.json#W3B-E-0486 |
| 487 | WYZwnUEqeeY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0487 | evidence-ledger.json#W3B-E-0487 |
| 488 | tnU5zvQ6KDE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0488 | evidence-ledger.json#W3B-E-0488 |
| 489 | o-y51iqbwjU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0489 | evidence-ledger.json#W3B-E-0489 |
| 490 | kHRYmgA8KXs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0490 | evidence-ledger.json#W3B-E-0490 |
| 491 | 6MMXlFa38UU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0491 | evidence-ledger.json#W3B-E-0491 |
| 492 | AFsrB3Pq6Fw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0492 | evidence-ledger.json#W3B-E-0492 |
| 493 | 7C38nK13p3Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0493 | evidence-ledger.json#W3B-E-0493 |
| 494 | Yjmi6kB4P-Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0494 | evidence-ledger.json#W3B-E-0494 |
| 495 | g5Obbl0cAwk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0495 | evidence-ledger.json#W3B-E-0495 |
| 496 | EFrVKSWeMtk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0496 | evidence-ledger.json#W3B-E-0496 |
| 497 | mQQFgWbSXyg | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0497 | evidence-ledger.json#W3B-E-0497 |
| 498 | hbLuyGCSCkQ | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0498 | evidence-ledger.json#W3B-E-0498 |
| 499 | Av7NwWb2t2M | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0499 | evidence-ledger.json#W3B-E-0499 |
| 500 | kTeYaR-B4Bg | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0500 | evidence-ledger.json#W3B-E-0500 |
| 501 | UWy-CcnulCA | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0501 | evidence-ledger.json#W3B-E-0501 |
| 502 | 02uda3XpQfg | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0502 | evidence-ledger.json#W3B-E-0502 |
| 503 | uuMcXhBGv7g | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0503 | evidence-ledger.json#W3B-E-0503 |
| 504 | hfCHaTR12SM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0504 | evidence-ledger.json#W3B-E-0504 |
| 505 | sCV9w1aNurQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0505 | evidence-ledger.json#W3B-E-0505 |
| 506 | fEKXBGTn5Zw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0506 | evidence-ledger.json#W3B-E-0506 |
| 507 | 0aQrz-xvycc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0507 | evidence-ledger.json#W3B-E-0507 |
| 508 | 7yQifpNKiD8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0508 | evidence-ledger.json#W3B-E-0508 |
| 509 | m4jxsMp29aY | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0509 | evidence-ledger.json#W3B-E-0509 |
| 510 | Z9XvQ4Gh9L0 | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0510 | evidence-ledger.json#W3B-E-0510 |
| 511 | 1Soh7MQ5J94 | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0511 | evidence-ledger.json#W3B-E-0511 |
| 512 | e0scQF7EtBM | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0512 | evidence-ledger.json#W3B-E-0512 |
| 513 | 9JsX4dqHa_M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0513 | evidence-ledger.json#W3B-E-0513 |
| 514 | oEs3M2dzkXc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0514 | evidence-ledger.json#W3B-E-0514 |
| 515 | 9Ek89j7SX9k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0515 | evidence-ledger.json#W3B-E-0515 |
| 516 | evsP2MCProU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0516 | evidence-ledger.json#W3B-E-0516 |
| 517 | fdB548QscXs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0517 | evidence-ledger.json#W3B-E-0517 |
| 518 | XTyGvGLinqE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0518 | evidence-ledger.json#W3B-E-0518 |
| 519 | GISGpnX-VU0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0519 | evidence-ledger.json#W3B-E-0519 |
| 520 | zR1P2MYo4GU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0520 | evidence-ledger.json#W3B-E-0520 |
| 521 | XB8X02lcVY4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0521 | evidence-ledger.json#W3B-E-0521 |
| 522 | 5cxLza1zBpI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0522 | evidence-ledger.json#W3B-E-0522 |
| 523 | DfLR60kHQVg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0523 | evidence-ledger.json#W3B-E-0523 |
| 524 | RDEGer0HNHk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0524 | evidence-ledger.json#W3B-E-0524 |
| 525 | W_blWH5xH5Y | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0525 | evidence-ledger.json#W3B-E-0525 |
| 526 | 3e0qBViRZq0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0526 | evidence-ledger.json#W3B-E-0526 |
| 527 | EgXHRI4Dxs0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0527 | evidence-ledger.json#W3B-E-0527 |
| 528 | FzjNeLpaqGg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0528 | evidence-ledger.json#W3B-E-0528 |
| 529 | EUZ5idn462E | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0529 | evidence-ledger.json#W3B-E-0529 |
| 530 | CCryK-TgZH0 | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0530 | evidence-ledger.json#W3B-E-0530 |
| 531 | 7POpw3wcOrE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0531 | evidence-ledger.json#W3B-E-0531 |
| 532 | x1fByAFncus | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0532 | evidence-ledger.json#W3B-E-0532 |
| 533 | 1LqoGq6pHQU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0533 | evidence-ledger.json#W3B-E-0533 |
| 534 | U_kYUVQ9JSg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0534 | evidence-ledger.json#W3B-E-0534 |
| 535 | q5oi59rznR8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0535 | evidence-ledger.json#W3B-E-0535 |
| 536 | a6J5wmfVxho | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0536 | evidence-ledger.json#W3B-E-0536 |
| 537 | oYQHCLN64eQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0537 | evidence-ledger.json#W3B-E-0537 |
| 538 | FneNdlfXesk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0538 | evidence-ledger.json#W3B-E-0538 |
| 539 | mR8DvtfyvI8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0539 | evidence-ledger.json#W3B-E-0539 |
| 540 | J03-rNzKbXU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0540 | evidence-ledger.json#W3B-E-0540 |
| 541 | Exxos6iGn_Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0541 | evidence-ledger.json#W3B-E-0541 |
| 542 | 9qdu-JCusco | row present | 8/9 + channelUrl UNKNOWN | duplicate ×2 | motif UNKNOWN + step | W3B-E-0542 | evidence-ledger.json#W3B-E-0542 |
| 543 | mtXl4rMkf4c | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0543 | evidence-ledger.json#W3B-E-0543 |
| 544 | IYeGt4NPEEA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0544 | evidence-ledger.json#W3B-E-0544 |
| 545 | GgwUpSZRiiU | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0545 | evidence-ledger.json#W3B-E-0545 |
| 546 | 0gd7ss9VSec | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0546 | evidence-ledger.json#W3B-E-0546 |
| 547 | m_DXfjTulLI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0547 | evidence-ledger.json#W3B-E-0547 |
| 548 | 9A2Fd_GnGtg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0548 | evidence-ledger.json#W3B-E-0548 |
| 549 | 2e6mbiSL5RE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0549 | evidence-ledger.json#W3B-E-0549 |
| 550 | XWgRHoOmt3k | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0550 | evidence-ledger.json#W3B-E-0550 |
| 551 | qMHmkNwrI4Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0551 | evidence-ledger.json#W3B-E-0551 |
| 552 | MyXaFPhJ1Hk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0552 | evidence-ledger.json#W3B-E-0552 |
| 553 | f2numPMZFSI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0553 | evidence-ledger.json#W3B-E-0553 |
| 554 | 5A2DSM-fjdA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0554 | evidence-ledger.json#W3B-E-0554 |
| 555 | Hniy80igma4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0555 | evidence-ledger.json#W3B-E-0555 |
| 556 | yds7LgMfTfE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0556 | evidence-ledger.json#W3B-E-0556 |
| 557 | TIdhigKkZtM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0557 | evidence-ledger.json#W3B-E-0557 |
| 558 | iY3ZCcRlKfQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0558 | evidence-ledger.json#W3B-E-0558 |
| 559 | ernvhJHN9AE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0559 | evidence-ledger.json#W3B-E-0559 |
| 560 | X9YdVgRaHUA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0560 | evidence-ledger.json#W3B-E-0560 |
| 561 | 1o9jAQx9FJk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0561 | evidence-ledger.json#W3B-E-0561 |
| 562 | 9JLJwzY__M4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0562 | evidence-ledger.json#W3B-E-0562 |
| 563 | z5G4Pnt4Htk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0563 | evidence-ledger.json#W3B-E-0563 |
| 564 | 98PA9cNxckQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0564 | evidence-ledger.json#W3B-E-0564 |
| 565 | CZOS1n6aSCA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0565 | evidence-ledger.json#W3B-E-0565 |
| 566 | eaL1LE9KG80 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0566 | evidence-ledger.json#W3B-E-0566 |
| 567 | FEXteAdaqVQ | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0567 | evidence-ledger.json#W3B-E-0567 |
| 568 | SrOqrQUkVrE | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0568 | evidence-ledger.json#W3B-E-0568 |
| 569 | omWpeh8ZKmU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0569 | evidence-ledger.json#W3B-E-0569 |
| 570 | dCDoT_inmJI | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0570 | evidence-ledger.json#W3B-E-0570 |
| 571 | AeCn4t55QQA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0571 | evidence-ledger.json#W3B-E-0571 |
| 572 | IjoB0wVuENA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0572 | evidence-ledger.json#W3B-E-0572 |
| 573 | RleUrzgO5Bk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0573 | evidence-ledger.json#W3B-E-0573 |
| 574 | CZFA5M8RGEA | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0574 | evidence-ledger.json#W3B-E-0574 |
| 575 | 5GM0jIBlfZg | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0575 | evidence-ledger.json#W3B-E-0575 |
| 576 | r45H_uh7uYU | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0576 | evidence-ledger.json#W3B-E-0576 |
| 577 | C_orWHTGTbo | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0577 | evidence-ledger.json#W3B-E-0577 |
| 578 | JWnRYVebIGs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0578 | evidence-ledger.json#W3B-E-0578 |
| 579 | DlSXQj_dy10 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0579 | evidence-ledger.json#W3B-E-0579 |
| 580 | OmNE0CGig8Y | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0580 | evidence-ledger.json#W3B-E-0580 |
| 581 | 3sXnseyizxw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0581 | evidence-ledger.json#W3B-E-0581 |
| 582 | wJcb6vQ8I-A | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0582 | evidence-ledger.json#W3B-E-0582 |
| 583 | IXt-jGaEpW0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0583 | evidence-ledger.json#W3B-E-0583 |
| 584 | Uv16B0V0WMA | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0584 | evidence-ledger.json#W3B-E-0584 |
| 585 | GoGlbL4_HLc | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0585 | evidence-ledger.json#W3B-E-0585 |
| 586 | nJP4pw6TDTM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0586 | evidence-ledger.json#W3B-E-0586 |
| 587 | T7_CgKcY3l4 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0587 | evidence-ledger.json#W3B-E-0587 |
| 588 | BQ7yfyzphkk | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0588 | evidence-ledger.json#W3B-E-0588 |
| 589 | 0b_x_QdG764 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0589 | evidence-ledger.json#W3B-E-0589 |
| 590 | Y4zG8dmWe7M | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0590 | evidence-ledger.json#W3B-E-0590 |
| 591 | 5wpuCo_-RPw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0591 | evidence-ledger.json#W3B-E-0591 |
| 592 | etKUT_GUGJ0 | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0592 | evidence-ledger.json#W3B-E-0592 |
| 593 | zi3Mr0ufpy8 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0593 | evidence-ledger.json#W3B-E-0593 |
| 594 | rpVcP4FjcHY | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0594 | evidence-ledger.json#W3B-E-0594 |
| 595 | cxFH9U1NTrM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0595 | evidence-ledger.json#W3B-E-0595 |
| 596 | QzmNM40eeKs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0596 | evidence-ledger.json#W3B-E-0596 |
| 597 | mPMp75bphHA | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0597 | evidence-ledger.json#W3B-E-0597 |
| 598 | kRlZx6OfI3s | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0598 | evidence-ledger.json#W3B-E-0598 |
| 599 | 7pHBl-qmCDU | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0599 | evidence-ledger.json#W3B-E-0599 |
| 600 | 54pmqeqH8T0 | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0600 | evidence-ledger.json#W3B-E-0600 |
| 601 | oujkHzAH4_Q | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0601 | evidence-ledger.json#W3B-E-0601 |
| 602 | MjYpUkyz9Cw | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0602 | evidence-ledger.json#W3B-E-0602 |
| 603 | SxmbQe44pWM | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0603 | evidence-ledger.json#W3B-E-0603 |
| 604 | LLJQOYMGYu4 | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0604 | evidence-ledger.json#W3B-E-0604 |
| 605 | sbR2XkcvOiI | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0605 | evidence-ledger.json#W3B-E-0605 |
| 606 | H-131Tcj8DU | row present | 9/9 fields present | duplicate ×3 | motif UNKNOWN + step | W3B-E-0606 | evidence-ledger.json#W3B-E-0606 |
| 607 | tvaZ2k80Ixs | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0607 | evidence-ledger.json#W3B-E-0607 |
| 608 | vIJYy9jXQOs | row present | 9/9 fields present | duplicate ×3 | motif SEEN | W3B-E-0608 | evidence-ledger.json#W3B-E-0608 |
| 609 | gfjqP7h8G0Q | row present | 9/9 fields present | duplicate ×2 | motif UNKNOWN + step | W3B-E-0609 | evidence-ledger.json#W3B-E-0609 |
| 610 | k8dy0HvbTic | row present | 8/9 + channelUrl UNKNOWN | unique | motif SEEN | W3B-E-0610 | evidence-ledger.json#W3B-E-0610 |
| 611 | A0pXrwPIDwM | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0611 | evidence-ledger.json#W3B-E-0611 |
| 612 | FbrNou3fxwU | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0612 | evidence-ledger.json#W3B-E-0612 |
| 613 | lZ2ZVEyvj4c | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0613 | evidence-ledger.json#W3B-E-0613 |
| 614 | DG3DN_Q3_nQ | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0614 | evidence-ledger.json#W3B-E-0614 |
| 615 | EYUdJ8jrhr8 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0615 | evidence-ledger.json#W3B-E-0615 |
| 616 | JaYc_SufuUI | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0616 | evidence-ledger.json#W3B-E-0616 |
| 617 | z5y-WVZmjig | row present | 8/9 + channelUrl UNKNOWN | unique | motif SEEN | W3B-E-0617 | evidence-ledger.json#W3B-E-0617 |
| 618 | Fbv_dv4i8lg | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0618 | evidence-ledger.json#W3B-E-0618 |
| 619 | VQ7DriFE-l4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0619 | evidence-ledger.json#W3B-E-0619 |
| 620 | yzbDGVva2Dc | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0620 | evidence-ledger.json#W3B-E-0620 |
| 621 | mlmOcGi6hsc | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0621 | evidence-ledger.json#W3B-E-0621 |
| 622 | lSzqM3i3kw4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0622 | evidence-ledger.json#W3B-E-0622 |
| 623 | QVINWzg9qC4 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0623 | evidence-ledger.json#W3B-E-0623 |
| 624 | dNLULKbj_OU | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0624 | evidence-ledger.json#W3B-E-0624 |
| 625 | O3Hc1_Io3b0 | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0625 | evidence-ledger.json#W3B-E-0625 |
| 626 | 9jZ95re5GuQ | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0626 | evidence-ledger.json#W3B-E-0626 |
| 627 | OKA7WIelhIw | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0627 | evidence-ledger.json#W3B-E-0627 |
| 628 | OVE-rkWq9BU | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0628 | evidence-ledger.json#W3B-E-0628 |
| 629 | KRHzF7JkHwg | row present | 8/9 + channelUrl UNKNOWN | unique | motif UNKNOWN + step | W3B-E-0629 | evidence-ledger.json#W3B-E-0629 |
## Four evidentiary buckets

### Evidence (Seen)
- Before/after counts are derived from generated artefacts and are reproducible (`SEEN`).

### Recovered Graph (Synthesised)
- Attribution of an improvement to a single dimension follows the single-focus rule (`INFERRED`).

### Limitations
- No quality improvement was made to the underlying source videos or harvester (`LIMITATION`).

### Unknowns
- Whether any iteration improved actual research truth about video content: `UNKNOWN`; resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then open the video frame or transcript; no such capability is available in this sandbox.

## Strategic filter

- **ADOPT** — one-dimension-per-pass attribution for future squads.
- **ADAPT** — stage labels when a human re-runs the build with corrected source fields.
- **AVOID** — claiming a 7× quality gain from counts of mechanical coverage.

