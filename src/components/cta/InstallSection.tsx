import React, { useState, useCallback } from 'react';

const InstallSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const installCommand = 'curl -sSL https://aios.dev/install | bash';

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [installCommand]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  }, []);

  return (
    <section className="install-section" aria-labelledby="install-heading">
      <div className="install-box">
        <h2 id="install-heading" className="install-box__title">
          Get Started with AIOS
        </h2>

        <div className="install-box__command">
          <code className="install-box__command-text">{installCommand}</code>
        </div>

        <div className="install-box__buttons">
          <button
            className="install-box__btn install-box__btn--primary"
            onClick={handleCopy}
            onKeyDown={(e) => handleKeyDown(e, handleCopy)}
            aria-label={copied ? 'Copied!' : 'Copy install command'}
          >
            {copied ? (
              <>
                <span aria-hidden="true">✓</span>
                Copied!
              </>
            ) : (
              <>
                <span aria-hidden="true">📋</span>
                Copy Command
              </>
            )}
          </button>

          <a
            href="https://github.com/Majkee/AI_Operating_System"
            target="_blank"
            rel="noopener noreferrer"
            className="install-box__btn install-box__btn--secondary"
          >
            <span aria-hidden="true">⭐</span>
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstallSection;
