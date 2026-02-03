import React from 'react';
import ErrorBoundary from './components/common/ErrorBoundary';
import { TerminalProvider } from './context/TerminalContext';
import { Terminal } from './components/terminal';
import './styles/animations.css';
import './styles/markdown.css';
import './styles/mobile.css';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <TerminalProvider>
        <Terminal />
      </TerminalProvider>
    </ErrorBoundary>
  );
};

export default App;
