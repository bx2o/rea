/**
 * Playlist extraction CLI — credential-free metadata harvest.
 *
 * Wraps the vault applet's `extractPlaylistMetadata` so playlists can be
 * harvested without the Gemini API key (only the *analysis* stage needs it).
 *
 * Usage:
 *   node scripts/extract-playlist.mjs <playlist-url-or-id> [--out FILE] [--max N]
 */
import fs from 'node:fs';
import path from 'node:path';
import { extractPlaylistMetadata, extractPlaylistId } from '../server/youtube.ts';

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const flag = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : args[i + 1];
};

const input = positional[0];
if (!input) {
  console.error('usage: node scripts/extract-playlist.mjs <playlist-url-or-id> [--out FILE] [--max N]');
  process.exit(2);
}

const playlistId = extractPlaylistId(input);
if (!playlistId) {
  console.error(`could not parse a playlist id from: ${input}`);
  process.exit(2);
}

const maxVideos = Number(flag('max', '2800'));
const out = flag('out', null);
let lastLogged = 0;

const meta = await extractPlaylistMetadata(playlistId, {
  maxVideos,
  onProgress: (p) => {
    if (p.loadedCount - lastLogged >= 100 || !lastLogged) {
      lastLogged = p.loadedCount;
      process.stderr.write(`[${p.loadedCount}] ${p.message}\n`);
    }
  },
});

const payload = {
  extractedAt: new Date().toISOString(),
  playlistId: meta.playlistId ?? playlistId,
  title: meta.title ?? null,
  description: meta.description ?? null,
  videoCount: meta.videoCount ?? meta.videos?.length ?? 0,
  requestedMax: maxVideos,
  videos: meta.videos ?? [],
};

if (out) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(payload, null, 2));
  console.error(`wrote ${out} (${payload.videos.length} videos)`);
} else {
  process.stdout.write(JSON.stringify(payload, null, 2));
}
