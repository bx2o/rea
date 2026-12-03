# 14 — Data-Quality Audit (RND-14)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** duplicates, missing fields and count mismatches

## Six-field record

| Field | Value |
|---|---|
| Purpose | Audit the packet against itself and the thumbnail archive. |
| Inputs | packet + thumbnail index + byte-level file inspection |
| Outputs | 110 data-quality rows |
| Owning council | C03 Admin-Knowledge / C01 |
| Evidence class | SEEN counts and field presence |
| Cross-reference | 19-contradictions.md, evidence-ledger.json |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — duplicates, missing fields and count mismatches.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only duplicates, missing fields and count mismatches fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- links.length = 110, unique videoIds = 110, totalLinks = 110, playlistCount = 6 [SEEN].
- Thumbnail index downloaded = 110 and entries.length = 110; every link matches one entry [SEEN].
- advertisedCount = 0 on all six playlists while extractedCount sums to 110 [SEEN].
- 99 thumbnail files are WebP under .jpg names; 11 are true JPEG [SEEN].

### Recovered Graph (Synthesised)

- The corpus is complete at the link and thumbnail level but inconsistent at the field-semantics level [INFERRED].
- Missingness is structured by cohort (StoryChief: duration; everyone but StoryChief: publishedAt) [INFERRED].

### Limitations

- No duplicate videoId exists, so "duplicates" resolve to topical overlap only.
- Count mismatch cannot be resolved without re-harvest.

### Unknowns

- Meaning of advertisedCount 0: UNKNOWN. Resolution: field documentation or re-harvest.
- Whether the WebP/.jpg mismatch affects any downstream consumer: UNKNOWN. Resolution: test the consumer.

## Item-level table — 110 rows, one row per link

