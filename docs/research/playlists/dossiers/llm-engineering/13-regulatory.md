# 13 — Regulatory Analyst (RND-13)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated. **No regulated submission is made.**

## Six-field record

| Field | Value |
|---|---|
| Purpose | Screen the advertised topics for FSCA/FICA/POPIA/CARF relevance before any corpus-derived material is reused in a money-, gaming- or data-touching service. |
| Inputs | `#links[].title` (127); inspected poster text `_JvTIUhdx-8.jpg` ("Ethical NLP - Bias and Toxicity"); packet `category`/`focus`; `_generated/regulatory.md`. |
| Outputs | This dossier; 127 regulatory rows; a gate list for any future reuse of corpus-derived content. |
| Owning council | C01 Legal Compliance with `crd-compliance-ops`; C16 Banking Fintech and C13 Web3 Finance consulted only if service scope expands. |
| Evidence class | SEEN (title/poster tokens), INFERRED (screen relevance), LIMITATION (title-only screen), UNKNOWN (in-video regulatory content). |
| Cross-reference | `10-security.md`; `06-taxonomy.md`; `19-contradictions.md`; `AAA-REVIEW.md` gate table. |

## Process log (single focus: regulatory screen at title level)

1. **DECLARE_FOCUS** — variable: finance/data-touch token in title. Dimension improved: distinguishing a trigger from a mere keyword.
2. **LOAD_ITEM** — one title at a time.
3. **EXTRACT** — matched `Responsible`, `Bias and Toxicity` (poster only), `API Keys`, `Costs`; checked for money/gaming/PII words across all 127 titles (none found).
4. **GRADE** — token SEEN; screen assignment INFERRED; in-video claims UNKNOWN.
5. **RECORD** — `_generated/regulatory.md`: 127 rows; 2 title hits (`Costs`, `Responsible`), 125 with no title-level trigger.
6. **VERIFY** — no link title contains `bank`, `payment`, `credit`, `KYC`, `FICA`, `FSCA`, `POPIA`, `gambling`, `betting`, `customer data` (regex scan of 127 titles).
7. **IMPROVE** — separated "cost governance" from "fairness/POPIA-adjacent" instead of treating both as one compliance bucket.
8. **ITERATE** — 127 rows screened once.

## Evidence (Seen)

- Two title-level hits: `l07K2cdLofM` contains `Costs` (AI costs lecture); `_JvTIUhdx-8` contains `Responsible` (Responsible LLMs). Inspector's poster for the latter additionally shows `Ethical NLP - Bias and Toxicity` (SEEN image text, cited to `05-thumbnail-evidence.md`).
- No title in the 127 rows names a financial product, money movement, gaming service or personal-data processing service.
- Packet scope is education (`category: llm-engineering`, `focus: model architecture, training, inference, evaluation, agents, RAG`).
- No credentials, keys or personal data appear in the packet; 9 inspected posters show public lecturer names and a public course URL only.

## Recovered Graph (Synthesised)

- `INFERRED`: **FSCA** and **FICA** screens are not triggered by this corpus at title level; no regulated submission or financial service is advertised.
- `INFERRED`: **POPIA** is *adjacent*, not engaged: fairness, bias and toxicity material (`_JvTIUhdx-8`, `fpW3m_cEFJs`, `6BXqKzOwObo`) would be relevant if a model trained or tuned from this corpus processed personal information. That condition is not evidenced here.
- `INFERRED`: `l07K2cdLofM`'s cost/API-key topic engages internal **cost governance** (C11), not a financial-services regulation.
- `INFERRED`: **CARF**/gaming screens have no title-level trigger; no gaming or cross-border payment topic is advertised.
- `INFERRED`: any future reuse in a Neobank service must re-run this screen after captions/descriptions are available; title-only screening is a floor, not a ceiling.

## Limitations

