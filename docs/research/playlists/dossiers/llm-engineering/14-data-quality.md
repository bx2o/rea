# 14 — Data-Quality Auditor (RND-14)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Audit field completeness, duplicate link rows, cross-playlist overlap and field consistency, without silently correcting sources. |
| Inputs | `#links[0..126]`, `#playlists[0..5]`, `thumbnail-index.json`, filesystem stat; `_generated/quality.md`. |
| Outputs | This dossier; 127 audit rows; defect register consumed by `19-contradictions.md` and `AAA-REVIEW.md`. |
| Owning council | C11 Dev Engineering with `crd-data-governance`; C04 for source-of-truth questions. |
| Evidence class | SEEN (all checks are field/file comparisons), INFERRED (defect severity), UNKNOWN (root cause of harvest defects). |
| Cross-reference | `01-link-inventory.md`; `03-provenance.md`; `15-evidence-ledger.md` (analysis) and canonical `evidence-ledger.json`; ledger `A-01`…`A-07`. |

## Process log (single focus: field integrity)

1. **DECLARE_FOCUS** — variable: per-row field validity. Dimension improved: axis separation between duplicate *rows* and duplicate *videos*.
2. **LOAD_ITEM** — one row at a time, including its thumbnail entry and file.
3. **EXTRACT** — checked `channelUrl` presence, duplicate `videoId`, numeric-looking `channel`, duration parse equivalence, thumbnail byte equality.
4. **GRADE** — all checks SEEN; severity INFERRED; root cause UNKNOWN.
5. **RECORD** — `_generated/quality.md`: 127 rows with five check columns.
6. **VERIFY** — outputs: `channelUrl MISSING 22 / present 105`; `duplicated rows 36 / unique 91`; `numeric channel values 22`; `duration mismatches 0`; `byte mismatches 0`.
7. **IMPROVE** — recorded numeric-looking channel values as a *provenance defect* rather than a missing field, because the string exists but does not identify a channel.
8. **ITERATE** — 127 rows audited once.

## Evidence (Seen)

- 127/127 rows have `videoId`, `url`, `title`, `channel`, `duration`, `durationSeconds`, `thumbnail`, `index`, `sourcePlaylistId`.
- 105/127 rows have `channelUrl`; 22 rows do not (axis = link rows). The 22 rows are the CS224N/CS336-2025-derived rows with numeric-looking channel values.
- 36/127 rows are duplicated placements: 18 unique `videoId` values appear exactly twice (axis = link rows); 109 unique videos (axis = unique IDs).
- Duration parse check: 0/127 mismatches. Thumbnail byte check: 0/127 mismatches. Thumbnail URL equality check: 0/127 mismatches.
- All 6 playlist objects have `advertisedCount: 0` while `extractedCount` is 37, 9, 18, 38, 17, 8.
- Title typo: `Tranformers` on `Q5baLehv5So` (SEEN title string).
- Two CS336 2026 titles are identical apart from lecture number: both are `Lecture 7: Parallelism` (`SzpOcwdIL0Y`) and `Lecture 8: Parallelism` (`6-cXp-aOmdg`).

## Recovered Graph (Synthesised)

- `INFERRED`: the packet is internally consistent for the fields it stores (duration, URL, bytes), but incomplete for publisher identity on 22 rows.
- `INFERRED`: the 36 duplicate rows are intentional cross-listings, not accidental duplicate extraction — the pairs sit in different playlists with different `index` values.
- `INFERRED`: `advertisedCount=0` is a harvest-schema placeholder, not a statement of playlist size; it must not be used as a denominator.
- `INFERRED`: the two identical "Parallelism" titles make lecture-number the only discriminator for those two rows.

## Limitations

- No truth source outside the packet was consulted; "0 mismatches" means internal consistency only (`LIMITATION`, source `#links[]` + thumbnail index).
- Root causes (why `advertisedCount` is 0, why numeric channel strings were stored) are `UNKNOWN` — no harvester logs are in scope.
- No claim is made about live playlist state today; the packet is a 2026-12-03 harvest.

## Unknowns

