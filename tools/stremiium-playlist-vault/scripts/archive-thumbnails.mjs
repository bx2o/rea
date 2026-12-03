/**
 * Archive every video thumbnail from a category packet.
 *
 * Usage:
 *   node scripts/archive-thumbnails.mjs ../docs/research/playlists/<category>.json
 *
 * Writes to the packet's sibling `thumbnails/<category>/<videoId>.jpg`,
 * and records HTTP status + byte size in `thumbnail-index.json`.
 */
import fs from 'node:fs';
import path from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('usage: node scripts/archive-thumbnails.mjs <category.json>');
  process.exit(2);
}
const packet = JSON.parse(fs.readFileSync(file, 'utf8'));
const dir = path.join(path.dirname(file), 'thumbnails', packet.category);
fs.mkdirSync(dir, { recursive: true });

const links = packet.links ?? [];
const index = [];
const CONCURRENCY = 12;
let cursor = 0;
async function worker() {
  while (cursor < links.length) {
    const v = links[cursor++];
    const dest = path.join(dir, `${v.videoId}.jpg`);
    const row = { videoId: v.videoId, url: v.thumbnail, http: null, bytes: 0, file: path.relative(path.dirname(file), dest) };
    try {
      const res = await fetch(v.thumbnail);
      row.http = res.status;
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(dest, buf);
        row.bytes = buf.length;
      }
    } catch (e) {
      row.error = String(e.message).slice(0, 120);
    }
    index.push(row);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
index.sort((a, b) => a.videoId.localeCompare(b.videoId));
fs.writeFileSync(path.join(dir, 'thumbnail-index.json'), JSON.stringify({
  category: packet.category,
  archivedAt: new Date().toISOString(),
  total: index.length,
  downloaded: index.filter((r) => r.http === 200).length,
  entries: index,
}, null, 2));
console.error(`${packet.category}: ${index.filter((r) => r.http === 200).length}/${index.length} thumbnails archived -> ${dir}`);
