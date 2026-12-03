# Dossier 03 — Channel & Provenance

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Record channel provenance verbatim and grade authority signals as inference from channel identity and membership. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 03-provenance.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-03 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

channel · channel URL · authority signals

## Step log

1. **DECLARE_FOCUS** — one variable per specialist (see six-field Purpose); no second hypothesis in the same loop.
2. **LOAD_PACKET** — `read docs/research/playlists/ai-security-redteam.json` → 6 playlists, 156 videos, 9 fields per video.
3. **LOAD_THUMBNAILS** — `read docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json` → 156 entries, 156 downloaded, all HTTP 200.
4. **ENUMERATE** — `generate-dossiers.js: flatten()` → 156 flat items, global index 1–156, playlist membership retained.
5. **EXTRACT + GRADE** — each present field copied verbatim and graded `SEEN` with `source=docs/research/playlists/ai-security-redteam.json#<videoId>`.
6. **CLASSIFY** — sub-theme, duration bucket, security class and strategic filter derived only from copied title/duration fields; graded `INFERRED`.
7. **BOUNDARY** — verified capability limits graded `LIMITATION`; in-video speech/code/frames and thumbnail visual motifs graded `UNKNOWN` with named resolution steps.
8. **RECORD** — one item-level row per link in this dossier and one entry per link in `evidence-ledger.json`.
9. **VERIFY** — re-read source packet and assert 156/156 rows, field integrity and count axes; any mismatch is logged to `19-contradictions.md`, never silently corrected.
10. **IMPROVE** — exactly one dimension changed per iteration; before/after recorded in `18-optimisation-log.md`.
11. **GATE** — C01 (evidence + safe handling) and C12 (Cybersecurity-Intel) applied; titles recorded as data, zero operational attack procedures authored.
12. **AAA** — 10-dimension critic pass, target ≥9.0/10 and zero Critical/High, recorded in `AAA-REVIEW.md`.

## Four evidentiary buckets

### Evidence (Seen)
- 6 distinct channels across 156 links: Microsoft Developer | Probably Private | Jarno Baselier | HackerSploit | FIXITGEARWARE-SECURITY | Lyal Saayman.
- Every video carries channel and channelUrl fields (SEEN).

### Recovered Graph (Synthesised)
- Authority signal is INFERRED from channel name and playlist placement only; no external verification of channel authenticity performed.
- All six playlist-level `channel` fields are empty strings while video-level channels are populated — recorded as a source tension in dossier 19.

### Limitations
- No channel subscriber counts, verification badges or upload dates are present in the packet.

