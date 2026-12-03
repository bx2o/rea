# 03 — Channel & Provenance (RND-03)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** channel string, channel URL and authority signals

## Six-field record

| Field | Value |
|---|---|
| Purpose | Record who publishes each link and what authority signal the packet actually carries. |
| Inputs | links[].channel, channelUrl, publishedAt |
| Outputs | 110 provenance rows |
| Owning council | C09 (owner); C03 (record custody) |
| Evidence class | SEEN field presence; LIMITATION for subscriber-count strings |
| Cross-reference | 01-link-inventory.md, 14-data-quality.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — channel string, channel URL and authority signals.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only channel string, channel URL and authority signals fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Fightclub Belgium (10), Elena Bezborodova (13) and GrowthGrad (16) rows carry canonical channelUrl values [SEEN: links[].channelUrl].
- StoryChief rows (11) carry a named channel with no channelUrl but carry publishedAt 2021-10-11 [SEEN].
- Instagram-growth (28) and Simplilearn (32) rows carry no channelUrl and no publishedAt [SEEN absence].

### Recovered Graph (Synthesised)

- Named-channel and count-string rows cannot be compared on the same authority axis without a re-harvest [INFERRED].
- Only the 2021 StoryChief cohort has a date anchor; all other recency claims come from title strings [INFERRED].

### Limitations

- Subscriber-count strings (21K, 165K, 854K, 6.6M) are not channel identities.
- No uploader verification badge, subscriber history or ownership record exists in the packet.

### Unknowns

- Canonical channel identity for 60 count-string rows: UNKNOWN. Resolution: re-harvest channel name and @handle.
- Upload date for 99 rows: UNKNOWN. Resolution: authenticated metadata fetch.

## Item-level table — 110 rows, one row per link

