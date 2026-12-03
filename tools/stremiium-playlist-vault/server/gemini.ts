import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export type AnalysisMode = 'paper_docs' | 'technical_breakdown' | 'web3_audit' | 'custom';
export type AllowedThinkingLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'XHIGH';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function resolveThinkingLevel(level?: string): ThinkingLevel {
  switch (level) {
    case 'LOW':
      return ThinkingLevel.LOW;
    case 'MEDIUM':
      return ThinkingLevel.MEDIUM;
    case 'XHIGH':
      return ThinkingLevel.XHIGH;
    case 'HIGH':
    default:
      return ThinkingLevel.HIGH;
  }
}

export function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown error');
  let cur: unknown = raw;
  for (let i = 0; i < 3; i++) {
    if (typeof cur === 'string') {
      const trimmed = cur.trim();
      if (trimmed.startsWith('{')) {
        try {
          const parsed = JSON.parse(trimmed) as Record<string, unknown>;
          if (parsed.error && typeof parsed.error === 'object') {
            cur = parsed.error;
            continue;
          }
          if (typeof parsed.message === 'string') {
            cur = parsed.message;
            continue;
          }
        } catch {
          break;
        }
      }
      return cur;
    }
    if (cur && typeof cur === 'object') {
      const obj = cur as Record<string, unknown>;
      if (obj.error && typeof obj.error === 'object') {
        cur = obj.error;
        continue;
      }
      if (typeof obj.message === 'string') {
        cur = obj.message;
        continue;
      }
    }
    break;
  }
  return typeof cur === 'string' ? cur : raw;
}

function isRetryableGeminiError(err: unknown): boolean {
  const text = (err instanceof Error ? err.message : String(err ?? '')).toLowerCase();
  const status = (err as { status?: number } | undefined)?.status;
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }
  return (
    text.includes('"code":503') ||
    text.includes('"code": 503') ||
    text.includes('"code":429') ||
    text.includes('"code": 429') ||
    text.includes('unavailable') ||
    text.includes('high demand') ||
    text.includes('resource_exhausted') ||
    text.includes('overloaded') ||
    text.includes('econnreset') ||
    text.includes('etimedout')
  );
}

