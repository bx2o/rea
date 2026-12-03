# 13 — Regulatory Screen (RND-13)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** FSCA/FICA/POPIA/CARF/NGB relevance where finance or data is touched

## Six-field record

| Field | Value |
|---|---|
| Purpose | Apply the mandatory screens at claim level and hold every public-marketing claim. |
| Inputs | titles + governance atoms 01/03/07 |
| Outputs | 110 regulatory rows |
| Owning council | C01 Legal-Compliance (veto) / C09 |
| Evidence class | SEEN governance clauses; INFERRED relevance; determinations UNKNOWN |
| Cross-reference | 19-contradictions.md, AAA-REVIEW.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — FSCA/FICA/POPIA/CARF/NGB relevance where finance or data is touched.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only FSCA/FICA/POPIA/CARF/NGB relevance where finance or data is touched fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Clause 4.4: C01 clears any FSCA/FICA/POPIA/CARF/NGB-boundary statement before publication [SEEN: uc-06-session-os/07-session-binding-rules.md:88].
- Clause 4.6: publication_default = human_approval for regulated claims and external communications; marketing claims need C01 pre-clearance [SEEN: same file:92].
- C09 rule: all public communications require C01 compliance review [SEEN: uc-06-session-os/03-council-roster.md:93].

### Recovered Graph (Synthesised)

- Analytics/tag/CRM titles map to a POPIA screen if implemented with personal data [INFERRED].
- Money/ad-performance titles map to C01 pre-clearance; no FSCA/FICA obligation is triggered by a title alone [INFERRED].

### Limitations

- No service described in the corpus is being launched by this task.
- No personal data is present in the packet; no POPIA processing occurs here.

### Unknowns

- Whether any referenced campaign touches a regulated financial service: UNKNOWN. Resolution: C01 determination from actual product scope.
- Whether any referenced implementation processes PII: UNKNOWN. Resolution: data-flow inventory before implementation.

## Item-level table — 110 rows, one row per link

