export interface VideoItem {
  videoId: string;
  title: string;
  channel: string;
  channelUrl?: string;
  duration: string;
  durationSeconds: number;
  url: string;
  thumbnail: string;
  index: number;
  publishedAt?: string;
}

export interface PlaylistMetadata {
  playlistId: string;
  sourceType: 'playlist' | 'batch' | 'video';
  title: string;
  channel: string;
  channelUrl?: string;
  description?: string;
  playlistUrl: string;
  videoCount: number;
  expectedVideoCount?: number;
  totalDurationSeconds: number;
  totalDurationFormatted: string;
  extractedAt: string;
  extractionMethod: 'ytInitialData' | 'rss' | 'oembed';
  warnings?: string[];
  videos: VideoItem[];
}

export interface ExtractProgressEvent {
  type: 'progress' | 'complete' | 'error';
  loadedCount?: number;
  expectedCount?: number;
  page?: number;
  message?: string;
  data?: PlaylistMetadata;
  error?: string;
}

export interface SavedCollection {
  id: string;
  name: string;
  category: string;
  notes: string;
  playlist: PlaylistMetadata;
  selectedVideoIds: string[];
  createdAt: string;
  updatedAt: string;
}

export type WorkspaceTab = 'extractor' | 'analyzer' | 'vault' | 'export';

export type ExportTarget = 'notebooklm' | 'qwen';

export type QwenFormat = 'markdown' | 'json' | 'csv';

export type VideoAnalysisMode =
  | 'paper_docs'
  | 'technical_breakdown'
  | 'web3_audit'
  | 'custom';

export type VideoThinkingLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'XHIGH';

export interface VideoAnalysisRecord {
  id: string;
  collectionId: string;
  videoId: string;
  videoUrl: string;
  videoTitle: string;
  videoChannel: string;
  videoDuration: string;
  analysisMode: VideoAnalysisMode;
  thinkingLevel: VideoThinkingLevel;
  prompt: string;
  markdownDoc: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResearchPlaybookRecord {
  id: string;
  title: string;
  collectionId: string;
  analysisIds: string[];
  markdownDoc: string;
  createdAt: string;
  updatedAt: string;
}
