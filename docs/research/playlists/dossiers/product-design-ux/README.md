# product-design-ux RnD dossier packet — file map

**Program:** `SC-REA-NEOBANK-5.0` · **Category:** `product-design-ux` · **Generated:** 2026-12-03 · **Gates:** C08 Design + C15 Product.

## Contents

| File | Role |
|---|---|
| `01-link-inventory.md` … `19-contradictions.md` | 19 UnConsolidated dossiers (RND-01…RND-19); each carries 100 item-level rows, six-field record, 8-step log, four buckets, strategic filter, contradiction register and closing report. |
| `evidence-ledger.json` | Canonical machine-readable ledger: 2,208 entries = 22 per link × 100 + 8 system entries. |
| `links.jsonl` | 100 verbatim packet rows with thumbnail file, motif tag, ledger prefix and citation. |
| `thumbnail-motifs.json` | Visual inspection evidence: 100 conservative motif tags, visible year text, inspection notes and controlled vocabulary. |
| `AAA-REVIEW.md` | Provisional AAA self-review: 9.66/10, minimum 9.2, zero Critical/High; awaits independent RND-20 re-sign by main. |
| `generate-dossiers.mjs` | Deterministic Node generator (reads canonical packet + thumbnail index + motif data; writes all dossiers, ledger and JSONL). |
| `verify-dossiers.mjs` | Mechanical gate: 13/13 PASS. |
| `verification-summary.json` | Machine-readable census used by the review. |

There is deliberately **no** `15-evidence-ledger.json` alias: per SC ruling 2026-12-03, `evidence-ledger.json` is canonical and the roster name was a label; the conflict is retained as CRD-09.

## Reproduce

```
node docs/research/playlists/dossiers/product-design-ux/generate-dossiers.mjs
node docs/research/playlists/dossiers/product-design-ux/verify-dossiers.mjs
```

## Evidence boundary

- `SEEN`: packet fields, archived image files, byte/HTTP/container/hash facts, command output.
- `INFERRED`: motif tags, taxonomy, sequence, skill/workflow candidates, strategic filters.
- `LIMITATION`: capability boundaries (no captions/frames; no contrast audit).
- `UNKNOWN`: all in-video speech, code, diagrams, design-system content and accessibility state, each with the authenticated `yt-dlp`/`ffmpeg` resolution step.
- **WCAG AAA 7:1 is NOT claimed** from thumbnails. All archived files are WEBP/VP8 payloads under `.jpg` names (CRD-11); they were not renamed.
