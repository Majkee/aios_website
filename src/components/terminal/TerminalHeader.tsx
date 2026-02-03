import React from 'react';

interface TerminalHeaderProps {
  title?: string;
  onHomeClick?: () => void;
}

const TerminalHeader: React.FC<TerminalHeaderProps> = ({
  title = 'AIOS — Terminal',
  onHomeClick
}) => {
  return (
    <header className="terminal-header" role="banner">
      <div className="terminal-header__controls">
        <button
          className="terminal-header__dot terminal-header__dot--red"
          onClick={onHomeClick}
          title="Return to welcome screen"
          aria-label="Return to welcome screen"
        />
        <span className="terminal-header__dot terminal-header__dot--yellow" aria-hidden="true" />
        <span className="terminal-header__dot terminal-header__dot--green" aria-hidden="true" />
      </div>
      <button
        className="terminal-header__title"
        onClick={onHomeClick}
        title="Return to welcome screen (Esc)"
        aria-label="Return to welcome screen"
      >
        {title}
      </button>
      <div className="terminal-header__spacer" aria-hidden="true" />
    </header>
  );
};

export default TerminalHeader;
