import type { User } from 'firebase/auth';
import {
  Archive,
  FileOutput,
  ListVideo,
  LogIn,
  LogOut,
  ScanSearch,
  X,
} from 'lucide-react';
import type { SavedCollection, WorkspaceTab } from '../types';

interface SidebarProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  collections: SavedCollection[];
  analysesCount: number;
  activeCollectionId: string | null;
  onLoadCollection: (collection: SavedCollection) => void;
  hasActivePlaylist: boolean;
  user: User | null;
  authLoading: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeTab,
  onSelectTab,
  collections,
  analysesCount,
  activeCollectionId,
  onLoadCollection,
  hasActivePlaylist,
  user,
  authLoading,
  onSignIn,
  onSignOut,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navItems: Array<{
    id: WorkspaceTab;
    label: string;
    icon: typeof ListVideo;
    count?: number;
  }> = [
    { id: 'extractor', label: 'Playlist Extractor', icon: ListVideo },
    { id: 'analyzer', label: 'Video Analyzer', icon: ScanSearch, count: analysesCount },
    { id: 'export', label: 'Export Studio', icon: FileOutput },
    { id: 'vault', label: 'Saved Vault', icon: Archive, count: collections.length },
  ];

  const userInitial =
    user?.displayName?.trim().charAt(0).toUpperCase() ||
    user?.email?.trim().charAt(0).toUpperCase() ||
    'S';

  const content = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200">
      <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200">
        <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
          Stremiium Vault
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="lg:hidden rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Workspace navigation" className="px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const disabled = item.id === 'export' && !hasActivePlaylist && collections.length === 0;
          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : disabled
                    ? 'text-slate-400 cursor-not-allowed'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {typeof item.count === 'number' && (
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-2 flex-1 overflow-y-auto border-t border-slate-200 px-3 py-4">
        <div className="px-3 pb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Recent Collections</span>
          <span className="text-xs font-mono tabular-nums text-slate-400">
            {collections.length}
          </span>
        </div>

        {collections.length === 0 ? (
          <p className="px-3 py-2 text-xs text-slate-500 leading-relaxed">
            No saved collections yet. Extract a playlist and save it for NotebookLM, Qwen, or AI video docs.
          </p>
        ) : (
          <ul className="space-y-0.5">
            {collections.slice(0, 12).map((col) => {
              const isSelected = activeCollectionId === col.id && activeTab === 'extractor';
              const totalVideos = col.playlist.videoCount || col.playlist.videos.length;
              return (
                <li key={col.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onLoadCollection(col);
                      onCloseMobile();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-blue-50 text-blue-900'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="text-sm font-medium truncate">{col.name}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 truncate">
                      <span className="truncate">{col.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums shrink-0">
                        {totalVideos.toLocaleString()} videos
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="border-t border-slate-200 p-3">
        {authLoading ? (
          <div className="h-10 rounded-lg bg-slate-100 animate-pulse" />
        ) : user ? (
          <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2.5 min-w-0">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'User avatar'}
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 rounded-full object-cover shrink-0 border border-slate-200"
                />
              ) : (
                <div className="h-7 w-7 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                  {userInitial}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 truncate">
                  {user.displayName || 'Stremiium Member'}
                </div>
                <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void onSignOut()}
              aria-label="Sign out"
              title="Sign out"
              className="rounded-md p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <LogIn className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <span>Sign in with Google</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">{content}</div>
        </div>
      )}
    </>
  );
}
