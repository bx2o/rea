# 08 — Reconstruction Engineer (RND-08)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | State exactly what can and cannot be reconstructed from the harvested metadata and posters, one link at a time. |
| Inputs | `#links[]` field set; `thumbnail-index.json`; 109 archived JPEGs; capability probes from `video-metadata-forensics` skill and this session. |
| Outputs | This dossier; a per-link recoverability table; a recovery-step register used by `AAA-REVIEW.md` to check UNKNOWN discipline. |
| Owning council | C11 Dev Engineering with `crd-knowledge-flow` for reconstructability standards; C12 for extraction-boundary checks. |
| Evidence class | SEEN (fields/files), INFERRED (derived graphs), LIMITATION (capability boundary), UNKNOWN (content). |
| Cross-reference | `01-link-inventory.md`; `05-thumbnail-evidence.md`; `14-data-quality.md`; `19-contradictions.md`; ledger `A-05`, `A-12`. |

## Process log (single focus: recoverability boundary)

1. **DECLARE_FOCUS** — variable: field recoverability per link. Dimension improved: explicit separation of LIMITATION from UNKNOWN.
2. **LOAD_ITEM** — one row at a time from `#links[i]` and its poster entry.
3. **EXTRACT** — listed present fields, absent fields and artefact state.
4. **GRADE** — present field SEEN; unavailable capability LIMITATION; unavailable content UNKNOWN with named step.
5. **RECORD** — this dossier's per-link table (`quality` fragment) plus ledger `L###-VID`.
6. **VERIFY** — re-ran `command -v yt-dlp` and `command -v ffmpeg`: both absent. Timedtext probe for `rkByitBwAQo`: HTTP 200, 0 bytes. Byte-size check: 127/127 ok.
7. **IMPROVE** — converted "unknown channel" from UNKNOWN to LIMITATION-plus-UNKNOWN: the string is SEEN, its meaning is not.
8. **ITERATE** — 127 rows assessed in packet order.

## Evidence (Seen)

- Recoverable for every link row (127/127): `videoId`, `url`, `title`, `channel`, `duration`, `durationSeconds`, `thumbnail` URL, `index`, `sourcePlaylistId`.
- Recoverable for 105/127 rows: `channelUrl`. Absent on 22 rows.
- Thumbnail artefact recoverable for all 127 rows (109 unique files, HTTP 200, byte match).
- Visual motif recovered for 9 unique files by direct image read; see `05-thumbnail-evidence.md` for quoted text.
- Capability probes: `yt-dlp: ABSENT`, `ffmpeg: ABSENT`, `timedtext HTTP:200 bytes:0`.

## Recovered Graph (Synthesised)

- `INFERRED`: a metadata-only reconstruction can recover *identity, provenance label, advertised topic, placement and relative length*, but cannot recover *what is taught, which code is shown, or which claims are made*.
- `INFERRED`: the poster is the only non-text artefact that carries additional advertised topics beyond the title (e.g. "RAG, tool calling, harness" on `nU2a2lm6vDE.jpg`).
- `INFERRED`: the 36 cross-listed rows are reconstructable as a many-to-many graph; the two placements carry identical metadata, so no conflict of fields arises.
- `INFERRED`: a reconstruction that ignores axis labels will overstate content by 113,175 s (see `04-duration-pacing.md`).

## Limitations

- Login-gated captions and absent media tools are `LIMITATION` with reason retained: `video-metadata-forensics` §Boundaries (verified 2026-12-03) and this session's probes.
- The packet has no descriptions, upload dates, view counts, transcript tracks, chapters or comments; none can be reconstructed from title text.
- No REA engine installed and no target APK/ASAR artefacts — artefact-derived behaviour is out of scope.

## Unknowns

- In-video speech, code, diagrams and frames for all 127 links — `UNKNOWN`. Resolution step: authenticated caption/frame extraction with `yt-dlp` + `ffmpeg` on a credentialled machine.
- Semantic identity of 22 numeric channel values — `UNKNOWN`. Resolution step: authenticated channel lookup by `videoId`.
- Visual motif of 114 link rows (100 unique IDs) — `UNKNOWN`. Resolution step: open the cited JPEG and record motif with file citation.
- Completeness relative to the live playlists — `UNKNOWN`. Resolution step: re-harvest with `tools/stremiium-playlist-vault/scripts/extract-playlist.mjs` and compare counts.

## Strategic filter

- **ADOPT** — the metadata-only reconstruction as the evidence boundary for all downstream dossiers.
- **ADAPT** — the poster as limited supplementary evidence, graded per image.
- **AVOID** — inferring lecture content from course titles; silently upgrading LIMITATION to UNKNOWN.
- **BEAT** — build an `authenticated-enrichment` pass that adds captions, descriptions and chapters, then re-run this reconstruction to measure the recovered fraction.

## Per-link recoverability (127 rows; axis = link rows in packet order)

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

- **Done:** field-level recoverability for 127 rows, explicit capability boundaries, named resolution steps for every UNKNOWN.
- **Evidence classes:** SEEN, INFERRED, LIMITATION, UNKNOWN — all four present with citations.
- **Files touched:** this dossier.
- **Not done and why:** no authenticated extraction in this sandbox.
- **Open gates:** enrichment gate; channel-identity gate.
- **Next action:** RND-20 checks that no UNKNOWN lacks a resolution step; RND-16 mines reusable recovery techniques.
