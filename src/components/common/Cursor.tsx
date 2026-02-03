import React from 'react';

interface CursorProps {
  visible?: boolean;
  className?: string;
}

const Cursor: React.FC<CursorProps> = ({ visible = true, className = '' }) => {
  if (!visible) return null;

  return (
    <span
      className={`cursor ${className}`}
      style={{
        display: 'inline-block',
        width: '8px',
        height: '18px',
        backgroundColor: 'var(--terminal-cursor)',
        animation: 'blink 1s step-end infinite',
        verticalAlign: 'text-bottom',
        marginLeft: '1px',
      }}
      aria-hidden="true"
    />
  );
};

export default Cursor;
