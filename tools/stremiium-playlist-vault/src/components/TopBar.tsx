import { BookmarkPlus, ChevronRight, Menu } from 'lucide-react';
import type { WorkspaceTab } from '../types';

interface TopBarProps {
  activeTab: WorkspaceTab;
  activeTitle?: string;
  hasPlaylist: boolean;
  isSavedCollection: boolean;
  onOpenMobileMenu: () => void;
  onOpenSaveModal: () => void;
  onGoToExtractor: () => void;
}

const TAB_TITLES: Record<WorkspaceTab, string> = {
  extractor: 'Playlist Extractor',
  analyzer: 'Video Analyzer',
  export: 'Export Studio',
  vault: 'Saved Vault',
};

export function TopBar({
  activeTab,
  activeTitle,
  hasPlaylist,
  isSavedCollection,
  onOpenMobileMenu,
  onOpenSaveModal,
  onGoToExtractor,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
          <span className="text-slate-500 whitespace-nowrap shrink-0">Stremiium</span>
          <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="font-medium text-slate-900 whitespace-nowrap shrink-0">
            {TAB_TITLES[activeTab]}
          </span>
          {activeTitle && activeTab !== 'vault' && (
            <>
              <ChevronRight className="h-4 w-4 text-slate-400 shrink-0 hidden sm:block" aria-hidden="true" />
              <span className="text-slate-600 truncate max-w-[220px] md:max-w-[360px] hidden sm:block">
                {activeTitle}
              </span>
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {hasPlaylist ? (
          <button
            type="button"
            onClick={onOpenSaveModal}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <BookmarkPlus className="h-4 w-4 shrink-0" />
            <span>{isSavedCollection ? 'Update Vault Entry' : 'Save to Vault'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToExtractor}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>New Extraction</span>
          </button>
        )}
      </div>
    </header>
  );
}
