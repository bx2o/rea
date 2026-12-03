---
name: caption-frame-enrichment-gate
description: Enforce the boundary between harvested metadata and in-video content; permit enrichment only when authenticated captions or frames were actually extracted, and name the exact resolution step otherwise.
---

# Caption / Frame Enrichment Gate

## Purpose
Stop an agent from upgrading in-video claims to SEEN without a real extraction.

## Verified boundary (2026-12-03)
- `https://www.youtube.com/api/timedtext?v=<id>&lang=en&kind=asr` → HTTP 200, **0 bytes**.
- InnerTube `player` (WEB / ANDROID / TV) → `playabilityStatus: LOGIN_REQUIRED`, zero caption tracks.
- `yt-dlp` and `ffmpeg` → absent.

## Gate logic
1. Is a caption file or frame present in the workspace? If **no**, every in-video claim is `UNKNOWN`.
2. If yes, cite the file path, extraction command and timestamp; then grade `SEEN`.
3. State the resolution step verbatim: *authenticated caption/frame extraction with `yt-dlp`, `ffmpeg` and valid credentials*.
4. Never label a title-derived guess as transcript content.
5. Thumbnail presence/HTTP/byte count may be `SEEN`; visual motif *classification* remains `INFERRED`.

## Upgrade procedure
When a transcript/frame becomes available: re-run the dossier generator, re-grade affected entries, re-run the evidence checker, and re-sign AAA. Record before/after grades.
