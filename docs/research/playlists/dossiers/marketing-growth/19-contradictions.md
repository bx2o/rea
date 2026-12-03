# 19 — Contradiction Register (RND-19)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** conflicts between sources, recorded and never harmonised

## Six-field record

| Field | Value |
|---|---|
| Purpose | Keep every disagreement visible with its source, class and resolution step. |
| Inputs | all dossiers + packet + thumbnail archive + governance atoms |
| Outputs | 14 registered contradictions + 110-row scan coverage |
| Owning council | C01 Legal / C03 (crd-research-ops queue) |
| Evidence class | SEEN strings and counts; INFERRED conflicts |
| Cross-reference | 14-data-quality.md, 13-regulatory.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — conflicts between sources, recorded and never harmonised.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only conflicts between sources, recorded and never harmonised fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- 14 contradictions are registered with a, b, source, class, status and resolution step [SEEN].
- No contradiction was silently corrected in any dossier row [SEEN].

### Recovered Graph (Synthesised)

- Three contradictions are structural (counts, channel semantics, thumbnail container); eleven are semantic or claim-level [INFERRED].
- Two contradictions are HELD under C01 (unverifiable claims and copy/steal framing) [INFERRED].

### Limitations

- Conflicts are recorded, not arbitrated; arbitration belongs to SC within 24 h under R3.
- No source is declared authoritative over another here.

### Unknowns

- Resolution of each contradiction: UNKNOWN until the named step is performed.

## Item-level table — 110 rows, one row per link

