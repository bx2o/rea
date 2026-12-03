---
name: playlist-pagination-guard
description: Validate that a playlist extractor reached every advertised video (up to the 2,800-link ceiling) and report deltas instead of assuming completeness. Use whenever harvesting YouTube playlists.
---

# Playlist Pagination Guard

## Purpose
Prove that extraction covered the advertised playlist size; detect silent truncation from continuation-token failure.

## Procedure
1. Fetch the playlist page with the consent cookie and browser UA.
2. Parse `numVideosText` for the advertised count.
3. Run `extractPlaylistMetadata(id, { maxVideos: 2800 })`.
4. Compare advertised vs extracted:
   - `extracted >= advertised` → `complete: true`
   - `extracted < advertised` → `complete: false`, record the delta and the last continuation token state.
5. Never report a link list as complete without this check.

## Verified evidence (2026-12-03)
- 17, 16, 21, 37, 90, 134, 43, 24 and 953-video playlists all extracted exactly their advertised counts (`delta: 0`).
- The extractor clamps to a hard ceiling of 5000; this programme uses 2800 as the operating cap.

## Failure modes
- `LOGIN_REQUIRED` from InnerTube player → captions unavailable; metadata still usable.
- 404 for a playlist ID → ID invalid/private; record `UNKNOWN` with a discovery re-run step.
- Zero extracted videos → RSS fallback path; verify it actually returned items.

## Output
`validate-extractor.mjs` JSON rows with `advertised`, `extracted`, `delta`, `complete`, `error`.