function sleepWithSignal(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new Error('Analysis cancelled.'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new Error('Analysis cancelled.'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export function buildVideoAnalysisPrompt(params: {
  videoTitle: string;
  videoChannel: string;
  videoDuration: string;
  videoUrl: string;
  mode: AnalysisMode;
  customPrompt?: string;
}): string {
  if (params.mode === 'custom' && params.customPrompt?.trim()) {
    return `${params.customPrompt.trim()}

Video Context:
- Title: ${params.videoTitle}
- Channel: ${params.videoChannel}
- Duration: ${params.videoDuration}
- URL: ${params.videoUrl}`;
  }

  if (params.mode === 'web3_audit') {
    return `Watch and listen carefully to this entire YouTube video (${params.videoUrl} — "${params.videoTitle}" by ${params.videoChannel}, ${params.videoDuration}) using your full multimodal vision and audio capabilities.

Produce an exhaustive, **unconsolidated** Markdown sub-document covering every technical, cryptographic, economic, and architectural detail visible on screen (slides, code, diagrams, charts, equations) and spoken in the audio:

1. **Video & Protocol Context**: Speakers, core thesis, chains/protocols/papers referenced, and problem statement.
2. **Protocol Mechanics & Smart Contract Architecture**: Step-by-step walkthrough of contracts, state transitions, cryptography, consensus/rollups, and security assumptions.
3. **Code, Pseudocode & On-Chain Patterns**: Transcribe and explain code snippets, ABI/interface patterns, gas optimizations, and tooling shown.
4. **Mathematical Terms, Tokenomics & Equations**: Define every mathematical formula, bonding curve, fee equation, proof complexity, and symbol shown or spoken.
5. **Graphs, Charts, Diagrams & Visual Slides**: Reconstruct every visual diagram, chart, and table shown in the video (axes, trends, numbers, edge cases).
6. **Research Notes & Thinking Out Loud**: Candid architectural commentary—security attack vectors, regulatory considerations (FSCA/FICA/POPIA/CARF), scalability bottlenecks, and open questions.
7. **Best Ways to Use & Implement Everything Learned**: Concrete, prioritized engineering playbook showing how the Stremiium team can implement or adapt these findings across wallets, fan tokens, NFTs, prediction markets, or security audits.`;
  }

  if (params.mode === 'technical_breakdown') {
    return `Watch and listen carefully to this entire YouTube video (${params.videoUrl} — "${params.videoTitle}" by ${params.videoChannel}, ${params.videoDuration}) using your full multimodal vision and audio capabilities.

Produce an exhaustive, **unconsolidated** technical breakdown without compressing away formulas, code, or empirical numbers:
1. **Thesis & Context**: Core problem, baselines, and key claims.
2. **Data, Benchmarks & Empirical Tables**: Every dataset, metric, ablation, latency/cost number, and benchmark result shown or spoken.
3. **Code, Pipelines & System Architecture**: Reconstruct all code, algorithms, hyperparameters, and architecture diagrams.
4. **Mathematical Terms & Equations**: Write out every formula, objective function, and symbol definition in clean LaTeX with intuitive explanations.
5. **Graphs, Charts & Visual Figures**: Describe every plot, curve, diagram, and visual slide in detail (axes, trends, inflection points).
6. **Notes & Thinking Out Loud**: Critical observations, hidden assumptions, edge cases, and failure modes.
7. **Implementation Actions**: Ranked list of practical ways to use and implement these techniques.`;
  }

  // Default: paper_docs (Unconsolidated Research Paper Sub-Doc)
  return `Watch and listen carefully to this entire YouTube video (${params.videoUrl} — "${params.videoTitle}" by ${params.videoChannel}, ${params.videoDuration}) using your full multimodal vision and audio capabilities. Inspect every slide, equation, code block, benchmark table, graph, chart, and diagram visible on screen as well as everything explained verbally.

Write a standalone, **unconsolidated** research sub-document in clean Markdown (suitable for saving inside \`docs/papers/\`) containing ALL 8 sections below without summarizing away critical detail:

# ${params.videoTitle}

## 1. Paper & Video Metadata
- Video URL, channel/speaker, duration, referenced research paper title(s), authors, publication year/venue (if shown or mentioned), and core problem statement.

## 2. Complete Information & Narrative Breakdown
- Thorough, step-by-step walkthrough of every claim, methodology, experimental setup, architectural decision, and conclusion discussed in the video.

## 3. Empirical Data, Benchmarks & Quantitative Tables
- Every dataset, benchmark suite, sample size, baseline comparison, ablation result, scaling curve, latency/throughput/cost figure, and quantitative table shown or cited.

## 4. Code, Algorithms & System Architecture
- Transcribe or reconstruct all code snippets, pseudocode, prompts, CLI commands, model/system pipelines, hyperparameters, and libraries/frameworks shown on screen or described verbally.

## 5. Mathematical Terms, Equations & Formalisms
- Write out every mathematical term, symbol, equation, loss/objective function, probability distribution, complexity bound, and proof/derivation in LaTeX, paired with a plain-English explanation of what each term does in practice.

## 6. Graphs, Charts, Diagrams & Visual Figures
- Reconstruct and interpret every graph, chart, plot, architecture diagram, flowchart, and visual image shown in the video: list axes, series, key inflection points, anomalies, and exact takeaways.

## 7. Research Notes & Thinking Out Loud
- Share detailed, candid research notes and "thinking out loud" commentary for this specific paper/video:
  - Most surprising insights or counter-intuitive findings.
  - Hidden assumptions, reproducibility risks, edge cases, or methodological flaws.
  - Practical questions to test next.

## 8. Best Ways to Use & Implement Everything Learned
- Provide a concrete, ranked list of the best ways to apply, prototype, benchmark, and implement every technique learned from this video/paper in real engineering and research workflows.`;
}

export async function streamYouTubeVideoAnalysis(params: {
  videoUrl: string;
  videoTitle: string;
  videoChannel: string;
  videoDuration: string;
  mode: AnalysisMode;
  thinkingLevel?: AllowedThinkingLevel;
  customPrompt?: string;
  signal?: AbortSignal;
  onStatus?: (message: string, elapsedSeconds: number) => void;
  onChunk: (text: string) => void;
}): Promise<string> {
  const ai = getGeminiClient();
  const prompt = buildVideoAnalysisPrompt({
    videoTitle: params.videoTitle,
    videoChannel: params.videoChannel,
    videoDuration: params.videoDuration,
    videoUrl: params.videoUrl,
    mode: params.mode,
    customPrompt: params.customPrompt,
  });

  const maxAttempts = 3;
  const startedAt = Date.now();
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (params.signal?.aborted) {
      throw new Error('Analysis cancelled.');
    }

    let firstOutputArrived = false;
    let sawThoughtChunks = false;

    const heartbeat = setInterval(() => {
      if (firstOutputArrived || params.signal?.aborted) return;
      const elapsed = Math.round((Date.now() - startedAt) / 1000);
      const statusMsg = sawThoughtChunks
        ? `Reasoning through slides, equations, and audio (${elapsed}s)...`
        : `Processing YouTube video frames & audio (${elapsed}s)...`;
      params.onStatus?.(statusMsg, elapsed);
    }, 3000);

    try {
      const elapsedStart = Math.round((Date.now() - startedAt) / 1000);
      params.onStatus?.(
        attempt === 1
          ? 'Sending YouTube video to multimodal analyzer...'
          : `Retrying video analysis (attempt ${attempt}/${maxAttempts})...`,
        elapsedStart
      );

      const stream = await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents: [
          {
            role: 'user',
            parts: [
              {
                fileData: {
                  fileUri: params.videoUrl,
                },
              },
              {
                text: prompt,
              },
            ],
          },
        ],
        config: {
          abortSignal: params.signal,
          systemInstruction:
            'You are an exhaustive first-principles research engineer. Analyze the provided YouTube video visually and aurally in complete, unconsolidated detail. Output crisp, well-formatted Markdown.',
          thinkingConfig: {
            thinkingLevel: resolveThinkingLevel(params.thinkingLevel),
          },
        },
      });

      let fullText = '';
      for await (const chunk of stream) {
        if (params.signal?.aborted) {
          throw new Error('Analysis cancelled.');
        }
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!firstOutputArrived && parts?.some((p) => p.thought)) {
          sawThoughtChunks = true;
        }
        const piece = chunk.text;
        if (piece) {
          firstOutputArrived = true;
          fullText += piece;
          params.onChunk(piece);
        }
      }

      clearInterval(heartbeat);

      if (!fullText.trim()) {
        throw new Error(
          'The model returned an empty response for this video. Verify the video is public and accessible.'
        );
      }

      return fullText;
    } catch (err) {
      clearInterval(heartbeat);
      lastError = err;
      if (params.signal?.aborted) {
        throw new Error('Analysis cancelled.');
      }
      if (attempt < maxAttempts && isRetryableGeminiError(err)) {
        const waitMs = attempt === 1 ? 2500 : 6000;
        const elapsed = Math.round((Date.now() - startedAt) / 1000);
        params.onStatus?.(
          `Model temporarily busy (retrying in ${Math.round(waitMs / 1000)}s)...`,
          elapsed
        );
        await sleepWithSignal(waitMs, params.signal);
        continue;
      }
      throw new Error(formatGeminiError(err));
    }
  }

  throw new Error(formatGeminiError(lastError));
}