| # | videoId | claim scan | anomaly | gate | ledger |
|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-001 |
| 2 | _JcYeN0dgt0 | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-002 |
| 3 | F-bexPxacnc | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-003 |
| 4 | EgcMpCMYAcg | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-004 |
| 5 | MQxsOUXrMm0 | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-005 |
| 6 | _Sp_iRIK_Io | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-006 |
| 7 | kaoAxf_ctTw | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-007 |
| 8 | A9ol2cgke64 | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-008 |
| 9 | e7GTK3oU3tI | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-009 |
| 10 | 8Ea4j7PqW2s | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-010 |
| 11 | hq5-HV0vZ5M | no numeric/claim strings | duration absent/zero; channelUrl absent | C01 HELD | MG-011 |
| 12 | qqwPF5c6QPQ | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-012 |
| 13 | y7wm7GaThpk | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-013 |
| 14 | 4hWKC0k7v2k | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-014 |
| 15 | CiOjmMKtDuA | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-015 |
| 16 | 2yJtm16KOF8 | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-016 |
| 17 | 6Zr08bDfdDE | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-017 |
| 18 | bbN6_k8SJOE | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-018 |
| 19 | -flpdJkQDe8 | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-019 |
| 20 | a7udH3zk2yc | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-020 |
| 21 | y-vZssVN6F8 | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-021 |
| 22 | M3LDp1KjCto | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-022 |
| 23 | -ge8FP8fgiU | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-023 |
| 24 | KoAG0aHxiE0 | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-024 |
| 25 | kVC9ukHpa7A | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-025 |
| 26 | B277La5WTdI | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-026 |
| 27 | ziPtzH-5-vw | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-027 |
| 28 | jgJXyEy1RHQ | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-028 |
| 29 | xnUrwCL_v3o | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-029 |
| 30 | NFvxRYOZaQI | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-030 |
| 31 | Ss640ZCVXNk | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-031 |
| 32 | YfkIQ40SMpQ | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-032 |
| 33 | Zfnnu3pPgGY | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-033 |
| 34 | 0UURl21dwAs | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-034 |
| 35 | XmAIS4I6q1Y | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-035 |
| 36 | -qSQHU7pwSk | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-036 |
| 37 | H1kXVVKw0Jc | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-037 |
| 38 | xVjucfwS93s | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-038 |
| 39 | bXEtQgNcZB0 | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-039 |
| 40 | CfvL_Wrouj0 | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-040 |
| 41 | Rd0e8XRQezE | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-041 |
| 42 | PUyIBwEXDZA | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-042 |
| 43 | DaOr3GYlFHs | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-043 |
| 44 | YFYldYpwAPY | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-044 |
| 45 | 4fPlIDEmQfE | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-045 |
| 46 | XWaEkxyhU0w | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-046 |
| 47 | ONKvSSRYggo | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-047 |
| 48 | T_xGal71aws | claim strings present | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-048 |
| 49 | KEimFcoRLeE | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-049 |
| 50 | _2xtMmlaLW0 | no numeric/claim strings | publishedAt absent; WebP bytes under .jpg name | C01 HELD | MG-050 |
| 51 | QSNU1_71nLo | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-051 |
| 52 | 03BNd8ygnq8 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-052 |
| 53 | vKPeVDiEkhQ | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-053 |
| 54 | N5dFu0wKqEs | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-054 |
| 55 | NBEQl-4euUo | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-055 |
| 56 | Ddn_xrtCxEE | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-056 |
| 57 | hoVC2W0p0Zg | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-057 |
| 58 | b9yqzV4YOoI | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-058 |
| 59 | Ebai7KoxndQ | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-059 |
| 60 | Iyku0LS8m4w | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-060 |
| 61 | xVe8t33lEjc | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-061 |
| 62 | uhbeDrdmCoI | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-062 |
| 63 | -wXGAL67yL8 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-063 |
| 64 | vuaxy1NLAQ8 | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-064 |
| 65 | VwlrLFQwaNc | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-065 |
| 66 | 1fexs1c2BcY | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-066 |
| 67 | DqouVa368SI | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-067 |
| 68 | 82TZs0_ofGA | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-068 |
| 69 | _usX3A8zFJE | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-069 |
| 70 | WwSyTBjQos8 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-070 |
| 71 | 5SrHR3bZRIc | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-071 |
| 72 | MaobG2FlARU | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-072 |
| 73 | MbHHTI0MDqk | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-073 |
| 74 | g0ltgWeVQmE | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-074 |
| 75 | Xz9K8itXDJU | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-075 |
| 76 | lEXW6o8m21M | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-076 |
| 77 | DLezXjpQosA | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-077 |
| 78 | acvfHzIs8lM | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-078 |
| 79 | qnBhOVH1QQ8 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-079 |
| 80 | 5altc8xTzBg | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-080 |
| 81 | HJIwjXf9YFs | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-081 |
| 82 | Vrh-ZgbWdhc | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-082 |
| 83 | yPzHibZF1Yk | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-083 |
| 84 | 1p2XsiocYcM | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-084 |
| 85 | mHWL_Vt0tEo | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-085 |
| 86 | zswJO8jxyuw | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-086 |
| 87 | j7gXepN1nJI | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-087 |
| 88 | 6L3X-9RW3MM | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-088 |
| 89 | Ci_qMjf8JRg | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-089 |
| 90 | bixR-KIJKYM | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-090 |
| 91 | gNBXwFsNm-8 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-091 |
| 92 | fsDwHJa_xcE | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-092 |
| 93 | nU-IIXBWlS4 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-093 |
| 94 | zieh2hr1toQ | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-094 |
| 95 | 44trTB16YV4 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-095 |
| 96 | RkiX6zcjJBk | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-096 |
| 97 | mHnN_dhCVt4 | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-097 |
| 98 | YkDXgJLpLVI | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-098 |
| 99 | 4PMlwLmSKNU | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-099 |
| 100 | KEirK5QWgrA | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-100 |
| 101 | mMvoA1k_qHA | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-101 |
| 102 | RRPuWPtT7YY | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-102 |
| 103 | Qs0_Qu22v4M | claim strings present | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-103 |
| 104 | SGZr1da5tH8 | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-104 |
| 105 | 5qEbCaEWju0 | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-105 |
| 106 | 6McePZz4XZM | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-106 |
| 107 | LRM2wZ3BLG0 | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-107 |
| 108 | z3CEHPsxkwQ | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-108 |
| 109 | qbH8jH1gg-g | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-109 |
| 110 | OJ7D66gUACU | no numeric/claim strings | channelUrl absent; publishedAt absent; channel is subscriber-count string; WebP bytes under .jpg name | C01 HELD | MG-110 |

