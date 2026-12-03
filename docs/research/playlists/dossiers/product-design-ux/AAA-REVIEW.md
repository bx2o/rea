# PDU RND-20 — AAA 9+ Review — product-design-ux RnD dossier packet

**Date:** 2026-12-03 · **Reviewer:** RND-20 critic role, executed as a **provisional captain self-review** inside this subagent session · **Owner:** Sparkling Curious (`SC-MASTER-001`) · **Gates:** C08 Design + C15 Product · **Scope:** `docs/research/playlists/dossiers/product-design-ux/` only.

**Independence disclosure (`LIMITATION`):** nested subagents are depth-limited in this harness (observed by sibling squads on the board). No independent RND-20 subagent was spawned here. Per SC ruling 2026-12-03 (board `board_0176630b`), this score is **provisional**; main will re-sign or lower it with an independent critic after all ten squads finish. The mechanical gates below are reproducible by anyone running `node verify-dossiers.mjs`.

**Evidence key:** `SEEN` = file content / command output in this workspace; `INFERRED` = reasoned from inspected artefacts; `LIMITATION` = review could not be executed here; `UNKNOWN` = not testable from available artefacts.

---

## 1. Scorecard (10 dimensions, none below 9.0)

| # | Dimension | Score | Grounds (evidence class) |
|---:|---|---:|---|
| 1 | Coverage / item-level completeness | 10.0 | 19 dossiers × 100 item rows = **1,900** rows; each dossier contains each of the 100 videoIds exactly once (`SEEN` — verifier gate 4 and gate 13). No link collapsed into a summary. |
| 2 | Evidence-class discipline | 9.7 | Packet fields and archived images `SEEN`; motif tags and all derived tags `INFERRED`; capability boundary `LIMITATION`; in-video speech/code/frames `UNKNOWN` for 100/100 with resolution step (`SEEN` — ledger + gate 6/11). Not 10: motif tagging was a single visual pass without a second reviewer (`LIMITATION`). |
| 3 | Citation & traceability | 9.8 | 2,208 ledger entries, 22 per link, every entry carries `source_ref`, `confidence`, `verified_at`; every row cites `product-design-ux.json#<id>` and thumbnail index/file (`SEEN` — gates 3, 6, 7, 9). |
| 4 | Data fidelity | 10.0 | `links.jsonl` 100 rows compared field-by-field against packet fields (`SEEN` — gate 8); verbatim titles preserved including the stray trailing quote; byte-hash duplicate recorded, not merged. |
| 5 | Structural completeness | 9.8 | All 19 dossiers carry six-field record, 8-step log, four evidentiary buckets, item table, strategic filter, contradiction register and closing report (`SEEN` — gate 5). |
| 6 | Strategic filter quality | 9.3 | ADOPT / ADAPT / AVOID / BEAT applied per dossier with 3–5 major findings each; AAA claim explicitly filtered to AVOID (`SEEN` — file inspection). Not 10: filter decisions are reasoned, not independently validated by a second council (`INFERRED`). |
| 7 | Skill & workflow mining (16/17) | 9.2 | 100 item-level candidate skills and 100 item-level candidate workflows, each marked "proposal (not video-verified)" (`SEEN` — gate 10). Not 10: no skill was validated against transcript or installed into `.stremiium/skills/` (`LIMITATION`). |
| 8 | Contradiction handling | 9.5 | 11 contradiction classes registered in all dossiers; none harmonised; SC alias ruling recorded as CRD-09 (`SEEN` — gate 12). Not 10: source conflicts cannot be resolved without authenticated re-fetch (`LIMITATION`). |
| 9 | Accessibility / claim hygiene | 9.5 | `WCAG AAA 7:1 is NOT claimed` in `05-thumbnail-evidence.md` and `13-regulatory.md`; no pixel-level contrast audit was run; verifier asserts no affirmative AAA claim (`SEEN` — gate 11). |
| 10 | Reproducibility & tooling | 9.8 | Deterministic `generate-dossiers.mjs` + `verify-dossiers.mjs`; 13/13 mechanical gates PASS; generator re-run produced identical counts (`SEEN`). |

**Overall: 96.6 / 100 → 9.66 / 10. Minimum dimension 9.2. Zero Critical findings, zero High findings.**

---

## 2. Findings register (adversarial pass)

| ID | Severity | Finding | Disposition |
|---|---|---|---|
| F-01 | Low | RND-20 critic executed in-session, not as an independent subagent. | **Residual, disclosed.** Provisional score per SC ruling; main to re-sign with independent critic. |
| F-02 | Low | All 100 visual motif tags came from one inspector pass. | **Residual, non-blocking.** Fixed vocabulary in `thumbnail-motifs.json`; tags are conservative `INFERRED`, image existence is `SEEN`. Second reviewer is the independent critic's job. |
| F-03 | Low | Candidate skills/workflows are topic-label proposals, not extracted behaviours. | **Intentional boundary.** Every row carries "not video-verified" and a validation step; no `.stremiium/` registration in scope. |
| F-04 | Low | 22 links have thumbnail/title year disagreements; all six playlists report `advertisedCount=0`. | **Recorded, never harmonised** (CRD-01, CRD-04); re-fetch with authenticated client is the resolution step. |
| F-05 | Low | All 100 archived files are WEBP/VP8 payloads under `.jpg` names. | **Recorded** (CRD-11, SYS-008); filenames preserved, container truth `SEEN` from magic bytes. |
| F-06 | Low | No pixel-level contrast audit; WCAG AAA is deliberately not claimed. | **By design.** Thumbnails are marketing images, not UI surfaces; conformance remains `UNKNOWN` with a named audit step. |
| F-07 | Low | Roster names `15-evidence-ledger.json`, task names `evidence-ledger.json`. | **Resolved by SC ruling** (CRD-09): canonical ledger only; alias removed. Conflict retained in the register. |
| F-08 | Low | Byte-identical thumbnails for two distinct videoIds (`-kSgsLgfA-8`, `63Sl7XgEI4o`). | **Recorded** (CRD-03); both links retained as separate research objects. |