export async function streamPlaybookSynthesis(params: {
  title: string;
  docs: Array<{
    videoTitle: string;
    videoUrl: string;
    slug: string;
    markdownDoc: string;
  }>;
  thinkingLevel?: AllowedThinkingLevel;
  signal?: AbortSignal;
  onStatus?: (message: string, elapsedSeconds: number) => void;
  onChunk: (text: string) => void;
}): Promise<string> {
  const ai = getGeminiClient();

  const docsDigest = params.docs
    .map(
      (doc, idx) =>
        `=== SUB-DOC ${idx + 1}: docs/papers/${String(idx + 1).padStart(2, '0')}-${doc.slug}.md (${doc.videoTitle} | ${doc.videoUrl}) ===\n${doc.markdownDoc.slice(0, 18000)}`
    )
    .join('\n\n');

  const prompt = `You are synthesizing a master \`docs/IMPLEMENTATION_PLAYBOOK.md\` across ${params.docs.length} individual unconsolidated research paper sub-documents below.

Create a comprehensive, actionable implementation playbook titled "# ${params.title} — Master Implementation Playbook" that explicitly references each respective sub-doc filename (\`docs/papers/XX-<slug>.md\`) and covers:
1. **Cross-Paper Synthesis Matrix**: How the papers/videos complement, reinforce, or contradict one another.
2. **Immediate Quick Wins (1–3 Days)**: High-impact techniques, prompts, code patterns, or tooling we can adopt immediately.
3. **Core Architecture & Code Upgrades**: Concrete system designs, algorithms, and mathematical methods to build into production.
4. **Benchmarks, Experiments & Verification Plan**: Specific ablation tests, metrics, and guardrails to run before shipping.
5. **Per-Paper Implementation Checklist**: A clean breakdown listing every respective sub-doc and the top 3 concrete ways to use and implement what was learned from it.

Sub-Documents to Synthesize:
${docsDigest}`;

  const maxAttempts = 3;
  const startedAt = Date.now();
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (params.signal?.aborted) {
      throw new Error('Synthesis cancelled.');
    }

    let firstOutputArrived = false;
    const heartbeat = setInterval(() => {
      if (firstOutputArrived || params.signal?.aborted) return;
      const elapsed = Math.round((Date.now() - startedAt) / 1000);
      params.onStatus?.(`Synthesizing cross-paper playbook (${elapsed}s)...`, elapsed);
    }, 3000);

    try {
      const stream = await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          abortSignal: params.signal,
          systemInstruction:
            'You are a principal systems architect synthesizing research sub-documents into a concrete, prioritized engineering implementation playbook.',
          thinkingConfig: {
            thinkingLevel: resolveThinkingLevel(params.thinkingLevel || 'HIGH'),
          },
        },
      });

      let fullText = '';
      for await (const chunk of stream) {
        if (params.signal?.aborted) {
          throw new Error('Synthesis cancelled.');
        }
        const piece = chunk.text;
        if (piece) {
          firstOutputArrived = true;
          fullText += piece;
          params.onChunk(piece);
        }
      }

      clearInterval(heartbeat);

      if (!fullText.trim()) {
        throw new Error('Playbook synthesis returned an empty response.');
      }

      return fullText;
    } catch (err) {
      clearInterval(heartbeat);
      lastError = err;
      if (params.signal?.aborted) {
        throw new Error('Synthesis cancelled.');
      }
      if (attempt < maxAttempts && isRetryableGeminiError(err)) {
        const waitMs = attempt === 1 ? 2500 : 6000;
        const elapsed = Math.round((Date.now() - startedAt) / 1000);
        params.onStatus?.(
          `Model temporarily busy (retrying in ${Math.round(waitMs / 1000)}s)...`,
          elapsed
        );
        await sleepWithSignal(waitMs, params.signal);
        continue;
      }
      throw new Error(formatGeminiError(err));
    }
  }

  throw new Error(formatGeminiError(lastError));
}
