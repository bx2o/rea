# RND-10 — Security Analyst (one risk signal at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Flag security- and safety-relevant title claims and define safe handling. |
| Inputs | `links[i].title`, `links[i].channel`, `links[i].url` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `10-security.md`, security ledger claims. |
| Owning council | RND-10 security → security council; external communications gated. |
| Evidence class | SEEN (title strings/URLs), UNKNOWN (in-video security content). |
| Cross-reference | RND-13 regulatory, RND-11 infrastructure, RND-19 contradictions. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — security-relevant keyword in one title..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — SECURITY_RE applied to verbatim title; hits are risk-topic flags, not findings about the video content..
7. `RECORD` — append one row per link to this dossier and one or more entries to `evidence-ledger.json`.
8. `VERIFY` — re-read `links[i]` and check the row byte-for-byte; zero mismatches on shared fields (SEEN).
9. `IMPROVE` — change exactly one dimension (see `18-optimisation-log.md`) and log before/after.
10. `ITERATE` — advance to the next link; iteration counter increments 1…114.

## Four evidentiary buckets

### Evidence (Seen)

- 114 link objects in `docs/research/playlists/venture-capital.json#links[0..113]` (SEEN).
- 6 playlist objects in `docs/research/playlists/venture-capital.json#playlists[0..5]` (SEEN).
- 114 archived JPEGs in `docs/research/playlists/thumbnails/venture-capital/` with HTTP 200 and byte sizes in `docs/research/playlists/thumbnails/venture-capital/thumbnail-index.json#entries[0..113]` (SEEN).

### Recovered Graph (Synthesised)

- Flattened playlist membership: each link carries `sourcePlaylistId` and `index` (SEEN → INFERRED mapping).
- Deterministic derived tags from `title`/`durationSeconds` only; rules named in this file (INFERRED).

### Limitations

- In-video speech, on-screen code, diagrams, frames and any transcript are UNKNOWN: caption endpoint returned HTTP 200 / 0 bytes and yt-dlp + ffmpeg are absent.
- No target APK/ASAR artefact and no installed REA engine; artefact-derived claims are out of scope (LIMITATION).
- YouTube URLs are third-party links; no link was opened for page content beyond the caption probe (LIMITATION).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Attacks, exploits, credential handling or fraud instructions inside videos are UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Security rows — 114 links

