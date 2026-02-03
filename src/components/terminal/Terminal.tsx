import { useEffect, useCallback } from 'react';
import { useTerminal } from '../../context/TerminalContext';
import TerminalHeader from './TerminalHeader';
import TerminalBody from './TerminalBody';
import TerminalInput from './TerminalInput';
import '../../styles/terminal.css';

const Terminal: React.FC = () => {
  const { clearTerminal, setShowWelcome } = useTerminal();

  const handleHomeClick = useCallback(() => {
    clearTerminal();
    setShowWelcome(true);
  }, [clearTerminal, setShowWelcome]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Focus terminal input on any key press if not focused on input
      const activeElement = document.activeElement;
      const isInputFocused = activeElement?.classList.contains('terminal-input__text');

      if (!isInputFocused && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const input = document.querySelector('.terminal-input__text') as HTMLInputElement;
        input?.focus();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <main className="terminal" role="application" aria-label="AIOS Terminal">
      <TerminalHeader onHomeClick={handleHomeClick} />
      <TerminalBody />
      <TerminalInput />
    </main>
  );
};

export default Terminal;
