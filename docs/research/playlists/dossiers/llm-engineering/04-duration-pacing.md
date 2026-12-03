# 04 — Duration & Pacing Analyst (RND-04)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Measure duration and durationSeconds per link, derive pacing buckets, and keep link-axis and unique-video-axis totals distinct. |
| Inputs | `docs/research/playlists/llm-engineering.json#links[].duration`, `#links[].durationSeconds`, `#links[].index`, `#links[].sourcePlaylistId`; `_generated/duration.md`. |
| Outputs | This dossier; 127 duration rows; bucket counts used by `12-cost.md` and `07-sequence.md`. |
| Owning council | C11 Dev Engineering with `crd-resource-cost-governor` for consumption-cost accounting. |
| Evidence class | SEEN (both duration fields), INFERRED (bucket, totals, hours); UNKNOWN (actual pace, pauses, slide density). |
| Cross-reference | `01-link-inventory.md`; `12-cost.md`; `18-optimisation-log.md`; ledger `L###-M`, `A-10`. |

## Process log (single focus: length)

1. **DECLARE_FOCUS** — variable: `durationSeconds`. Dimension improved: axis separation between 127 link rows and 109 unique videos.
2. **LOAD_ITEM** — read one row's `duration` and `durationSeconds`.
3. **EXTRACT** — copied both fields; parsed `HH:MM:SS`/`MM:SS` strings to seconds for consistency checking.
4. **GRADE** — fields SEEN; bucket derived INFERRED; actual delivery pace UNKNOWN.
5. **RECORD** — `_generated/duration.md` with 127 rows; buckets: micro <600 s, short 600–1799 s, medium 1800–3600 s, long >3600 s.
6. **VERIFY** — parsed-string vs `durationSeconds` mismatch count: **0/127**.
7. **IMPROVE** — added explicit axis labels to every total so 583,298 s is never compared with 470,123 s without qualification.
8. **ITERATE** — 127 rows processed once, in packet order.

## Evidence (Seen)