| # | videoId | fields present | fields absent | anomaly flags | ledger |
|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-001 |
| 2 | _JcYeN0dgt0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-002 |
| 3 | F-bexPxacnc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-003 |
| 4 | EgcMpCMYAcg | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-004 |
| 5 | MQxsOUXrMm0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-005 |
| 6 | _Sp_iRIK_Io | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-006 |
| 7 | kaoAxf_ctTw | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-007 |
| 8 | A9ol2cgke64 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-008 |
| 9 | e7GTK3oU3tI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-009 |
| 10 | 8Ea4j7PqW2s | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-010 |
| 11 | hq5-HV0vZ5M | videoId,title,channel,url,thumbnail,index,sourcePlaylistId | duration,channelUrl | duration absent/zero; channelUrl absent | MG-011 |
| 12 | qqwPF5c6QPQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-012 |
| 13 | y7wm7GaThpk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-013 |
| 14 | 4hWKC0k7v2k | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-014 |
| 15 | CiOjmMKtDuA | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-015 |
| 16 | 2yJtm16KOF8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-016 |
| 17 | 6Zr08bDfdDE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-017 |
| 18 | bbN6_k8SJOE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-018 |
| 19 | -flpdJkQDe8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-019 |
| 20 | a7udH3zk2yc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-020 |
| 21 | y-vZssVN6F8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-021 |
| 22 | M3LDp1KjCto | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-022 |
| 23 | -ge8FP8fgiU | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-023 |
| 24 | KoAG0aHxiE0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-024 |
| 25 | kVC9ukHpa7A | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-025 |
| 26 | B277La5WTdI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-026 |
| 27 | ziPtzH-5-vw | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-027 |
| 28 | jgJXyEy1RHQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-028 |
| 29 | xnUrwCL_v3o | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-029 |
| 30 | NFvxRYOZaQI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-030 |
| 31 | Ss640ZCVXNk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-031 |
| 32 | YfkIQ40SMpQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-032 |
| 33 | Zfnnu3pPgGY | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-033 |
| 34 | 0UURl21dwAs | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-034 |
| 35 | XmAIS4I6q1Y | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-035 |
| 36 | -qSQHU7pwSk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-036 |
| 37 | H1kXVVKw0Jc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-037 |
| 38 | xVjucfwS93s | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-038 |
| 39 | bXEtQgNcZB0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-039 |
| 40 | CfvL_Wrouj0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-040 |
| 41 | Rd0e8XRQezE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-041 |
| 42 | PUyIBwEXDZA | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-042 |
| 43 | DaOr3GYlFHs | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-043 |
| 44 | YFYldYpwAPY | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-044 |
| 45 | 4fPlIDEmQfE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-045 |
| 46 | XWaEkxyhU0w | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-046 |
| 47 | ONKvSSRYggo | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-047 |
| 48 | T_xGal71aws | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-048 |
| 49 | KEimFcoRLeE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-049 |
| 50 | _2xtMmlaLW0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | publishedAt | publishedAt absent; WebP bytes under .jpg name | MG-050 |
| 51 | QSNU1_71nLo | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-051 |
| 52 | 03BNd8ygnq8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-052 |
| 53 | vKPeVDiEkhQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-053 |
| 54 | N5dFu0wKqEs | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-054 |
| 55 | NBEQl-4euUo | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-055 |
| 56 | Ddn_xrtCxEE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-056 |
| 57 | hoVC2W0p0Zg | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-057 |
| 58 | b9yqzV4YOoI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-058 |
| 59 | Ebai7KoxndQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-059 |
| 60 | Iyku0LS8m4w | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-060 |
| 61 | xVe8t33lEjc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-061 |
| 62 | uhbeDrdmCoI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-062 |
| 63 | -wXGAL67yL8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-063 |
| 64 | vuaxy1NLAQ8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-064 |
| 65 | VwlrLFQwaNc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-065 |
| 66 | 1fexs1c2BcY | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-066 |
| 67 | DqouVa368SI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-067 |
| 68 | 82TZs0_ofGA | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-068 |
| 69 | _usX3A8zFJE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-069 |
| 70 | WwSyTBjQos8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-070 |
| 71 | 5SrHR3bZRIc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-071 |
| 72 | MaobG2FlARU | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-072 |
| 73 | MbHHTI0MDqk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-073 |
| 74 | g0ltgWeVQmE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-074 |
| 75 | Xz9K8itXDJU | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-075 |
| 76 | lEXW6o8m21M | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-076 |
| 77 | DLezXjpQosA | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-077 |
| 78 | acvfHzIs8lM | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-078 |
| 79 | qnBhOVH1QQ8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-079 |
| 80 | 5altc8xTzBg | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-080 |
| 81 | HJIwjXf9YFs | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-081 |
| 82 | Vrh-ZgbWdhc | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-082 |
| 83 | yPzHibZF1Yk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-083 |
| 84 | 1p2XsiocYcM | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-084 |
| 85 | mHWL_Vt0tEo | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-085 |
| 86 | zswJO8jxyuw | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-086 |
| 87 | j7gXepN1nJI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-087 |
| 88 | 6L3X-9RW3MM | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-088 |
| 89 | Ci_qMjf8JRg | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-089 |
| 90 | bixR-KIJKYM | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-090 |
| 91 | gNBXwFsNm-8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-091 |
| 92 | fsDwHJa_xcE | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-092 |
| 93 | nU-IIXBWlS4 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-093 |
| 94 | zieh2hr1toQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-094 |
| 95 | 44trTB16YV4 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-095 |
| 96 | RkiX6zcjJBk | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-096 |
| 97 | mHnN_dhCVt4 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-097 |
| 98 | YkDXgJLpLVI | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-098 |
| 99 | 4PMlwLmSKNU | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-099 |
| 100 | KEirK5QWgrA | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-100 |
| 101 | mMvoA1k_qHA | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-101 |
| 102 | RRPuWPtT7YY | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-102 |
| 103 | Qs0_Qu22v4M | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-103 |
| 104 | SGZr1da5tH8 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-104 |
| 105 | 5qEbCaEWju0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-105 |
| 106 | 6McePZz4XZM | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-106 |
| 107 | LRM2wZ3BLG0 | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-107 |
| 108 | z3CEHPsxkwQ | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-108 |
| 109 | qbH8jH1gg-g | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-109 |
| 110 | OJ7D66gUACU | videoId,title,channel,url,thumbnail,index,sourcePlaylistId,duration,durationSeconds | channelUrl,publishedAt | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | MG-110 |

## Analysis

Structural completeness is good: 110 declared, 110 present, 110 unique, 110 thumbnails downloaded with http 200 and 110 matching archive entries. Field quality is uneven. All 11 StoryChief rows lack duration; 99 rows lack publishedAt; 71 rows lack channelUrl (11 StoryChief + 60 count-string rows). The channel field changes meaning between cohorts — a name for 50 rows and a subscriber-count string for 60 — which is the most consequential defect because it silently changes the axis of any authority comparison. The thumbnail extension defect affects 99 files. None of these defects is corrected in place: each is recorded once in 19-contradictions.md and mirrored in the per-row anomaly column. This preserves byte-exact fidelity to the source packets.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the structural completeness. ADAPT downstream consumers to the WebP reality. AVOID treating 0 as a real value for advertisedCount or duration. BEAT by re-harvesting with a typed schema.

## Closing report

Done: 110 audit rows and 14 registered contradictions. Not done: in-place repairs. Open gates: none internal. Next action: queue CRD-MG-001/002/003/006/007 to crd-research-ops for re-harvest.
