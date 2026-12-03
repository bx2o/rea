# RND-03 — Channel & provenance

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-03 — channel & provenance analyst (stanford-lectures squad; Stremiium RND-01…RND-20) |
| Date | 2026-12-03 |
| Evidence convention | SEEN / INFERRED / LIMITATION / UNKNOWN, each with a citation |
| Canonical status | UNCONSOLIDATED derived view; source of truth = docs/research/playlists/stanford-lectures.json |
| Write scope | docs/research/playlists/dossiers/stanford-lectures/ only |
| Corpus | 6 playlists · 223 links · harvested 2026-12-03T13:34:26.334Z |

## Six-field record

| Field | Value |
|---|---|
| Purpose | Assess authority signals available in the harvest packet without claiming verified channel identity where the field is ambiguous. |
| Inputs | channel, channelUrl and playlist.title for all 223 links |
| Outputs | 03-provenance.md (223 rows) |
| Owning council | REA ResearchOps / crd-research-ops |
| Evidence class | SEEN for field strings; LIMITATION for missing channelUrl; INFERRED for authority interpretation |
| Cross-reference | 01-link-inventory.md · 14-data-quality.md · 19-contradictions.md |

## Step-by-step process log

1. **DECLARE_FOCUS** — one variable only: channel, channel URL and authority signals.
2. **LOAD_ITEM** — `read docs/research/playlists/stanford-lectures.json` → 6 playlists, 223 videos; `read docs/research/playlists/thumbnails/stanford-lectures/thumbnail-index.json` → 223 archived thumbnails.
3. **EXTRACT** — `node generate-dossiers.mjs` copies only the harvested fields for this focus; no transcript or in-video content is created.
4. **GRADE** — every row receives one of SEEN / INFERRED / LIMITATION / UNKNOWN with a citation to packet field or archived file.
5. **RECORD** — one row per link in this dossier and one ledger entry per claim in `evidence-ledger.json`.
6. **VERIFY** — `node verify-dossiers.mjs` re-reads the packet and checks counts, field fidelity and class discipline; results recorded in `AAA-REVIEW.md`.
7. **IMPROVE** — one dimension only per pass, logged below with before/after.
8. **ITERATE** — repeat steps 2–7 across all 223 links; iteration counter increments per link.

## Item-level provenance (all 223 links)

