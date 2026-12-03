# 10 — Security & Safe Handling (RND-10)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** security-relevant claims, attack surfaces and safe handling

## Six-field record

| Field | Value |
|---|---|
| Purpose | Flag claim-level risk without inventing exploit content. |
| Inputs | title strings and inspected motifs |
| Outputs | 110 security rows |
| Owning council | C12 Cybersecurity-Intel (verdict owner); C01 (legal) |
| Evidence class | INFERRED for framing; UNKNOWN for in-video instructions |
| Cross-reference | 19-contradictions.md CRD-MG-014 |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — security-relevant claims, attack surfaces and safe handling.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only security-relevant claims, attack surfaces and safe handling fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Four titles use copy/steal/spy framing: y-vZssVN6F8, XmAIS4I6q1Y, b9yqzV4YOoI, DqouVa368SI [SEEN strings].
- One inspected thumbnail promises "AI PROMPTS" (XmAIS4I6q1Y) [SEEN].
- No credential, token, key or private data appears in any packet field [SEEN absence].

### Recovered Graph (Synthesised)

- Copy-framing is an IP and brand-risk surface, not a technical exploit surface [INFERRED].
- AI-prompt demos could carry indirect prompt-injection content, but none is observable here [INFERRED; UNKNOWN in-video].

### Limitations

- No code or executable content exists in the packet to analyse.
- Security verdicts on in-video instructions cannot be given from metadata.

### Unknowns

- Whether any video demonstrates unsafe data handling or prompt injection: UNKNOWN. Resolution: Run authenticated caption/frame extraction on a machine with yt-dlp and the required credentials; then grade the recovered transcript/frames as SEEN with a cited artefact.
- Legal assessment of the copy/steal framing: UNKNOWN. Resolution: C01 review.

## Item-level table — 110 rows, one row per link