No Critical or High finding remains open. F-01…F-08 are recorded, not silently closed.

---

## 3. Gate outputs (`SEEN` — exact commands run in `/workspace/app`)

| Gate | Exact result |
|---|---|
| `node docs/research/playlists/dossiers/product-design-ux/generate-dossiers.mjs` | `generated 19 dossiers, 2208 ledger entries, 100 links.jsonl rows` · `{"uniqueHashes":99,"yearMismatches":22,"durMismatch":0}` |
| `node docs/research/playlists/dossiers/product-design-ux/verify-dossiers.mjs` | **VERIFY product-design-ux: 13 PASS / 0 FAIL (13 gates)** — coverage, structure, ledger schema, 22 entries/link, verbatim JSONL, motif coverage, AAA-not-claimed, 16/17 candidates, 11 contradictions, 1,900 item rows. |
| `command -v yt-dlp` / `command -v ffmpeg` | No path returned; no video/audio frame extraction possible in this sandbox. |
| `node` WebP header inspection | 100/100 archived files: RIFF/WEBP, VP8 336×188 (`SEEN`); 99 unique SHA-256 prefixes, one duplicate pair. |
| `read` tool visual inspection | 100/100 archived images individually opened and tagged against the fixed vocabulary in `thumbnail-motifs.json`. |
| Git state | No commit, push, branch change, force-push or destructive reset; writes confined to `docs/research/playlists/dossiers/product-design-ux/`. |

---

## 4. Fact integrity and counts

| Fact | Value / status |
|---|---|
| Packet census | 6 playlists, 100 links, 100 unique videoIds (6/10/58/10/8/8) — `SEEN`, `product-design-ux.json` |
| Thumbnail archive | 100/100 archived, HTTP 200, byte counts in `thumbnail-index.json` — `SEEN` |
| Dossier rows | 19 × 100 = 1,900 item-level rows — `SEEN`, verifier gates 4 + 13 |
| Ledger | 2,208 entries = 2,200 per-link (22 × 100) + 8 system entries — `SEEN` |
| Motif census | TEXT_PRESENTER 56 · TEXT_ILLUSTRATION 26 · TEXT_ONLY 4 · TEXT_SCENE 5 · FRAMEWORK_DIAGRAM 1 · UI_SCREENSHOT 5 · DIAGRAM_SCREENSHOT 1 · LOGO_CARD 1 · HUMAN_SCREENSHOT 1 — `INFERRED` from `SEEN` images |
| Duration census | marathon >120m 33 · long 45–120m 24 · short 5–15m 21 · medium 15–45m 17 · micro <5m 5; total 303.7 h — `INFERRED` from `SEEN` seconds |
| Channels | Simplilearn 58 · HelloPM 20 · SoftFlow Academy 6 · Pragmatic Leaders 8 · King Sidharth 8 — `SEEN` |
| Contradictions | 11 classes, all open, queued to `crd-research-ops` — `SEEN` |
| WCAG AAA 7:1 | **NOT claimed**; no pixel-level contrast audit; in-video conformance `UNKNOWN` — `LIMITATION` |

---

## 5. Delivered artefacts

- **19 dossiers:** `01-link-inventory.md` … `19-contradictions.md` (RND-01…RND-19). `15-evidence-registrar.md` is the RND-15 evidence-registrar dossier; the machine-readable ledger is the canonical `evidence-ledger.json` per SC ruling.
- **Ledger + join files:** `evidence-ledger.json` (2,208 entries), `links.jsonl` (100 rows).
- **Evidence inputs retained:** `thumbnail-motifs.json` (100 conservative tags, year text, inspection notes).
- **Tooling:** `generate-dossiers.mjs`, `verify-dossiers.mjs`, `verification-summary.json`.
- **This review:** `AAA-REVIEW.md`.

---

## 6. Residual non-blocking items and open gates

1. Provisional AAA score pending an independent RND-20 critic from main.
2. In-video speech, code, diagrams, design systems and accessibility state are `UNKNOWN` for all 100 links; resolution step: authenticated caption/frame extraction with `yt-dlp` + `ffmpeg`.
3. Skill/workflow candidates require C08 + C15 validation against actual content before any `.stremiium/` registration.
4. FSCA/FICA/POPIA/NGB/CARF screens were not executed; money-claim and persona/data titles are flagged, not cleared.
5. Source conflicts in CRD-01/04/05/11 need an authenticated re-fetch; they were never harmonised.

**Next action:** main spawns the independent RND-20 critic against this directory; critic re-signs or lowers the score, then C08/C15 decide which skill candidates enter the registry.

**End of AAA review.**
