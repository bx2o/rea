# RND-03 — Channel & Provenance (one channel signal at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Attribute each link to a channel and assess authority signals available in metadata. |
| Inputs | `links[i].channel`, `links[i].channelUrl`, `playlists[j]` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `03-provenance.md`, provenance ledger claims. |
| Owning council | RND-03 provenance → research-ops / governance liaison. |
| Evidence class | SEEN (channel strings, URLs), INFERRED (authority tier). |
| Cross-reference | RND-01 inventory, RND-13 regulatory, RND-19 contradictions. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — channel, channelUrl and authority tier for one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Authority tier assigned by named channel map (institutional / practitioner / podcast / studio); never by assumed content..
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
- `playlists[j].channel` is empty on all 6 playlists while every video has a channel string (SEEN; see VC-C03).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Channel authority is not channel verification; subscriber counts, blue ticks and uploader identity are UNKNOWN. Resolution step: authenticated channel-page inspection.

### Provenance rows — 114 links

| # | videoId | channel | channelUrl | playlistId | authority signal (INFERRED) | publishedAt | class | citation |
|---|---|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-01-29 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[0].channel |
| 2 | -hJj5NpWUXQ | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-01-29 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[1].channel |
| 3 | m28RAgUySGQ | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-01-29 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[2].channel |
| 4 | ywOr4OYqXOs | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-01-31 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[3].channel |
| 5 | opEy6iN9kqc | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-02-01 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[4].channel |
| 6 | yQtUyBrRBx4 | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-02-01 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[5].channel |
| 7 | rs1md3e4aYU | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-02-03 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[6].channel |
| 8 | -oW4M3vpuRM | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-02-04 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[7].channel |
| 9 | mxVWyzzMOXM | Khan Academy | (absent) | PLCADCB4565CFACEBF | institutional; channelUrl absent | 2009-02-04 | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[8].channel |
| 10 | -HOKObVbKcQ | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[9].channel |
| 11 | ih7FXVFvlRM | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[10].channel |
| 12 | epwmaMeHLpg | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[11].channel |
| 13 | vHM9uYjUCzc | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[12].channel |
| 14 | cUmafE1lZgQ | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[13].channel |
| 15 | 1CeBW1pFDns | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[14].channel |
| 16 | BXToy8J7Bgk | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[15].channel |
| 17 | t0S55wvPJ9Y | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[16].channel |
| 18 | llnb30QEw_c | Stanford | https://www.youtube.com/@stanford | PLD4B36B6CAFD3E907 | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[17].channel |
| 19 | Ym4bCmbQrFk | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[18].channel |
| 20 | nNWbtNfFV8A | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[19].channel |
| 21 | ToDsGHOke10 | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[20].channel |
| 22 | fIq7VtnNNQc | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[21].channel |
| 23 | j7tzgH5ushk | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[22].channel |
| 24 | -jIn0PyR1R0 | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[23].channel |
| 25 | mZnfLhpaYzU | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[24].channel |
| 26 | C8EIhZXHyTk | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[25].channel |
| 27 | iSzye4uiMrc | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[26].channel |
| 28 | T9fsEoXgJks | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[27].channel |
| 29 | RbR0RA7ur3w | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[28].channel |
| 30 | Rwb1GRLM23g | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[29].channel |
| 31 | 3vP80NDP7N0 | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[30].channel |
| 32 | KlawGCDqTWw | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[31].channel |
| 33 | IvSQreKGeAM | Wayne Hu | https://www.youtube.com/@nogatekeepers | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | practitioner media; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[32].channel |
| 34 | Q1AoNzosCzU | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[33].channel |
| 35 | jcjUS-D62Ls | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[34].channel |
| 36 | h3haxLH9zxk | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[35].channel |
| 37 | SJFATi91ig8 | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[36].channel |
| 38 | Sgn5GPFF3m0 | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[37].channel |
| 39 | HrmunEW16Lc | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[38].channel |
| 40 | B8KG9tW6Nsk | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[39].channel |
| 41 | 5hPPFnKONh8 | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[40].channel |
| 42 | QNoBOU82J3w | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[41].channel |
| 43 | 5vaXt-Awuq4 | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[42].channel |
| 44 | 6r3RpEFWvYc | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[43].channel |
| 45 | T34T1sdZ7mk | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[44].channel |
| 46 | g0zHq5VkvRI | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[45].channel |
| 47 | fwe1rmtorAA | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[46].channel |
| 48 | YB1yMHediro | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[47].channel |
| 49 | 2gyS7M5Pkx0 | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[48].channel |
| 50 | u3Ng1tLxleo | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[49].channel |
| 51 | 3Z3yk7b0TeM | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[50].channel |
| 52 | XJh5FN5P9IE | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[51].channel |
| 53 | QPrDufeDAKE | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[52].channel |
| 54 | pvtn1cZ_OoE | Carta | https://www.youtube.com/@CartaInc | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | institutional; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[53].channel |
| 55 | G8JWbcPb0p8 | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[54].channel |
| 56 | TBv8_pakhrE | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[55].channel |
| 57 | TOVr_FD7RaQ | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[56].channel |
| 58 | IGXEg6XX6-0 | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[57].channel |
| 59 | vj3tzGnH2CY | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[58].channel |
| 60 | VYvbbtv55UA | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[59].channel |
| 61 | DQ1xc3AP9xg | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[60].channel |
| 62 | 5hVYNB2aGo4 | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[61].channel |
| 63 | J-xOQq4Zlh4 | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[62].channel |
| 64 | I5pBRHaQA_0 | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[63].channel |
| 65 | h-wyODf9nUc | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[64].channel |
| 66 | HZvEZpaKQWk | The J Curve Podcast | https://www.youtube.com/@TheJCurvePodcast | PLGM8lvS6OQe0 | interview podcast; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[65].channel |
| 67 | dYeyltWDlnA | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[66].channel |
| 68 | ESSQ7fiySNA | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[67].channel |
| 69 | 1qnfRArKk_c | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[68].channel |
| 70 | 0Urk71kEB38 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[69].channel |
| 71 | _8JpYiHGDF8 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[70].channel |
| 72 | ggVtQiKENIA | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[71].channel |
| 73 | l6ukPJTsz78 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[72].channel |
| 74 | 9JzD3RglsI8 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[73].channel |
| 75 | zaSUT8hqruU | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[74].channel |
| 76 | zQF-LkpT-b8 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[75].channel |
| 77 | jLTNwp_oIy4 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[76].channel |
| 78 | vgsZ2L8G4pk | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[77].channel |
| 79 | _UDCDmmfDVo | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[78].channel |
| 80 | xWHn_9hSpro | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[79].channel |
| 81 | VPSsS4A5WIQ | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[80].channel |
| 82 | uCOshmEOq5U | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[81].channel |
| 83 | AkX-ESN7Gdw | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[82].channel |
| 84 | qimLJ0KkWts | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[83].channel |
| 85 | 8tlhMzMQymM | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[84].channel |
| 86 | hPs7Ag3L1MY | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[85].channel |
| 87 | wvvzuQUVek0 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[86].channel |
| 88 | r0nXFoVrG6c | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[87].channel |
| 89 | TpvqwYx4apw | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[88].channel |
| 90 | t7-yHpJM1z8 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[89].channel |
| 91 | dQvRKQzXg8M | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[90].channel |
| 92 | 7YzWt-VRs7g | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[91].channel |
| 93 | IYQeqSJ-nt0 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[92].channel |
| 94 | ItEP-QMC3d0 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[93].channel |
| 95 | LuC-uc1xcHg | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[94].channel |
| 96 | BJc4CIyGD5I | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[95].channel |
| 97 | Q-L8nSUZalQ | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[96].channel |
| 98 | cmq79Kfw1Tc | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[97].channel |
| 99 | NTmKTiYMHCs | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[98].channel |
| 100 | 7ehk_cFEnTg | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[99].channel |
| 101 | cNh5PhSabvI | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[100].channel |
| 102 | 4O2nWZDxrUE | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[101].channel |
| 103 | PWvc2eoE9G0 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[102].channel |
| 104 | lZGGDNhcGwQ | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[103].channel |
| 105 | GHLDlBonw-w | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[104].channel |
| 106 | Xgxbp9Pk6Lg | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[105].channel |
| 107 | 91oxM4iZVlA | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[106].channel |
| 108 | npR-iF2ING4 | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[107].channel |
| 109 | 2IxeJbQ8c6g | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[108].channel |
| 110 | 1T9G1hz3q_M | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[109].channel |
| 111 | MrisUWUCCwY | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[110].channel |
| 112 | LfUqkrnxmOc | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[111].channel |
| 113 | 8lrESYTwkYc | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[112].channel |
| 114 | eyBjuPe3Ouc | Magnas Media | https://www.youtube.com/@MagnasMedia | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | production studio; channelUrl SEEN | (absent) | SEEN fields / INFERRED tier | docs/research/playlists/venture-capital.json#links[113].channel |

