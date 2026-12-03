# Dossier 01 — Link Inventory

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** Sparkling Curious (SC-MASTER-001) · **Squad:** RND-01…RND-20 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated (derived view; `.stremiium/` wins on conflict) · **Gate:** C01 + C12

## Six-field record

| Field | Value |
| --- | --- |
| Purpose | Enumerate every link exactly once with identity and membership fields copied verbatim. |
| Inputs | docs/research/playlists/ai-security-redteam.json (156 links) + docs/research/playlists/thumbnails/ai-security-redteam/thumbnail-index.json (156 archived thumbnails) |
| Outputs | 01-link-inventory.md |
| Owning council / role | C12 Cybersecurity-Intel (gate) · RND-01 specialist line |
| Evidence class | SEEN for packet fields; INFERRED for derived fields; LIMITATION for verified boundaries; UNKNOWN for in-video content |
| Cross-reference | RND-SPECIALIST-ROSTER.md; .stremiium/skills/rnd-single-focus-loop; .stremiium/skills/video-metadata-forensics; .stremiium/skills/unconsolidated-dossier-builder |


## Focus variable

id · URL · position · playlist membership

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
- 156 video rows; 9 fields on every video: videoId, title, channel, channelUrl, duration, durationSeconds, url, thumbnail, index.
- Playlist counts: AI Red Teaming 101=11; Hands-On AI Security and Red Teaming=22; AI Red Team Academy=23; Red Team Essentials=35; RED TEAM CYBERSECURITY CONTENTS.=49; Virtual Cyber Security Lab Building Series=16; sum=156 equals packet totalLinks=156.

### Recovered Graph (Synthesised)
- Global order 1–156 assigned by playlist order then in-playlist order.
- Each link carries a stable composite key: playlistId + videoId.

### Limitations
- Packet advertises no artefact beyond metadata; no transcript field exists to copy.

### Unknowns
- No in-video content asserted. Resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials (timedtext returned 0 bytes; InnerTube WEB/ANDROID/TV returned LOGIN_REQUIRED here), then re-grade the extracted content with a new citation.

## Item-level records (156 rows; every link has its own row)

