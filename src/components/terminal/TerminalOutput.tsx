import React from 'react';
import { TerminalLine } from '../../types/terminal';

interface TerminalOutputProps {
  line: TerminalLine;
}

const TerminalOutput: React.FC<TerminalOutputProps> = ({ line }) => {
  if (line.type === 'input') {
    return (
      <div className="terminal-output terminal-output--input">
        <span className="terminal-output__prompt" aria-hidden="true">❯</span>
        <span className="terminal-output__command">{line.content}</span>
      </div>
    );
  }

  const typeClass = line.type === 'error'
    ? 'terminal-output--error'
    : line.type === 'system'
    ? 'terminal-output--system'
    : '';

  return (
    <div className={`terminal-output ${typeClass}`}>
      <pre className="terminal-output__content">{line.content}</pre>
    </div>
  );
};

export default TerminalOutput;
