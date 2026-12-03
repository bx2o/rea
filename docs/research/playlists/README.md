# Playlist Research Corpus — UnConsolidated RnD Programme

**Program:** `SC-REA-NEOBANK-5.0` · **Owner:** Sparkling Curious (`SC-MASTER-001`) · **Method:** SpaceX-style single-focus RnD · **Generated:** 2026-12-03

This folder is the complete harvested corpus and the work packets for the 10 category RnD squads. It is **not** a summary layer: every video link is an individual research object with its own row and ledger entry in the dossiers under `dossiers/<category>/`.

## Corpus census (SEEN from `index.json`)

| Category | Playlists | Links | Focus |
|---|---:|---:|---|
| llm-engineering | 6 | 127 | model architecture, training, inference, evaluation, agents, RAG |
| venture-capital | 6 | 114 | fundraising, diligence, term sheets, portfolio construction |
| marketing-growth | 6 | 110 | positioning, acquisition, attribution, lifecycle, brand |
| stanford-lectures | 6 | 223 | CS/ML/economics/statistics/leadership foundations |
| ai-security-redteam | 6 | 156 | prompt injection, agent security, guardrails, disclosure |
| dev-infrastructure | 6 | 178 | distributed systems, SRE, K8s, delivery, observability |
| fintech-banking | 6 | 141 | payment rails, core banking, settlement, compliance |
| web3-blockchain | 6 | 629 | EVM, token design, DeFi, audit methodology |
| data-ml-ops | 6 | 102 | pipelines, feature stores, tracking, serving, monitoring |
| product-design-ux | 6 | 100 | discovery, research methods, design systems, a11y |
| **TOTAL** | **60** | **1,880** | — |

## Extraction chain (all commands evidenced)

1. `scripts/discover-playlists.mjs` — InnerTube search; walks `lockupViewModel.contentId` values beginning `PL`. Legacy `playlistRenderer` is absent from current YouTube search responses (SEEN).
2. `scripts/extract-playlist.mjs` — calls the vault applet's `extractPlaylistMetadata` with `--max 2800` (operating cap; extractor hard ceiling 5000). Follows continuation tokens; verified exact on 17-, 16-, 21-, 37-, 90-, 134-, 43-, 24- and **953-video** playlists (`delta 0`).
3. `scripts/validate-extractor.mjs` — compares advertised `numVideosText` with extracted count; records `complete`, `delta`, `error` rather than assuming completeness.
4. `scripts/archive-thumbnails.mjs` — downloads every thumbnail; **1,880/1,880 archived** with HTTP status and byte size in `thumbnails/<category>/thumbnail-index.json`.

## Hard limitation (SEEN, 2026-12-03)

`api/timedtext?kind=asr` returned HTTP 200 with **0 bytes** for sampled videos; InnerTube `player` returned `playabilityStatus: LOGIN_REQUIRED` for WEB, ANDROID and TV clients with **zero caption tracks**; `yt-dlp` and `ffmpeg` are absent. Therefore:

- **Video-internal speech, code, diagrams and frames are `UNKNOWN`**, with resolution step: authenticated caption/frame extraction on a machine with `yt-dlp`, `ffmpeg` and valid credentials.
- Titles, channels, durations, URLs and archived thumbnails are `SEEN` with packet citations.
- No dossier may invent transcript content or claim code/images from a video it did not extract.

## Research method

See `RND-SPECIALIST-ROSTER.md` (20 specialists, one focus each) and the new skills:
`rnd-single-focus-loop`, `video-metadata-forensics`, `unconsolidated-dossier-builder`, `playlist-pagination-guard` under `.stremiium/skills/`.

Every dossier uses six-field records, a step-by-step process log, four evidentiary buckets, item-level tables and the ADOPT/ADAPT/AVOID/BEAT strategic filter. An `AAA-REVIEW.md` with a ≥9/10 minimum in every dimension gates completion.

## Provenance

Source tool: attached zip installed at `tools/stremiium-playlist-vault/` (Firebase config sanitised before commit). New scripts in that applet's `scripts/` folder are committed source, not transient sandbox state.

**End of corpus README.**
