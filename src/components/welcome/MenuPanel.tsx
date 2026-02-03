import React, { useCallback } from 'react';
import { PageId } from '../../types/pages';
import { menuItems } from '../../data/pages';

interface MenuPanelProps {
  onNavigate: (pageId: PageId) => void;
}

const MenuPanel: React.FC<MenuPanelProps> = ({ onNavigate }) => {
  const handleClick = useCallback((pageId: PageId) => {
    onNavigate(pageId);
  }, [onNavigate]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, pageId: PageId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onNavigate(pageId);
    }
  }, [onNavigate]);

  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__header-icon">📚</span>
        <span>What is AIOS?</span>
      </div>
      <div className="panel__body">
        <nav className="menu" role="navigation" aria-label="Main menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="menu__item"
              onClick={() => handleClick(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
              aria-label={item.label}
            >
              <span className="menu__item-icon" aria-hidden="true">{item.icon}</span>
              <span className="menu__item-label">{item.label}</span>
              {item.shortcut && (
                <kbd className="menu__item-shortcut">{item.shortcut}</kbd>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MenuPanel;
