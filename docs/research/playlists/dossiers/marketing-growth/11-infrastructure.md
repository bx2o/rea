# 11 — Infrastructure & Tooling Signals (RND-11)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** tooling signals and deployment topics named in metadata

## Six-field record

| Field | Value |
|---|---|
| Purpose | Inventory named platforms and tools without asserting a deployment. |
| Inputs | titles and channel strings |
| Outputs | 110 infrastructure rows |
| Owning council | C06 Engineering-Infra / C09 |
| Evidence class | SEEN strings; INFERRED usage; deployment UNKNOWN |
| Cross-reference | 09-artifact-hunt.md, 13-regulatory.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — tooling signals and deployment topics named in metadata.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only tooling signals and deployment topics named in metadata fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Ad-platform names occur as title strings: Meta Ads, Facebook Ads, Google Ads, LinkedIn (4fPlIDEmQfE) [SEEN].
- Measurement tooling occurs as title strings: Google Tag Manager (4PMlwLmSKNU), Google Analytics (OJ7D66gUACU), Google Data Studio (zieh2hr1toQ) [SEEN].
- AI generation tools occur in titles: Claude, ChatGPT, Nano Banana, Seedance, KLING [SEEN].

### Recovered Graph (Synthesised)

- A plausible stack is named across the corpus (ad platforms → tags → analytics → dashboard), but no implementation artefact exists [INFERRED].
- The AI-social cohort treats model tooling as a production content pipeline [INFERRED from titles].

### Limitations

- No configuration file, tag container export, dashboard export or repository is present.
- Naming a platform in a title is not evidence that the video configures it.

### Unknowns

- Actual tools, versions and settings used in-video: UNKNOWN. Resolution: Run authenticated caption/frame extraction on a machine with yt-dlp and the required credentials; then grade the recovered transcript/frames as SEEN with a cited artefact.
- Deployment environment: UNKNOWN — none performed in this task.

## Item-level table — 110 rows, one row per link