| # | videoId | risk keyword (SEEN) | risk topic (INFERRED) | safe handling | content status | citation |
|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[0].title |
| 2 | -hJj5NpWUXQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[1].title |
| 3 | m28RAgUySGQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[2].title |
| 4 | ywOr4OYqXOs | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[3].title |
| 5 | opEy6iN9kqc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[4].title |
| 6 | yQtUyBrRBx4 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[5].title |
| 7 | rs1md3e4aYU | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[6].title |
| 8 | -oW4M3vpuRM | bankruptcy | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[7].title |
| 9 | mxVWyzzMOXM | bankruptcy | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[8].title |
| 10 | -HOKObVbKcQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[9].title |
| 11 | ih7FXVFvlRM | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[10].title |
| 12 | epwmaMeHLpg | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[11].title |
| 13 | vHM9uYjUCzc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[12].title |
| 14 | cUmafE1lZgQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[13].title |
| 15 | 1CeBW1pFDns | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[14].title |
| 16 | BXToy8J7Bgk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[15].title |
| 17 | t0S55wvPJ9Y | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[16].title |
| 18 | llnb30QEw_c | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[17].title |
| 19 | Ym4bCmbQrFk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[18].title |
| 20 | nNWbtNfFV8A | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[19].title |
| 21 | ToDsGHOke10 | downturn | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[20].title |
| 22 | fIq7VtnNNQc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[21].title |
| 23 | j7tzgH5ushk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[22].title |
| 24 | -jIn0PyR1R0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[23].title |
| 25 | mZnfLhpaYzU | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[24].title |
| 26 | C8EIhZXHyTk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[25].title |
| 27 | iSzye4uiMrc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[26].title |
| 28 | T9fsEoXgJks | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[27].title |
| 29 | RbR0RA7ur3w | survive | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[28].title |
| 30 | Rwb1GRLM23g | dark side | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[29].title |
| 31 | 3vP80NDP7N0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[30].title |
| 32 | KlawGCDqTWw | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[31].title |
| 33 | IvSQreKGeAM | hate | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[32].title |
| 34 | Q1AoNzosCzU | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[33].title |
| 35 | jcjUS-D62Ls | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[34].title |
| 36 | h3haxLH9zxk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[35].title |
| 37 | SJFATi91ig8 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[36].title |
| 38 | Sgn5GPFF3m0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[37].title |
| 39 | HrmunEW16Lc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[38].title |
| 40 | B8KG9tW6Nsk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[39].title |
| 41 | 5hPPFnKONh8 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[40].title |
| 42 | QNoBOU82J3w | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[41].title |
| 43 | 5vaXt-Awuq4 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[42].title |
| 44 | 6r3RpEFWvYc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[43].title |
| 45 | T34T1sdZ7mk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[44].title |
| 46 | g0zHq5VkvRI | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[45].title |
| 47 | fwe1rmtorAA | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[46].title |
| 48 | YB1yMHediro | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[47].title |
| 49 | 2gyS7M5Pkx0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[48].title |
| 50 | u3Ng1tLxleo | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[49].title |
| 51 | 3Z3yk7b0TeM | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[50].title |
| 52 | XJh5FN5P9IE | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[51].title |
| 53 | QPrDufeDAKE | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[52].title |
| 54 | pvtn1cZ_OoE | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[53].title |
| 55 | G8JWbcPb0p8 | rejection | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[54].title |
| 56 | TBv8_pakhrE | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[55].title |
| 57 | TOVr_FD7RaQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[56].title |
| 58 | IGXEg6XX6-0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[57].title |
| 59 | vj3tzGnH2CY | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[58].title |
| 60 | VYvbbtv55UA | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[59].title |
| 61 | DQ1xc3AP9xg | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[60].title |
| 62 | 5hVYNB2aGo4 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[61].title |
| 63 | J-xOQq4Zlh4 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[62].title |
| 64 | I5pBRHaQA_0 | failed | financial-failure / rejection framing (title-level) | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[63].title |
| 65 | h-wyODf9nUc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[64].title |
| 66 | HZvEZpaKQWk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[65].title |
| 67 | dYeyltWDlnA | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[66].title |
| 68 | ESSQ7fiySNA | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[67].title |
| 69 | 1qnfRArKk_c | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[68].title |
| 70 | 0Urk71kEB38 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[69].title |
| 71 | _8JpYiHGDF8 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[70].title |
| 72 | ggVtQiKENIA | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[71].title |
| 73 | l6ukPJTsz78 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[72].title |
| 74 | 9JzD3RglsI8 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[73].title |
| 75 | zaSUT8hqruU | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[74].title |
| 76 | zQF-LkpT-b8 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[75].title |
| 77 | jLTNwp_oIy4 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[76].title |
| 78 | vgsZ2L8G4pk | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[77].title |
| 79 | _UDCDmmfDVo | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[78].title |
| 80 | xWHn_9hSpro | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[79].title |
| 81 | VPSsS4A5WIQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[80].title |
| 82 | uCOshmEOq5U | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[81].title |
| 83 | AkX-ESN7Gdw | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[82].title |
| 84 | qimLJ0KkWts | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[83].title |
| 85 | 8tlhMzMQymM | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[84].title |
| 86 | hPs7Ag3L1MY | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[85].title |
| 87 | wvvzuQUVek0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[86].title |
| 88 | r0nXFoVrG6c | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[87].title |
| 89 | TpvqwYx4apw | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[88].title |
| 90 | t7-yHpJM1z8 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[89].title |
| 91 | dQvRKQzXg8M | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[90].title |
| 92 | 7YzWt-VRs7g | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[91].title |
| 93 | IYQeqSJ-nt0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[92].title |
| 94 | ItEP-QMC3d0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[93].title |
| 95 | LuC-uc1xcHg | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[94].title |
| 96 | BJc4CIyGD5I | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[95].title |
| 97 | Q-L8nSUZalQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[96].title |
| 98 | cmq79Kfw1Tc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[97].title |
| 99 | NTmKTiYMHCs | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[98].title |
| 100 | 7ehk_cFEnTg | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[99].title |
| 101 | cNh5PhSabvI | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[100].title |
| 102 | 4O2nWZDxrUE | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[101].title |
| 103 | PWvc2eoE9G0 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[102].title |
| 104 | lZGGDNhcGwQ | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[103].title |
| 105 | GHLDlBonw-w | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[104].title |
| 106 | Xgxbp9Pk6Lg | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[105].title |
| 107 | 91oxM4iZVlA | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[106].title |
| 108 | npR-iF2ING4 | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[107].title |
| 109 | 2IxeJbQ8c6g | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[108].title |
| 110 | 1T9G1hz3q_M | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[109].title |
| 111 | MrisUWUCCwY | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[110].title |
| 112 | LfUqkrnxmOc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[111].title |
| 113 | 8lrESYTwkYc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[112].title |
| 114 | eyBjuPe3Ouc | (none) | no title-level signal | Treat as third-party claims; no credential use, no external posting, no regulated submission; POPIA mask before any public inference tier. | UNKNOWN | docs/research/playlists/venture-capital.json#links[113].title |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Failure/crash/bankruptcy titles (e.g. ToDsGHOke10, RbR0RA7ur3w, -oW4M3vpuRM, mxVWyzzMOXM). | ADAPT | SEEN titles; handle as risk education, not advice. |
| Investor-rejection shorts (QPrDufeDAKE, pvtn1cZ_OoE). | ADAPT | SEEN titles; no PII or private investor data may be added. |
| All 114 third-party video URLs. | AVOID | SEEN URLs; no automated interaction, credential use or download initiated. |

## Analysis

- No secrets, keys, OAuth tokens or personal data were copied into this dossier (SEEN by construction; strings are public titles only).
- No external communication, regulated submission or financial transaction occurred (SEEN — all writes are local markdown/JSON).
- Security relevance is a title-level flag only; content UNKNOWN (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
