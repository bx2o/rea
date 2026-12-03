# 10 — Security Analyst (RND-10)

**Program:** SC-REA-NEOBANK-5.0 · **Category:** `llm-engineering` · **Owner:** RnD squad captain (RND-01…RND-20) under SC-MASTER-001 · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation; no artefact → no SEEN · **Canonical status:** UnConsolidated.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Screen each link for security-relevant *advertised* topics and define safe handling for any future extraction or reuse. |
| Inputs | `#links[].title` (127); `#links[].url`/`#links[].thumbnail` (network surface); inspected poster showing `Ethical NLP - Bias and Toxicity` (`_JvTIUhdx-8.jpg`); `_generated/security.md`. |
| Outputs | This dossier; 127 security rows; a 4-item title-level signal list; safe-handling rules for downstream reuse. |
| Owning council | C12 Cybersecurity Intel (primary) with C01 Legal Compliance for POPIA-facing reuse. |
| Evidence class | SEEN (title tokens and URLs), INFERRED (attack-surface classification), UNKNOWN (in-video security content). |
| Cross-reference | `09-artifact-hunt.md`; `11-infrastructure.md`; `13-regulatory.md`; `19-contradictions.md`. |

## Process log (single focus: security signal at title level)

1. **DECLARE_FOCUS** — variable: security/responsible-AI token in title. Dimension improved: separating advertised sensitivity from verified content.
2. **LOAD_ITEM** — one title + URL pair at a time.
3. **EXTRACT** — matched `API Keys`, `Responsible`, `Interpretability`, `Prompt Sensitivity`; recorded URL/thumbnail hosts as external fetch surface.
4. **GRADE** — token SEEN; surface classification INFERRED; in-video exploit or defence content UNKNOWN.
5. **RECORD** — `_generated/security.md`: 127 rows; 4 with a signal, 123 with `none named in title`.
6. **VERIFY** — all 127 `url` values point to `youtube.com/watch`; all 127 thumbnail URLs point to `i.ytimg.com`; no credential string appears in any packet field (secret scan of packet by regex for `Bearer`, `sk-`, `token=` returned no match).
7. **IMPROVE** — added explicit "handling" column so a title-level signal never becomes a content claim.
8. **ITERATE** — 127 rows scanned once.

## Evidence (Seen)

- Four link rows carry a security/responsible-AI title signal: `l07K2cdLofM` (`API Keys`), `_JvTIUhdx-8` (`Responsible LLMs`), `fpW3m_cEFJs` (`Interpretability Techniques`), `6BXqKzOwObo` (`Advanced Prompting and Prompt Sensitivity`). 123 rows carry none at title level.
- Inspected poster `_JvTIUhdx-8.jpg` adds the visible text `Ethical NLP - Bias and Toxicity` (SEEN image text).
- All 127 watch URLs are `https://www.youtube.com/watch?v=<id>`; all 127 thumbnail URLs are `https://i.ytimg.com/vi/<id>/hqdefault.jpg?...`.
- No raw private key, API secret or OAuth refresh token appears in the packet or in this dossier.

## Recovered Graph (Synthesised)

- `INFERRED`: the corpus' security surface is *consumption-side*, not *operational*: it consists of external fetches to YouTube/i.ytimg.com and the risk of over-trusting advertised topics.
- `INFERRED`: `API Keys` in `l07K2cdLofM` most plausibly concerns cost/credential governance in an AI-costs lecture, but the content is unverified.
- `INFERRED`: the responsible-AI cluster (`_JvTIUhdx-8`, `fpW3m_cEFJs`, `6BXqKzOwObo`) is directly relevant to a Neobank LLM deployment's bias, toxicity and prompt-sensitivity controls.
- `INFERRED`: no link advertises offensive security, exploitation or credential theft; no takedown or safe-handling gate is triggered by titles alone.

## Limitations

