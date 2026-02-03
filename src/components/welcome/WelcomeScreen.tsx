import React, { useState, useCallback, useEffect } from 'react';
import { PageId } from '../../types/pages';
import { menuItems } from '../../data/pages';
import ASCIILogo from './ASCIILogo';
import ShortcutsPanel from './ShortcutsPanel';
import MenuPanel from './MenuPanel';
import PageView from './PageView';
import WidgetsPanel from './WidgetsPanel';
import CommandMenu from './CommandMenu';
import { InstallSection } from '../cta';
import '../../styles/welcome.css';

const WelcomeScreen: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  // Handle navigation with browser history
  const handleNavigate = useCallback((pageId: PageId) => {
    setCurrentPage(pageId);
    // Push state to browser history for back button support
    window.history.pushState({ page: pageId }, '', `#${pageId}`);
  }, []);

  const handleBack = useCallback(() => {
    // Use browser history to go back
    window.history.back();
  }, []);

  // Listen for browser back/forward button (popstate event)
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.page) {
        setCurrentPage(event.state.page);
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);

    // Check initial hash on mount
    const hash = window.location.hash.slice(1) as PageId;
    if (hash && menuItems.some(item => item.id === hash)) {
      setCurrentPage(hash);
      window.history.replaceState({ page: hash }, '', `#${hash}`);
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handle number key shortcuts for menu navigation
  useEffect(() => {
    if (currentPage !== 'home') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in input
      const activeElement = document.activeElement;
      if (activeElement?.tagName === 'INPUT' || activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      const num = parseInt(e.key);
      if (num >= 1 && num <= menuItems.length) {
        const item = menuItems[num - 1];
        if (item) {
          handleNavigate(item.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, handleNavigate]);

  // Show page view if not on home
  if (currentPage !== 'home') {
    return <PageView pageId={currentPage} onBack={handleBack} />;
  }

  return (
    <div className="welcome" role="region" aria-label="Welcome to AIOS">
      <div className="welcome__left">
        <ASCIILogo />
        <WidgetsPanel />
        <ShortcutsPanel />
      </div>

      <div className="welcome__right">
        <MenuPanel onNavigate={handleNavigate} />
      </div>

      <InstallSection />

      <div style={{ gridColumn: '1 / -1' }}>
        <CommandMenu />
      </div>
    </div>
  );
};

export default WelcomeScreen;
