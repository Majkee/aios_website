import { useState, useCallback } from 'react';

interface UseCommandHistoryReturn {
  history: string[];
  historyIndex: number;
  addToHistory: (command: string) => void;
  navigateHistory: (direction: 'up' | 'down') => string | null;
  resetHistoryIndex: () => void;
}

export function useCommandHistory(maxSize: number = 100): UseCommandHistoryReturn {
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const addToHistory = useCallback((command: string) => {
    const trimmed = command.trim();
    if (!trimmed) return;

    setHistory((prev) => {
      // Don't add duplicates at the end
      if (prev[prev.length - 1] === trimmed) {
        return prev;
      }

      const newHistory = [...prev, trimmed];
      // Limit history size
      if (newHistory.length > maxSize) {
        return newHistory.slice(-maxSize);
      }
      return newHistory;
    });

    setHistoryIndex(-1);
  }, [maxSize]);

  const navigateHistory = useCallback((direction: 'up' | 'down'): string | null => {
    if (history.length === 0) return null;

    let newIndex: number;

    if (direction === 'up') {
      if (historyIndex === -1) {
        newIndex = history.length - 1;
      } else {
        newIndex = Math.max(0, historyIndex - 1);
      }
    } else {
      if (historyIndex === -1) {
        return null;
      }
      newIndex = historyIndex + 1;
      if (newIndex >= history.length) {
        setHistoryIndex(-1);
        return '';
      }
    }

    setHistoryIndex(newIndex);
    return history[newIndex] ?? null;
  }, [history, historyIndex]);

  const resetHistoryIndex = useCallback(() => {
    setHistoryIndex(-1);
  }, []);

  return {
    history,
    historyIndex,
    addToHistory,
    navigateHistory,
    resetHistoryIndex,
  };
}

export default useCommandHistory;
