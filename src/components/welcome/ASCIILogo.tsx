import React from 'react';
import { useGitHubVersion } from '../../hooks';

const ASCIILogo: React.FC = () => {
  const { version, isLoading } = useGitHubVersion();

  const logo = `
     █████╗ ██╗ ██████╗ ███████╗
    ██╔══██╗██║██╔═══██╗██╔════╝
    ███████║██║██║   ██║███████╗
    ██╔══██║██║██║   ██║╚════██║
    ██║  ██║██║╚██████╔╝███████║
    ╚═╝  ╚═╝╚═╝ ╚═════╝ ╚══════╝
  `;

  return (
    <div className="ascii-logo-container">
      <pre className="ascii-logo" aria-label="AIOS Logo">
        {logo}
      </pre>
      <p className="ascii-logo__tagline">
        AI-powered Operating System Interface
      </p>
      <div className="quick-stats">
        <span className="quick-stat">
          <span className="quick-stat__value">
            {isLoading ? '...' : version}
          </span>
        </span>
        <span className="quick-stat">
          <span>•</span>
          <span className="quick-stat__value">Open Source</span>
        </span>
        <span className="quick-stat">
          <span>•</span>
          <span className="quick-stat__value">MIT License</span>
        </span>
      </div>
    </div>
  );
};

export default ASCIILogo;
