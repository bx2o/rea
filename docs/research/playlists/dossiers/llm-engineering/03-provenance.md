# 03 — Channel & Provenance Analyst (RND-03)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Attribute each link to a publisher and grade the authority signals that can be observed from metadata alone. |
| Inputs | `docs/research/playlists/llm-engineering.json#links[].channel`, `#links[].channelUrl`, `#links[].sourcePlaylistId`; deterministic `_generated/provenance.md`. |
| Outputs | This dossier; a 127-row provenance table; an unresolved-channel register feeding `14-data-quality.md` and `19-contradictions.md`. |
| Owning council | C04 Strategy-Growth via `crd-research-ops`; C07 Rainmaker consulted for external speaker attribution; C01 Legal Compliance notified of attribution limits. |
| Evidence class | SEEN (channel string / handle / playlist ID), INFERRED (authority signal), UNKNOWN (semantic meaning of numeric channel strings). |
| Cross-reference | `01-link-inventory.md`; `02-title-semantics.md` (named speakers); ledger `L###-M`, `A-06`. |

## Process log (single focus: publisher attribution)

1. **DECLARE_FOCUS** — variable: `channel` + `channelUrl`. Dimension improved: distinguishing institutional handles from unresolved numeric strings.
2. **LOAD_ITEM** — read one row's channel fields at a time from `#links[i]`.
3. **EXTRACT** — copied both fields verbatim; grouped by exact channel string.
4. **GRADE** — string and URL SEEN; "institutional publisher" INFERRED from handle presence and name; meaning of `817K`-style values UNKNOWN.
5. **RECORD** — deterministic `_generated/provenance.md`: 127 rows, 22 rows flagged `— (absent)` for `channelUrl`.
6. **VERIFY** — Node distribution check returned `Stanford Online:67`, `NPTEL IIT Delhi:38`, numeric-looking values:22 (sum 127).
7. **IMPROVE** — split the authority signal into three explicit classes instead of a single "has authority" flag.
8. **ITERATE** — 127 rows processed in packet order.

## Evidence (Seen)

- `Stanford Online` appears on 67 link rows with `channelUrl: https://www.youtube.com/@stanfordonline`.
- `NPTEL IIT Delhi` appears on 38 link rows with `channelUrl: https://www.youtube.com/@npteliitd`.
- 22 link rows have no `channelUrl`; their `channel` values are numeric-looking strings: `817K` (2), `164K` (1), `126K` (1), `88K` (1), `72K` (1), `53K` (1), `49K` (1), `36K` (2), `30K` (2), `26K` (2), `25K` (1), `24K` (2), `38K` (1), `40K` (1), `62K` (1), `15K` (1), `33K` (1).
- Playlist owner field is empty (`channel: ""`) on all 6 playlist objects in `#playlists[]`; provenance rests on link rows only.

## Recovered Graph (Synthesised)

- `INFERRED`: two named institutional publishers account for 105/127 link rows; the remaining 22 rows are single course-series uploads whose publisher field appears to have captured a subscriber-count label instead of a channel name.
- `INFERRED`: the same `videoId` can carry different channel strings across playlists? **Not observed** — `SQ3fZ1sAqXI` carries `817K` in both of its two rows. No cross-playlist channel mismatch was found.
- `INFERRED`: named guest speakers in titles (`Josh Batson of Anthropic`, `Denny Zhou of Google Deepmind`) are speaker attributions, not publisher attributions; they remain SEEN as title text only.
- `INFERRED`: video `videoId=114i2Kz-LZA` is published by Stanford Online in both of its playlist placements.

## Limitations

- The numeric-looking channel values are `LIMITATION`: the field exists but does not resolve to a channel identity in this packet. Resolution: authenticated channel lookup or re-harvest that stores the handle.
- No subscriber counts, view counts, upload dates or descriptions exist in the packet; authority is graded on publisher name/handle only.
- The six playlist owner fields are empty strings — playlist-level provenance is `UNKNOWN`.

## Unknowns

- Real channel identity behind the 22 numeric-looking values — `UNKNOWN`; resolution: authenticated YouTube channel lookup keyed by `videoId`.
- Uploader of each video and whether the named guest speaker uploaded it — `UNKNOWN`; resolution: authenticated metadata fetch of the video description.
- Any claim of institutional endorsement of the programme — `UNKNOWN`; the corpus is public teaching material, not an endorsement.

## Strategic filter

- **ADOPT** — Stanford Online and NPTEL IIT Delhi as SEEN primary sources for course-structure reference.
- **ADAPT** — treat the 22 numeric channel rows as "publisher unresolved" and require a handle before any attribution is published externally.
- **AVOID** — presenting `817K`/`15K` as channel names or as subscriber counts; both are unverified readings.
- **BEAT** — add `channelHandle`, `channelId`, `uploadDate` and `viewCount` to a future harvest schema and re-run this role.

## Channel rows (127; axis = link rows in packet order)

