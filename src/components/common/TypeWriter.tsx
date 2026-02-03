import React from 'react';
import { useTypingEffect } from '../../hooks/useTypingEffect';

interface TypeWriterProps {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const TypeWriter: React.FC<TypeWriterProps> = ({
  text,
  speed = 20,
  delay = 0,
  onComplete,
  className = '',
  as: Component = 'span',
}) => {
  const { displayedText, isTyping, skip } = useTypingEffect({
    text,
    speed,
    delay,
    onComplete,
  });

  const handleClick = () => {
    if (isTyping) {
      skip();
    }
  };

  return (
    <Component
      className={`typewriter ${className} ${isTyping ? 'typewriter--typing' : ''}`}
      onClick={handleClick}
      style={{ cursor: isTyping ? 'pointer' : 'default' }}
      title={isTyping ? 'Click to skip animation' : undefined}
    >
      {displayedText}
      {isTyping && <span className="typewriter__cursor">▋</span>}
    </Component>
  );
};

export default TypeWriter;
