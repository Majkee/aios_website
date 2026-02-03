import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTypingEffectOptions {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}

interface UseTypingEffectReturn {
  displayedText: string;
  isTyping: boolean;
  isComplete: boolean;
  skip: () => void;
}

export function useTypingEffect({
  text,
  speed = 20,
  delay = 0,
  onComplete,
}: UseTypingEffectOptions): UseTypingEffectReturn {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);
  const timeoutRef = useRef<number | null>(null);
  const skipRef = useRef(false);

  // Check for reduced motion preference
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  const cleanup = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const skip = useCallback(() => {
    skipRef.current = true;
    cleanup();
    setDisplayedText(text);
    setIsTyping(false);
    setIsComplete(true);
    onComplete?.();
  }, [text, cleanup, onComplete]);

  useEffect(() => {
    // Reset state when text changes
    indexRef.current = 0;
    skipRef.current = false;
    setDisplayedText('');
    setIsComplete(false);

    // If reduced motion is preferred, show text immediately
    if (prefersReducedMotion.current) {
      setDisplayedText(text);
      setIsComplete(true);
      onComplete?.();
      return;
    }

    const startTyping = () => {
      setIsTyping(true);

      const typeNextChar = () => {
        if (skipRef.current) return;

        if (indexRef.current < text.length) {
          const currentChar = text[indexRef.current];
          setDisplayedText(text.substring(0, indexRef.current + 1));
          indexRef.current += 1;

          // Add slight pause after punctuation
          let nextDelay = speed;
          if (['.', '!', '?'].includes(currentChar)) {
            nextDelay = speed * 8;
          } else if ([',', ';', ':'].includes(currentChar)) {
            nextDelay = speed * 3;
          } else if (currentChar === '\n') {
            nextDelay = speed * 2;
          }

          timeoutRef.current = window.setTimeout(typeNextChar, nextDelay);
        } else {
          setIsTyping(false);
          setIsComplete(true);
          onComplete?.();
        }
      };

      typeNextChar();
    };

    if (delay > 0) {
      timeoutRef.current = window.setTimeout(startTyping, delay);
    } else {
      startTyping();
    }

    return cleanup;
  }, [text, speed, delay, onComplete, cleanup]);

  return {
    displayedText,
    isTyping,
    isComplete,
    skip,
  };
}

export default useTypingEffect;