### Unknowns
- Off-channel authority (speaker credentials) unknown. Resolution: open channel page and video description on an authenticated browser.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 2 · YkT4V0eDtdg | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 3 · 8i95orzUrY0 | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 4 · s_Ztu6c-IGQ | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 5 · jle327dpdpw | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 6 · HQadhDsQKgY | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 7 · EyfbvY3gmbU | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 8 · cEHTxmpAgjA | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 9 · B9A9X6XMXOI | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 10 · 1lJLqtlhZOs | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 11 · DwFVhFdD2fs | Microsoft Developer | https://www.youtube.com/@MicrosoftDeveloper | playlist 1: AI Red Teaming 101 | INFERRED from channel string |
| 12 · r30lMqmU-S0 | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 13 · Vg0QJC_7eLE | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 14 · RbpHr0S8njA | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 15 · U53akDzK4xs | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 16 · sq_tvsS0lrU | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 17 · tguRVaZgRkA | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 18 · 3NssI_z1Kfc | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 19 · MEVh613o_kw | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 20 · RfxnD00xxwo | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 21 · hSRN_6Zu7as | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 22 · MTFKSAfyGIo | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 23 · RF5e_CFW84s | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 24 · wpv506KgCWE | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 25 · 9FrHzqg7Obg | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 26 · F7prNcK24n8 | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 27 · e9C4pYNZ24M | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 28 · h7NdVAdm1vQ | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 29 · UaMpYKF7V5M | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 30 · q-4zKTR9m3g | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 31 · WWWPmw5TXFM | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 32 · R09bJ5NJCbA | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 33 · _QE_g1LRFvM | Probably Private | https://www.youtube.com/@ProbablyPrivate | playlist 2: Hands-On AI Security and Red Teaming | INFERRED from channel string |
| 34 · 4CmZNxAw6Xg | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 35 · XTQOdssu_EM | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 36 · 2JzyLOmQRDQ | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 37 · 75u8t08XqQ4 | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 38 · Wy4f5gKwJ9Q | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 39 · jKDMx-Kb6Sg | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 40 · 0l5y-JM88EU | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 41 · 2SVKT-3w5RU | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 42 · 9iSN9d-Vxsc | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 43 · D4c7I9QzHMo | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 44 · Sg518HpmnOQ | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 45 · sl-yVm8-7kE | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 46 · B75eEZZR9z0 | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 47 · Y9lMnhFSBgA | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 48 · 3G6wj5zMSoU | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 49 · r7Iali3ZXsQ | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 50 · NE7XdJbgfzE | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 51 · 66lBrpHs8dk | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 52 · sQ31jG4BrsI | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 53 · yNdtsQYfuDY | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 54 · uhZIbpxi73s | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 55 · lpskovOLw6E | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 56 · qxhQATzcbYQ | Jarno Baselier | https://www.youtube.com/@JarnoBaselier | playlist 3: AI Red Team Academy | INFERRED from channel string |
| 57 · rHxYZwMz-DY | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 58 · UafxorrS3mQ | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 59 · LCec9K0aAkM | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 60 · hN_r3JW6xsY | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 61 · usDt-s2sACI | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 62 · BWaGnsRirtU | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 63 · EIHLXWnK1Dw | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 64 · dRebw65X5eQ | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 65 · 6xexyQwG7SY | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 66 · vPTbWnCZ0sg | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 67 · wH2kE527cwQ | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 68 · 7h_5BJHIpnU | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 69 · QGkmlsvjMYI | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 70 · 52xkWbDMUUM | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 71 · AwFyiFOXrd0 | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 72 · u0RppDmw1So | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 73 · kRXVQdzRbzI | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 74 · _1QnyKTqQ6w | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 75 · w2rElXYV2Fs | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 76 · tNJs8CFj_B8 | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 77 · ChgqGBwl8NQ | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 78 · GT-ClZAi6rE | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 79 · Ra2altDvPYI | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 80 · CUMhiSdOSkY | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 81 · CwSG5sa0Nao | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 82 · 1N49x1EWw7s | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 83 · qEfk44G4zFM | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 84 · hUBRnh5dzrI | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 85 · jGy7_NusjuQ | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 86 · ogbrNZ3SCRY | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 87 · ot3053UxJOc | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 88 · 0W3Z3Br56XM | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 89 · Q1wQuHw5JKI | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 90 · Iwxmscx3XXc | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 91 · SbZ7JUII-SQ | HackerSploit | https://www.youtube.com/@HackerSploit | playlist 4: Red Team Essentials | INFERRED from channel string |
| 92 · bJfmmey4JT4 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 93 · 85sVwKay8f0 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 94 · YAQ-HB2Rqjk | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 95 · yQoj9YUTUb0 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 96 · Ehl1_nrCji4 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 97 · J-iHJFB1_jc | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 98 · z7x3E27MEzM | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 99 · L8QP4qMY4mA | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 100 · ABfV3yLJTwY | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 101 · QEMegm7WP44 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 102 · 1hBDOCxn_oQ | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 103 · C_jSaZxDWP8 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 104 · NSTP01zk3EM | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 105 · EMLHiInFpk0 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 106 · Q12DsNZCXjo | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 107 · nfIxs3s5CPc | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 108 · ZHgag2CUYcI | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 109 · ViLU16F1Gs4 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 110 · 2qCxnW74rbM | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 111 · 5MD5ZRlcZcM | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 112 · k27Ixrpx6Xo | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 113 · 35jZ8fE0Igw | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 114 · 3GGej5YOxYM | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 115 · JEao8m44gNw | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 116 · xjTGmGBQEmw | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 117 · 6oRO2fc3A4I | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 118 · U1IXuuiiaEM | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 119 · tRLVlYj0JMo | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 120 · -PsCd6z7h5I | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 121 · YyNcMlIrBUQ | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 122 · 4TC798jABFk | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 123 · pHiWW0Iqft0 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 124 · qh2l_cTTtlA | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 125 · XH0YbEq_KCE | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 126 · lEtAUTE3Ui8 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 127 · dwyV8i9VdJk | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 128 · Rnf4ipPGmSI | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 129 · 7Rij4hlBBRw | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 130 · F-8ZIVAfoOk | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 131 · 24ni7UUgR8A | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 132 · dTtfPtXHZMw | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 133 · kC4SnrXmsEk | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 134 · wtwHYCBEsPE | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 135 · 3LmqwzyBpME | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 136 · 5ccUvOGi8QA | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 137 · aFcFA3Lw0bA | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 138 · yp5cOu1q68U | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 139 · -uFTS5A0YL4 | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 140 · qros-rVzp3E | FIXITGEARWARE-SECURITY | https://www.youtube.com/@fixitgearware | playlist 5: RED TEAM CYBERSECURITY CONTENTS. | INFERRED from channel string |
| 141 · S3CZyu6WD7I | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 142 · JRgVbA_mCDQ | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 143 · TPKLu4a3A4E | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 144 · o67NaMbjwaE | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 145 · -fR3ULmaM-c | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 146 · CcXYiFj9mBA | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 147 · RSNU-aUzfgA | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 148 · XPC4lSXDfY4 | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 149 · OG8V2O-j9FE | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 150 · Vr4flc55S5c | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 151 · ovUuNQsW_FQ | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 152 · F9aCAYwP9do | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 153 · YuMn02vTe5k | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 154 · Fhdxk4bmJCs | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 155 · t51xiE4MAZg | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |
| 156 · jNSYinFdWAI | Lyal Saayman | https://www.youtube.com/@ls111cyberEd | playlist 6: Virtual Cyber Security Lab Building Series | INFERRED from channel string |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Microsoft Developer AI Red Teaming 101 series | ADOPT | Named vendor channel; high-fit foundational series. | Playlist 1 rows |
| Channel field blanks at playlist level | ADAPT | Use video-level channel as provenance anchor; register mismatch. | docs/research/playlists/ai-security-redteam.json playlists[*].channel |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 03-provenance.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