- All 127 rows carry both `duration` and `durationSeconds`; parse check: 0 mismatches.
- Minimum 75 s (`JNnUGln7C58`), maximum 6691 s (`Q86qzJ1K1Ss`), median 4762 s, axis = link rows.
- Bucket counts (axis = link rows): long 95, micro 3, medium 20, short 9.
- Per-playlist totals (axis = summed `durationSeconds` over that playlist's link rows): 203,138 s (Large Language Models hub), 58,242 s (CME295 Autumn 2025), 86,996 s (CS336 Spring 2026), 104,383 s (NPTEL Introduction to LLMs), 80,345 s (CS336 2025), 50,194 s (CME295 Autumn 2026).

## Recovered Graph (Synthesised)

- `INFERRED`: the corpus is dominated by hour-scale lectures; 95/127 link rows exceed one hour. The three micro videos (75 s, 94 s, ~7 min) are explainer/intro clips, not lectures.
- `INFERRED`: total on the **link-row axis** is 583,298 s ≈ 162.0 h; on the **unique-video axis** 470,123 s ≈ 130.6 h; the 113,175 s gap is the 18 cross-listed videos counted twice.
- `INFERRED`: the hub playlist alone accounts for ~56.4 h of link-row time but contains no unique lecture that is absent from a course playlist except its two short explainers (`JNnUGln7C58`, `l07K2cdLofM`) and the CS25/webinar items.
- `INFERRED`: NPTEL lectures are markedly shorter (17–86 min) than Stanford CME295/CS336 lectures (mostly 77–111 min).

## Limitations

- `durationSeconds` is an upload-level field; it cannot establish speaking rate, dead air, or whether a lecture was edited (`LIMITATION`, source `#links[].durationSeconds`).
- Buckets are analyst-defined, not present in the packet; they are INFERRED and reproducible from the generator thresholds.
- `advertisedCount=0` prevents checking whether a playlist is missing longer lectures.

## Unknowns

- Actual pacing, pause structure and slide density — `UNKNOWN`. Resolution step: frame extraction with `yt-dlp`/`ffmpeg` on a credentialled machine plus timed transcripts.
- Whether `duration` was recalculated after a video was re-uploaded — `UNKNOWN`. Resolution step: compare against an authenticated `contentDetails.duration` fetch.

## Strategic filter

- **ADOPT** — the unique-video-axis total (470,123 s) for effort estimation.
- **ADAPT** — the link-row total (583,298 s) when modelling replay across playlists.
- **AVOID** — quoting "162 h of content" without stating the link-row axis.
- **BEAT** — add `contentDetails.duration` from an authenticated API to cross-check harvested values on every pass.

## Duration rows (127; axis = link rows in packet order)

| # | videoId | duration | durationSeconds | bucket | playlist index | class |
|--- | --- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | 1:48:07 | 6487 | long (>60 min) | 1 | SEEN (fields), INFERRED (bucket) |
| 002 | JNnUGln7C58 | 1:15 | 75 | micro (<10 min) | 2 | SEEN (fields), INFERRED (bucket) |
| 003 | uoSynlTDyMs | 1:45:00 | 6300 | long (>60 min) | 3 | SEEN (fields), INFERRED (bucket) |
| 004 | l07K2cdLofM | 49:00 | 2940 | medium (30-60 min) | 4 | SEEN (fields), INFERRED (bucket) |
| 005 | 1S5nJp-qRs8 | 1:34 | 94 | micro (<10 min) | 5 | SEEN (fields), INFERRED (bucket) |
| 006 | nU2a2lm6vDE | 1:40:44 | 6044 | long (>60 min) | 6 | SEEN (fields), INFERRED (bucket) |
| 007 | 25KIyaeI_Fg | 1:47:01 | 6421 | long (>60 min) | 7 | SEEN (fields), INFERRED (bucket) |
| 008 | 3Vaj0Oka_t4 | 1:43:27 | 6207 | long (>60 min) | 8 | SEEN (fields), INFERRED (bucket) |
| 009 | S3bCDcJhz4s | 1:44:32 | 6272 | long (>60 min) | 9 | SEEN (fields), INFERRED (bucket) |
| 010 | GaIeu3npx04 | 1:43:15 | 6195 | long (>60 min) | 10 | SEEN (fields), INFERRED (bucket) |
| 011 | 114i2Kz-LZA | 1:44:28 | 6268 | long (>60 min) | 11 | SEEN (fields), INFERRED (bucket) |
| 012 | oyLUvz9nR6E | 1:49:34 | 6574 | long (>60 min) | 12 | SEEN (fields), INFERRED (bucket) |
| 013 | iNaRBp4T57Q | 1:41:12 | 6072 | long (>60 min) | 13 | SEEN (fields), INFERRED (bucket) |
| 014 | IvXTl3yj-4Y | 1:40:58 | 6058 | long (>60 min) | 14 | SEEN (fields), INFERRED (bucket) |
| 015 | HpFdSlMeXzQ | 1:46:26 | 6386 | long (>60 min) | 15 | SEEN (fields), INFERRED (bucket) |
| 016 | WUUq6TVAu8U | 1:40:58 | 6058 | long (>60 min) | 16 | SEEN (fields), INFERRED (bucket) |
| 017 | agN3AlfGFrk | 1:47:34 | 6454 | long (>60 min) | 17 | SEEN (fields), INFERRED (bucket) |
| 018 | _WaR2fjZpEQ | 1:48:48 | 6528 | long (>60 min) | 18 | SEEN (fields), INFERRED (bucket) |
| 019 | tr-CUpw--ck | 1:46:26 | 6386 | long (>60 min) | 19 | SEEN (fields), INFERRED (bucket) |
| 020 | Q86qzJ1K1Ss | 1:51:31 | 6691 | long (>60 min) | 20 | SEEN (fields), INFERRED (bucket) |
| 021 | 8fNP4N46RRo | 1:49:25 | 6565 | long (>60 min) | 21 | SEEN (fields), INFERRED (bucket) |
| 022 | h-7S6HNq0Vg | 1:49:23 | 6563 | long (>60 min) | 22 | SEEN (fields), INFERRED (bucket) |
| 023 | k5Fh-UgTuCo | 1:47:10 | 6430 | long (>60 min) | 23 | SEEN (fields), INFERRED (bucket) |
| 024 | PmW_TMQ3l0I | 1:47:42 | 6462 | long (>60 min) | 24 | SEEN (fields), INFERRED (bucket) |
| 025 | VlA_jt_3Qc4 | 1:47:27 | 6447 | long (>60 min) | 25 | SEEN (fields), INFERRED (bucket) |
| 026 | yT84Y5zCnaA | 1:47:20 | 6440 | long (>60 min) | 26 | SEEN (fields), INFERRED (bucket) |
| 027 | Ub3GoFaUcds | 1:41:59 | 6119 | long (>60 min) | 27 | SEEN (fields), INFERRED (bucket) |
| 028 | Q5baLehv5So | 1:48:45 | 6525 | long (>60 min) | 28 | SEEN (fields), INFERRED (bucket) |
| 029 | vRQs7qfIDaU | 1:12:32 | 4352 | long (>60 min) | 29 | SEEN (fields), INFERRED (bucket) |
| 030 | ebnX5Ur1hBk | 1:06:07 | 3967 | long (>60 min) | 30 | SEEN (fields), INFERRED (bucket) |
| 031 | SQ3fZ1sAqXI | 1:18:59 | 4739 | long (>60 min) | 31 | SEEN (fields), INFERRED (bucket) |
| 032 | UVX7SYGCKkA | 1:02:32 | 3752 | long (>60 min) | 32 | SEEN (fields), INFERRED (bucket) |
| 033 | TO0CqzqiArM | 1:24:24 | 5064 | long (>60 min) | 33 | SEEN (fields), INFERRED (bucket) |
| 034 | 35X6zlhoCy4 | 1:19:42 | 4782 | long (>60 min) | 34 | SEEN (fields), INFERRED (bucket) |
| 035 | J7ruSOIzhrE | 1:17:44 | 4664 | long (>60 min) | 35 | SEEN (fields), INFERRED (bucket) |
| 036 | vRTcE19M-KE | 58:06 | 3486 | medium (30-60 min) | 36 | SEEN (fields), INFERRED (bucket) |
| 037 | 9vM4p9NN0Ts | 1:44:31 | 6271 | long (>60 min) | 37 | SEEN (fields), INFERRED (bucket) |
| 038 | Ub3GoFaUcds | 1:41:59 | 6119 | long (>60 min) | 1 | SEEN (fields), INFERRED (bucket) |
| 039 | yT84Y5zCnaA | 1:47:20 | 6440 | long (>60 min) | 2 | SEEN (fields), INFERRED (bucket) |
| 040 | Q5baLehv5So | 1:48:45 | 6525 | long (>60 min) | 3 | SEEN (fields), INFERRED (bucket) |
| 041 | VlA_jt_3Qc4 | 1:47:27 | 6447 | long (>60 min) | 4 | SEEN (fields), INFERRED (bucket) |
| 042 | PmW_TMQ3l0I | 1:47:42 | 6462 | long (>60 min) | 5 | SEEN (fields), INFERRED (bucket) |
| 043 | k5Fh-UgTuCo | 1:47:10 | 6430 | long (>60 min) | 6 | SEEN (fields), INFERRED (bucket) |
| 044 | h-7S6HNq0Vg | 1:49:23 | 6563 | long (>60 min) | 7 | SEEN (fields), INFERRED (bucket) |
| 045 | 8fNP4N46RRo | 1:49:25 | 6565 | long (>60 min) | 8 | SEEN (fields), INFERRED (bucket) |
| 046 | Q86qzJ1K1Ss | 1:51:31 | 6691 | long (>60 min) | 9 | SEEN (fields), INFERRED (bucket) |
| 047 | JuoVZkPBiKk | 1:19:22 | 4762 | long (>60 min) | 1 | SEEN (fields), INFERRED (bucket) |
| 048 | kuYAsz7zspQ | 1:17:25 | 4645 | long (>60 min) | 2 | SEEN (fields), INFERRED (bucket) |
| 049 | lVynu4bo1rY | 1:29:14 | 5354 | long (>60 min) | 3 | SEEN (fields), INFERRED (bucket) |
| 050 | cKSwj_qZ8Jg | 1:26:21 | 5181 | long (>60 min) | 4 | SEEN (fields), INFERRED (bucket) |
| 051 | izZba4UA7iY | 1:18:39 | 4719 | long (>60 min) | 5 | SEEN (fields), INFERRED (bucket) |
| 052 | xnDHaNUvHBg | 1:26:41 | 5201 | long (>60 min) | 6 | SEEN (fields), INFERRED (bucket) |
| 053 | SzpOcwdIL0Y | 1:21:03 | 4863 | long (>60 min) | 7 | SEEN (fields), INFERRED (bucket) |
| 054 | 6-cXp-aOmdg | 1:20:11 | 4811 | long (>60 min) | 8 | SEEN (fields), INFERRED (bucket) |
| 055 | Q15rhEWZPQ4 | 1:17:57 | 4677 | long (>60 min) | 9 | SEEN (fields), INFERRED (bucket) |
| 056 | EfM546A79aM | 1:25:30 | 5130 | long (>60 min) | 10 | SEEN (fields), INFERRED (bucket) |
| 057 | vTfEyOyzV9E | 1:17:04 | 4624 | long (>60 min) | 11 | SEEN (fields), INFERRED (bucket) |
| 058 | JpAxdTWQJxM | 1:18:34 | 4714 | long (>60 min) | 12 | SEEN (fields), INFERRED (bucket) |
| 059 | -qm0ln33G24 | 1:22:02 | 4922 | long (>60 min) | 13 | SEEN (fields), INFERRED (bucket) |
| 060 | 5sxHosTLPF8 | 1:24:46 | 5086 | long (>60 min) | 14 | SEEN (fields), INFERRED (bucket) |
| 061 | 2oH6PWPrYFo | 1:19:55 | 4795 | long (>60 min) | 15 | SEEN (fields), INFERRED (bucket) |
| 062 | dIFAi87Ws4E | 1:15:51 | 4551 | long (>60 min) | 16 | SEEN (fields), INFERRED (bucket) |
| 063 | 26FtD08ZpOU | 1:17:40 | 4660 | long (>60 min) | 17 | SEEN (fields), INFERRED (bucket) |
| 064 | 9EEm4iMAF5s | 1:11:41 | 4301 | long (>60 min) | 18 | SEEN (fields), INFERRED (bucket) |
| 065 | -DGMjrOiyO8 | 7:14 | 434 | micro (<10 min) | 1 | SEEN (fields), INFERRED (bucket) |
| 066 | ayABIBis9Q0 | 49:29 | 2969 | medium (30-60 min) | 2 | SEEN (fields), INFERRED (bucket) |
| 067 | c_U-6OqbldQ | 51:47 | 3107 | medium (30-60 min) | 3 | SEEN (fields), INFERRED (bucket) |
| 068 | UgOmrFkn9-U | 52:47 | 3167 | medium (30-60 min) | 4 | SEEN (fields), INFERRED (bucket) |
| 069 | guNsMPj1U-c | 55:37 | 3337 | medium (30-60 min) | 5 | SEEN (fields), INFERRED (bucket) |
| 070 | mIV5H0tSJPg | 1:23:28 | 5008 | long (>60 min) | 6 | SEEN (fields), INFERRED (bucket) |
| 071 | CqYjJ7MXEeU | 1:02:58 | 3778 | long (>60 min) | 7 | SEEN (fields), INFERRED (bucket) |
| 072 | KKJxzPxhkdo | 1:14:28 | 4468 | long (>60 min) | 8 | SEEN (fields), INFERRED (bucket) |
| 073 | PLfVoP3Fn7g | 28:00 | 1680 | short (10-30 min) | 9 | SEEN (fields), INFERRED (bucket) |
| 074 | PcxUVCmvsAM | 1:13:09 | 4389 | long (>60 min) | 10 | SEEN (fields), INFERRED (bucket) |
| 075 | PJT7T7cVYSQ | 40:13 | 2413 | medium (30-60 min) | 11 | SEEN (fields), INFERRED (bucket) |
| 076 | tWAr06PTuiU | 36:52 | 2212 | medium (30-60 min) | 12 | SEEN (fields), INFERRED (bucket) |
| 077 | 5fMOJxJ5Ezc | 22:36 | 1356 | short (10-30 min) | 13 | SEEN (fields), INFERRED (bucket) |
| 078 | QRcjIOnIeOo | 17:45 | 1065 | short (10-30 min) | 14 | SEEN (fields), INFERRED (bucket) |
| 079 | Is-1zHabOq8 | 20:53 | 1253 | short (10-30 min) | 15 | SEEN (fields), INFERRED (bucket) |
| 080 | ofsTGSeakbE | 1:01:44 | 3704 | long (>60 min) | 16 | SEEN (fields), INFERRED (bucket) |
| 081 | tjiXhpruvkE | 1:26:53 | 5213 | long (>60 min) | 17 | SEEN (fields), INFERRED (bucket) |
| 082 | ey3u041VYiM | 43:33 | 2613 | medium (30-60 min) | 18 | SEEN (fields), INFERRED (bucket) |
| 083 | WZOqXkld9mk | 48:23 | 2903 | medium (30-60 min) | 19 | SEEN (fields), INFERRED (bucket) |
| 084 | NB_4dkfJf_w | 54:33 | 3273 | medium (30-60 min) | 20 | SEEN (fields), INFERRED (bucket) |
| 085 | dHqggovEOwk | 48:39 | 2919 | medium (30-60 min) | 21 | SEEN (fields), INFERRED (bucket) |
| 086 | TPDiqPnJDTs | 32:53 | 1973 | medium (30-60 min) | 22 | SEEN (fields), INFERRED (bucket) |
| 087 | sXPggianwos | 1:00:52 | 3652 | long (>60 min) | 23 | SEEN (fields), INFERRED (bucket) |
| 088 | 6BXqKzOwObo | 30:37 | 1837 | medium (30-60 min) | 24 | SEEN (fields), INFERRED (bucket) |
| 089 | iAvWWIDaUEw | 1:03:35 | 3815 | long (>60 min) | 25 | SEEN (fields), INFERRED (bucket) |
| 090 | 0BsWItDlpxA | 43:03 | 2583 | medium (30-60 min) | 26 | SEEN (fields), INFERRED (bucket) |
| 091 | tuAhkRhQq6A | 21:38 | 1298 | short (10-30 min) | 27 | SEEN (fields), INFERRED (bucket) |
| 092 | CAIoHdPI5mo | 27:44 | 1664 | short (10-30 min) | 28 | SEEN (fields), INFERRED (bucket) |
| 093 | xIQcWDrSrwo | 20:01 | 1201 | short (10-30 min) | 29 | SEEN (fields), INFERRED (bucket) |
| 094 | S0l-qUniC54 | 1:02:59 | 3779 | long (>60 min) | 30 | SEEN (fields), INFERRED (bucket) |
| 095 | Kx5x3HYBDls | 57:10 | 3430 | medium (30-60 min) | 31 | SEEN (fields), INFERRED (bucket) |
| 096 | q6VDs4B0dsY | 46:35 | 2795 | medium (30-60 min) | 32 | SEEN (fields), INFERRED (bucket) |
| 097 | fpW3m_cEFJs | 1:03:21 | 3801 | long (>60 min) | 33 | SEEN (fields), INFERRED (bucket) |
| 098 | _do3vOopK20 | 36:25 | 2185 | medium (30-60 min) | 34 | SEEN (fields), INFERRED (bucket) |
| 099 | L14XWBvOCcU | 26:19 | 1579 | short (10-30 min) | 35 | SEEN (fields), INFERRED (bucket) |
| 100 | fKlO9Ss5bdA | 25:52 | 1552 | short (10-30 min) | 36 | SEEN (fields), INFERRED (bucket) |
| 101 | _JvTIUhdx-8 | 53:29 | 3209 | medium (30-60 min) | 37 | SEEN (fields), INFERRED (bucket) |
| 102 | YOCwZu0pbPo | 46:09 | 2769 | medium (30-60 min) | 38 | SEEN (fields), INFERRED (bucket) |
| 103 | SQ3fZ1sAqXI | 1:18:59 | 4739 | long (>60 min) | 1 | SEEN (fields), INFERRED (bucket) |
| 104 | msHyYioAyNE | 1:19:22 | 4762 | long (>60 min) | 2 | SEEN (fields), INFERRED (bucket) |
| 105 | ptFiH_bHnJw | 1:27:03 | 5223 | long (>60 min) | 3 | SEEN (fields), INFERRED (bucket) |
| 106 | LPv1KfUXLCo | 1:22:04 | 4924 | long (>60 min) | 4 | SEEN (fields), INFERRED (bucket) |
| 107 | 6OBtO9niT00 | 1:14:21 | 4461 | long (>60 min) | 5 | SEEN (fields), INFERRED (bucket) |
| 108 | E8Mju53VB00 | 1:20:22 | 4822 | long (>60 min) | 6 | SEEN (fields), INFERRED (bucket) |
| 109 | l1RJcDjzK8M | 1:24:42 | 5082 | long (>60 min) | 7 | SEEN (fields), INFERRED (bucket) |
| 110 | LHpr5ytssLo | 1:15:10 | 4510 | long (>60 min) | 8 | SEEN (fields), INFERRED (bucket) |
| 111 | 6Q-ESEmDf4Q | 1:05:18 | 3918 | long (>60 min) | 9 | SEEN (fields), INFERRED (bucket) |
| 112 | fcgPYo3OtV0 | 1:22:52 | 4972 | long (>60 min) | 10 | SEEN (fields), INFERRED (bucket) |
| 113 | OSYuUqGBQxw | 1:18:13 | 4693 | long (>60 min) | 11 | SEEN (fields), INFERRED (bucket) |
| 114 | x-R5l2HsXqM | 1:20:48 | 4848 | long (>60 min) | 12 | SEEN (fields), INFERRED (bucket) |
| 115 | WePxmeXU1xg | 1:19:07 | 4747 | long (>60 min) | 13 | SEEN (fields), INFERRED (bucket) |
| 116 | 9Cd0THLS1t0 | 1:19:12 | 4752 | long (>60 min) | 14 | SEEN (fields), INFERRED (bucket) |
| 117 | Dfu7vC9jo4w | 1:14:51 | 4491 | long (>60 min) | 15 | SEEN (fields), INFERRED (bucket) |
| 118 | 46f2QTDB08Q | 1:20:32 | 4832 | long (>60 min) | 16 | SEEN (fields), INFERRED (bucket) |
| 119 | JdGFdViaOJk | 1:16:09 | 4569 | long (>60 min) | 17 | SEEN (fields), INFERRED (bucket) |
| 120 | 114i2Kz-LZA | 1:44:28 | 6268 | long (>60 min) | 1 | SEEN (fields), INFERRED (bucket) |
| 121 | GaIeu3npx04 | 1:43:15 | 6195 | long (>60 min) | 2 | SEEN (fields), INFERRED (bucket) |
| 122 | S3bCDcJhz4s | 1:44:32 | 6272 | long (>60 min) | 3 | SEEN (fields), INFERRED (bucket) |
| 123 | 3Vaj0Oka_t4 | 1:43:27 | 6207 | long (>60 min) | 4 | SEEN (fields), INFERRED (bucket) |
| 124 | 25KIyaeI_Fg | 1:47:01 | 6421 | long (>60 min) | 5 | SEEN (fields), INFERRED (bucket) |
| 125 | nU2a2lm6vDE | 1:40:44 | 6044 | long (>60 min) | 6 | SEEN (fields), INFERRED (bucket) |
| 126 | uoSynlTDyMs | 1:45:00 | 6300 | long (>60 min) | 7 | SEEN (fields), INFERRED (bucket) |
| 127 | rkByitBwAQo | 1:48:07 | 6487 | long (>60 min) | 8 | SEEN (fields), INFERRED (bucket) |

## Closing report

- **Done:** 127 duration rows, 0 field mismatches, 4 buckets, two axis-labelled totals.
- **Evidence classes:** SEEN (duration fields), INFERRED (buckets/totals), UNKNOWN (pacing), LIMITATION (upload-level granularity).
- **Files touched:** this dossier, `_generated/duration.md`.
- **Not done and why:** no frame/timing inspection — `yt-dlp`/`ffmpeg` absent.
- **Open gates:** authenticated duration cross-check gate.
- **Next action:** RND-12 converts these seconds into a consumption-cost model; RND-07 orders the lectures.
