import React from 'react';

interface Shortcut {
  key: string;
  description: string;
}

const shortcuts: Shortcut[] = [
  { key: '↑ / ↓', description: 'Navigate history' },
  { key: 'Esc', description: 'Return home' },
  { key: 'Ctrl+L', description: 'Clear screen' },
  { key: 'Ctrl+C', description: 'Cancel input' },
  { key: 'Tab', description: 'Autocomplete' },
  { key: 'Enter', description: 'Execute command' },
];

const ShortcutsPanel: React.FC = () => {
  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__header-icon">⌨️</span>
        <span>Keyboard Shortcuts</span>
      </div>
      <div className="panel__body">
        <div className="shortcuts">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.key} className="shortcut">
              <kbd className="shortcut__key">{shortcut.key}</kbd>
              <span className="shortcut__description">{shortcut.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortcutsPanel;