| # | videoId | screen note | C01 status | C09 status | publication | ledger |
|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-001 |
| 2 | _JcYeN0dgt0 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-002 |
| 3 | F-bexPxacnc | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-003 |
| 4 | EgcMpCMYAcg | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-004 |
| 5 | MQxsOUXrMm0 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-005 |
| 6 | _Sp_iRIK_Io | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-006 |
| 7 | kaoAxf_ctTw | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-007 |
| 8 | A9ol2cgke64 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-008 |
| 9 | e7GTK3oU3tI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-009 |
| 10 | 8Ea4j7PqW2s | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-010 |
| 11 | hq5-HV0vZ5M | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-011 |
| 12 | qqwPF5c6QPQ | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-012 |
| 13 | y7wm7GaThpk | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-013 |
| 14 | 4hWKC0k7v2k | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-014 |
| 15 | CiOjmMKtDuA | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-015 |
| 16 | 2yJtm16KOF8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-016 |
| 17 | 6Zr08bDfdDE | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-017 |
| 18 | bbN6_k8SJOE | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-018 |
| 19 | -flpdJkQDe8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-019 |
| 20 | a7udH3zk2yc | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-020 |
| 21 | y-vZssVN6F8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-021 |
| 22 | M3LDp1KjCto | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-022 |
| 23 | -ge8FP8fgiU | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-023 |
| 24 | KoAG0aHxiE0 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-024 |
| 25 | kVC9ukHpa7A | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-025 |
| 26 | B277La5WTdI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-026 |
| 27 | ziPtzH-5-vw | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-027 |
| 28 | jgJXyEy1RHQ | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-028 |
| 29 | xnUrwCL_v3o | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-029 |
| 30 | NFvxRYOZaQI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-030 |
| 31 | Ss640ZCVXNk | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-031 |
| 32 | YfkIQ40SMpQ | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-032 |
| 33 | Zfnnu3pPgGY | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-033 |
| 34 | 0UURl21dwAs | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-034 |
| 35 | XmAIS4I6q1Y | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-035 |
| 36 | -qSQHU7pwSk | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-036 |
| 37 | H1kXVVKw0Jc | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-037 |
| 38 | xVjucfwS93s | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-038 |
| 39 | bXEtQgNcZB0 | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-039 |
| 40 | CfvL_Wrouj0 | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-040 |
| 41 | Rd0e8XRQezE | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-041 |
| 42 | PUyIBwEXDZA | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-042 |
| 43 | DaOr3GYlFHs | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-043 |
| 44 | YFYldYpwAPY | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-044 |
| 45 | 4fPlIDEmQfE | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-045 |
| 46 | XWaEkxyhU0w | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-046 |
| 47 | ONKvSSRYggo | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-047 |
| 48 | T_xGal71aws | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-048 |
| 49 | KEimFcoRLeE | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-049 |
| 50 | _2xtMmlaLW0 | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-050 |
| 51 | QSNU1_71nLo | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-051 |
| 52 | 03BNd8ygnq8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-052 |
| 53 | vKPeVDiEkhQ | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-053 |
| 54 | N5dFu0wKqEs | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-054 |
| 55 | NBEQl-4euUo | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-055 |
| 56 | Ddn_xrtCxEE | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-056 |
| 57 | hoVC2W0p0Zg | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-057 |
| 58 | b9yqzV4YOoI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-058 |
| 59 | Ebai7KoxndQ | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-059 |
| 60 | Iyku0LS8m4w | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-060 |
| 61 | xVe8t33lEjc | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-061 |
| 62 | uhbeDrdmCoI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-062 |
| 63 | -wXGAL67yL8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-063 |
| 64 | vuaxy1NLAQ8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-064 |
| 65 | VwlrLFQwaNc | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-065 |
| 66 | 1fexs1c2BcY | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-066 |
| 67 | DqouVa368SI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-067 |
| 68 | 82TZs0_ofGA | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-068 |
| 69 | _usX3A8zFJE | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-069 |
| 70 | WwSyTBjQos8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-070 |
| 71 | 5SrHR3bZRIc | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-071 |
| 72 | MaobG2FlARU | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-072 |
| 73 | MbHHTI0MDqk | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-073 |
| 74 | g0ltgWeVQmE | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-074 |
| 75 | Xz9K8itXDJU | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-075 |
| 76 | lEXW6o8m21M | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-076 |
| 77 | DLezXjpQosA | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-077 |
| 78 | acvfHzIs8lM | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-078 |
| 79 | qnBhOVH1QQ8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-079 |
| 80 | 5altc8xTzBg | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-080 |
| 81 | HJIwjXf9YFs | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-081 |
| 82 | Vrh-ZgbWdhc | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-082 |
| 83 | yPzHibZF1Yk | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-083 |
| 84 | 1p2XsiocYcM | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-084 |
| 85 | mHWL_Vt0tEo | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-085 |
| 86 | zswJO8jxyuw | POPIA screen mandatory before any implementation touching PII; C01 pre-clearance for public claims. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-086 |
| 87 | j7gXepN1nJI | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-087 |
| 88 | 6L3X-9RW3MM | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-088 |
| 89 | Ci_qMjf8JRg | POPIA screen mandatory before any implementation touching PII; C01 pre-clearance for public claims. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-089 |
| 90 | bixR-KIJKYM | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-090 |
| 91 | gNBXwFsNm-8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-091 |
| 92 | fsDwHJa_xcE | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-092 |
| 93 | nU-IIXBWlS4 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-093 |
| 94 | zieh2hr1toQ | POPIA screen mandatory before any implementation touching PII; C01 pre-clearance for public claims. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-094 |
| 95 | 44trTB16YV4 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-095 |
| 96 | RkiX6zcjJBk | POPIA screen mandatory before any implementation touching PII; C01 pre-clearance for public claims. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-096 |
| 97 | mHnN_dhCVt4 | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-097 |
| 98 | YkDXgJLpLVI | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-098 |
| 99 | 4PMlwLmSKNU | POPIA screen mandatory before any implementation touching PII; C01 pre-clearance for public claims. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-099 |
| 100 | KEirK5QWgrA | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-100 |
| 101 | mMvoA1k_qHA | Money-adjacent claim: C01 pre-clearance mandatory; FSCA/FICA screen only if a regulated financial service is actually offered (UNKNOWN here). | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-101 |
| 102 | RRPuWPtT7YY | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-102 |
| 103 | Qs0_Qu22v4M | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-103 |
| 104 | SGZr1da5tH8 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-104 |
| 105 | 5qEbCaEWju0 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-105 |
| 106 | 6McePZz4XZM | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-106 |
| 107 | LRM2wZ3BLG0 | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-107 |
| 108 | z3CEHPsxkwQ | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-108 |
| 109 | qbH8jH1gg-g | No regulated surface observable from metadata; C01 pre-clearance still applies to any public-marketing reuse. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-109 |
| 110 | OJ7D66gUACU | POPIA screen mandatory before any implementation touching PII; C01 pre-clearance for public claims. | C01 pre-clearance: HELD | C09 owner: internal only | publication_default = human_approval | MG-110 |

## Analysis

No regulated submission, financial transaction or external communication is made. Every one of the 110 rows carries the same procedural outcome: C01 pre-clearance is HELD, C09 remains topic owner, and publication requires human approval. The differentiated part is the screen note. Analytics, Tag Manager, Data Studio, CRM and email titles are flagged for POPIA because those topics would process data if implemented. Ads, revenue and money-claim titles are flagged for C01 pre-clearance and would require an FSCA/FICA screen only if a regulated financial service were actually offered — which is UNKNOWN from metadata. Copy/steal and unverifiable-performance claims are held under CRD-MG-008 and CRD-MG-014. This dossier is an internal research artefact and does not publish any claim.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT the gate discipline. ADAPT screens when actual product scope is known. AVOID publishing any claim before C01 clearance. BEAT with a reusable public-claim evidence gate (SKILL-MG-15).

## Closing report

Done: 110 regulatory rows with HELD status. Not done: any regulated submission or publication. Open gates: C01 pre-clearance + human approval for every public claim. Next action: route CRD-MG-008 and CRD-MG-014 to C01.
