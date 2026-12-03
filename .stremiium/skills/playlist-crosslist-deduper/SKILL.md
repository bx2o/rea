---
name: playlist-crosslist-deduper
description: Detect and report duplicate videos across playlists and categories without deleting a single link row. Use when a corpus has both link-level and unique-ID-level counts.
---

# Playlist Cross-list Deduper

## Purpose
Separate **link rows** from **unique video IDs** so a corpus can report both counts honestly. Never collapse duplicate rows into one record — the playlist membership is itself evidence.

## Steps
1. Load the packet `links[]` array; count rows.
2. Build a Map keyed by `videoId`; store every playlist membership and index.
3. Report `linkRows`, `uniqueIds`, and `duplicateRows = linkRows - uniqueIds`.
4. For each duplicate ID, emit a row listing all `sourcePlaylistId`/`index` pairs.
5. Keep the original rows intact in the inventory; only add a `crosslisted` flag.
6. Cite both counts with their axis and source path.

## Verified example
`web3-blockchain.json`: **629 link rows / 361 unique videoIds / 268 duplicate rows**. Reporting only 361 would lose playlist-context evidence; reporting only 629 would overstate unique content.

## Hard rule
Deduplication is a *view*, not a mutation. Do not delete or overwrite harvested rows.