| # | videoId | channel (verbatim) | channelUrl | playlist title | provenance signal | Class | Citation |
|---|---|---|---|---|---|---|---|
| 001 | DzpHeXVSC5I | 339K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.DzpHeXVSC5I |
| 002 | nBor4jfWetQ | 99K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.nBor4jfWetQ |
| 003 | HnliVHU2g9U | 44K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.HnliVHU2g9U |
| 004 | KVKvde-_MYc | 34K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.KVKvde-_MYc |
| 005 | fyc0Jzr74y4 | 35K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.fyc0Jzr74y4 |
| 006 | Ba6Fn1-Jsfw | 31K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.Ba6Fn1-Jsfw |
| 007 | J7ruSOIzhrE | 33K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.J7ruSOIzhrE |
| 008 | LWMzyfvuehA | 143K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.LWMzyfvuehA |
| 009 | DGfCRXuNA2w | 82K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.DGfCRXuNA2w |
| 010 | N9L32bFieEY | 57K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.N9L32bFieEY |
| 011 | 35X6zlhoCy4 | 30K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.35X6zlhoCy4 |
| 012 | TO0CqzqiArM | 26K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.TO0CqzqiArM |
| 013 | UVX7SYGCKkA | 15K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.UVX7SYGCKkA |
| 014 | tfVgHsKpRC8 | 9.3K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.tfVgHsKpRC8 |
| 015 | I0tj4Y7xaOQ | 27K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.I0tj4Y7xaOQ |
| 016 | dnF463_Ar9I | 16K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.dnF463_Ar9I |
| 017 | S8d-7v3f5MQ | 9.8K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.S8d-7v3f5MQ |
| 018 | NxH0Y78xcF4 | 10K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.NxH0Y78xcF4 |
| 019 | 5vfIT5LOkR0 | 48K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.5vfIT5LOkR0 |
| 020 | cd3pRpEtjLs | 35K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.cd3pRpEtjLs |
| 021 | 8j4wpU98Q74 | 33K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.8j4wpU98Q74 |
| 022 | Uv0AIRr3ptg | 43K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.Uv0AIRr3ptg |
| 023 | b80by3Xk_A8 | 76K | (absent) | Stanford CS224N Natural Language Processing with Deep Learning I Spring 2024 I Professor Christopher Manning | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL1.b80by3Xk_A8 |
| 024 | yaLEGZuIIgE | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.yaLEGZuIIgE |
| 025 | ypZJaTqrNdk | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.ypZJaTqrNdk |
| 026 | Mbe5ICIUw5Q | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.Mbe5ICIUw5Q |
| 027 | 89NND-Ca0yY | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.89NND-Ca0yY |
| 028 | fPESauMaJYA | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.fPESauMaJYA |
| 029 | 4Iu4KPVbnAY | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.4Iu4KPVbnAY |
| 030 | 2ZtF1j3n6XE | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.2ZtF1j3n6XE |
| 031 | 34Hk2v2kwg4 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.34Hk2v2kwg4 |
| 032 | lOMNskWVeD8 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.lOMNskWVeD8 |
| 033 | SMOD_GiRzb8 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.SMOD_GiRzb8 |
| 034 | 9CKRoKFdS5Y | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.9CKRoKFdS5Y |
| 035 | ec2rCf4iIqU | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.ec2rCf4iIqU |
| 036 | Dk7Kqqehzjk | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.Dk7Kqqehzjk |
| 037 | 4d9V6Sxa6gU | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.4d9V6Sxa6gU |
| 038 | Q7V13XriJEc | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.Q7V13XriJEc |
| 039 | x9Mbqu06OVo | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.x9Mbqu06OVo |
| 040 | 3orP3u2-jcg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.3orP3u2-jcg |
| 041 | 071zJXhvNfM | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.071zJXhvNfM |
| 042 | lPx5PF1ttkc | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.lPx5PF1ttkc |
| 043 | 5u5I5jvWR5k | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS221: Artificial Intelligence: Principles and Techniques \| Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL2.5u5I5jvWR5k |
| 044 | pyX8kQ-JzHI | 1.3M | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.pyX8kQ-JzHI |
| 045 | h96SW0PfQcg | 427K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.h96SW0PfQcg |
| 046 | 3YARPNZrcIY | 225K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.3YARPNZrcIY |
| 047 | FZDy_Dccv4s | 169K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.FZDy_Dccv4s |
| 048 | ZpRpI0D7P7Y | 109K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ZpRpI0D7P7Y |
| 049 | 14Yhzbn96Bc | 106K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.14Yhzbn96Bc |
| 050 | 0mcxUD53rrM | 92K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.0mcxUD53rrM |
| 051 | gUUbl444r74 | 77K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.gUUbl444r74 |
| 052 | NhNBW8a8-lI | 78K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.NhNBW8a8-lI |
| 053 | JzhlfbWBuQ8 | 1.9M | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.JzhlfbWBuQ8 |
| 054 | KokditqpAJg | 637K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.KokditqpAJg |
| 055 | epzh76hNl8I | 394K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.epzh76hNl8I |
| 056 | oWe9brUwO0Q | 357K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.oWe9brUwO0Q |
| 057 | LBFBQr_xKEM | 232K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.LBFBQr_xKEM |
| 058 | tKbzlOU_ETk | 177K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.tKbzlOU_ETk |
| 059 | ktcMKnNHTt4 | 144K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ktcMKnNHTt4 |
| 060 | tiXP6dND6SY | 134K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.tiXP6dND6SY |
| 061 | 7vzKUoBfWUY | 150K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.7vzKUoBfWUY |
| 062 | JIuU3xnOx7g | 160K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.JIuU3xnOx7g |
| 063 | 0Eeuqh9QfNI | 1.4M | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.0Eeuqh9QfNI |
| 064 | VtBRKw1Ab7E | 568K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.VtBRKw1Ab7E |
| 065 | CaTF4QZ94Fk | 336K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.CaTF4QZ94Fk |
| 066 | 5vfo512fvlE | 276K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.5vfo512fvlE |
| 067 | XlLsTaJn9AQ | 187K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.XlLsTaJn9AQ |
| 068 | xXBx8_19nyw | 140K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.xXBx8_19nyw |
| 069 | F3viANPhfD0 | 114K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.F3viANPhfD0 |
| 070 | C1erB9p5414 | 108K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.C1erB9p5414 |
| 071 | qg-95d6OJJM | 95K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.qg-95d6OJJM |
| 072 | 3ZEYa7SRRsU | 125K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.3ZEYa7SRRsU |
| 073 | 3mfNey1Z53k | 49K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.3mfNey1Z53k |
| 074 | hmoLr5hHPN8 | 37K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.hmoLr5hHPN8 |
| 075 | niHEq9i3B-4 | 32K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.niHEq9i3B-4 |
| 076 | YTGvPL2qbFI | 29K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.YTGvPL2qbFI |
| 077 | LLzRyBX1wF0 | 29K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.LLzRyBX1wF0 |
| 078 | 6gRhmeTjadw | 29K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.6gRhmeTjadw |
| 079 | Jm0sT3t-rb0 | 34K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.Jm0sT3t-rb0 |
| 080 | BAurgxtOdxY | 751K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.BAurgxtOdxY |
| 081 | AbrSKDvRTro | 138K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.AbrSKDvRTro |
| 082 | z4xwBcdk-5Q | 86K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.z4xwBcdk-5Q |
| 083 | BjUJra50bcY | 70K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.BjUJra50bcY |
| 084 | vvCeOncgSoA | 55K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.vvCeOncgSoA |
| 085 | mIx_3veuTok | 50K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.mIx_3veuTok |
| 086 | t2drgkIuJGU | 54K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.t2drgkIuJGU |
| 087 | R3rcfXSqsZM | 61K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.R3rcfXSqsZM |
| 088 | sGyXdCb0l50 | 131K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.sGyXdCb0l50 |
| 089 | maqbS8sSxYA | 127K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.maqbS8sSxYA |
| 090 | hbmf0bB38h0 | 7.2M | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.hbmf0bB38h0 |
| 091 | s8UrYIZhm60 | 1.2M | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.s8UrYIZhm60 |
| 092 | hR7fWF_qBZI | 648K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.hR7fWF_qBZI |
| 093 | ttMI0dmmkrE | 351K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ttMI0dmmkrE |
| 094 | WtPtxz3ef8U | 282K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.WtPtxz3ef8U |
| 095 | Pm5ROyoaMZA | 231K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.Pm5ROyoaMZA |
| 096 | xOzVmC-4gpw | 213K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.xOzVmC-4gpw |
| 097 | AC3TMizGpB8 | 188K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.AC3TMizGpB8 |
| 098 | XG02Yw7u2mc | 142K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.XG02Yw7u2mc |
| 099 | VCRG1uzc9xg | 247K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.VCRG1uzc9xg |
| 100 | 6vdXlwDRRR8 | 162K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.6vdXlwDRRR8 |
| 101 | fVqYlSNqSQk | 213K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.fVqYlSNqSQk |
| 102 | 32wIKaLkvc4 | 562K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.32wIKaLkvc4 |
| 103 | ERjkSbdn6-4 | 220K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ERjkSbdn6-4 |
| 104 | rYQTAJ50A44 | 182K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.rYQTAJ50A44 |
| 105 | KdBrQMkkDz8 | 225K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.KdBrQMkkDz8 |
| 106 | H3D5HGZIP4s | 110K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.H3D5HGZIP4s |
| 107 | di8egIk4cWY | 94K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.di8egIk4cWY |
| 108 | KATSfJjZGVQ | 92K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.KATSfJjZGVQ |
| 109 | 9R57sdG61tA | 107K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.9R57sdG61tA |
| 110 | H1Zbp6__uNw | 312K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.H1Zbp6__uNw |
| 111 | UeVm6U3tMFM | 81K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.UeVm6U3tMFM |
| 112 | SmmGDn8OnTA | 103K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.SmmGDn8OnTA |
| 113 | jny9W7NtlK4 | 65K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.jny9W7NtlK4 |
| 114 | uEZWml2XYeo | 51K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.uEZWml2XYeo |
| 115 | DaDeF21kmMo | 51K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.DaDeF21kmMo |
| 116 | cU7bj4dNMwY | 44K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.cU7bj4dNMwY |
| 117 | 830_4EVNu5M | 42K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.830_4EVNu5M |
| 118 | ViKa9xZoMfo | 37K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ViKa9xZoMfo |
| 119 | YeS_eRfKSpU | 40K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.YeS_eRfKSpU |
| 120 | 2eFvVzNF24g | 882K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.2eFvVzNF24g |
| 121 | oT7bTr5YEO4 | 294K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.oT7bTr5YEO4 |
| 122 | UgPBUJRrYz8 | 185K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.UgPBUJRrYz8 |
| 123 | eA8X8IU_fWY | 136K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.eA8X8IU_fWY |
| 124 | TshXa3lGqQ8 | 117K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.TshXa3lGqQ8 |
| 125 | wUySvFEwmj8 | 96K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.wUySvFEwmj8 |
| 126 | e22G9U7OlOc | 85K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.e22G9U7OlOc |
| 127 | Xt09jVssi7k | 102K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.Xt09jVssi7k |
| 128 | D7yXoNAg3J8 | 92K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.D7yXoNAg3J8 |
| 129 | q-QaaKCvDUs | 79K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.q-QaaKCvDUs |
| 130 | Igl8hE3Eac0 | 255K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.Igl8hE3Eac0 |
| 131 | yy989li6xgY | 127K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.yy989li6xgY |
| 132 | DIEDkY2Y49s | Stanford | https://www.youtube.com/@stanford | Leonard Susskind - All Stanford physics lectures in order | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL3.DIEDkY2Y49s |
| 133 | n88Qe-aAAYE | 80K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.n88Qe-aAAYE |
| 134 | 3g6RtyGjX3o | 70K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.3g6RtyGjX3o |
| 135 | 5rytN74EOi0 | 62K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.5rytN74EOi0 |
| 136 | 7cKvhkFhXDk | 78K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.7cKvhkFhXDk |
| 137 | fw4K3sgza04 | 65K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.fw4K3sgza04 |
| 138 | qzGY-BrCUgA | 61K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.qzGY-BrCUgA |
| 139 | QD8SEcoFyAw | 65K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.QD8SEcoFyAw |
| 140 | 25haxRuZQUk | 2.4M | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.25haxRuZQUk |
| 141 | -BleG7PBwEA | 347K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.-BleG7PBwEA |
| 142 | gCyImLu0HSI | 190K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.gCyImLu0HSI |
| 143 | CdgDLaxe2Q4 | 120K | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.CdgDLaxe2Q4 |
| 144 | -I7PjKyCnI0 | 112K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.-I7PjKyCnI0 |
| 145 | qllX-dkGfYI | 91K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.qllX-dkGfYI |
| 146 | V8XBsPIPKDg | 82K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.V8XBsPIPKDg |
| 147 | s43SMaZHa50 | 81K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.s43SMaZHa50 |
| 148 | Tsav_xnegTk | 95K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.Tsav_xnegTk |
| 149 | L1_3Xp3rT3c | 100K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.L1_3Xp3rT3c |
| 150 | NZ-ElsvYKyo | 181K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.NZ-ElsvYKyo |
| 151 | dmS5J6xM5s0 | 62K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.dmS5J6xM5s0 |
| 152 | i1s5eOJ3V6k | 51K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.i1s5eOJ3V6k |
| 153 | SkEvsxg5Tu4 | 45K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.SkEvsxg5Tu4 |
| 154 | EJrgKI8aXgQ | 39K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.EJrgKI8aXgQ |
| 155 | 5p4PvLUHH88 | 29K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.5p4PvLUHH88 |
| 156 | kL0Bnf7RMUQ | 34K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.kL0Bnf7RMUQ |
| 157 | ieHX2bGTMQg | 32K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ieHX2bGTMQg |
| 158 | jnItLp3NR5I | 106K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.jnItLp3NR5I |
| 159 | iJfw6lDlTuA | 978K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.iJfw6lDlTuA |
| 160 | a6ANMKRBjA8 | 317K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.a6ANMKRBjA8 |
| 161 | -GO3SL5n30k | 190K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.-GO3SL5n30k |
| 162 | tRWBoossG0Y | 142K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.tRWBoossG0Y |
| 163 | sgQafF7tLSo | 133K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.sgQafF7tLSo |
| 164 | 1cLZsUEzUDs | 101K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.1cLZsUEzUDs |
| 165 | QuW24mTDB8s | 111K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.QuW24mTDB8s |
| 166 | x0m2sQuAr34 | 74K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.x0m2sQuAr34 |
| 167 | fTRKMAj5q_4 | 66K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.fTRKMAj5q_4 |
| 168 | dYtyslPtK8Y | 75K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.dYtyslPtK8Y |
| 169 | 8mi0PoPvLvs | 500K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.8mi0PoPvLvs |
| 170 | 7O1NhGP07Xo | 169K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.7O1NhGP07Xo |
| 171 | LKYs_xwWKY4 | 374K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.LKYs_xwWKY4 |
| 172 | ATxq2IEekk4 | 160K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.ATxq2IEekk4 |
| 173 | A7PZftS7uOA | 118K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.A7PZftS7uOA |
| 174 | D36VXLx0hOc | 126K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.D36VXLx0hOc |
| 175 | l6vR825BR3c | 154K views | (absent) | Leonard Susskind - All Stanford physics lectures in order | view-count token in channel field | LIMITATION | docs/research/playlists/stanford-lectures.json#PL3.l6vR825BR3c |
| 176 | 7G4C7scQX3A | Stanford | https://www.youtube.com/@stanford | Leonard Susskind - All Stanford physics lectures in order | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL3.7G4C7scQX3A |
| 177 | 7a1hon7NJ1M | Stanford | https://www.youtube.com/@stanford | Leonard Susskind - All Stanford physics lectures in order | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL3.7a1hon7NJ1M |
| 178 | DQUJpT_iz8U | Stanford | https://www.youtube.com/@stanford | Leonard Susskind - All Stanford physics lectures in order | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL3.DQUJpT_iz8U |
| 179 | JqNg819PiZY | Stanford | https://www.youtube.com/@stanford | Leonard Susskind - All Stanford physics lectures in order | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL3.JqNg819PiZY |
| 180 | JuoVZkPBiKk | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.JuoVZkPBiKk |
| 181 | kuYAsz7zspQ | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.kuYAsz7zspQ |
| 182 | lVynu4bo1rY | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.lVynu4bo1rY |
| 183 | cKSwj_qZ8Jg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.cKSwj_qZ8Jg |
| 184 | izZba4UA7iY | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.izZba4UA7iY |
| 185 | xnDHaNUvHBg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.xnDHaNUvHBg |
| 186 | SzpOcwdIL0Y | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.SzpOcwdIL0Y |
| 187 | 6-cXp-aOmdg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.6-cXp-aOmdg |
| 188 | Q15rhEWZPQ4 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.Q15rhEWZPQ4 |
| 189 | EfM546A79aM | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.EfM546A79aM |
| 190 | vTfEyOyzV9E | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.vTfEyOyzV9E |
| 191 | JpAxdTWQJxM | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.JpAxdTWQJxM |
| 192 | -qm0ln33G24 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.-qm0ln33G24 |
| 193 | 5sxHosTLPF8 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.5sxHosTLPF8 |
| 194 | 2oH6PWPrYFo | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.2oH6PWPrYFo |
| 195 | dIFAi87Ws4E | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.dIFAi87Ws4E |
| 196 | 26FtD08ZpOU | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.26FtD08ZpOU |
| 197 | 9EEm4iMAF5s | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS336: Language Modeling from Scratch \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL4.9EEm4iMAF5s |
| 198 | DATnpGoGhM8 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.DATnpGoGhM8 |
| 199 | cmNIMjPYdgM | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.cmNIMjPYdgM |
| 200 | uJF_gL3jhxI | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.uJF_gL3jhxI |
| 201 | 8gVi4Rk21Eg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.8gVi4Rk21Eg |
| 202 | zRdE8A4UZes | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.zRdE8A4UZes |
| 203 | llnEgyyuYkQ | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.llnEgyyuYkQ |
| 204 | fRM41w9jzQo | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.fRM41w9jzQo |
| 205 | ne2ngVAoMG8 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.ne2ngVAoMG8 |
| 206 | bSmIGBCoffA | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.bSmIGBCoffA |
| 207 | sUS-eTa0l6s | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.sUS-eTa0l6s |
| 208 | dqUMCzWjZSI | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.dqUMCzWjZSI |
| 209 | _kREM2UAiJ8 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5._kREM2UAiJ8 |
| 210 | lNTajqxxOn4 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.lNTajqxxOn4 |
| 211 | pwQ0l4hFCVI | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.pwQ0l4hFCVI |
| 212 | hHC-SF3utxg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.hHC-SF3utxg |
| 213 | xveNBYVTrqw | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.xveNBYVTrqw |
| 214 | J7CossjMvEg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CS229 Machine Learning \| Spring 2026 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL5.J7CossjMvEg |
| 215 | Ub3GoFaUcds | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.Ub3GoFaUcds |
| 216 | yT84Y5zCnaA | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.yT84Y5zCnaA |
| 217 | Q5baLehv5So | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.Q5baLehv5So |
| 218 | VlA_jt_3Qc4 | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.VlA_jt_3Qc4 |
| 219 | PmW_TMQ3l0I | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.PmW_TMQ3l0I |
| 220 | k5Fh-UgTuCo | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.k5Fh-UgTuCo |
| 221 | h-7S6HNq0Vg | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.h-7S6HNq0Vg |
| 222 | 8fNP4N46RRo | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.8fNP4N46RRo |
| 223 | Q86qzJ1K1Ss | Stanford Online | https://www.youtube.com/@stanfordonline | Stanford CME295: Transformers and Large Language Models I Autumn 2025 | explicit channel URL | SEEN | docs/research/playlists/stanford-lectures.json#PL6.Q86qzJ1K1Ss |