| # | videoId | channel (verbatim) | channelUrl | authority signal | publishedAt | ledger |
|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-001 |
| 2 | _JcYeN0dgt0 | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-002 |
| 3 | F-bexPxacnc | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-003 |
| 4 | EgcMpCMYAcg | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-004 |
| 5 | MQxsOUXrMm0 | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-005 |
| 6 | _Sp_iRIK_Io | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-006 |
| 7 | kaoAxf_ctTw | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-007 |
| 8 | A9ol2cgke64 | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-008 |
| 9 | e7GTK3oU3tI | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-009 |
| 10 | 8Ea4j7PqW2s | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-010 |
| 11 | hq5-HV0vZ5M | StoryChief - Your Content Marketing Workspace | ABSENT | SEEN: named channel, no channelUrl | 2021-10-11 | MG-011 |
| 12 | qqwPF5c6QPQ | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-012 |
| 13 | y7wm7GaThpk | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-013 |
| 14 | 4hWKC0k7v2k | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-014 |
| 15 | CiOjmMKtDuA | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-015 |
| 16 | 2yJtm16KOF8 | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-016 |
| 17 | 6Zr08bDfdDE | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-017 |
| 18 | bbN6_k8SJOE | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-018 |
| 19 | -flpdJkQDe8 | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-019 |
| 20 | a7udH3zk2yc | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-020 |
| 21 | y-vZssVN6F8 | Fightclub Belgium | https://www.youtube.com/@Fightclub_BE | SEEN: canonical @handle present | ABSENT | MG-021 |
| 22 | M3LDp1KjCto | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-022 |
| 23 | -ge8FP8fgiU | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-023 |
| 24 | KoAG0aHxiE0 | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-024 |
| 25 | kVC9ukHpa7A | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-025 |
| 26 | B277La5WTdI | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-026 |
| 27 | ziPtzH-5-vw | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-027 |
| 28 | jgJXyEy1RHQ | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-028 |
| 29 | xnUrwCL_v3o | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-029 |
| 30 | NFvxRYOZaQI | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-030 |
| 31 | Ss640ZCVXNk | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-031 |
| 32 | YfkIQ40SMpQ | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-032 |
| 33 | Zfnnu3pPgGY | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-033 |
| 34 | 0UURl21dwAs | Elena Bezborodova | https://www.youtube.com/@ElenaBezborodova | SEEN: canonical @handle present | ABSENT | MG-034 |
| 35 | XmAIS4I6q1Y | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-035 |
| 36 | -qSQHU7pwSk | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-036 |
| 37 | H1kXVVKw0Jc | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-037 |
| 38 | xVjucfwS93s | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-038 |
| 39 | bXEtQgNcZB0 | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-039 |
| 40 | CfvL_Wrouj0 | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-040 |
| 41 | Rd0e8XRQezE | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-041 |
| 42 | PUyIBwEXDZA | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-042 |
| 43 | DaOr3GYlFHs | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-043 |
| 44 | YFYldYpwAPY | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-044 |
| 45 | 4fPlIDEmQfE | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-045 |
| 46 | XWaEkxyhU0w | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-046 |
| 47 | ONKvSSRYggo | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-047 |
| 48 | T_xGal71aws | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-048 |
| 49 | KEimFcoRLeE | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-049 |
| 50 | _2xtMmlaLW0 | GrowthGrad | https://www.youtube.com/@GrowthGrad | SEEN: canonical @handle present | ABSENT | MG-050 |
| 51 | QSNU1_71nLo | 21K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-051 |
| 52 | 03BNd8ygnq8 | 142K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-052 |
| 53 | vKPeVDiEkhQ | 78K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-053 |
| 54 | N5dFu0wKqEs | 30K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-054 |
| 55 | NBEQl-4euUo | 11K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-055 |
| 56 | Ddn_xrtCxEE | 21K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-056 |
| 57 | hoVC2W0p0Zg | 49K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-057 |
| 58 | b9yqzV4YOoI | 16K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-058 |
| 59 | Ebai7KoxndQ | 15K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-059 |
| 60 | Iyku0LS8m4w | 20K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-060 |
| 61 | xVe8t33lEjc | 3.5K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-061 |
| 62 | uhbeDrdmCoI | 94K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-062 |
| 63 | -wXGAL67yL8 | 17K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-063 |
| 64 | vuaxy1NLAQ8 | 60K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-064 |
| 65 | VwlrLFQwaNc | 28K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-065 |
| 66 | 1fexs1c2BcY | 11K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-066 |
| 67 | DqouVa368SI | 49K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-067 |
| 68 | 82TZs0_ofGA | 7.1K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-068 |
| 69 | _usX3A8zFJE | 14K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-069 |
| 70 | WwSyTBjQos8 | 12K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-070 |
| 71 | 5SrHR3bZRIc | 65K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-071 |
| 72 | MaobG2FlARU | 26K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-072 |
| 73 | MbHHTI0MDqk | 62K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-073 |
| 74 | g0ltgWeVQmE | 42K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-074 |
| 75 | Xz9K8itXDJU | 19K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-075 |
| 76 | lEXW6o8m21M | 18K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-076 |
| 77 | DLezXjpQosA | 165K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-077 |
| 78 | acvfHzIs8lM | 47K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-078 |
| 79 | qnBhOVH1QQ8 | 854K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-079 |
| 80 | 5altc8xTzBg | 172K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-080 |
| 81 | HJIwjXf9YFs | 49K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-081 |
| 82 | Vrh-ZgbWdhc | 19K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-082 |
| 83 | yPzHibZF1Yk | 13K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-083 |
| 84 | 1p2XsiocYcM | 16K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-084 |
| 85 | mHWL_Vt0tEo | 35K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-085 |
| 86 | zswJO8jxyuw | 7.5K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-086 |
| 87 | j7gXepN1nJI | 39K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-087 |
| 88 | 6L3X-9RW3MM | 6.9K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-088 |
| 89 | Ci_qMjf8JRg | 86K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-089 |
| 90 | bixR-KIJKYM | 6.6M | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-090 |
| 91 | gNBXwFsNm-8 | 200K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-091 |
| 92 | fsDwHJa_xcE | 304K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-092 |
| 93 | nU-IIXBWlS4 | 4.2M | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-093 |
| 94 | zieh2hr1toQ | 25K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-094 |
| 95 | 44trTB16YV4 | 131K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-095 |
| 96 | RkiX6zcjJBk | 111K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-096 |
| 97 | mHnN_dhCVt4 | 16K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-097 |
| 98 | YkDXgJLpLVI | 79K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-098 |
| 99 | 4PMlwLmSKNU | 39K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-099 |
| 100 | KEirK5QWgrA | 250K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-100 |
| 101 | mMvoA1k_qHA | 191K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-101 |
| 102 | RRPuWPtT7YY | 65K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-102 |
| 103 | Qs0_Qu22v4M | 1M | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-103 |
| 104 | SGZr1da5tH8 | 30K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-104 |
| 105 | 5qEbCaEWju0 | 69K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-105 |
| 106 | 6McePZz4XZM | 54K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-106 |
| 107 | LRM2wZ3BLG0 | 31K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-107 |
| 108 | z3CEHPsxkwQ | 31K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-108 |
| 109 | qbH8jH1gg-g | 64K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-109 |
| 110 | OJ7D66gUACU | 50K | ABSENT | LIMITATION: subscriber-count string, not channel identity | ABSENT | MG-110 |

## Analysis

Provenance is split into three incompatible shapes. Thirty-nine rows (Fightclub 10 + Elena 13 + GrowthGrad 16) provide both a name and a canonical @handle. Eleven StoryChief rows provide a name, a publication date and no handle. Sixty rows (Instagram 28 + Simplilearn 32) provide only a subscriber-count string. The mismatch is recorded in CRD-MG-002 and not repaired here, because the specialist rule forbids silent correction. Authority signals are therefore graded by what exists: handle presence is SEEN, count-string is LIMITATION, and identity behind the count is UNKNOWN. This matters for marketing because an "authority" claim built on these rows would be citing a display number, not a verified channel.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT handle-backed provenance (39 rows). ADAPT named-channel-only rows with a citation. AVOID using subscriber-count strings as authority evidence. BEAT by re-harvesting canonical identity for all 110.

## Closing report

Done: 110 provenance rows. Not done: ownership verification and badge checks. Open gates: C01 if any provenance claim becomes public. Next action: repair CRD-MG-002 in a re-harvest pass.