- Root cause of the 22 numeric channel values — `UNKNOWN`. Resolution step: inspect harvester logs for `tools/stremiium-playlist-vault/scripts/extract-playlist.mjs` runs and re-harvest channel handles.
- Root cause of `advertisedCount=0` — `UNKNOWN`. Resolution step: re-run extraction and record the API field from which advertised count is read.
- Whether any duplicate row has divergent metadata in a future harvest — `UNKNOWN`. Resolution step: re-run this audit per harvest and diff by `videoId`.

## Strategic filter

- **ADOPT** — the 127-row audit as the pre-flight check for every downstream consumer.
- **ADAPT** — de-duplicate on `videoId` for cost/curriculum, keep all 127 rows for provenance.
- **AVOID** — using `advertisedCount` as a coverage metric; "correcting" the `Tranformers` typo in the cited title.
- **BEAT** — add harvester-side assertions (`channelUrl` required, advertisedCount>0, channel handle format) so defects fail at harvest, not at analysis.

## Audit rows (127; axis = link rows in packet order)

| # | videoId | channelUrl | duplicated row | numeric channel value | duration check | thumb byte check | class |
|--- | --- | --- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | present | YES | no | ok | ok | SEEN |
| 002 | JNnUGln7C58 | present | no | no | ok | ok | SEEN |
| 003 | uoSynlTDyMs | present | YES | no | ok | ok | SEEN |
| 004 | l07K2cdLofM | present | no | no | ok | ok | SEEN |
| 005 | 1S5nJp-qRs8 | present | no | no | ok | ok | SEEN |
| 006 | nU2a2lm6vDE | present | YES | no | ok | ok | SEEN |
| 007 | 25KIyaeI_Fg | present | YES | no | ok | ok | SEEN |
| 008 | 3Vaj0Oka_t4 | present | YES | no | ok | ok | SEEN |
| 009 | S3bCDcJhz4s | present | YES | no | ok | ok | SEEN |
| 010 | GaIeu3npx04 | present | YES | no | ok | ok | SEEN |
| 011 | 114i2Kz-LZA | present | YES | no | ok | ok | SEEN |
| 012 | oyLUvz9nR6E | present | no | no | ok | ok | SEEN |
| 013 | iNaRBp4T57Q | present | no | no | ok | ok | SEEN |
| 014 | IvXTl3yj-4Y | present | no | no | ok | ok | SEEN |
| 015 | HpFdSlMeXzQ | present | no | no | ok | ok | SEEN |
| 016 | WUUq6TVAu8U | present | no | no | ok | ok | SEEN |
| 017 | agN3AlfGFrk | present | no | no | ok | ok | SEEN |
| 018 | _WaR2fjZpEQ | present | no | no | ok | ok | SEEN |
| 019 | tr-CUpw--ck | present | no | no | ok | ok | SEEN |
| 020 | Q86qzJ1K1Ss | present | YES | no | ok | ok | SEEN |
| 021 | 8fNP4N46RRo | present | YES | no | ok | ok | SEEN |
| 022 | h-7S6HNq0Vg | present | YES | no | ok | ok | SEEN |
| 023 | k5Fh-UgTuCo | present | YES | no | ok | ok | SEEN |
| 024 | PmW_TMQ3l0I | present | YES | no | ok | ok | SEEN |
| 025 | VlA_jt_3Qc4 | present | YES | no | ok | ok | SEEN |
| 026 | yT84Y5zCnaA | present | YES | no | ok | ok | SEEN |
| 027 | Ub3GoFaUcds | present | YES | no | ok | ok | SEEN |
| 028 | Q5baLehv5So | present | YES | no | ok | ok | SEEN |
| 029 | vRQs7qfIDaU | present | no | no | ok | ok | SEEN |
| 030 | ebnX5Ur1hBk | present | no | no | ok | ok | SEEN |
| 031 | SQ3fZ1sAqXI | MISSING | YES | YES | ok | ok | SEEN |
| 032 | UVX7SYGCKkA | MISSING | no | YES | ok | ok | SEEN |
| 033 | TO0CqzqiArM | MISSING | no | YES | ok | ok | SEEN |
| 034 | 35X6zlhoCy4 | MISSING | no | YES | ok | ok | SEEN |
| 035 | J7ruSOIzhrE | MISSING | no | YES | ok | ok | SEEN |
| 036 | vRTcE19M-KE | present | no | no | ok | ok | SEEN |
| 037 | 9vM4p9NN0Ts | present | no | no | ok | ok | SEEN |
| 038 | Ub3GoFaUcds | present | YES | no | ok | ok | SEEN |
| 039 | yT84Y5zCnaA | present | YES | no | ok | ok | SEEN |
| 040 | Q5baLehv5So | present | YES | no | ok | ok | SEEN |
| 041 | VlA_jt_3Qc4 | present | YES | no | ok | ok | SEEN |
| 042 | PmW_TMQ3l0I | present | YES | no | ok | ok | SEEN |
| 043 | k5Fh-UgTuCo | present | YES | no | ok | ok | SEEN |
| 044 | h-7S6HNq0Vg | present | YES | no | ok | ok | SEEN |
| 045 | 8fNP4N46RRo | present | YES | no | ok | ok | SEEN |
| 046 | Q86qzJ1K1Ss | present | YES | no | ok | ok | SEEN |
| 047 | JuoVZkPBiKk | present | no | no | ok | ok | SEEN |
| 048 | kuYAsz7zspQ | present | no | no | ok | ok | SEEN |
| 049 | lVynu4bo1rY | present | no | no | ok | ok | SEEN |
| 050 | cKSwj_qZ8Jg | present | no | no | ok | ok | SEEN |
| 051 | izZba4UA7iY | present | no | no | ok | ok | SEEN |
| 052 | xnDHaNUvHBg | present | no | no | ok | ok | SEEN |
| 053 | SzpOcwdIL0Y | present | no | no | ok | ok | SEEN |
| 054 | 6-cXp-aOmdg | present | no | no | ok | ok | SEEN |
| 055 | Q15rhEWZPQ4 | present | no | no | ok | ok | SEEN |
| 056 | EfM546A79aM | present | no | no | ok | ok | SEEN |
| 057 | vTfEyOyzV9E | present | no | no | ok | ok | SEEN |
| 058 | JpAxdTWQJxM | present | no | no | ok | ok | SEEN |
| 059 | -qm0ln33G24 | present | no | no | ok | ok | SEEN |
| 060 | 5sxHosTLPF8 | present | no | no | ok | ok | SEEN |
| 061 | 2oH6PWPrYFo | present | no | no | ok | ok | SEEN |
| 062 | dIFAi87Ws4E | present | no | no | ok | ok | SEEN |
| 063 | 26FtD08ZpOU | present | no | no | ok | ok | SEEN |
| 064 | 9EEm4iMAF5s | present | no | no | ok | ok | SEEN |
| 065 | -DGMjrOiyO8 | present | no | no | ok | ok | SEEN |
| 066 | ayABIBis9Q0 | present | no | no | ok | ok | SEEN |
| 067 | c_U-6OqbldQ | present | no | no | ok | ok | SEEN |
| 068 | UgOmrFkn9-U | present | no | no | ok | ok | SEEN |
| 069 | guNsMPj1U-c | present | no | no | ok | ok | SEEN |
| 070 | mIV5H0tSJPg | present | no | no | ok | ok | SEEN |
| 071 | CqYjJ7MXEeU | present | no | no | ok | ok | SEEN |
| 072 | KKJxzPxhkdo | present | no | no | ok | ok | SEEN |
| 073 | PLfVoP3Fn7g | present | no | no | ok | ok | SEEN |
| 074 | PcxUVCmvsAM | present | no | no | ok | ok | SEEN |
| 075 | PJT7T7cVYSQ | present | no | no | ok | ok | SEEN |
| 076 | tWAr06PTuiU | present | no | no | ok | ok | SEEN |
| 077 | 5fMOJxJ5Ezc | present | no | no | ok | ok | SEEN |
| 078 | QRcjIOnIeOo | present | no | no | ok | ok | SEEN |
| 079 | Is-1zHabOq8 | present | no | no | ok | ok | SEEN |
| 080 | ofsTGSeakbE | present | no | no | ok | ok | SEEN |
| 081 | tjiXhpruvkE | present | no | no | ok | ok | SEEN |
| 082 | ey3u041VYiM | present | no | no | ok | ok | SEEN |
| 083 | WZOqXkld9mk | present | no | no | ok | ok | SEEN |
| 084 | NB_4dkfJf_w | present | no | no | ok | ok | SEEN |
| 085 | dHqggovEOwk | present | no | no | ok | ok | SEEN |
| 086 | TPDiqPnJDTs | present | no | no | ok | ok | SEEN |
| 087 | sXPggianwos | present | no | no | ok | ok | SEEN |
| 088 | 6BXqKzOwObo | present | no | no | ok | ok | SEEN |
| 089 | iAvWWIDaUEw | present | no | no | ok | ok | SEEN |
| 090 | 0BsWItDlpxA | present | no | no | ok | ok | SEEN |
| 091 | tuAhkRhQq6A | present | no | no | ok | ok | SEEN |
| 092 | CAIoHdPI5mo | present | no | no | ok | ok | SEEN |
| 093 | xIQcWDrSrwo | present | no | no | ok | ok | SEEN |
| 094 | S0l-qUniC54 | present | no | no | ok | ok | SEEN |
| 095 | Kx5x3HYBDls | present | no | no | ok | ok | SEEN |
| 096 | q6VDs4B0dsY | present | no | no | ok | ok | SEEN |
| 097 | fpW3m_cEFJs | present | no | no | ok | ok | SEEN |
| 098 | _do3vOopK20 | present | no | no | ok | ok | SEEN |
| 099 | L14XWBvOCcU | present | no | no | ok | ok | SEEN |
| 100 | fKlO9Ss5bdA | present | no | no | ok | ok | SEEN |
| 101 | _JvTIUhdx-8 | present | no | no | ok | ok | SEEN |
| 102 | YOCwZu0pbPo | present | no | no | ok | ok | SEEN |
| 103 | SQ3fZ1sAqXI | MISSING | YES | YES | ok | ok | SEEN |
| 104 | msHyYioAyNE | MISSING | no | YES | ok | ok | SEEN |
| 105 | ptFiH_bHnJw | MISSING | no | YES | ok | ok | SEEN |
| 106 | LPv1KfUXLCo | MISSING | no | YES | ok | ok | SEEN |
| 107 | 6OBtO9niT00 | MISSING | no | YES | ok | ok | SEEN |
| 108 | E8Mju53VB00 | MISSING | no | YES | ok | ok | SEEN |
| 109 | l1RJcDjzK8M | MISSING | no | YES | ok | ok | SEEN |
| 110 | LHpr5ytssLo | MISSING | no | YES | ok | ok | SEEN |
| 111 | 6Q-ESEmDf4Q | MISSING | no | YES | ok | ok | SEEN |
| 112 | fcgPYo3OtV0 | MISSING | no | YES | ok | ok | SEEN |
| 113 | OSYuUqGBQxw | MISSING | no | YES | ok | ok | SEEN |
| 114 | x-R5l2HsXqM | MISSING | no | YES | ok | ok | SEEN |
| 115 | WePxmeXU1xg | MISSING | no | YES | ok | ok | SEEN |
| 116 | 9Cd0THLS1t0 | MISSING | no | YES | ok | ok | SEEN |
| 117 | Dfu7vC9jo4w | MISSING | no | YES | ok | ok | SEEN |
| 118 | 46f2QTDB08Q | MISSING | no | YES | ok | ok | SEEN |
| 119 | JdGFdViaOJk | MISSING | no | YES | ok | ok | SEEN |
| 120 | 114i2Kz-LZA | present | YES | no | ok | ok | SEEN |
| 121 | GaIeu3npx04 | present | YES | no | ok | ok | SEEN |
| 122 | S3bCDcJhz4s | present | YES | no | ok | ok | SEEN |
| 123 | 3Vaj0Oka_t4 | present | YES | no | ok | ok | SEEN |
| 124 | 25KIyaeI_Fg | present | YES | no | ok | ok | SEEN |
| 125 | nU2a2lm6vDE | present | YES | no | ok | ok | SEEN |
| 126 | uoSynlTDyMs | present | YES | no | ok | ok | SEEN |
| 127 | rkByitBwAQo | present | YES | no | ok | ok | SEEN |

## Closing report

- **Done:** 127-row audit, five checks each, defect counts with axes, zero silent corrections.
- **Evidence classes:** SEEN (checks), INFERRED (severity), UNKNOWN (root causes).
- **Files touched:** this dossier, `_generated/quality.md`.
- **Not done and why:** no harvester logs; no live API call.
- **Open gates:** harvest-schema assertion gate; channel-handle re-harvest gate.
- **Next action:** RND-19 files the six defects as contradictions; RND-20 verifies counts against source.
