---
name: video-metadata-forensics
description: Extract and grade every available field from a harvested YouTube video record — id, URL, title, channel, duration, thumbnail — without inventing transcript or in-video content. Use when reverse engineering playlists or video corpora.
---

# Video Metadata Forensics

## Purpose
Turn a harvested playlist link into a complete, evidence-graded record using only what is actually obtainable in this environment.

## Available fields (SEEN when present in the harvest packet)
- `videoId` and canonical `url`
- `title`
- `channel` and `channelUrl`
- `duration` / `durationSeconds`
- `thumbnail` URL and downloaded image (when archived)
- `index` within the playlist and `sourcePlaylistId`

## Boundaries (verified 2026-12-03)
- `https://www.youtube.com/api/timedtext?...&kind=asr` returned HTTP 200 with **0 bytes** for sampled videos.
- InnerTube `player` returned `playabilityStatus: LOGIN_REQUIRED` for WEB, ANDROID and TV clients; no caption tracks were exposed.
- No `yt-dlp` and no `ffmpeg` are installed; video/audio frames cannot be extracted here.
- Thumbnails download successfully (HTTP 200).

Therefore in-video speech, code, diagrams and frames are `UNKNOWN` with resolution step: *run an authenticated caption/frame extraction on a machine with `yt-dlp` and the required credentials*.

## Procedure
1. Load the exact packet row for the link.
2. Copy each present field verbatim; grade `SEEN` with `source=<packet path>#<videoId>`.
3. Download the thumbnail to `thumbnails/<videoId>.jpg`; record HTTP status and byte size (`SEEN`).
4. Classify and derive (`INFERRED`) only from copied fields — never from assumed content.
5. Write the four evidentiary buckets: Evidence / Recovered Graph / Limitations / Unknowns.
6. Apply the strategic filter: ADOPT / ADAPT / AVOID / BEAT.

## Output
One dossier row per video, one ledger entry per claim, one thumbnail file per link.
