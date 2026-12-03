/**
 * Extractor validation — compares the CLI's extracted link count against
 * YouTube's own advertised count (`numVideosText`) for the same playlist.
 *
 * This is the ground-truth check for the 2,800-link claim: if the extractor
 * under-delivers, the gap is reported rather than assumed away.
 *
 * Usage:
 *   node scripts/validate-extractor.mjs <playlistId> [<playlistId> ...]
 */
import { extractPlaylistMetadata, extractPlaylistId } from '../server/youtube.ts';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function advertisedCount(playlistId) {
  const res = await fetch(`https://www.youtube.com/playlist?list=${playlistId}&hl=en`, {
    headers: {
      'User-Agent': UA,
      'Accept-Language': 'en-US,en;q=0.9',
      Cookie: 'CONSENT=YES+cb.20210328-17-p0.en+FX+478',
    },
  });
  if (!res.ok) return { count: null, status: res.status };
  const html = await res.text();
  const m =
    html.match(/"numVideosText":\{"runs":\[\{"text":"([\d,]+)"/) ||
    html.match(/"([\d,]+) videos"/);
  return { count: m ? Number(m[1].replace(/,/g, '')) : null, status: res.status };
}

const ids = process.argv.slice(2);
const rows = [];
for (const raw of ids) {
  const playlistId = extractPlaylistId(raw) ?? raw;
  const adv = await advertisedCount(playlistId);
  let extracted = 0;
  let error = null;
  try {
    const meta = await extractPlaylistMetadata(playlistId, { maxVideos: 2800 });
    extracted = meta.videos?.length ?? 0;
  } catch (e) {
    error = String(e.message).split('\n')[0];
  }
  rows.push({
    playlistId,
    title: null,
    advertised: adv.count,
    extracted,
    delta: adv.count === null ? null : adv.count - extracted,
    complete: adv.count !== null && extracted >= adv.count,
    error,
  });
  console.error(
    `${playlistId}: advertised=${adv.count} extracted=${extracted} ${error ? 'ERR=' + error : ''}`
  );
}
process.stdout.write(JSON.stringify({ maxVideos: 2800, rows }, null, 2));
