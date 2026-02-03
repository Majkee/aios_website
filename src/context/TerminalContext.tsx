import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  ReactNode,
  useMemo,
} from 'react';
import { TerminalState, TerminalLine, TerminalContextType } from '../types/terminal';
import { processCommand } from '../services/commandProcessor';

type TerminalAction =
  | { type: 'ADD_LINE'; payload: TerminalLine }
  | { type: 'SET_INPUT'; payload: string }
  | { type: 'SET_PROCESSING'; payload: boolean }
  | { type: 'ADD_TO_HISTORY'; payload: string }
  | { type: 'SET_HISTORY_INDEX'; payload: number }
  | { type: 'CLEAR_TERMINAL' }
  | { type: 'SET_SHOW_WELCOME'; payload: boolean }
  | { type: 'UPDATE_LINE'; payload: { id: string; updates: Partial<TerminalLine> } };

const initialState: TerminalState = {
  lines: [],
  currentInput: '',
  isProcessing: false,
  commandHistory: [],
  historyIndex: -1,
  showWelcome: true,
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function terminalReducer(state: TerminalState, action: TerminalAction): TerminalState {
  switch (action.type) {
    case 'ADD_LINE':
      return {
        ...state,
        lines: [...state.lines, action.payload],
      };

    case 'SET_INPUT':
      return {
        ...state,
        currentInput: action.payload,
      };

    case 'SET_PROCESSING':
      return {
        ...state,
        isProcessing: action.payload,
      };

    case 'ADD_TO_HISTORY':
      if (!action.payload.trim()) return state;
      const newHistory = [...state.commandHistory];
      if (newHistory[newHistory.length - 1] !== action.payload) {
        newHistory.push(action.payload);
      }
      return {
        ...state,
        commandHistory: newHistory,
        historyIndex: -1,
      };

    case 'SET_HISTORY_INDEX':
      return {
        ...state,
        historyIndex: action.payload,
      };

    case 'CLEAR_TERMINAL':
      return {
        ...state,
        lines: [],
        showWelcome: false,
      };

    case 'SET_SHOW_WELCOME':
      return {
        ...state,
        showWelcome: action.payload,
      };

    case 'UPDATE_LINE':
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.id === action.payload.id
            ? { ...line, ...action.payload.updates }
            : line
        ),
      };

    default:
      return state;
  }
}

const TerminalContext = createContext<TerminalContextType | null>(null);

interface TerminalProviderProps {
  children: ReactNode;
}

export function TerminalProvider({ children }: TerminalProviderProps): JSX.Element {
  const [state, dispatch] = useReducer(terminalReducer, initialState);

  const addLine = useCallback(
    (line: Omit<TerminalLine, 'id' | 'timestamp'>) => {
      const newLine: TerminalLine = {
        ...line,
        id: generateId(),
        timestamp: Date.now(),
      };
      dispatch({ type: 'ADD_LINE', payload: newLine });
    },
    []
  );

  const setCurrentInput = useCallback((input: string) => {
    dispatch({ type: 'SET_INPUT', payload: input });
  }, []);

  const executeCommand = useCallback(
    async (command: string) => {
      const trimmedCommand = command.trim();
      if (!trimmedCommand) return;

      // Hide welcome screen on first command
      if (state.showWelcome) {
        dispatch({ type: 'SET_SHOW_WELCOME', payload: false });
      }

      // Add command to history
      dispatch({ type: 'ADD_TO_HISTORY', payload: trimmedCommand });

      // Add input line
      addLine({
        type: 'input',
        content: trimmedCommand,
      });

      // Clear input
      dispatch({ type: 'SET_INPUT', payload: '' });

      // Set processing state
      dispatch({ type: 'SET_PROCESSING', payload: true });

      // Process command
      try {
        const result = processCommand(trimmedCommand);

        // Add output with slight delay for realism
        setTimeout(() => {
          addLine({
            type: result.isError ? 'error' : 'output',
            content: result.output,
            isTyping: result.isTyped,
          });
          dispatch({ type: 'SET_PROCESSING', payload: false });
        }, 100);
      } catch (error) {
        addLine({
          type: 'error',
          content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        });
        dispatch({ type: 'SET_PROCESSING', payload: false });
      }
    },
    [addLine, state.showWelcome]
  );

  const clearTerminal = useCallback(() => {
    dispatch({ type: 'CLEAR_TERMINAL' });
  }, []);

  const navigateHistory = useCallback(
    (direction: 'up' | 'down') => {
      const { commandHistory, historyIndex } = state;
      if (commandHistory.length === 0) return;

      let newIndex: number;
      if (direction === 'up') {
        newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
      } else {
        newIndex =
          historyIndex === -1
            ? -1
            : historyIndex >= commandHistory.length - 1
            ? -1
            : historyIndex + 1;
      }

      dispatch({ type: 'SET_HISTORY_INDEX', payload: newIndex });

      if (newIndex === -1) {
        dispatch({ type: 'SET_INPUT', payload: '' });
      } else {
        dispatch({ type: 'SET_INPUT', payload: commandHistory[newIndex] });
      }
    },
    [state]
  );

  const setShowWelcome = useCallback((show: boolean) => {
    dispatch({ type: 'SET_SHOW_WELCOME', payload: show });
  }, []);

  const contextValue = useMemo<TerminalContextType>(
    () => ({
      state,
      addLine,
      setCurrentInput,
      executeCommand,
      clearTerminal,
      navigateHistory,
      setShowWelcome,
    }),
    [state, addLine, setCurrentInput, executeCommand, clearTerminal, navigateHistory, setShowWelcome]
  );

  return (
    <TerminalContext.Provider value={contextValue}>
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal(): TerminalContextType {
  const context = useContext(TerminalContext);
  if (!context) {
    throw new Error('useTerminal must be used within a TerminalProvider');
  }
  return context;
}

export default TerminalContext;