| # | videoId | security-relevant claim | attack surface | safe handling | ledger |
|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-001 |
| 2 | _JcYeN0dgt0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-002 |
| 3 | F-bexPxacnc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-003 |
| 4 | EgcMpCMYAcg | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-004 |
| 5 | MQxsOUXrMm0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-005 |
| 6 | _Sp_iRIK_Io | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-006 |
| 7 | kaoAxf_ctTw | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-007 |
| 8 | A9ol2cgke64 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-008 |
| 9 | e7GTK3oU3tI | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-009 |
| 10 | 8Ea4j7PqW2s | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-010 |
| 11 | hq5-HV0vZ5M | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-011 |
| 12 | qqwPF5c6QPQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-012 |
| 13 | y7wm7GaThpk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-013 |
| 14 | 4hWKC0k7v2k | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-014 |
| 15 | CiOjmMKtDuA | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-015 |
| 16 | 2yJtm16KOF8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-016 |
| 17 | 6Zr08bDfdDE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-017 |
| 18 | bbN6_k8SJOE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-018 |
| 19 | -flpdJkQDe8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-019 |
| 20 | a7udH3zk2yc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-020 |
| 21 | y-vZssVN6F8 | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-021 |
| 22 | M3LDp1KjCto | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-022 |
| 23 | -ge8FP8fgiU | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-023 |
| 24 | KoAG0aHxiE0 | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-024 |
| 25 | kVC9ukHpa7A | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-025 |
| 26 | B277La5WTdI | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-026 |
| 27 | ziPtzH-5-vw | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-027 |
| 28 | jgJXyEy1RHQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-028 |
| 29 | xnUrwCL_v3o | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-029 |
| 30 | NFvxRYOZaQI | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-030 |
| 31 | Ss640ZCVXNk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-031 |
| 32 | YfkIQ40SMpQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-032 |
| 33 | Zfnnu3pPgGY | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-033 |
| 34 | 0UURl21dwAs | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-034 |
| 35 | XmAIS4I6q1Y | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-035 |
| 36 | -qSQHU7pwSk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-036 |
| 37 | H1kXVVKw0Jc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-037 |
| 38 | xVjucfwS93s | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-038 |
| 39 | bXEtQgNcZB0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-039 |
| 40 | CfvL_Wrouj0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-040 |
| 41 | Rd0e8XRQezE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-041 |
| 42 | PUyIBwEXDZA | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-042 |
| 43 | DaOr3GYlFHs | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-043 |
| 44 | YFYldYpwAPY | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-044 |
| 45 | 4fPlIDEmQfE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-045 |
| 46 | XWaEkxyhU0w | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-046 |
| 47 | ONKvSSRYggo | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-047 |
| 48 | T_xGal71aws | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-048 |
| 49 | KEimFcoRLeE | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-049 |
| 50 | _2xtMmlaLW0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-050 |
| 51 | QSNU1_71nLo | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-051 |
| 52 | 03BNd8ygnq8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-052 |
| 53 | vKPeVDiEkhQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-053 |
| 54 | N5dFu0wKqEs | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-054 |
| 55 | NBEQl-4euUo | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-055 |
| 56 | Ddn_xrtCxEE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-056 |
| 57 | hoVC2W0p0Zg | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-057 |
| 58 | b9yqzV4YOoI | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-058 |
| 59 | Ebai7KoxndQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-059 |
| 60 | Iyku0LS8m4w | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-060 |
| 61 | xVe8t33lEjc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-061 |
| 62 | uhbeDrdmCoI | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-062 |
| 63 | -wXGAL67yL8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-063 |
| 64 | vuaxy1NLAQ8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-064 |
| 65 | VwlrLFQwaNc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-065 |
| 66 | 1fexs1c2BcY | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-066 |
| 67 | DqouVa368SI | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-067 |
| 68 | 82TZs0_ofGA | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-068 |
| 69 | _usX3A8zFJE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-069 |
| 70 | WwSyTBjQos8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-070 |
| 71 | 5SrHR3bZRIc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-071 |
| 72 | MaobG2FlARU | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-072 |
| 73 | MbHHTI0MDqk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-073 |
| 74 | g0ltgWeVQmE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-074 |
| 75 | Xz9K8itXDJU | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-075 |
| 76 | lEXW6o8m21M | Competitive/IP-adjacent framing in title | Potential copying of protected creative or prompt injection if demo content reused | INFERRED only; cite artefact, no external publication, C01 review | MG-076 |
| 77 | DLezXjpQosA | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-077 |
| 78 | acvfHzIs8lM | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-078 |
| 79 | qnBhOVH1QQ8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-079 |
| 80 | 5altc8xTzBg | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-080 |
| 81 | HJIwjXf9YFs | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-081 |
| 82 | Vrh-ZgbWdhc | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-082 |
| 83 | yPzHibZF1Yk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-083 |
| 84 | 1p2XsiocYcM | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-084 |
| 85 | mHWL_Vt0tEo | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-085 |
| 86 | zswJO8jxyuw | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-086 |
| 87 | j7gXepN1nJI | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-087 |
| 88 | 6L3X-9RW3MM | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-088 |
| 89 | Ci_qMjf8JRg | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-089 |
| 90 | bixR-KIJKYM | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-090 |
| 91 | gNBXwFsNm-8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-091 |
| 92 | fsDwHJa_xcE | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-092 |
| 93 | nU-IIXBWlS4 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-093 |
| 94 | zieh2hr1toQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-094 |
| 95 | 44trTB16YV4 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-095 |
| 96 | RkiX6zcjJBk | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-096 |
| 97 | mHnN_dhCVt4 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-097 |
| 98 | YkDXgJLpLVI | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-098 |
| 99 | 4PMlwLmSKNU | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-099 |
| 100 | KEirK5QWgrA | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-100 |
| 101 | mMvoA1k_qHA | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-101 |
| 102 | RRPuWPtT7YY | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-102 |
| 103 | Qs0_Qu22v4M | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-103 |
| 104 | SGZr1da5tH8 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-104 |
| 105 | 5qEbCaEWju0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-105 |
| 106 | 6McePZz4XZM | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-106 |
| 107 | LRM2wZ3BLG0 | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-107 |
| 108 | z3CEHPsxkwQ | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-108 |
| 109 | qbH8jH1gg-g | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-109 |
| 110 | OJ7D66gUACU | None observable from metadata | No code, credential or exploit content is present in the packet | No expansion; in-video content UNKNOWN | MG-110 |

## Analysis

No technical attack surface is observable. The relevant surface is reputational and IP-related: titles instruct viewers to spy, steal, copy anyone's content or copy any video. Under C09/C01 rules those phrases cannot be reused in any public communication without legal pre-clearance, and this dossier records them verbatim only as evidence strings. The inspected GrowthGrad thumbnail adds an "AI PROMPTS" promise; prompt content is not in the packet, so it is UNKNOWN and any reuse would need a transcript plus a security review. Analytics and tag-manager titles touch third-party script deployment, which is an infrastructure change requiring C12/C06 review in a real implementation, but no deployment occurs here.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the safe-handling rules. ADAPT competitive research into citation-based teardown. AVOID any copying or prompt reuse without review. BEAT with a documented IP-safe workflow (SKILL-MG-05).

## Closing report

Done: 110 security rows, zero invented exploits. Not done: in-video security review. Open gates: C12 verdict and C01 pre-clearance before any external use. Next action: C01 review of CRD-MG-014.
