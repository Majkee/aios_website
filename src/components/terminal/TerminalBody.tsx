import React, { useRef, useEffect } from 'react';
import { useTerminal } from '../../context/TerminalContext';
import TerminalOutput from './TerminalOutput';
import WelcomeScreen from '../welcome/WelcomeScreen';

const TerminalBody: React.FC = () => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const { state } = useTerminal();
  const { lines, showWelcome, isProcessing } = state;

  // Auto-scroll to bottom when new lines are added
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  // Focus input when clicking body
  const handleClick = () => {
    const input = document.querySelector('.terminal-input__text') as HTMLInputElement;
    input?.focus();
  };

  return (
    <div
      ref={bodyRef}
      className="terminal-body"
      onClick={handleClick}
      role="log"
      aria-live="polite"
      aria-label="Terminal output"
      tabIndex={-1}
    >
      {showWelcome && <WelcomeScreen />}

      {lines.map((line) => (
        <TerminalOutput key={line.id} line={line} />
      ))}

      {isProcessing && (
        <div className="terminal-processing">
          <span className="terminal-processing__spinner" aria-hidden="true" />
          <span>Thinking...</span>
        </div>
      )}
    </div>
  );
};

export default TerminalBody;