## Four evidentiary buckets

### Evidence (Seen)

- 69 rows carry `channelUrl=https://www.youtube.com/@stanfordonline`.
- 154 rows carry no channelUrl; this is a harvest limitation, not evidence of a different publisher.

### Recovered Graph (Synthesised; INFERRED)

- Playlist titles for CS221/CS336/CS229/CME295 name Stanford courses; `channel=Stanford Online` on those rows is an explicit authority signal.
- Susskind playlist videos carry view-count tokens in the channel field; publisher inference rests on the playlist title and archive provenance, not on those tokens.

### Limitations

- 154 channel values look like view counts (e.g. 339K, 112K views, Stanford); they are not reliable channel names.
- No channel verification against a live YouTube page was performed.

### Unknowns

- Verified channel identity and upload date: UNKNOWN. Resolution step: fetch watch-page metadata with an authenticated client and record the channel handle.

## Strategic filter

| Finding | Filter | Reason |
|---|---|---|
| Stanford Online channelUrl rows | ADOPT | Explicit URL and consistent course playlist titles. |
| View-count tokens as channel identity | AVOID | Semantic mismatch with the field name. |
| Playlist title as institutional signal | ADAPT | Useful but not a substitute for channel verification. |
| Authority claim for physics playlist | ADAPT | Playlist title names Susskind/Stanford; channel field cannot corroborate. |
| Coverage gap: beat decision for this focus | BEAT | Publish per-link rows, graded claims and citations so an unauditable summary cannot match this dossier. |

## Iteration log (one dimension improved per pass)

| Pass | Dimension | Before | After | Evidence |
|---|---|---|---|---|
| 1 | Field presence | all rows assumed to have channelUrl | 69 present / 154 absent | node field scan |
| 2 | Token classification | all channel strings treated as names | 154 flagged as view tokens | regex classification |
| 3 | Authority signal | channel field only | playlist title + channelUrl used as secondary signal | cross-field join |

## Closing report

- **Done:** 223 provenance rows with explicit limitation flags.
- **Evidence classes used:** SEEN for packet fields and archived image-file existence; INFERRED for derivations from titles/durations; LIMITATION for absent harvest fields and capability boundaries; UNKNOWN for in-video content and uninspected visual motifs.
- **Files touched:** this dossier, `evidence-ledger.json`, `links.jsonl` and sibling dossiers under the write scope only.
- **Not done and why:** No live channel verification; no identity claims from view-count tokens.
- **Open gates:** No gate: provenance metadata only, no PII or credentials.
- **Next action:** Re-harvest channel handle for the 154 rows without channelUrl.