- Title-level absence of a security term is not evidence of absence of security content (`LIMITATION`, source `#links[].title`).
- No transcript means no claim about whether `API Keys` are displayed, whether secrets appear on slides, or which defences are taught.
- The secret scan covered the packet and dossier text only; it is not a scan of video frames.

## Unknowns

- In-video security content, code or examples — `UNKNOWN`. Resolution step: authenticated caption/frame extraction with `yt-dlp` + `ffmpeg` on a credentialled machine, followed by a secret scan of extracted frames/transcripts.
- Whether any lecture shows real credentials — `UNKNOWN`. Resolution step: frame OCR and regex scan after extraction; mask any secret before it enters an inference tier.
- Whether the thumbnails are licensed for reuse in programme artefacts — `UNKNOWN`. Resolution step: legal review by C01 of publisher terms.

## Strategic filter

- **ADOPT** — the 4 title-level signals as mandatory screening targets in any future enrichment pass.
- **ADAPT** — reuse the responsible-AI cluster as a checklist source for a Neobank model-risk screen, with content verification first.
- **AVOID** — claiming the corpus teaches secure API-key handling; no content was observed.
- **BEAT** — add an automated secret scanner to the enrichment workflow that runs on every extracted transcript/frame before any inference tier sees the text.

## Security rows (127; axis = link rows in packet order)