## Analysis

### Registered contradictions

- **CRD-MG-001 — Advertised vs extracted playlist count** · a: advertisedCount = 0 for all six playlists · b: extractedCount = 11/10/13/16/28/32 (sum 110) · source: docs/research/playlists/marketing-growth.json playlists[].advertisedCount / extractedCount · class: SEEN · status: Open — queued to crd-research-ops · resolution: Re-harvest playlist metadata or record advertisedCount as ABSENT rather than 0.
- **CRD-MG-002 — channel field semantics** · a: StoryChief / Fightclub / Elena / GrowthGrad rows carry channel names · b: Instagram + Simplilearn rows carry subscriber-count strings (e.g. 21K, 6.6M, 854K) that are not channel identities · source: docs/research/playlists/marketing-growth.json links[].channel · class: SEEN · status: Open — not harmonised · resolution: Re-harvest canonical channel names and channelUrl for the 60 affected rows.
- **CRD-MG-003 — Thumbnail extension vs container** · a: Archive files are named .jpg · b: 99/110 files are WebP/VP8 336x188; only 11 are JPEG 480x360 · source: docs/research/playlists/thumbnails/marketing-growth/thumbnail-index.json + byte-level container inspection · class: SEEN · status: Open — recorded, files not renamed · resolution: Repair harvester to write extension matching served content-type.
- **CRD-MG-004 — Temporal claim: 2027 vs 2026/2025** · a: Playlist title "Digital Marketing Full Course [2027 Updated]" and video "…2027 In 24 Hrs" · b: harvestedAt 2026-12-03; sibling titles use 2026 and 2025 · source: docs/research/playlists/marketing-growth.json playlists[5].title, links[110].title, harvestedAt · class: SEEN strings / INFERRED conflict · status: Open — claim truth UNKNOWN · resolution: Verify upload/update dates from authoritative channel page before any public use; C01 gate.
- **CRD-MG-005 — 2026 playlist with 2025 items** · a: Playlist title "Instagram Growth (2026) full Masterclass" · b: items "…Algorithm Update 2025" and "How to Grow on Instagram in 2025" · source: docs/research/playlists/marketing-growth.json playlists[4].title, links[].title · class: SEEN · status: Open — recorded · resolution: Flag as curriculum recency gap; do not silently relabel.
- **CRD-MG-006 — Duration completeness** · a: StoryChief 11 rows: duration "—", durationSeconds 0 · b: Other 99 rows carry numeric duration/durationSeconds · source: docs/research/playlists/marketing-growth.json links[0..10] vs links[11..109] · class: SEEN · status: Open — UNKNOWN preserved, not imputed · resolution: Fetch durations from an authenticated player response and cite.
- **CRD-MG-007 — publishedAt presence** · a: publishedAt present on 11 StoryChief links · b: absent on remaining 99 links · source: docs/research/playlists/marketing-growth.json links[].publishedAt · class: SEEN · status: Open — schema inconsistency · resolution: Re-harvest publication dates; keep ABSENT explicit until then.
- **CRD-MG-008 — Unverifiable public claims in titles** · a: "Generated $20+ Million", "97.8k Likes", "8,304 growth marketing experiments", "1000+ Posts a Month", "1000+ Viral Reels", "Only 2% Post Like This" · b: No artefact in the packet or thumbnail archive verifies these figures · source: docs/research/playlists/marketing-growth.json links[].title · class: SEEN strings / claim truth UNKNOWN · status: HOLD — C01 pre-clearance required · resolution: Treat as author claims; never repeat publicly without independent verification + human approval.
- **CRD-MG-009 — Approximate time claims** · a: "EXPLAINED IN 2 MINUTES" (2:22) and "explained in 2 minutes" (2:41) · b: "Full Course 2027 In 24 Hrs" (23:28:06, 32m short of 24h) · source: docs/research/playlists/marketing-growth.json links[].durationSeconds · class: SEEN · status: Open — recorded · resolution: -marketing rounding convention explicitly; no harmonisation.
- **CRD-MG-010 — Pirate funnel taught twice** · a: StoryChief six stage videos (2021-10-11) · b: Fightclub Belgium six pirate-funnel videos with same stage sequence · source: docs/research/playlists/marketing-growth.json playlists[0], playlists[1] · class: INFERRED from titles · status: Open — overlap recorded · resolution: Curriculum sequencer to crosswalk; preserve both source titles.
- **CRD-MG-011 — Growth marketing vs growth hacking** · a: "Growth Marketing VS Growth Hacking. Which is right for you?" · b: "GROWTH HACKING EXPLAINED IN 2 MINUTES" and "Growth marketing vs. digital marketing" · source: docs/research/playlists/marketing-growth.json links[ziPtzH-5-vw, KoAG0aHxiE0, YfkIQ40SMpQ] · class: SEEN strings / definition UNKNOWN · status: Open — no doctrine asserted · resolution: C01/C03 to resolve only from cited authoritative definitions.
- **CRD-MG-012 — AI model/version claims** · a: "ChatGPT Astra vs Claude Opus 5.5", "Seedance 2.5", "KLING 3.0" · b: No version artefact or dated release record in the packet · source: docs/research/playlists/marketing-growth.json links[N5dFu0wKqEs, Ebai7KoxndQ, _usX3A8zFJE] · class: SEEN strings / version truth UNKNOWN · status: Open — not verified · resolution: Verify with official release notes before reuse; C01 gate on public claims.
- **CRD-MG-013 — Playlist title vs lead video title** · a: Playlist "StoryChief Academy: Growth Marketing Fundamentals" · b: First video "Growth Marketing Fundamentals. StoryChief Academy: Growth Marketing." · source: docs/research/playlists/marketing-growth.json playlists[0].title, links[0].title · class: SEEN · status: Open — naming reversal recorded · resolution: Keep both verbatim; do not canonicalise silently.
- **CRD-MG-014 — Copy/steal framing vs IP duty** · a: "Spy & Steal from your competitors", "STEAL COMPETITOR ADS LIKE THIS", "You Can Copy Anyone's Content", "Copy Any Video. Do It Better." · b: C09/C01 duties require clearance and no IP infringement · source: docs/research/playlists/marketing-growth.json links[y-vZssVN6F8, XmAIS4I6q1Y, b9yqzV4YOoI, DqouVa368SI] · class: SEEN strings / legal assessment UNKNOWN · status: HOLD — C01 review before any derivative work · resolution: Replace copying language with citation-based teardown; human approval for external use.

The register is the audit spine of the dossier set. CRD-MG-001 records advertisedCount 0 against extractedCount 110. CRD-MG-002 records the channel field changing meaning between name and subscriber-count string. CRD-MG-003 records WebP bytes under .jpg names. CRD-MG-004/005 record temporal claims that conflict with the harvest date and sibling titles. CRD-MG-006/007 record structured missingness. CRD-MG-008/012 record unverifiable numeric and version claims and hold them at C01. CRD-MG-009 records approximate time claims. CRD-MG-010/011/013 record curricular and naming overlaps. CRD-MG-014 records copy/steal framing against C09/C01 duties. Every contradiction carries the source path and a concrete next step. Nothing is harmonised: the dossiers keep both sides verbatim.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the register as-is. ADAPT after authoritative re-harvest. AVOID silent correction. BEAT by closing each item with a cited resolution.

## Closing report

Done: 14 contradictions and 110 scan rows. Not done: arbitration or harmonisation. Open gates: CRD-MG-008 and CRD-MG-014 held at C01. Next action: queue all 14 to crd-research-ops and request SC arbitration for cross-council items.