| # | videoId | channel (SEEN) | channelUrl | authority signal (INFERRED) | class |
|--- | --- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 002 | JNnUGln7C58 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 003 | uoSynlTDyMs | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 004 | l07K2cdLofM | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 005 | 1S5nJp-qRs8 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 006 | nU2a2lm6vDE | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 007 | 25KIyaeI_Fg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 008 | 3Vaj0Oka_t4 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 009 | S3bCDcJhz4s | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 010 | GaIeu3npx04 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 011 | 114i2Kz-LZA | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 012 | oyLUvz9nR6E | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 013 | iNaRBp4T57Q | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 014 | IvXTl3yj-4Y | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 015 | HpFdSlMeXzQ | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 016 | WUUq6TVAu8U | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 017 | agN3AlfGFrk | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 018 | _WaR2fjZpEQ | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 019 | tr-CUpw--ck | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 020 | Q86qzJ1K1Ss | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 021 | 8fNP4N46RRo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 022 | h-7S6HNq0Vg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 023 | k5Fh-UgTuCo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 024 | PmW_TMQ3l0I | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 025 | VlA_jt_3Qc4 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 026 | yT84Y5zCnaA | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 027 | Ub3GoFaUcds | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 028 | Q5baLehv5So | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 029 | vRQs7qfIDaU | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 030 | ebnX5Ur1hBk | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 031 | SQ3fZ1sAqXI | 817K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 032 | UVX7SYGCKkA | 15K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 033 | TO0CqzqiArM | 26K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 034 | 35X6zlhoCy4 | 30K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 035 | J7ruSOIzhrE | 33K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 036 | vRTcE19M-KE | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 037 | 9vM4p9NN0Ts | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 038 | Ub3GoFaUcds | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 039 | yT84Y5zCnaA | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 040 | Q5baLehv5So | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 041 | VlA_jt_3Qc4 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 042 | PmW_TMQ3l0I | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 043 | k5Fh-UgTuCo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 044 | h-7S6HNq0Vg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 045 | 8fNP4N46RRo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 046 | Q86qzJ1K1Ss | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 047 | JuoVZkPBiKk | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 048 | kuYAsz7zspQ | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 049 | lVynu4bo1rY | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 050 | cKSwj_qZ8Jg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 051 | izZba4UA7iY | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 052 | xnDHaNUvHBg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 053 | SzpOcwdIL0Y | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 054 | 6-cXp-aOmdg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 055 | Q15rhEWZPQ4 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 056 | EfM546A79aM | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 057 | vTfEyOyzV9E | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 058 | JpAxdTWQJxM | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 059 | -qm0ln33G24 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 060 | 5sxHosTLPF8 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 061 | 2oH6PWPrYFo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 062 | dIFAi87Ws4E | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 063 | 26FtD08ZpOU | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 064 | 9EEm4iMAF5s | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 065 | -DGMjrOiyO8 | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 066 | ayABIBis9Q0 | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 067 | c_U-6OqbldQ | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 068 | UgOmrFkn9-U | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 069 | guNsMPj1U-c | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 070 | mIV5H0tSJPg | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 071 | CqYjJ7MXEeU | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 072 | KKJxzPxhkdo | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 073 | PLfVoP3Fn7g | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 074 | PcxUVCmvsAM | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 075 | PJT7T7cVYSQ | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 076 | tWAr06PTuiU | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 077 | 5fMOJxJ5Ezc | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 078 | QRcjIOnIeOo | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 079 | Is-1zHabOq8 | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 080 | ofsTGSeakbE | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 081 | tjiXhpruvkE | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 082 | ey3u041VYiM | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 083 | WZOqXkld9mk | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 084 | NB_4dkfJf_w | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 085 | dHqggovEOwk | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 086 | TPDiqPnJDTs | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 087 | sXPggianwos | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 088 | 6BXqKzOwObo | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 089 | iAvWWIDaUEw | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 090 | 0BsWItDlpxA | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 091 | tuAhkRhQq6A | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 092 | CAIoHdPI5mo | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 093 | xIQcWDrSrwo | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 094 | S0l-qUniC54 | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 095 | Kx5x3HYBDls | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 096 | q6VDs4B0dsY | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 097 | fpW3m_cEFJs | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 098 | _do3vOopK20 | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 099 | L14XWBvOCcU | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 100 | fKlO9Ss5bdA | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 101 | _JvTIUhdx-8 | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 102 | YOCwZu0pbPo | NPTEL IIT Delhi | https://www.youtube.com/@npteliitd | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 103 | SQ3fZ1sAqXI | 817K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 104 | msHyYioAyNE | 164K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 105 | ptFiH_bHnJw | 126K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 106 | LPv1KfUXLCo | 88K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 107 | 6OBtO9niT00 | 72K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 108 | E8Mju53VB00 | 53K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 109 | l1RJcDjzK8M | 49K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 110 | LHpr5ytssLo | 30K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 111 | 6Q-ESEmDf4Q | 36K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 112 | fcgPYo3OtV0 | 36K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 113 | OSYuUqGBQxw | 24K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 114 | x-R5l2HsXqM | 25K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 115 | WePxmeXU1xg | 26K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 116 | 9Cd0THLS1t0 | 24K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 117 | Dfu7vC9jo4w | 38K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 118 | 46f2QTDB08Q | 40K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 119 | JdGFdViaOJk | 62K | — (absent) | numeric-looking value; identity unresolved | SEEN (fields), INFERRED (signal) |
| 120 | 114i2Kz-LZA | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 121 | GaIeu3npx04 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 122 | S3bCDcJhz4s | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 123 | 3Vaj0Oka_t4 | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 124 | 25KIyaeI_Fg | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 125 | nU2a2lm6vDE | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 126 | uoSynlTDyMs | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |
| 127 | rkByitBwAQo | Stanford Online | https://www.youtube.com/@stanfordonline | institutional publisher; handle present | SEEN (fields), INFERRED (signal) |

## Closing report

- **Done:** 127-row channel attribution with explicit unresolved bucket of 22 rows.
- **Evidence classes:** SEEN (channel/handle strings), INFERRED (authority signal), UNKNOWN (numeric-value semantics, playlist owner).
- **Files touched:** this dossier, `_generated/provenance.md`; no source artefacts changed.
- **Not done and why:** no authenticated channel lookup; no credentials in this sandbox.
- **Open gates:** channel-identity resolution gate before external citation.
- **Next action:** RND-14 records the 22 unresolved values as data-quality defects; RND-19 files the playlist-owner contradiction.