- Regulatory relevance cannot be determined from titles alone; a lecture could contain an unadvertised regulated example (`LIMITATION`, source `#links[].title`).
- This dossier is a research screen, **not** a legal opinion and **not** a submission to any regulator.
- No POPIA PII was processed; the public lecturer names visible on two posters are teaching credits, not customer data.

## Unknowns

- In-video regulatory examples, data-handling advice or compliance claims — `UNKNOWN`. Resolution step: authenticated caption/frame extraction followed by C01 review of enriched text.
- Licence/terms for reusing publisher posters or lecture material — `UNKNOWN`. Resolution step: C01 review of publisher terms before any external publication.
- Whether a future downstream service will touch money, gaming or personal data — `UNKNOWN`. Resolution step: service-scope intake by C16/C13/C01 before reuse.

## Strategic filter

- **ADOPT** — the title-level screen as a mandatory pre-reuse gate for any corpus-derived material.
- **ADAPT** — fairness/bias/toxicity rows into a model-risk checklist, subject to content verification.
- **AVOID** — asserting regulatory clearance from a title-only screen; filing any regulated submission on this basis.
- **BEAT** — add an enriched-text regulatory classifier and require C01 sign-off before any corpus-derived content enters a production service.

## Regulatory rows (127; axis = link rows in packet order)