| # | videoId | Row detail |
| --- | --- | --- |
| 1 · DabrWAKNQZc | AI Red Teaming 101 | pos 1/11 | https://www.youtube.com/watch?v=DabrWAKNQZc | 9/9 SEEN |
| 2 · YkT4V0eDtdg | AI Red Teaming 101 | pos 2/11 | https://www.youtube.com/watch?v=YkT4V0eDtdg | 9/9 SEEN |
| 3 · 8i95orzUrY0 | AI Red Teaming 101 | pos 3/11 | https://www.youtube.com/watch?v=8i95orzUrY0 | 9/9 SEEN |
| 4 · s_Ztu6c-IGQ | AI Red Teaming 101 | pos 4/11 | https://www.youtube.com/watch?v=s_Ztu6c-IGQ | 9/9 SEEN |
| 5 · jle327dpdpw | AI Red Teaming 101 | pos 5/11 | https://www.youtube.com/watch?v=jle327dpdpw | 9/9 SEEN |
| 6 · HQadhDsQKgY | AI Red Teaming 101 | pos 6/11 | https://www.youtube.com/watch?v=HQadhDsQKgY | 9/9 SEEN |
| 7 · EyfbvY3gmbU | AI Red Teaming 101 | pos 7/11 | https://www.youtube.com/watch?v=EyfbvY3gmbU | 9/9 SEEN |
| 8 · cEHTxmpAgjA | AI Red Teaming 101 | pos 8/11 | https://www.youtube.com/watch?v=cEHTxmpAgjA | 9/9 SEEN |
| 9 · B9A9X6XMXOI | AI Red Teaming 101 | pos 9/11 | https://www.youtube.com/watch?v=B9A9X6XMXOI | 9/9 SEEN |
| 10 · 1lJLqtlhZOs | AI Red Teaming 101 | pos 10/11 | https://www.youtube.com/watch?v=1lJLqtlhZOs | 9/9 SEEN |
| 11 · DwFVhFdD2fs | AI Red Teaming 101 | pos 11/11 | https://www.youtube.com/watch?v=DwFVhFdD2fs | 9/9 SEEN |
| 12 · r30lMqmU-S0 | Hands-On AI Security and Red Teaming | pos 1/22 | https://www.youtube.com/watch?v=r30lMqmU-S0 | 9/9 SEEN |
| 13 · Vg0QJC_7eLE | Hands-On AI Security and Red Teaming | pos 2/22 | https://www.youtube.com/watch?v=Vg0QJC_7eLE | 9/9 SEEN |
| 14 · RbpHr0S8njA | Hands-On AI Security and Red Teaming | pos 3/22 | https://www.youtube.com/watch?v=RbpHr0S8njA | 9/9 SEEN |
| 15 · U53akDzK4xs | Hands-On AI Security and Red Teaming | pos 4/22 | https://www.youtube.com/watch?v=U53akDzK4xs | 9/9 SEEN |
| 16 · sq_tvsS0lrU | Hands-On AI Security and Red Teaming | pos 5/22 | https://www.youtube.com/watch?v=sq_tvsS0lrU | 9/9 SEEN |
| 17 · tguRVaZgRkA | Hands-On AI Security and Red Teaming | pos 6/22 | https://www.youtube.com/watch?v=tguRVaZgRkA | 9/9 SEEN |
| 18 · 3NssI_z1Kfc | Hands-On AI Security and Red Teaming | pos 7/22 | https://www.youtube.com/watch?v=3NssI_z1Kfc | 9/9 SEEN |
| 19 · MEVh613o_kw | Hands-On AI Security and Red Teaming | pos 8/22 | https://www.youtube.com/watch?v=MEVh613o_kw | 9/9 SEEN |
| 20 · RfxnD00xxwo | Hands-On AI Security and Red Teaming | pos 9/22 | https://www.youtube.com/watch?v=RfxnD00xxwo | 9/9 SEEN |
| 21 · hSRN_6Zu7as | Hands-On AI Security and Red Teaming | pos 10/22 | https://www.youtube.com/watch?v=hSRN_6Zu7as | 9/9 SEEN |
| 22 · MTFKSAfyGIo | Hands-On AI Security and Red Teaming | pos 11/22 | https://www.youtube.com/watch?v=MTFKSAfyGIo | 9/9 SEEN |
| 23 · RF5e_CFW84s | Hands-On AI Security and Red Teaming | pos 12/22 | https://www.youtube.com/watch?v=RF5e_CFW84s | 9/9 SEEN |
| 24 · wpv506KgCWE | Hands-On AI Security and Red Teaming | pos 13/22 | https://www.youtube.com/watch?v=wpv506KgCWE | 9/9 SEEN |
| 25 · 9FrHzqg7Obg | Hands-On AI Security and Red Teaming | pos 14/22 | https://www.youtube.com/watch?v=9FrHzqg7Obg | 9/9 SEEN |
| 26 · F7prNcK24n8 | Hands-On AI Security and Red Teaming | pos 15/22 | https://www.youtube.com/watch?v=F7prNcK24n8 | 9/9 SEEN |
| 27 · e9C4pYNZ24M | Hands-On AI Security and Red Teaming | pos 16/22 | https://www.youtube.com/watch?v=e9C4pYNZ24M | 9/9 SEEN |
| 28 · h7NdVAdm1vQ | Hands-On AI Security and Red Teaming | pos 17/22 | https://www.youtube.com/watch?v=h7NdVAdm1vQ | 9/9 SEEN |
| 29 · UaMpYKF7V5M | Hands-On AI Security and Red Teaming | pos 18/22 | https://www.youtube.com/watch?v=UaMpYKF7V5M | 9/9 SEEN |
| 30 · q-4zKTR9m3g | Hands-On AI Security and Red Teaming | pos 19/22 | https://www.youtube.com/watch?v=q-4zKTR9m3g | 9/9 SEEN |
| 31 · WWWPmw5TXFM | Hands-On AI Security and Red Teaming | pos 20/22 | https://www.youtube.com/watch?v=WWWPmw5TXFM | 9/9 SEEN |
| 32 · R09bJ5NJCbA | Hands-On AI Security and Red Teaming | pos 21/22 | https://www.youtube.com/watch?v=R09bJ5NJCbA | 9/9 SEEN |
| 33 · _QE_g1LRFvM | Hands-On AI Security and Red Teaming | pos 22/22 | https://www.youtube.com/watch?v=_QE_g1LRFvM | 9/9 SEEN |
| 34 · 4CmZNxAw6Xg | AI Red Team Academy | pos 1/23 | https://www.youtube.com/watch?v=4CmZNxAw6Xg | 9/9 SEEN |
| 35 · XTQOdssu_EM | AI Red Team Academy | pos 2/23 | https://www.youtube.com/watch?v=XTQOdssu_EM | 9/9 SEEN |
| 36 · 2JzyLOmQRDQ | AI Red Team Academy | pos 3/23 | https://www.youtube.com/watch?v=2JzyLOmQRDQ | 9/9 SEEN |
| 37 · 75u8t08XqQ4 | AI Red Team Academy | pos 4/23 | https://www.youtube.com/watch?v=75u8t08XqQ4 | 9/9 SEEN |
| 38 · Wy4f5gKwJ9Q | AI Red Team Academy | pos 5/23 | https://www.youtube.com/watch?v=Wy4f5gKwJ9Q | 9/9 SEEN |
| 39 · jKDMx-Kb6Sg | AI Red Team Academy | pos 6/23 | https://www.youtube.com/watch?v=jKDMx-Kb6Sg | 9/9 SEEN |
| 40 · 0l5y-JM88EU | AI Red Team Academy | pos 7/23 | https://www.youtube.com/watch?v=0l5y-JM88EU | 9/9 SEEN |
| 41 · 2SVKT-3w5RU | AI Red Team Academy | pos 8/23 | https://www.youtube.com/watch?v=2SVKT-3w5RU | 9/9 SEEN |
| 42 · 9iSN9d-Vxsc | AI Red Team Academy | pos 9/23 | https://www.youtube.com/watch?v=9iSN9d-Vxsc | 9/9 SEEN |
| 43 · D4c7I9QzHMo | AI Red Team Academy | pos 10/23 | https://www.youtube.com/watch?v=D4c7I9QzHMo | 9/9 SEEN |
| 44 · Sg518HpmnOQ | AI Red Team Academy | pos 11/23 | https://www.youtube.com/watch?v=Sg518HpmnOQ | 9/9 SEEN |
| 45 · sl-yVm8-7kE | AI Red Team Academy | pos 12/23 | https://www.youtube.com/watch?v=sl-yVm8-7kE | 9/9 SEEN |
| 46 · B75eEZZR9z0 | AI Red Team Academy | pos 13/23 | https://www.youtube.com/watch?v=B75eEZZR9z0 | 9/9 SEEN |
| 47 · Y9lMnhFSBgA | AI Red Team Academy | pos 14/23 | https://www.youtube.com/watch?v=Y9lMnhFSBgA | 9/9 SEEN |
| 48 · 3G6wj5zMSoU | AI Red Team Academy | pos 15/23 | https://www.youtube.com/watch?v=3G6wj5zMSoU | 9/9 SEEN |
| 49 · r7Iali3ZXsQ | AI Red Team Academy | pos 16/23 | https://www.youtube.com/watch?v=r7Iali3ZXsQ | 9/9 SEEN |
| 50 · NE7XdJbgfzE | AI Red Team Academy | pos 17/23 | https://www.youtube.com/watch?v=NE7XdJbgfzE | 9/9 SEEN |
| 51 · 66lBrpHs8dk | AI Red Team Academy | pos 18/23 | https://www.youtube.com/watch?v=66lBrpHs8dk | 9/9 SEEN |
| 52 · sQ31jG4BrsI | AI Red Team Academy | pos 19/23 | https://www.youtube.com/watch?v=sQ31jG4BrsI | 9/9 SEEN |
| 53 · yNdtsQYfuDY | AI Red Team Academy | pos 20/23 | https://www.youtube.com/watch?v=yNdtsQYfuDY | 9/9 SEEN |
| 54 · uhZIbpxi73s | AI Red Team Academy | pos 21/23 | https://www.youtube.com/watch?v=uhZIbpxi73s | 9/9 SEEN |
| 55 · lpskovOLw6E | AI Red Team Academy | pos 22/23 | https://www.youtube.com/watch?v=lpskovOLw6E | 9/9 SEEN |
| 56 · qxhQATzcbYQ | AI Red Team Academy | pos 23/23 | https://www.youtube.com/watch?v=qxhQATzcbYQ | 9/9 SEEN |
| 57 · rHxYZwMz-DY | Red Team Essentials | pos 1/35 | https://www.youtube.com/watch?v=rHxYZwMz-DY | 9/9 SEEN |
| 58 · UafxorrS3mQ | Red Team Essentials | pos 2/35 | https://www.youtube.com/watch?v=UafxorrS3mQ | 9/9 SEEN |
| 59 · LCec9K0aAkM | Red Team Essentials | pos 3/35 | https://www.youtube.com/watch?v=LCec9K0aAkM | 9/9 SEEN |
| 60 · hN_r3JW6xsY | Red Team Essentials | pos 4/35 | https://www.youtube.com/watch?v=hN_r3JW6xsY | 9/9 SEEN |
| 61 · usDt-s2sACI | Red Team Essentials | pos 5/35 | https://www.youtube.com/watch?v=usDt-s2sACI | 9/9 SEEN |
| 62 · BWaGnsRirtU | Red Team Essentials | pos 6/35 | https://www.youtube.com/watch?v=BWaGnsRirtU | 9/9 SEEN |
| 63 · EIHLXWnK1Dw | Red Team Essentials | pos 7/35 | https://www.youtube.com/watch?v=EIHLXWnK1Dw | 9/9 SEEN |
| 64 · dRebw65X5eQ | Red Team Essentials | pos 8/35 | https://www.youtube.com/watch?v=dRebw65X5eQ | 9/9 SEEN |
| 65 · 6xexyQwG7SY | Red Team Essentials | pos 9/35 | https://www.youtube.com/watch?v=6xexyQwG7SY | 9/9 SEEN |
| 66 · vPTbWnCZ0sg | Red Team Essentials | pos 10/35 | https://www.youtube.com/watch?v=vPTbWnCZ0sg | 9/9 SEEN |
| 67 · wH2kE527cwQ | Red Team Essentials | pos 11/35 | https://www.youtube.com/watch?v=wH2kE527cwQ | 9/9 SEEN |
| 68 · 7h_5BJHIpnU | Red Team Essentials | pos 12/35 | https://www.youtube.com/watch?v=7h_5BJHIpnU | 9/9 SEEN |
| 69 · QGkmlsvjMYI | Red Team Essentials | pos 13/35 | https://www.youtube.com/watch?v=QGkmlsvjMYI | 9/9 SEEN |
| 70 · 52xkWbDMUUM | Red Team Essentials | pos 14/35 | https://www.youtube.com/watch?v=52xkWbDMUUM | 9/9 SEEN |
| 71 · AwFyiFOXrd0 | Red Team Essentials | pos 15/35 | https://www.youtube.com/watch?v=AwFyiFOXrd0 | 9/9 SEEN |
| 72 · u0RppDmw1So | Red Team Essentials | pos 16/35 | https://www.youtube.com/watch?v=u0RppDmw1So | 9/9 SEEN |
| 73 · kRXVQdzRbzI | Red Team Essentials | pos 17/35 | https://www.youtube.com/watch?v=kRXVQdzRbzI | 9/9 SEEN |
| 74 · _1QnyKTqQ6w | Red Team Essentials | pos 18/35 | https://www.youtube.com/watch?v=_1QnyKTqQ6w | 9/9 SEEN |
| 75 · w2rElXYV2Fs | Red Team Essentials | pos 19/35 | https://www.youtube.com/watch?v=w2rElXYV2Fs | 9/9 SEEN |
| 76 · tNJs8CFj_B8 | Red Team Essentials | pos 20/35 | https://www.youtube.com/watch?v=tNJs8CFj_B8 | 9/9 SEEN |
| 77 · ChgqGBwl8NQ | Red Team Essentials | pos 21/35 | https://www.youtube.com/watch?v=ChgqGBwl8NQ | 9/9 SEEN |
| 78 · GT-ClZAi6rE | Red Team Essentials | pos 22/35 | https://www.youtube.com/watch?v=GT-ClZAi6rE | 9/9 SEEN |
| 79 · Ra2altDvPYI | Red Team Essentials | pos 23/35 | https://www.youtube.com/watch?v=Ra2altDvPYI | 9/9 SEEN |
| 80 · CUMhiSdOSkY | Red Team Essentials | pos 24/35 | https://www.youtube.com/watch?v=CUMhiSdOSkY | 9/9 SEEN |
| 81 · CwSG5sa0Nao | Red Team Essentials | pos 25/35 | https://www.youtube.com/watch?v=CwSG5sa0Nao | 9/9 SEEN |
| 82 · 1N49x1EWw7s | Red Team Essentials | pos 26/35 | https://www.youtube.com/watch?v=1N49x1EWw7s | 9/9 SEEN |
| 83 · qEfk44G4zFM | Red Team Essentials | pos 27/35 | https://www.youtube.com/watch?v=qEfk44G4zFM | 9/9 SEEN |
| 84 · hUBRnh5dzrI | Red Team Essentials | pos 28/35 | https://www.youtube.com/watch?v=hUBRnh5dzrI | 9/9 SEEN |
| 85 · jGy7_NusjuQ | Red Team Essentials | pos 29/35 | https://www.youtube.com/watch?v=jGy7_NusjuQ | 9/9 SEEN |
| 86 · ogbrNZ3SCRY | Red Team Essentials | pos 30/35 | https://www.youtube.com/watch?v=ogbrNZ3SCRY | 9/9 SEEN |
| 87 · ot3053UxJOc | Red Team Essentials | pos 31/35 | https://www.youtube.com/watch?v=ot3053UxJOc | 9/9 SEEN |
| 88 · 0W3Z3Br56XM | Red Team Essentials | pos 32/35 | https://www.youtube.com/watch?v=0W3Z3Br56XM | 9/9 SEEN |
| 89 · Q1wQuHw5JKI | Red Team Essentials | pos 33/35 | https://www.youtube.com/watch?v=Q1wQuHw5JKI | 9/9 SEEN |
| 90 · Iwxmscx3XXc | Red Team Essentials | pos 34/35 | https://www.youtube.com/watch?v=Iwxmscx3XXc | 9/9 SEEN |
| 91 · SbZ7JUII-SQ | Red Team Essentials | pos 35/35 | https://www.youtube.com/watch?v=SbZ7JUII-SQ | 9/9 SEEN |
| 92 · bJfmmey4JT4 | RED TEAM CYBERSECURITY CONTENTS. | pos 1/49 | https://www.youtube.com/watch?v=bJfmmey4JT4 | 9/9 SEEN |
| 93 · 85sVwKay8f0 | RED TEAM CYBERSECURITY CONTENTS. | pos 2/49 | https://www.youtube.com/watch?v=85sVwKay8f0 | 9/9 SEEN |
| 94 · YAQ-HB2Rqjk | RED TEAM CYBERSECURITY CONTENTS. | pos 3/49 | https://www.youtube.com/watch?v=YAQ-HB2Rqjk | 9/9 SEEN |
| 95 · yQoj9YUTUb0 | RED TEAM CYBERSECURITY CONTENTS. | pos 4/49 | https://www.youtube.com/watch?v=yQoj9YUTUb0 | 9/9 SEEN |
| 96 · Ehl1_nrCji4 | RED TEAM CYBERSECURITY CONTENTS. | pos 5/49 | https://www.youtube.com/watch?v=Ehl1_nrCji4 | 9/9 SEEN |
| 97 · J-iHJFB1_jc | RED TEAM CYBERSECURITY CONTENTS. | pos 6/49 | https://www.youtube.com/watch?v=J-iHJFB1_jc | 9/9 SEEN |
| 98 · z7x3E27MEzM | RED TEAM CYBERSECURITY CONTENTS. | pos 7/49 | https://www.youtube.com/watch?v=z7x3E27MEzM | 9/9 SEEN |
| 99 · L8QP4qMY4mA | RED TEAM CYBERSECURITY CONTENTS. | pos 8/49 | https://www.youtube.com/watch?v=L8QP4qMY4mA | 9/9 SEEN |
| 100 · ABfV3yLJTwY | RED TEAM CYBERSECURITY CONTENTS. | pos 9/49 | https://www.youtube.com/watch?v=ABfV3yLJTwY | 9/9 SEEN |
| 101 · QEMegm7WP44 | RED TEAM CYBERSECURITY CONTENTS. | pos 10/49 | https://www.youtube.com/watch?v=QEMegm7WP44 | 9/9 SEEN |
| 102 · 1hBDOCxn_oQ | RED TEAM CYBERSECURITY CONTENTS. | pos 11/49 | https://www.youtube.com/watch?v=1hBDOCxn_oQ | 9/9 SEEN |
| 103 · C_jSaZxDWP8 | RED TEAM CYBERSECURITY CONTENTS. | pos 12/49 | https://www.youtube.com/watch?v=C_jSaZxDWP8 | 9/9 SEEN |
| 104 · NSTP01zk3EM | RED TEAM CYBERSECURITY CONTENTS. | pos 13/49 | https://www.youtube.com/watch?v=NSTP01zk3EM | 9/9 SEEN |
| 105 · EMLHiInFpk0 | RED TEAM CYBERSECURITY CONTENTS. | pos 14/49 | https://www.youtube.com/watch?v=EMLHiInFpk0 | 9/9 SEEN |
| 106 · Q12DsNZCXjo | RED TEAM CYBERSECURITY CONTENTS. | pos 15/49 | https://www.youtube.com/watch?v=Q12DsNZCXjo | 9/9 SEEN |
| 107 · nfIxs3s5CPc | RED TEAM CYBERSECURITY CONTENTS. | pos 16/49 | https://www.youtube.com/watch?v=nfIxs3s5CPc | 9/9 SEEN |
| 108 · ZHgag2CUYcI | RED TEAM CYBERSECURITY CONTENTS. | pos 17/49 | https://www.youtube.com/watch?v=ZHgag2CUYcI | 9/9 SEEN |
| 109 · ViLU16F1Gs4 | RED TEAM CYBERSECURITY CONTENTS. | pos 18/49 | https://www.youtube.com/watch?v=ViLU16F1Gs4 | 9/9 SEEN |
| 110 · 2qCxnW74rbM | RED TEAM CYBERSECURITY CONTENTS. | pos 19/49 | https://www.youtube.com/watch?v=2qCxnW74rbM | 9/9 SEEN |
| 111 · 5MD5ZRlcZcM | RED TEAM CYBERSECURITY CONTENTS. | pos 20/49 | https://www.youtube.com/watch?v=5MD5ZRlcZcM | 9/9 SEEN |
| 112 · k27Ixrpx6Xo | RED TEAM CYBERSECURITY CONTENTS. | pos 21/49 | https://www.youtube.com/watch?v=k27Ixrpx6Xo | 9/9 SEEN |
| 113 · 35jZ8fE0Igw | RED TEAM CYBERSECURITY CONTENTS. | pos 22/49 | https://www.youtube.com/watch?v=35jZ8fE0Igw | 9/9 SEEN |
| 114 · 3GGej5YOxYM | RED TEAM CYBERSECURITY CONTENTS. | pos 23/49 | https://www.youtube.com/watch?v=3GGej5YOxYM | 9/9 SEEN |
| 115 · JEao8m44gNw | RED TEAM CYBERSECURITY CONTENTS. | pos 24/49 | https://www.youtube.com/watch?v=JEao8m44gNw | 9/9 SEEN |
| 116 · xjTGmGBQEmw | RED TEAM CYBERSECURITY CONTENTS. | pos 25/49 | https://www.youtube.com/watch?v=xjTGmGBQEmw | 9/9 SEEN |
| 117 · 6oRO2fc3A4I | RED TEAM CYBERSECURITY CONTENTS. | pos 26/49 | https://www.youtube.com/watch?v=6oRO2fc3A4I | 9/9 SEEN |
| 118 · U1IXuuiiaEM | RED TEAM CYBERSECURITY CONTENTS. | pos 27/49 | https://www.youtube.com/watch?v=U1IXuuiiaEM | 9/9 SEEN |
| 119 · tRLVlYj0JMo | RED TEAM CYBERSECURITY CONTENTS. | pos 28/49 | https://www.youtube.com/watch?v=tRLVlYj0JMo | 9/9 SEEN |
| 120 · -PsCd6z7h5I | RED TEAM CYBERSECURITY CONTENTS. | pos 29/49 | https://www.youtube.com/watch?v=-PsCd6z7h5I | 9/9 SEEN |
| 121 · YyNcMlIrBUQ | RED TEAM CYBERSECURITY CONTENTS. | pos 30/49 | https://www.youtube.com/watch?v=YyNcMlIrBUQ | 9/9 SEEN |
| 122 · 4TC798jABFk | RED TEAM CYBERSECURITY CONTENTS. | pos 31/49 | https://www.youtube.com/watch?v=4TC798jABFk | 9/9 SEEN |
| 123 · pHiWW0Iqft0 | RED TEAM CYBERSECURITY CONTENTS. | pos 32/49 | https://www.youtube.com/watch?v=pHiWW0Iqft0 | 9/9 SEEN |
| 124 · qh2l_cTTtlA | RED TEAM CYBERSECURITY CONTENTS. | pos 33/49 | https://www.youtube.com/watch?v=qh2l_cTTtlA | 9/9 SEEN |
| 125 · XH0YbEq_KCE | RED TEAM CYBERSECURITY CONTENTS. | pos 34/49 | https://www.youtube.com/watch?v=XH0YbEq_KCE | 9/9 SEEN |
| 126 · lEtAUTE3Ui8 | RED TEAM CYBERSECURITY CONTENTS. | pos 35/49 | https://www.youtube.com/watch?v=lEtAUTE3Ui8 | 9/9 SEEN |
| 127 · dwyV8i9VdJk | RED TEAM CYBERSECURITY CONTENTS. | pos 36/49 | https://www.youtube.com/watch?v=dwyV8i9VdJk | 9/9 SEEN |
| 128 · Rnf4ipPGmSI | RED TEAM CYBERSECURITY CONTENTS. | pos 37/49 | https://www.youtube.com/watch?v=Rnf4ipPGmSI | 9/9 SEEN |
| 129 · 7Rij4hlBBRw | RED TEAM CYBERSECURITY CONTENTS. | pos 38/49 | https://www.youtube.com/watch?v=7Rij4hlBBRw | 9/9 SEEN |
| 130 · F-8ZIVAfoOk | RED TEAM CYBERSECURITY CONTENTS. | pos 39/49 | https://www.youtube.com/watch?v=F-8ZIVAfoOk | 9/9 SEEN |
| 131 · 24ni7UUgR8A | RED TEAM CYBERSECURITY CONTENTS. | pos 40/49 | https://www.youtube.com/watch?v=24ni7UUgR8A | 9/9 SEEN |
| 132 · dTtfPtXHZMw | RED TEAM CYBERSECURITY CONTENTS. | pos 41/49 | https://www.youtube.com/watch?v=dTtfPtXHZMw | 9/9 SEEN |
| 133 · kC4SnrXmsEk | RED TEAM CYBERSECURITY CONTENTS. | pos 42/49 | https://www.youtube.com/watch?v=kC4SnrXmsEk | 9/9 SEEN |
| 134 · wtwHYCBEsPE | RED TEAM CYBERSECURITY CONTENTS. | pos 43/49 | https://www.youtube.com/watch?v=wtwHYCBEsPE | 9/9 SEEN |
| 135 · 3LmqwzyBpME | RED TEAM CYBERSECURITY CONTENTS. | pos 44/49 | https://www.youtube.com/watch?v=3LmqwzyBpME | 9/9 SEEN |
| 136 · 5ccUvOGi8QA | RED TEAM CYBERSECURITY CONTENTS. | pos 45/49 | https://www.youtube.com/watch?v=5ccUvOGi8QA | 9/9 SEEN |
| 137 · aFcFA3Lw0bA | RED TEAM CYBERSECURITY CONTENTS. | pos 46/49 | https://www.youtube.com/watch?v=aFcFA3Lw0bA | 9/9 SEEN |
| 138 · yp5cOu1q68U | RED TEAM CYBERSECURITY CONTENTS. | pos 47/49 | https://www.youtube.com/watch?v=yp5cOu1q68U | 9/9 SEEN |
| 139 · -uFTS5A0YL4 | RED TEAM CYBERSECURITY CONTENTS. | pos 48/49 | https://www.youtube.com/watch?v=-uFTS5A0YL4 | 9/9 SEEN |
| 140 · qros-rVzp3E | RED TEAM CYBERSECURITY CONTENTS. | pos 49/49 | https://www.youtube.com/watch?v=qros-rVzp3E | 9/9 SEEN |
| 141 · S3CZyu6WD7I | Virtual Cyber Security Lab Building Series | pos 1/16 | https://www.youtube.com/watch?v=S3CZyu6WD7I | 9/9 SEEN |
| 142 · JRgVbA_mCDQ | Virtual Cyber Security Lab Building Series | pos 2/16 | https://www.youtube.com/watch?v=JRgVbA_mCDQ | 9/9 SEEN |
| 143 · TPKLu4a3A4E | Virtual Cyber Security Lab Building Series | pos 3/16 | https://www.youtube.com/watch?v=TPKLu4a3A4E | 9/9 SEEN |
| 144 · o67NaMbjwaE | Virtual Cyber Security Lab Building Series | pos 4/16 | https://www.youtube.com/watch?v=o67NaMbjwaE | 9/9 SEEN |
| 145 · -fR3ULmaM-c | Virtual Cyber Security Lab Building Series | pos 5/16 | https://www.youtube.com/watch?v=-fR3ULmaM-c | 9/9 SEEN |
| 146 · CcXYiFj9mBA | Virtual Cyber Security Lab Building Series | pos 6/16 | https://www.youtube.com/watch?v=CcXYiFj9mBA | 9/9 SEEN |
| 147 · RSNU-aUzfgA | Virtual Cyber Security Lab Building Series | pos 7/16 | https://www.youtube.com/watch?v=RSNU-aUzfgA | 9/9 SEEN |
| 148 · XPC4lSXDfY4 | Virtual Cyber Security Lab Building Series | pos 8/16 | https://www.youtube.com/watch?v=XPC4lSXDfY4 | 9/9 SEEN |
| 149 · OG8V2O-j9FE | Virtual Cyber Security Lab Building Series | pos 9/16 | https://www.youtube.com/watch?v=OG8V2O-j9FE | 9/9 SEEN |
| 150 · Vr4flc55S5c | Virtual Cyber Security Lab Building Series | pos 10/16 | https://www.youtube.com/watch?v=Vr4flc55S5c | 9/9 SEEN |
| 151 · ovUuNQsW_FQ | Virtual Cyber Security Lab Building Series | pos 11/16 | https://www.youtube.com/watch?v=ovUuNQsW_FQ | 9/9 SEEN |
| 152 · F9aCAYwP9do | Virtual Cyber Security Lab Building Series | pos 12/16 | https://www.youtube.com/watch?v=F9aCAYwP9do | 9/9 SEEN |
| 153 · YuMn02vTe5k | Virtual Cyber Security Lab Building Series | pos 13/16 | https://www.youtube.com/watch?v=YuMn02vTe5k | 9/9 SEEN |
| 154 · Fhdxk4bmJCs | Virtual Cyber Security Lab Building Series | pos 14/16 | https://www.youtube.com/watch?v=Fhdxk4bmJCs | 9/9 SEEN |
| 155 · t51xiE4MAZg | Virtual Cyber Security Lab Building Series | pos 15/16 | https://www.youtube.com/watch?v=t51xiE4MAZg | 9/9 SEEN |
| 156 · jNSYinFdWAI | Virtual Cyber Security Lab Building Series | pos 16/16 | https://www.youtube.com/watch?v=jNSYinFdWAI | 9/9 SEEN |

