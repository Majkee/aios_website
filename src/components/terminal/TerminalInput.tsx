import React, { useRef, useEffect, useCallback } from 'react';
import { useTerminal } from '../../context/TerminalContext';

const TerminalInput: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    state,
    setCurrentInput,
    executeCommand,
    navigateHistory,
    clearTerminal,
    setShowWelcome
  } = useTerminal();

  const { currentInput, isProcessing } = state;

  // Focus input on mount and when clicking terminal body
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;

    const trimmedInput = currentInput.trim();

    // Handle clear command specially
    if (['clear', 'cls', 'reset'].includes(trimmedInput.toLowerCase())) {
      clearTerminal();
      setCurrentInput('');
      return;
    }

    // Handle home command specially
    if (['home', 'welcome', 'start', 'back'].includes(trimmedInput.toLowerCase())) {
      clearTerminal();
      setShowWelcome(true);
      setCurrentInput('');
      return;
    }

    executeCommand(currentInput);
  }, [currentInput, isProcessing, executeCommand, clearTerminal, setCurrentInput, setShowWelcome]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      navigateHistory('up');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      navigateHistory('down');
    } else if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault();
      setCurrentInput('');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      clearTerminal();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      clearTerminal();
      setShowWelcome(true);
      setCurrentInput('');
    }
  }, [navigateHistory, setCurrentInput, clearTerminal, setShowWelcome]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentInput(e.target.value);
  }, [setCurrentInput]);

  return (
    <form
      className={`terminal-input ${isProcessing ? 'terminal-input--processing' : ''}`}
      onSubmit={handleSubmit}
    >
      <span className="terminal-input__prompt" aria-hidden="true">❯</span>
      <div className="terminal-input__field">
        <input
          ref={inputRef}
          type="text"
          className="terminal-input__text"
          value={currentInput}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isProcessing}
          placeholder={isProcessing ? 'Processing...' : 'Type a command or ask a question...'}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          aria-label="Terminal input"
        />
        <span className="terminal-input__cursor" aria-hidden="true" />
      </div>
    </form>
  );
};

export default TerminalInput;
