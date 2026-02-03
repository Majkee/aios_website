import React, { useEffect, useCallback } from 'react';
import { PageId } from '../../types/pages';
import { getPageContent } from '../../data/pages';
import { useGitHubVersion, useGitHubReadme } from '../../hooks';

interface PageViewProps {
  pageId: PageId;
  onBack: () => void;
}

const PageView: React.FC<PageViewProps> = ({ pageId, onBack }) => {
  const { version } = useGitHubVersion();
  const { content: readmeContent, isLoading: readmeLoading, error: readmeError } = useGitHubReadme();

  // Get page content - special handling for readme
  const getContent = () => {
    if (pageId === 'readme') {
      if (readmeLoading) {
        return `
          <div class="md-loading">
            <div class="md-loading-spinner"></div>
            <p>Loading README from GitHub...</p>
          </div>
        `;
      }
      if (readmeError || !readmeContent) {
        // Fall back to static content
        return getPageContent(pageId, version);
      }
      return `
        <div class="md-readme-header">
          <h1 class="md-title">📄 README</h1>
          <p class="md-version">Fetched from <a href="https://github.com/Majkee/AI_Operating_System" target="_blank" class="md-link">GitHub Repository</a></p>
        </div>
        <div class="md-github-content">
          ${readmeContent}
        </div>
      `;
    }
    return getPageContent(pageId, version);
  };

  const content = getContent();

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        // Don't trigger if typing in input
        const activeElement = document.activeElement;
        if (activeElement?.tagName === 'INPUT' || activeElement?.tagName === 'TEXTAREA') {
          return;
        }
        e.preventDefault();
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  const handleBackClick = useCallback(() => {
    onBack();
  }, [onBack]);

  return (
    <div className="page-view">
      <div className="page-view__header">
        <button
          className="page-view__back-btn"
          onClick={handleBackClick}
          aria-label="Back to menu"
        >
          ← Back to Menu
        </button>
        <span className="page-view__hint">Press Esc to return</span>
      </div>
      <div className="page-view__content">
        <div className="markdown" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
};

export default PageView;