## Strategic filter

| Finding | Decision | Rationale | Evidence |
| --- | --- | --- | --- |
| Complete 156-link inventory | ADOPT | Use as canonical index for all further loops. | docs/research/playlists/ai-security-redteam.json; links.jsonl |
| Advertised vs extracted count mismatch | ADAPT | Trust physical extracted rows; record discrepancy in dossier 19. | docs/research/playlists/ai-security-redteam.json playlists[*].advertisedCount/extractedCount |

## Closing report

**What was done.** Enumerated 156 links on the single focus variable; every link has an item-level row, an evidence grade and a strategic-filter decision.

**Evidence classes used.** SEEN (packet/thumbnail index), INFERRED (title/duration derivation), LIMITATION (verified extraction boundary), UNKNOWN (in-video content with named resolution step).

**Files touched.** 01-link-inventory.md; links.jsonl; evidence-ledger.json

**What was not done and why.** In-video speech, code, diagrams and frames were not transcribed or invented; thumbnail visual motifs were not asserted without opening the cited JPEG. No operational attack procedure was authored.

**Open gates.** C01 evidence/safe-handling gate: PASS (titles are data). C12 Cybersecurity-Intel gate: PASS (catalogue-only for offensive titles). FSCA/FICA/POPIA screens required before any derived service ships.

**Next action.** Run authenticated caption/frame extraction to convert UNKNOWN content claims to SEEN, then re-run the AAA gate.