| # | videoId | tooling signals | channel reference | deployment status | ledger |
|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-001 |
| 2 | _JcYeN0dgt0 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-002 |
| 3 | F-bexPxacnc | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-003 |
| 4 | EgcMpCMYAcg | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-004 |
| 5 | MQxsOUXrMm0 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-005 |
| 6 | _Sp_iRIK_Io | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-006 |
| 7 | kaoAxf_ctTw | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-007 |
| 8 | A9ol2cgke64 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-008 |
| 9 | e7GTK3oU3tI | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-009 |
| 10 | 8Ea4j7PqW2s | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-010 |
| 11 | hq5-HV0vZ5M | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-011 |
| 12 | qqwPF5c6QPQ | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-012 |
| 13 | y7wm7GaThpk | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-013 |
| 14 | 4hWKC0k7v2k | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-014 |
| 15 | CiOjmMKtDuA | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-015 |
| 16 | 2yJtm16KOF8 | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-016 |
| 17 | 6Zr08bDfdDE | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-017 |
| 18 | bbN6_k8SJOE | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-018 |
| 19 | -flpdJkQDe8 | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-019 |
| 20 | a7udH3zk2yc | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-020 |
| 21 | y-vZssVN6F8 | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-021 |
| 22 | M3LDp1KjCto | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-022 |
| 23 | -ge8FP8fgiU | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-023 |
| 24 | KoAG0aHxiE0 | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-024 |
| 25 | kVC9ukHpa7A | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-025 |
| 26 | B277La5WTdI | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-026 |
| 27 | ziPtzH-5-vw | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-027 |
| 28 | jgJXyEy1RHQ | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-028 |
| 29 | xnUrwCL_v3o | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-029 |
| 30 | NFvxRYOZaQI | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-030 |
| 31 | Ss640ZCVXNk | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-031 |
| 32 | YfkIQ40SMpQ | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-032 |
| 33 | Zfnnu3pPgGY | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-033 |
| 34 | 0UURl21dwAs | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-034 |
| 35 | XmAIS4I6q1Y | Tool/platform names in title: AI — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-035 |
| 36 | -qSQHU7pwSk | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-036 |
| 37 | H1kXVVKw0Jc | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-037 |
| 38 | xVjucfwS93s | Tool/platform names in title: ChatGPT, AI — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-038 |
| 39 | bXEtQgNcZB0 | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-039 |
| 40 | CfvL_Wrouj0 | Tool/platform names in title: Meta Ads — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-040 |
| 41 | Rd0e8XRQezE | Tool/platform names in title: Google Ads — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-041 |
| 42 | PUyIBwEXDZA | Tool/platform names in title: Facebook Ads — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-042 |
| 43 | DaOr3GYlFHs | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-043 |
| 44 | YFYldYpwAPY | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-044 |
| 45 | 4fPlIDEmQfE | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-045 |
| 46 | XWaEkxyhU0w | Tool/platform names in title: Meta Ads — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-046 |
| 47 | ONKvSSRYggo | Tool/platform names in title: Facebook Ads — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-047 |
| 48 | T_xGal71aws | Tool/platform names in title: Meta Ads — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-048 |
| 49 | KEimFcoRLeE | Tool/platform names in title: AI — INFERRED tool usage, not verified in-video. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-049 |
| 50 | _2xtMmlaLW0 | No tool/platform named in title — UNKNOWN in-video tooling. | channel handle cited | INFERRED from title; deployment topics UNKNOWN | MG-050 |
| 51 | QSNU1_71nLo | Tool/platform names in title: Claude — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-051 |
| 52 | 03BNd8ygnq8 | Tool/platform names in title: Claude — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-052 |
| 53 | vKPeVDiEkhQ | Tool/platform names in title: Claude — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-053 |
| 54 | N5dFu0wKqEs | Tool/platform names in title: Claude, ChatGPT, Astra, Opus 5.5 — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-054 |
| 55 | NBEQl-4euUo | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-055 |
| 56 | Ddn_xrtCxEE | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-056 |
| 57 | hoVC2W0p0Zg | Tool/platform names in title: Claude — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-057 |
| 58 | b9yqzV4YOoI | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-058 |
| 59 | Ebai7KoxndQ | Tool/platform names in title: Seedance — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-059 |
| 60 | Iyku0LS8m4w | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-060 |
| 61 | xVe8t33lEjc | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-061 |
| 62 | uhbeDrdmCoI | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-062 |
| 63 | -wXGAL67yL8 | Tool/platform names in title: Claude — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-063 |
| 64 | vuaxy1NLAQ8 | Tool/platform names in title: Claude — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-064 |
| 65 | VwlrLFQwaNc | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-065 |
| 66 | 1fexs1c2BcY | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-066 |
| 67 | DqouVa368SI | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-067 |
| 68 | 82TZs0_ofGA | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-068 |
| 69 | _usX3A8zFJE | Tool/platform names in title: AI, KLING — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-069 |
| 70 | WwSyTBjQos8 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-070 |
| 71 | 5SrHR3bZRIc | Tool/platform names in title: AI — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-071 |
| 72 | MaobG2FlARU | Tool/platform names in title: AI — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-072 |
| 73 | MbHHTI0MDqk | Tool/platform names in title: Nano Banana — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-073 |
| 74 | g0ltgWeVQmE | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-074 |
| 75 | Xz9K8itXDJU | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-075 |
| 76 | lEXW6o8m21M | Tool/platform names in title: ChatGPT — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-076 |
| 77 | DLezXjpQosA | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-077 |
| 78 | acvfHzIs8lM | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-078 |
| 79 | qnBhOVH1QQ8 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-079 |
| 80 | 5altc8xTzBg | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-080 |
| 81 | HJIwjXf9YFs | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-081 |
| 82 | Vrh-ZgbWdhc | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-082 |
| 83 | yPzHibZF1Yk | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-083 |
| 84 | 1p2XsiocYcM | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-084 |
| 85 | mHWL_Vt0tEo | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-085 |
| 86 | zswJO8jxyuw | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-086 |
| 87 | j7gXepN1nJI | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-087 |
| 88 | 6L3X-9RW3MM | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-088 |
| 89 | Ci_qMjf8JRg | Tool/platform names in title: CRM — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-089 |
| 90 | bixR-KIJKYM | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-090 |
| 91 | gNBXwFsNm-8 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-091 |
| 92 | fsDwHJa_xcE | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-092 |
| 93 | nU-IIXBWlS4 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-093 |
| 94 | zieh2hr1toQ | Tool/platform names in title: Data Studio — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-094 |
| 95 | 44trTB16YV4 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-095 |
| 96 | RkiX6zcjJBk | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-096 |
| 97 | mHnN_dhCVt4 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-097 |
| 98 | YkDXgJLpLVI | Tool/platform names in title: Google Ads — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-098 |
| 99 | 4PMlwLmSKNU | Tool/platform names in title: Google Tag Manager — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-099 |
| 100 | KEirK5QWgrA | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-100 |
| 101 | mMvoA1k_qHA | Tool/platform names in title: Facebook Ads — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-101 |
| 102 | RRPuWPtT7YY | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-102 |
| 103 | Qs0_Qu22v4M | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-103 |
| 104 | SGZr1da5tH8 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-104 |
| 105 | 5qEbCaEWju0 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-105 |
| 106 | 6McePZz4XZM | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-106 |
| 107 | LRM2wZ3BLG0 | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-107 |
| 108 | z3CEHPsxkwQ | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-108 |
| 109 | qbH8jH1gg-g | No tool/platform named in title — UNKNOWN in-video tooling. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-109 |
| 110 | OJ7D66gUACU | Tool/platform names in title: Google Analytics — INFERRED tool usage, not verified in-video. | no channel URL | INFERRED from title; deployment topics UNKNOWN | MG-110 |

## Analysis

The corpus names an end-to-end marketing stack in fragments. GrowthGrad covers ad channels (Meta, Google, LinkedIn) and creative; Simplilearn covers the measurement layer (Tag Manager, Analytics, Data Studio) and email/CRM; the Instagram cohort covers generative tooling (Claude, ChatGPT, Nano Banana, Seedance, KLING). These are title-level signals. No deployment, configuration or production change is made by this squad, and no credential is used. The infrastructure reading is therefore a map of topics a marketing team would need to instrument, with the POPIA screen noted wherever PII could enter analytics or CRM.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the named stack as a topic map. ADAPT it to our own governed toolchain. AVOID assuming a tool was used because it is in a title. BEAT with a cited, privacy-screened instrumentation plan.

## Closing report

Done: 110 infrastructure rows. Not done: configuration review or deployment. Open gates: C06/C12 review and human authorisation for any real deployment. Next action: build the tag inventory skill (SKILL-MG-13) from an authoritative source.
