export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system' | 'welcome';
  content: string;
  timestamp: number;
  isTyping?: boolean;
}

export interface TerminalState {
  lines: TerminalLine[];
  currentInput: string;
  isProcessing: boolean;
  commandHistory: string[];
  historyIndex: number;
  showWelcome: boolean;
}

export interface TerminalContextType {
  state: TerminalState;
  addLine: (line: Omit<TerminalLine, 'id' | 'timestamp'>) => void;
  setCurrentInput: (input: string) => void;
  executeCommand: (command: string) => void;
  clearTerminal: () => void;
  navigateHistory: (direction: 'up' | 'down') => void;
  setShowWelcome: (show: boolean) => void;
}

export interface CursorPosition {
  x: number;
  y: number;
}
