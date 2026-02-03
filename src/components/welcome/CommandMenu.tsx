import React, { useCallback } from 'react';
import { useTerminal } from '../../context/TerminalContext';
import { exampleCommands } from '../../data/examples';

const CommandMenu: React.FC = () => {
  const { setCurrentInput, executeCommand, setShowWelcome } = useTerminal();

  const handleCommandClick = useCallback((command: string) => {
    setCurrentInput(command);
    setShowWelcome(false);
    executeCommand(command);
  }, [setCurrentInput, executeCommand, setShowWelcome]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, command: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCommandClick(command);
    }
  }, [handleCommandClick]);

  return (
    <div className="command-menu" role="menu" aria-label="Quick commands">
      <span style={{ color: 'var(--text-dim)', fontSize: 'var(--font-size-sm)', marginRight: '8px' }}>
        Try:
      </span>
      {exampleCommands.slice(0, 6).map((cmd) => (
        <button
          key={cmd.command}
          className="command-menu__item"
          onClick={() => handleCommandClick(cmd.command)}
          onKeyDown={(e) => handleKeyDown(e, cmd.command)}
          role="menuitem"
          title={cmd.description}
        >
          <span className="command-menu__key">❯</span>
          <span>{cmd.command}</span>
        </button>
      ))}
    </div>
  );
};

export default CommandMenu;
