import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({ errorInfo });
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={styles.container}>
          <div style={styles.terminal}>
            <div style={styles.header}>
              <span style={styles.dot} data-color="red" />
              <span style={styles.dot} data-color="yellow" />
              <span style={styles.dot} data-color="green" />
              <span style={styles.title}>AIOS - Error</span>
            </div>
            <div style={styles.body}>
              <pre style={styles.ascii}>
{`
  _____ ____  ____   ___  ____
 | ____|  _ \\|  _ \\ / _ \\|  _ \\
 |  _| | |_) | |_) | | | | |_) |
 | |___|  _ <|  _ <| |_| |  _ <
 |_____|_| \\_\\_| \\_\\\\___/|_| \\_\\
`}
              </pre>
              <p style={styles.message}>
                <span style={styles.errorLabel}>[ERROR]</span> Something went wrong
              </p>
              {this.state.error && (
                <p style={styles.errorText}>
                  {this.state.error.message}
                </p>
              )}
              <button
                onClick={this.handleReset}
                style={styles.button}
              >
                [Try Again]
              </button>
              <button
                onClick={() => window.location.reload()}
                style={styles.button}
              >
                [Reload Page]
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0d1117',
    padding: '20px',
  },
  terminal: {
    backgroundColor: '#161b22',
    border: '1px solid #30363d',
    borderRadius: '8px',
    maxWidth: '600px',
    width: '100%',
    fontFamily: "'JetBrains Mono', monospace",
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    borderBottom: '1px solid #30363d',
    backgroundColor: '#1c2128',
    borderRadius: '8px 8px 0 0',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#30363d',
  },
  title: {
    marginLeft: 'auto',
    color: '#6e7681',
    fontSize: '12px',
  },
  body: {
    padding: '24px',
    textAlign: 'center',
  },
  ascii: {
    color: '#f85149',
    fontSize: '12px',
    lineHeight: '1.2',
    marginBottom: '24px',
  },
  message: {
    color: '#c9d1d9',
    marginBottom: '12px',
    fontSize: '14px',
  },
  errorLabel: {
    color: '#f85149',
    fontWeight: 'bold',
  },
  errorText: {
    color: '#6e7681',
    fontSize: '12px',
    marginBottom: '24px',
    padding: '12px',
    backgroundColor: '#0d1117',
    borderRadius: '4px',
    border: '1px solid #30363d',
    textAlign: 'left',
    wordBreak: 'break-word',
  },
  button: {
    backgroundColor: 'transparent',
    border: '1px solid #30363d',
    color: '#58a6ff',
    padding: '8px 16px',
    margin: '4px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '12px',
    transition: 'all 0.15s ease',
  },
};

export default ErrorBoundary;
