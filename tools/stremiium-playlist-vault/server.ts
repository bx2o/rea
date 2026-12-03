import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { canonicalizeYouTubeVideoUrl, extractYouTubeInput } from './server/youtube.ts';
import {
  streamPlaybookSynthesis,
  streamYouTubeVideoAnalysis,
  type AllowedThinkingLevel,
  type AnalysisMode,
} from './server/gemini.ts';
import {
  deleteCollection,
  listCollections,
  saveCollection,
  updateCollection,
} from './server/storage.ts';
import type { SavedCollection } from './src/types.ts';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/extract', async (req, res) => {
    try {
      const input = typeof req.body?.input === 'string' ? req.body.input : '';
      const maxVideos =
        typeof req.body?.maxVideos === 'number' && req.body.maxVideos > 0
          ? Math.min(req.body.maxVideos, 5000)
          : 2500;
      const preferVideo = Boolean(req.body?.preferVideo);

      const metadata = await extractYouTubeInput(input, { maxVideos, preferVideo });
      res.json({ ok: true, data: metadata });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to extract YouTube metadata.';
      res.status(400).json({ ok: false, error: message });
    }
  });

  app.post('/api/extract/stream', async (req, res) => {
    const input = typeof req.body?.input === 'string' ? req.body.input : '';
    const maxVideos =
      typeof req.body?.maxVideos === 'number' && req.body.maxVideos > 0
        ? Math.min(req.body.maxVideos, 5000)
        : 2500;

    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const controller = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) {
        controller.abort();
      }
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`${JSON.stringify(payload)}\n`);
      }
    };

    try {
      const metadata = await extractYouTubeInput(input, {
        maxVideos,
        signal: controller.signal,
        onProgress: (info) => {
          writeEvent({ type: 'progress', ...info });
        },
      });
      writeEvent({ type: 'complete', data: metadata });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to extract YouTube metadata.';
      writeEvent({ type: 'error', error: message });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  app.get('/api/collections', (_req, res) => {
    res.json({ ok: true, data: listCollections() });
  });

  app.post('/api/collections', (req, res) => {
    try {
      const body = req.body as Partial<SavedCollection>;
      if (!body.playlist || !body.name?.trim()) {
        res.status(400).json({ ok: false, error: 'Collection name and playlist data are required.' });
        return;
      }
      const now = new Date().toISOString();
      const record: SavedCollection = {
        id:
          body.id ||
          `col-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name: body.name.trim(),
        category: body.category?.trim() || 'Research',
        notes: body.notes?.trim() || '',
        playlist: body.playlist,
        selectedVideoIds: Array.isArray(body.selectedVideoIds)
          ? body.selectedVideoIds
          : body.playlist.videos.map((v) => v.videoId),
        createdAt: body.createdAt || now,
        updatedAt: now,
      };
      const all = saveCollection(record);
      res.json({ ok: true, data: record, collections: all });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save collection.';
      res.status(500).json({ ok: false, error: message });
    }
  });

  app.patch('/api/collections/:id', (req, res) => {
    const updated = updateCollection(req.params.id, {
      name: typeof req.body?.name === 'string' ? req.body.name.trim() : undefined,
      category: typeof req.body?.category === 'string' ? req.body.category.trim() : undefined,
      notes: typeof req.body?.notes === 'string' ? req.body.notes.trim() : undefined,
      selectedVideoIds: Array.isArray(req.body?.selectedVideoIds)
        ? req.body.selectedVideoIds
        : undefined,
    });
    if (!updated) {
      res.status(404).json({ ok: false, error: 'Collection not found.' });
      return;
    }
    res.json({ ok: true, data: updated });
  });

  app.delete('/api/collections/:id', (req, res) => {
    const deleted = deleteCollection(req.params.id);
    if (!deleted) {
      res.status(404).json({ ok: false, error: 'Collection not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/analyze/stream', async (req, res) => {
    const rawVideoUrl = typeof req.body?.videoUrl === 'string' ? req.body.videoUrl.trim() : '';
    const videoUrl = canonicalizeYouTubeVideoUrl(rawVideoUrl) || rawVideoUrl;
    const videoTitle =
      typeof req.body?.videoTitle === 'string' && req.body.videoTitle.trim()
        ? req.body.videoTitle.trim()
        : 'YouTube Video';
    const videoChannel =
      typeof req.body?.videoChannel === 'string' && req.body.videoChannel.trim()
        ? req.body.videoChannel.trim()
        : 'YouTube Channel';
    const videoDuration =
      typeof req.body?.videoDuration === 'string' && req.body.videoDuration.trim()
        ? req.body.videoDuration.trim()
        : '—';
    const rawMode = typeof req.body?.mode === 'string' ? req.body.mode : 'paper_docs';
    const mode: AnalysisMode =
      rawMode === 'technical_breakdown' || rawMode === 'web3_audit' || rawMode === 'custom'
        ? rawMode
        : 'paper_docs';
    const rawLevel = typeof req.body?.thinkingLevel === 'string' ? req.body.thinkingLevel : 'HIGH';
    const thinkingLevel: AllowedThinkingLevel =
      rawLevel === 'LOW' || rawLevel === 'MEDIUM' || rawLevel === 'XHIGH' ? rawLevel : 'HIGH';
    const customPrompt =
      typeof req.body?.customPrompt === 'string' ? req.body.customPrompt : undefined;

    if (!canonicalizeYouTubeVideoUrl(rawVideoUrl)) {
      res.status(400).json({ ok: false, error: 'A valid YouTube video URL is required.' });
      return;
    }

    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const controller = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) {
        controller.abort();
      }
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`${JSON.stringify(payload)}\n`);
      }
    };

    try {
      const markdownDoc = await streamYouTubeVideoAnalysis({
        videoUrl,
        videoTitle,
        videoChannel,
        videoDuration,
        mode,
        thinkingLevel,
        customPrompt,
        signal: controller.signal,
        onStatus: (message, elapsedSeconds) => {
          writeEvent({ type: 'status', message, elapsedSeconds });
        },
        onChunk: (text) => {
          writeEvent({ type: 'chunk', text });
        },
      });
      writeEvent({ type: 'complete', markdownDoc });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to analyze YouTube video.';
      writeEvent({ type: 'error', error: message });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  app.post('/api/analyze/playbook/stream', async (req, res) => {
    const title =
      typeof req.body?.title === 'string' && req.body.title.trim()
        ? req.body.title.trim()
        : 'Stremiium Research Synthesis';
    const rawDocs: unknown[] = Array.isArray(req.body?.docs) ? req.body.docs : [];
    const docs = rawDocs
      .filter(
        (d: unknown): d is { videoTitle: string; videoUrl: string; slug: string; markdownDoc: string } =>
          Boolean(
            d &&
              typeof d === 'object' &&
              typeof (d as Record<string, unknown>).markdownDoc === 'string' &&
              ((d as Record<string, unknown>).markdownDoc as string).trim().length > 0
          )
      )
      .slice(0, 40)
      .map((d: { videoTitle: string; videoUrl: string; slug: string; markdownDoc: string }) => ({
        videoTitle: String(d.videoTitle || 'Untitled Video'),
        videoUrl: String(d.videoUrl || ''),
        slug: String(d.slug || 'research-paper'),
        markdownDoc: String(d.markdownDoc),
      }));

    if (docs.length === 0) {
      res.status(400).json({ ok: false, error: 'At least one analyzed document is required.' });
      return;
    }

    const rawLevel = typeof req.body?.thinkingLevel === 'string' ? req.body.thinkingLevel : 'HIGH';
    const thinkingLevel: AllowedThinkingLevel =
      rawLevel === 'LOW' || rawLevel === 'MEDIUM' || rawLevel === 'XHIGH' ? rawLevel : 'HIGH';

    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const controller = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) {
        controller.abort();
      }
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`${JSON.stringify(payload)}\n`);
      }
    };

    try {
      const markdownDoc = await streamPlaybookSynthesis({
        title,
        docs,
        thinkingLevel,
        signal: controller.signal,
        onStatus: (message, elapsedSeconds) => {
          writeEvent({ type: 'status', message, elapsedSeconds });
        },
        onChunk: (text) => {
          writeEvent({ type: 'chunk', text });
        },
      });
      writeEvent({ type: 'complete', markdownDoc });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to synthesize implementation playbook.';
      writeEvent({ type: 'error', error: message });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Stremiium Playlist Vault server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