| # | videoId | security/responsible-AI signal in title | handling | class |
|--- | --- | --- | --- | ---|
| 001 | rkByitBwAQo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 002 | JNnUGln7C58 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 003 | uoSynlTDyMs | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 004 | l07K2cdLofM | API Keys | screen at title level; content unverified | SEEN (title) |
| 005 | 1S5nJp-qRs8 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 006 | nU2a2lm6vDE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 007 | 25KIyaeI_Fg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 008 | 3Vaj0Oka_t4 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 009 | S3bCDcJhz4s | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 010 | GaIeu3npx04 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 011 | 114i2Kz-LZA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 012 | oyLUvz9nR6E | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 013 | iNaRBp4T57Q | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 014 | IvXTl3yj-4Y | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 015 | HpFdSlMeXzQ | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 016 | WUUq6TVAu8U | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 017 | agN3AlfGFrk | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 018 | _WaR2fjZpEQ | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 019 | tr-CUpw--ck | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 020 | Q86qzJ1K1Ss | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 021 | 8fNP4N46RRo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 022 | h-7S6HNq0Vg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 023 | k5Fh-UgTuCo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 024 | PmW_TMQ3l0I | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 025 | VlA_jt_3Qc4 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 026 | yT84Y5zCnaA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 027 | Ub3GoFaUcds | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 028 | Q5baLehv5So | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 029 | vRQs7qfIDaU | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 030 | ebnX5Ur1hBk | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 031 | SQ3fZ1sAqXI | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 032 | UVX7SYGCKkA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 033 | TO0CqzqiArM | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 034 | 35X6zlhoCy4 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 035 | J7ruSOIzhrE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 036 | vRTcE19M-KE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 037 | 9vM4p9NN0Ts | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 038 | Ub3GoFaUcds | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 039 | yT84Y5zCnaA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 040 | Q5baLehv5So | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 041 | VlA_jt_3Qc4 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 042 | PmW_TMQ3l0I | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 043 | k5Fh-UgTuCo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 044 | h-7S6HNq0Vg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 045 | 8fNP4N46RRo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 046 | Q86qzJ1K1Ss | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 047 | JuoVZkPBiKk | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 048 | kuYAsz7zspQ | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 049 | lVynu4bo1rY | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 050 | cKSwj_qZ8Jg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 051 | izZba4UA7iY | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 052 | xnDHaNUvHBg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 053 | SzpOcwdIL0Y | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 054 | 6-cXp-aOmdg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 055 | Q15rhEWZPQ4 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 056 | EfM546A79aM | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 057 | vTfEyOyzV9E | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 058 | JpAxdTWQJxM | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 059 | -qm0ln33G24 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 060 | 5sxHosTLPF8 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 061 | 2oH6PWPrYFo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 062 | dIFAi87Ws4E | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 063 | 26FtD08ZpOU | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 064 | 9EEm4iMAF5s | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 065 | -DGMjrOiyO8 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 066 | ayABIBis9Q0 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 067 | c_U-6OqbldQ | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 068 | UgOmrFkn9-U | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 069 | guNsMPj1U-c | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 070 | mIV5H0tSJPg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 071 | CqYjJ7MXEeU | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 072 | KKJxzPxhkdo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 073 | PLfVoP3Fn7g | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 074 | PcxUVCmvsAM | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 075 | PJT7T7cVYSQ | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 076 | tWAr06PTuiU | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 077 | 5fMOJxJ5Ezc | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 078 | QRcjIOnIeOo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 079 | Is-1zHabOq8 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 080 | ofsTGSeakbE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 081 | tjiXhpruvkE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 082 | ey3u041VYiM | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 083 | WZOqXkld9mk | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 084 | NB_4dkfJf_w | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 085 | dHqggovEOwk | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 086 | TPDiqPnJDTs | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 087 | sXPggianwos | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 088 | 6BXqKzOwObo | Prompt Sensitivity | screen at title level; content unverified | SEEN (title) |
| 089 | iAvWWIDaUEw | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 090 | 0BsWItDlpxA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 091 | tuAhkRhQq6A | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 092 | CAIoHdPI5mo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 093 | xIQcWDrSrwo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 094 | S0l-qUniC54 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 095 | Kx5x3HYBDls | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 096 | q6VDs4B0dsY | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 097 | fpW3m_cEFJs | Interpretability | screen at title level; content unverified | SEEN (title) |
| 098 | _do3vOopK20 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 099 | L14XWBvOCcU | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 100 | fKlO9Ss5bdA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 101 | _JvTIUhdx-8 | Responsible | screen at title level; content unverified | SEEN (title) |
| 102 | YOCwZu0pbPo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 103 | SQ3fZ1sAqXI | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 104 | msHyYioAyNE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 105 | ptFiH_bHnJw | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 106 | LPv1KfUXLCo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 107 | 6OBtO9niT00 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 108 | E8Mju53VB00 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 109 | l1RJcDjzK8M | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 110 | LHpr5ytssLo | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 111 | 6Q-ESEmDf4Q | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 112 | fcgPYo3OtV0 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 113 | OSYuUqGBQxw | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 114 | x-R5l2HsXqM | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 115 | WePxmeXU1xg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 116 | 9Cd0THLS1t0 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 117 | Dfu7vC9jo4w | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 118 | 46f2QTDB08Q | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 119 | JdGFdViaOJk | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 120 | 114i2Kz-LZA | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 121 | GaIeu3npx04 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 122 | S3bCDcJhz4s | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 123 | 3Vaj0Oka_t4 | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 124 | 25KIyaeI_Fg | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 125 | nU2a2lm6vDE | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 126 | uoSynlTDyMs | none named in title | no title-level screen trigger | UNKNOWN (content) |
| 127 | rkByitBwAQo | none named in title | no title-level screen trigger | UNKNOWN (content) |

## Closing report

- **Done:** 127-row title-level screen, 4 signals, URL surface documented, secret scan of text artefacts passed.
- **Evidence classes:** SEEN (tokens/URLs), INFERRED (surface classification), UNKNOWN (content), LIMITATION (title-only boundary).
- **Files touched:** this dossier, `_generated/security.md`.
- **Not done and why:** no frames/transcripts; no licence review performed.
- **Open gates:** C12 enrichment scan gate; C01 reuse-licence gate.
- **Next action:** RND-13 evaluates FSCA/FICA/POPIA triggers; RND-17 defines the secure-enrichment workflow.