### Channel cohort distribution (counts name their axis)

| channel | links | with channelUrl | playlists represented | class |
|---|---|---|---|---|
| Khan Academy | 9 | 0 | PLCADCB4565CFACEBF | SEEN |
| Stanford | 9 | 9 | PLD4B36B6CAFD3E907 | SEEN |
| Wayne Hu | 15 | 15 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | SEEN |
| Carta | 21 | 21 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | SEEN |
| The J Curve Podcast | 12 | 12 | PLGM8lvS6OQe0 | SEEN |
| Magnas Media | 48 | 48 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | SEEN |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Institutional channels: Khan Academy (9), Stanford (9), Carta (21) = 39 links. | ADOPT | SEEN channel values; INFERRED authority tier. Content UNKNOWN. |
| Practitioner/podcast media: Wayne Hu (15), The J Curve Podcast (12), Magnas Media (48) = 75 links. | ADAPT | SEEN channel values; verify claims before reuse. |
| Playlist-level `channel` field empty on all 6 playlists. | AVOID | SEEN; use video-level channel only. See VC-C03. |

## Analysis

- 6 distinct video-level channels across 114 links (SEEN, computed).
- 105/114 links lack `publishedAt`; only the 9 Khan Academy links carry dates 2009-01-29…2009-02-04 (SEEN).
- 9/114 links lack `channelUrl`; all are Khan Academy (SEEN).
- No channel identity was independently verified against YouTube; authority is a metadata-only inference (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.