| # | videoId | title-level finance/data touch | screen | class |
|--- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | none named in title | no trigger at title level | UNKNOWN (content) |
| 002 | JNnUGln7C58 | none named in title | no trigger at title level | UNKNOWN (content) |
| 003 | uoSynlTDyMs | none named in title | no trigger at title level | UNKNOWN (content) |
| 004 | l07K2cdLofM | Costs | POPIA-adjacent fairness/cost-governance review if reused | SEEN (title), INFERRED (screen) |
| 005 | 1S5nJp-qRs8 | none named in title | no trigger at title level | UNKNOWN (content) |
| 006 | nU2a2lm6vDE | none named in title | no trigger at title level | UNKNOWN (content) |
| 007 | 25KIyaeI_Fg | none named in title | no trigger at title level | UNKNOWN (content) |
| 008 | 3Vaj0Oka_t4 | none named in title | no trigger at title level | UNKNOWN (content) |
| 009 | S3bCDcJhz4s | none named in title | no trigger at title level | UNKNOWN (content) |
| 010 | GaIeu3npx04 | none named in title | no trigger at title level | UNKNOWN (content) |
| 011 | 114i2Kz-LZA | none named in title | no trigger at title level | UNKNOWN (content) |
| 012 | oyLUvz9nR6E | none named in title | no trigger at title level | UNKNOWN (content) |
| 013 | iNaRBp4T57Q | none named in title | no trigger at title level | UNKNOWN (content) |
| 014 | IvXTl3yj-4Y | none named in title | no trigger at title level | UNKNOWN (content) |
| 015 | HpFdSlMeXzQ | none named in title | no trigger at title level | UNKNOWN (content) |
| 016 | WUUq6TVAu8U | none named in title | no trigger at title level | UNKNOWN (content) |
| 017 | agN3AlfGFrk | none named in title | no trigger at title level | UNKNOWN (content) |
| 018 | _WaR2fjZpEQ | none named in title | no trigger at title level | UNKNOWN (content) |
| 019 | tr-CUpw--ck | none named in title | no trigger at title level | UNKNOWN (content) |
| 020 | Q86qzJ1K1Ss | none named in title | no trigger at title level | UNKNOWN (content) |
| 021 | 8fNP4N46RRo | none named in title | no trigger at title level | UNKNOWN (content) |
| 022 | h-7S6HNq0Vg | none named in title | no trigger at title level | UNKNOWN (content) |
| 023 | k5Fh-UgTuCo | none named in title | no trigger at title level | UNKNOWN (content) |
| 024 | PmW_TMQ3l0I | none named in title | no trigger at title level | UNKNOWN (content) |
| 025 | VlA_jt_3Qc4 | none named in title | no trigger at title level | UNKNOWN (content) |
| 026 | yT84Y5zCnaA | none named in title | no trigger at title level | UNKNOWN (content) |
| 027 | Ub3GoFaUcds | none named in title | no trigger at title level | UNKNOWN (content) |
| 028 | Q5baLehv5So | none named in title | no trigger at title level | UNKNOWN (content) |
| 029 | vRQs7qfIDaU | none named in title | no trigger at title level | UNKNOWN (content) |
| 030 | ebnX5Ur1hBk | none named in title | no trigger at title level | UNKNOWN (content) |
| 031 | SQ3fZ1sAqXI | none named in title | no trigger at title level | UNKNOWN (content) |
| 032 | UVX7SYGCKkA | none named in title | no trigger at title level | UNKNOWN (content) |
| 033 | TO0CqzqiArM | none named in title | no trigger at title level | UNKNOWN (content) |
| 034 | 35X6zlhoCy4 | none named in title | no trigger at title level | UNKNOWN (content) |
| 035 | J7ruSOIzhrE | none named in title | no trigger at title level | UNKNOWN (content) |
| 036 | vRTcE19M-KE | none named in title | no trigger at title level | UNKNOWN (content) |
| 037 | 9vM4p9NN0Ts | none named in title | no trigger at title level | UNKNOWN (content) |
| 038 | Ub3GoFaUcds | none named in title | no trigger at title level | UNKNOWN (content) |
| 039 | yT84Y5zCnaA | none named in title | no trigger at title level | UNKNOWN (content) |
| 040 | Q5baLehv5So | none named in title | no trigger at title level | UNKNOWN (content) |
| 041 | VlA_jt_3Qc4 | none named in title | no trigger at title level | UNKNOWN (content) |
| 042 | PmW_TMQ3l0I | none named in title | no trigger at title level | UNKNOWN (content) |
| 043 | k5Fh-UgTuCo | none named in title | no trigger at title level | UNKNOWN (content) |
| 044 | h-7S6HNq0Vg | none named in title | no trigger at title level | UNKNOWN (content) |
| 045 | 8fNP4N46RRo | none named in title | no trigger at title level | UNKNOWN (content) |
| 046 | Q86qzJ1K1Ss | none named in title | no trigger at title level | UNKNOWN (content) |
| 047 | JuoVZkPBiKk | none named in title | no trigger at title level | UNKNOWN (content) |
| 048 | kuYAsz7zspQ | none named in title | no trigger at title level | UNKNOWN (content) |
| 049 | lVynu4bo1rY | none named in title | no trigger at title level | UNKNOWN (content) |
| 050 | cKSwj_qZ8Jg | none named in title | no trigger at title level | UNKNOWN (content) |
| 051 | izZba4UA7iY | none named in title | no trigger at title level | UNKNOWN (content) |
| 052 | xnDHaNUvHBg | none named in title | no trigger at title level | UNKNOWN (content) |
| 053 | SzpOcwdIL0Y | none named in title | no trigger at title level | UNKNOWN (content) |
| 054 | 6-cXp-aOmdg | none named in title | no trigger at title level | UNKNOWN (content) |
| 055 | Q15rhEWZPQ4 | none named in title | no trigger at title level | UNKNOWN (content) |
| 056 | EfM546A79aM | none named in title | no trigger at title level | UNKNOWN (content) |
| 057 | vTfEyOyzV9E | none named in title | no trigger at title level | UNKNOWN (content) |
| 058 | JpAxdTWQJxM | none named in title | no trigger at title level | UNKNOWN (content) |
| 059 | -qm0ln33G24 | none named in title | no trigger at title level | UNKNOWN (content) |
| 060 | 5sxHosTLPF8 | none named in title | no trigger at title level | UNKNOWN (content) |
| 061 | 2oH6PWPrYFo | none named in title | no trigger at title level | UNKNOWN (content) |
| 062 | dIFAi87Ws4E | none named in title | no trigger at title level | UNKNOWN (content) |
| 063 | 26FtD08ZpOU | none named in title | no trigger at title level | UNKNOWN (content) |
| 064 | 9EEm4iMAF5s | none named in title | no trigger at title level | UNKNOWN (content) |
| 065 | -DGMjrOiyO8 | none named in title | no trigger at title level | UNKNOWN (content) |
| 066 | ayABIBis9Q0 | none named in title | no trigger at title level | UNKNOWN (content) |
| 067 | c_U-6OqbldQ | none named in title | no trigger at title level | UNKNOWN (content) |
| 068 | UgOmrFkn9-U | none named in title | no trigger at title level | UNKNOWN (content) |
| 069 | guNsMPj1U-c | none named in title | no trigger at title level | UNKNOWN (content) |
| 070 | mIV5H0tSJPg | none named in title | no trigger at title level | UNKNOWN (content) |
| 071 | CqYjJ7MXEeU | none named in title | no trigger at title level | UNKNOWN (content) |
| 072 | KKJxzPxhkdo | none named in title | no trigger at title level | UNKNOWN (content) |
| 073 | PLfVoP3Fn7g | none named in title | no trigger at title level | UNKNOWN (content) |
| 074 | PcxUVCmvsAM | none named in title | no trigger at title level | UNKNOWN (content) |
| 075 | PJT7T7cVYSQ | none named in title | no trigger at title level | UNKNOWN (content) |
| 076 | tWAr06PTuiU | none named in title | no trigger at title level | UNKNOWN (content) |
| 077 | 5fMOJxJ5Ezc | none named in title | no trigger at title level | UNKNOWN (content) |
| 078 | QRcjIOnIeOo | none named in title | no trigger at title level | UNKNOWN (content) |
| 079 | Is-1zHabOq8 | none named in title | no trigger at title level | UNKNOWN (content) |
| 080 | ofsTGSeakbE | none named in title | no trigger at title level | UNKNOWN (content) |
| 081 | tjiXhpruvkE | none named in title | no trigger at title level | UNKNOWN (content) |
| 082 | ey3u041VYiM | none named in title | no trigger at title level | UNKNOWN (content) |
| 083 | WZOqXkld9mk | none named in title | no trigger at title level | UNKNOWN (content) |
| 084 | NB_4dkfJf_w | none named in title | no trigger at title level | UNKNOWN (content) |
| 085 | dHqggovEOwk | none named in title | no trigger at title level | UNKNOWN (content) |
| 086 | TPDiqPnJDTs | none named in title | no trigger at title level | UNKNOWN (content) |
| 087 | sXPggianwos | none named in title | no trigger at title level | UNKNOWN (content) |
| 088 | 6BXqKzOwObo | none named in title | no trigger at title level | UNKNOWN (content) |
| 089 | iAvWWIDaUEw | none named in title | no trigger at title level | UNKNOWN (content) |
| 090 | 0BsWItDlpxA | none named in title | no trigger at title level | UNKNOWN (content) |
| 091 | tuAhkRhQq6A | none named in title | no trigger at title level | UNKNOWN (content) |
| 092 | CAIoHdPI5mo | none named in title | no trigger at title level | UNKNOWN (content) |
| 093 | xIQcWDrSrwo | none named in title | no trigger at title level | UNKNOWN (content) |
| 094 | S0l-qUniC54 | none named in title | no trigger at title level | UNKNOWN (content) |
| 095 | Kx5x3HYBDls | none named in title | no trigger at title level | UNKNOWN (content) |
| 096 | q6VDs4B0dsY | none named in title | no trigger at title level | UNKNOWN (content) |
| 097 | fpW3m_cEFJs | none named in title | no trigger at title level | UNKNOWN (content) |
| 098 | _do3vOopK20 | none named in title | no trigger at title level | UNKNOWN (content) |
| 099 | L14XWBvOCcU | none named in title | no trigger at title level | UNKNOWN (content) |
| 100 | fKlO9Ss5bdA | none named in title | no trigger at title level | UNKNOWN (content) |
| 101 | _JvTIUhdx-8 | Responsible | POPIA-adjacent fairness/cost-governance review if reused | SEEN (title), INFERRED (screen) |
| 102 | YOCwZu0pbPo | none named in title | no trigger at title level | UNKNOWN (content) |
| 103 | SQ3fZ1sAqXI | none named in title | no trigger at title level | UNKNOWN (content) |
| 104 | msHyYioAyNE | none named in title | no trigger at title level | UNKNOWN (content) |
| 105 | ptFiH_bHnJw | none named in title | no trigger at title level | UNKNOWN (content) |
| 106 | LPv1KfUXLCo | none named in title | no trigger at title level | UNKNOWN (content) |
| 107 | 6OBtO9niT00 | none named in title | no trigger at title level | UNKNOWN (content) |
| 108 | E8Mju53VB00 | none named in title | no trigger at title level | UNKNOWN (content) |
| 109 | l1RJcDjzK8M | none named in title | no trigger at title level | UNKNOWN (content) |
| 110 | LHpr5ytssLo | none named in title | no trigger at title level | UNKNOWN (content) |
| 111 | 6Q-ESEmDf4Q | none named in title | no trigger at title level | UNKNOWN (content) |
| 112 | fcgPYo3OtV0 | none named in title | no trigger at title level | UNKNOWN (content) |
| 113 | OSYuUqGBQxw | none named in title | no trigger at title level | UNKNOWN (content) |
| 114 | x-R5l2HsXqM | none named in title | no trigger at title level | UNKNOWN (content) |
| 115 | WePxmeXU1xg | none named in title | no trigger at title level | UNKNOWN (content) |
| 116 | 9Cd0THLS1t0 | none named in title | no trigger at title level | UNKNOWN (content) |
| 117 | Dfu7vC9jo4w | none named in title | no trigger at title level | UNKNOWN (content) |
| 118 | 46f2QTDB08Q | none named in title | no trigger at title level | UNKNOWN (content) |
| 119 | JdGFdViaOJk | none named in title | no trigger at title level | UNKNOWN (content) |
| 120 | 114i2Kz-LZA | none named in title | no trigger at title level | UNKNOWN (content) |
| 121 | GaIeu3npx04 | none named in title | no trigger at title level | UNKNOWN (content) |
| 122 | S3bCDcJhz4s | none named in title | no trigger at title level | UNKNOWN (content) |
| 123 | 3Vaj0Oka_t4 | none named in title | no trigger at title level | UNKNOWN (content) |
| 124 | 25KIyaeI_Fg | none named in title | no trigger at title level | UNKNOWN (content) |
| 125 | nU2a2lm6vDE | none named in title | no trigger at title level | UNKNOWN (content) |
| 126 | uoSynlTDyMs | none named in title | no trigger at title level | UNKNOWN (content) |
| 127 | rkByitBwAQo | none named in title | no trigger at title level | UNKNOWN (content) |

## Closing report

- **Done:** 127-row screen, 2 title-level hits, four regulatory regimes assessed at title level, no submission made.
- **Evidence classes:** SEEN (tokens), INFERRED (screen relevance), UNKNOWN (content), LIMITATION (title-only boundary).
- **Files touched:** this dossier, `_generated/regulatory.md`.
- **Not done and why:** no captions; no legal opinion requested; no human authorisation for external action.
- **Open gates:** C01 pre-clearance gate for any reuse; enriched-text rescreen gate.
- **Next action:** RND-19 records the "screen relevance vs trigger" distinction; RND-20 verifies no compliance claim was overgraded.
