/**
 * Playlist category harvester.
 *
 * Discovers YouTube playlists per research category, extracts up to
 * `--max` (default 2800) video links from each, and writes a deterministic
 * research manifest per category.
 *
 * The manifest is the input contract for the RnD specialist agents: each
 * category becomes a work packet with an ordered, fully enumerated link list.
 *
 * Usage:
 *   node scripts/harvest-categories.mjs --out ../../research/playlists [--max 2800]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const HERE = path.dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
const flag = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i === -1 ? d : args[i + 1];
};
const outDir = path.resolve(HERE, flag('out', '../../../docs/research/playlists'));
const maxVideos = Number(flag('max', '2800'));
const only = flag('only', null);

/**
 * Category taxonomy. `queries` are discovery seeds; `slug` names the output
 * packet. Categories are the research domains the RnD squad specialises in.
 */
const CATEGORIES = [
  {
    slug: 'llm-engineering',
    name: 'LLM Engineering & Foundation Models',
    queries: ['large language models course lecture', 'LLM engineering tutorial series', 'transformers from scratch lecture series'],
    focus: 'model architecture, training, inference, evaluation, agents, RAG',
  },
  {
    slug: 'venture-capital',
    name: 'Venture Capital & Startup Funding',
    queries: ['venture capital fundraising lecture', 'startup pitch and fundraising masterclass', 'venture capital deal sourcing and diligence'],
    focus: 'fundraising, diligence, term sheets, portfolio construction, LP economics',
  },
  {
    slug: 'marketing-growth',
    name: 'Marketing, Growth & Demand',
    queries: ['growth marketing masterclass full course', 'performance marketing and ads course', 'brand strategy and growth lecture series'],
    focus: 'positioning, acquisition channels, attribution, lifecycle, brand systems',
  },
  {
    slug: 'stanford-lectures',
    name: 'Stanford Lectures & Academic Foundations',
    queries: ['stanford lectures full course', 'stanford computer science course lecture series', 'stanford economics and management lecture'],
    focus: 'ML, CS, economics, statistics, leadership, systems theory foundations',
  },
  {
    slug: 'ai-security-redteam',
    name: 'AI Security & Red Teaming',
    queries: ['AI security red team lecture series', 'prompt injection and LLM security workshop', 'LLM application security course'],
    focus: 'prompt injection, agent security, model abuse, guardrails, disclosure',
  },
  {
    slug: 'dev-infrastructure',
    name: 'Software Engineering & Infrastructure',
    queries: ['distributed systems course lecture series', 'site reliability engineering course', 'kubernetes production engineering lecture'],
    focus: 'distributed systems, SRE, K8s, performance, delivery, observability',
  },
  {
    slug: 'fintech-banking',
    name: 'Fintech, Banking & Payments',
    queries: ['fintech and payments technology lecture', 'banking technology and core banking course', 'digital payments infrastructure lecture series'],
    focus: 'payments rails, core banking, settlement, open banking, regulatory compliance',
  },
  {
    slug: 'web3-blockchain',
    name: 'Web3, Blockchain & Smart Contracts',
    queries: ['smart contract security course lecture series', 'blockchain engineering and solidity lecture', 'decentralized finance protocol design lecture'],
    focus: 'EVM, consensus, token design, DeFi, security, audit methodology',
  },
  {
    slug: 'data-ml-ops',
    name: 'Data Engineering & MLOps',
    queries: ['machine learning systems design lecture series', 'data engineering at scale course', 'mlops production machine learning lecture'],
    focus: 'pipelines, feature stores, experiment tracking, serving, monitoring, drift',
  },
  {
    slug: 'product-design-ux',
    name: 'Product, Design & UX Research',
    queries: ['product management masterclass full course', 'design systems and user research lecture', 'UX research methods course'],
    focus: 'discovery, research methods, systems, accessibility, design ops',
  },
];

function runNode(script, argv) {
  const r = spawnSync('node', [path.join(HERE, script), ...argv], {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
  });
  if (r.status !== 0) {
    return { ok: false, error: (r.stderr || '').split('\n').slice(-4).join('\n') };
  }
  try {
    return { ok: true, data: JSON.parse(r.stdout) };
  } catch (e) {
    return { ok: false, error: String(e.message) };
  }
}

fs.mkdirSync(outDir, { recursive: true });
const summary = [];
const wanted = only ? CATEGORIES.filter((c) => c.slug === only) : CATEGORIES;

for (const cat of wanted) {
  const candidates = [];
  const seen = new Set();
  for (const q of cat.queries) {
    const d = runNode('discover-playlists.mjs', [q, '--max', '12']);
    if (!d.ok) {
      console.error(`[${cat.slug}] discovery failed for "${q}": ${d.error}`);
      continue;
    }
    for (const r of d.data.results) {
      if (seen.has(r.playlistId)) continue;
      seen.add(r.playlistId);
      candidates.push(r);
    }
    if (candidates.length >= 24) break;
  }
  candidates.sort((a, b) => (b.videoCount || 0) - (a.videoCount || 0));
  const chosen = candidates.slice(0, 6);

  const playlists = [];
  const allVideos = [];
  for (const c of chosen) {
    const d = runNode('extract-playlist.mjs', [c.playlistId, '--max', String(maxVideos)]);
    if (!d.ok) {
      console.error(`[${cat.slug}] extract failed for ${c.playlistId}: ${d.error}`);
      playlists.push({ ...c, extraction: 'failed', error: d.error, videos: [] });
      continue;
    }
    const videos = d.data.videos ?? [];
    playlists.push({
      playlistId: c.playlistId,
      title: d.data.title ?? c.title,
      channel: d.data.title ? c.channel : c.channel,
      advertisedCount: c.videoCount,
      extractedCount: videos.length,
      requestedMax: maxVideos,
      extraction: 'ok',
      url: `https://www.youtube.com/playlist?list=${c.playlistId}`,
      videos,
    });
    for (const v of videos) allVideos.push({ ...v, sourcePlaylistId: c.playlistId });
    console.error(`[${cat.slug}] ${c.playlistId} -> ${videos.length} videos (${d.data.title ?? c.title})`);
  }

  const packet = {
    category: cat.slug,
    name: cat.name,
    focus: cat.focus,
    harvestedAt: new Date().toISOString(),
    maxVideosPerPlaylist: maxVideos,
    playlistCount: playlists.length,
    totalLinks: allVideos.length,
    playlists: playlists.map((p) => ({ ...p, videos: p.videos })),
    links: allVideos,
  };
  const file = path.join(outDir, `${cat.slug}.json`);
  fs.writeFileSync(file, JSON.stringify(packet, null, 2));
  summary.push({
    category: cat.slug,
    name: cat.name,
    playlists: playlists.length,
    totalLinks: allVideos.length,
    file: path.relative(process.cwd(), file),
  });
  console.error(`[${cat.slug}] TOTAL ${allVideos.length} links -> ${file}`);
}

const index = {
  generatedAt: new Date().toISOString(),
  maxVideosPerPlaylist: maxVideos,
  categories: summary,
};
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 2));
process.stdout.write(JSON.stringify(index, null, 2));
