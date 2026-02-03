import { MenuItem, PageId } from '../types/pages';

export const menuItems: MenuItem[] = [
  { id: 'about', label: 'About', icon: '📖', shortcut: '1' },
  { id: 'install', label: 'How to install?', icon: '💿', shortcut: '2' },
  { id: 'usage', label: 'How to use AIOS?', icon: '🚀', shortcut: '3' },
  { id: 'changelog', label: 'Latest Changes', icon: '📋', shortcut: '4' },
  { id: 'readme', label: 'Readme', icon: '📄', shortcut: '5' },
  { id: 'report-bug', label: 'Report a bug', icon: '🐛', shortcut: '6' },
  { id: 'contribute', label: 'Become a Contributor', icon: '🤝', shortcut: '7' },
];

export const getPageContent = (pageId: PageId, version: string): string => {
  const pages: Record<PageId, string> = {
    home: '',

    about: `
<h1 class="md-title">📖 About AIOS</h1>
<p class="md-version">Version: <span class="md-highlight">${version}</span></p>

<p class="md-lead">
AIOS transforms how you interact with your computer by providing a <span class="md-highlight">natural language interface</span> powered by advanced AI.
</p>

<h2 class="md-heading">🎯 Vision</h2>
<div class="md-card">
<p>We believe computing should be <span class="md-emphasis">accessible to everyone</span>.</p>
<p>AIOS bridges the gap between human intent and computer action, making powerful system operations available through natural conversation.</p>
</div>

<h2 class="md-heading">✨ Key Features</h2>
<ul class="md-list">
  <li><span class="md-icon">🗣️</span> <strong>Natural Language Interface</strong> — Talk to your computer naturally</li>
  <li><span class="md-icon">📁</span> <strong>Smart File Operations</strong> — Find, organize, and analyze files</li>
  <li><span class="md-icon">📊</span> <strong>System Monitoring</strong> — Real-time performance insights</li>
  <li><span class="md-icon">⚡</span> <strong>Automation Recipes</strong> — Complex workflows made simple</li>
  <li><span class="md-icon">🔧</span> <strong>Extensible Skills</strong> — Customize and extend capabilities</li>
  <li><span class="md-icon">🔒</span> <strong>Privacy First</strong> — Your data stays on your machine</li>
</ul>

<h2 class="md-heading">🔗 Links</h2>
<div class="md-links">
  <a href="https://aios.dev" target="_blank" class="md-link">🌐 Website</a>
  <a href="https://github.com/Majkee/AI_Operating_System" target="_blank" class="md-link">⭐ GitHub</a>
</div>

<p class="md-license">Released under the <span class="md-highlight">MIT License</span></p>
`,

    install: `
<h1 class="md-title">💿 How to Install AIOS</h1>

<h2 class="md-heading">⚡ Quick Install <span class="md-badge">Recommended</span></h2>
<p>Run this command in your terminal:</p>
<div class="md-code-block">
  <code>curl -sSL https://aios.dev/install | bash</code>
  <button class="md-copy-btn" onclick="navigator.clipboard.writeText('curl -sSL https://aios.dev/install | bash')">📋 Copy</button>
</div>

<h2 class="md-heading">🔧 Manual Installation</h2>
<div class="md-steps">
  <div class="md-step">
    <span class="md-step-num">1</span>
    <div class="md-step-content">
      <strong>Clone the repository</strong>
      <div class="md-code">git clone https://github.com/Majkee/AI_Operating_System.git</div>
      <div class="md-code">cd AI_Operating_System</div>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">2</span>
    <div class="md-step-content">
      <strong>Install dependencies</strong>
      <div class="md-code">npm install</div>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">3</span>
    <div class="md-step-content">
      <strong>Build the project</strong>
      <div class="md-code">npm run build</div>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">4</span>
    <div class="md-step-content">
      <strong>Link globally</strong> <span class="md-badge md-badge--dim">Optional</span>
      <div class="md-code">npm link</div>
    </div>
  </div>
</div>

<h2 class="md-heading">📋 System Requirements</h2>
<div class="md-requirements">
  <div class="md-req"><span class="md-req-icon">✅</span> Node.js 18.0 or higher</div>
  <div class="md-req"><span class="md-req-icon">✅</span> npm 9.0 or higher</div>
  <div class="md-req"><span class="md-req-icon">✅</span> macOS, Linux, or Windows (WSL)</div>
  <div class="md-req"><span class="md-req-icon">✅</span> 512MB RAM minimum</div>
  <div class="md-req"><span class="md-req-icon">✅</span> Internet connection for AI features</div>
</div>

<h2 class="md-heading">✔️ Verify Installation</h2>
<p>Run the following command to verify:</p>
<div class="md-code">aios --version</div>
<p>Expected output: <span class="md-highlight">AIOS ${version}</span></p>
`,

    usage: `
<h1 class="md-title">🚀 How to Use AIOS</h1>

<h2 class="md-heading">🏁 Getting Started</h2>
<p>Simply type what you want to do in <span class="md-highlight">natural language</span>:</p>
<div class="md-examples">
  <div class="md-example"><span class="md-prompt">❯</span> show my recent downloads</div>
  <div class="md-example"><span class="md-prompt">❯</span> find large files on my disk</div>
  <div class="md-example"><span class="md-prompt">❯</span> what's using the most memory?</div>
</div>

<h2 class="md-heading">📝 Basic Commands</h2>
<table class="md-table">
  <thead>
    <tr><th>Command</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr><td><code>help</code></td><td>Show available commands</td></tr>
    <tr><td><code>skills</code></td><td>List AI capabilities</td></tr>
    <tr><td><code>tools</code></td><td>Show available tools</td></tr>
    <tr><td><code>recipes</code></td><td>View automation workflows</td></tr>
    <tr><td><code>clear</code></td><td>Clear the terminal</td></tr>
    <tr><td><code>home</code></td><td>Return to welcome screen</td></tr>
  </tbody>
</table>

<h2 class="md-heading">💬 Natural Language Examples</h2>

<h3 class="md-subheading">📁 File Operations</h3>
<ul class="md-list md-list--compact">
  <li>"show files in my downloads folder"</li>
  <li>"find all PDFs modified this week"</li>
  <li>"organize my desktop by file type"</li>
</ul>

<h3 class="md-subheading">📊 System Monitoring</h3>
<ul class="md-list md-list--compact">
  <li>"what's using my CPU?"</li>
  <li>"show disk space usage"</li>
  <li>"list running processes"</li>
</ul>

<h3 class="md-subheading">⚡ Automation</h3>
<ul class="md-list md-list--compact">
  <li>"run my morning routine"</li>
  <li>"backup my documents"</li>
  <li>"clean up temporary files"</li>
</ul>

<h2 class="md-heading">⌨️ Keyboard Shortcuts</h2>
<div class="md-shortcuts">
  <div class="md-shortcut"><kbd>↑</kbd> <kbd>↓</kbd> <span>Navigate history</span></div>
  <div class="md-shortcut"><kbd>Tab</kbd> <span>Autocomplete</span></div>
  <div class="md-shortcut"><kbd>Ctrl+L</kbd> <span>Clear screen</span></div>
  <div class="md-shortcut"><kbd>Ctrl+C</kbd> <span>Cancel input</span></div>
  <div class="md-shortcut"><kbd>Esc</kbd> <span>Return home</span></div>
</div>
`,

    changelog: `
<h1 class="md-title">📋 Latest Changes</h1>
<p class="md-version">Current Version: <span class="md-highlight">${version}</span></p>

<h2 class="md-heading">🚧 Unreleased</h2>
<div class="md-changelog-section">
  <h3 class="md-changelog-type md-changelog-type--added">Added</h3>
  <ul class="md-list">
    <li>Initial AIOS terminal interface</li>
    <li>Natural language command processing</li>
    <li>System monitoring widgets (CPU, Memory, Disk)</li>
    <li>Interactive welcome screen</li>
    <li>Command history navigation</li>
    <li>Keyboard shortcuts support</li>
  </ul>
</div>

<h2 class="md-heading">🔮 Coming Soon</h2>
<ul class="md-list md-list--dim">
  <li>Real AI integration</li>
  <li>File system operations</li>
  <li>Custom skills support</li>
  <li>Recipe automation</li>
  <li>Plugin system</li>
</ul>

<h2 class="md-heading">🗺️ Roadmap</h2>
<div class="md-roadmap">
  <div class="md-roadmap-item">
    <span class="md-roadmap-version">v0.2.0</span>
    <span class="md-roadmap-title">Core Features</span>
    <ul class="md-list md-list--compact">
      <li>☐ Connect to AI backend</li>
      <li>☐ Real file operations</li>
      <li>☐ Process management</li>
      <li>☐ System notifications</li>
    </ul>
  </div>
  <div class="md-roadmap-item">
    <span class="md-roadmap-version">v0.3.0</span>
    <span class="md-roadmap-title">Automation</span>
    <ul class="md-list md-list--compact">
      <li>☐ Recipe system</li>
      <li>☐ Scheduled tasks</li>
      <li>☐ Workflow builder</li>
    </ul>
  </div>
  <div class="md-roadmap-item">
    <span class="md-roadmap-version">v1.0.0</span>
    <span class="md-roadmap-title">Stable Release</span>
    <ul class="md-list md-list--compact">
      <li>☐ Full documentation</li>
      <li>☐ Plugin marketplace</li>
      <li>☐ Multi-platform support</li>
    </ul>
  </div>
</div>

<p class="md-link-text">
  <a href="https://github.com/Majkee/AI_Operating_System/releases" target="_blank" class="md-link">📦 View all releases on GitHub</a>
</p>
`,

    readme: `
<h1 class="md-title">📄 README</h1>

<div class="md-logo-box">
<pre class="md-ascii">
     █████╗ ██╗ ██████╗ ███████╗
    ██╔══██╗██║██╔═══██╗██╔════╝
    ███████║██║██║   ██║███████╗
    ██╔══██║██║██║   ██║╚════██║
    ██║  ██║██║╚██████╔╝███████║
    ╚═╝  ╚═╝╚═╝ ╚═════╝ ╚══════╝
</pre>
<p class="md-tagline">AI-powered Operating System Interface</p>
</div>

<h2 class="md-heading">📝 Description</h2>
<p>
AIOS is a revolutionary command-line interface that understands natural language.
<span class="md-highlight">Stop memorizing commands</span> — just describe what you want to accomplish.
</p>

<h2 class="md-heading">⚡ Quick Start</h2>
<div class="md-code-block">
  <code><span class="md-comment"># Install</span>
curl -sSL https://aios.dev/install | bash

<span class="md-comment"># Run</span>
aios

<span class="md-comment"># Try a command</span>
❯ show my recent downloads</code>
</div>

<h2 class="md-heading">📚 Documentation</h2>
<p>For full documentation, visit:</p>
<a href="https://github.com/Majkee/AI_Operating_System#readme" target="_blank" class="md-link md-link--block">
  📘 GitHub Documentation
</a>

<h2 class="md-heading">📜 License</h2>
<p><span class="md-highlight">MIT License</span> — see LICENSE file for details.</p>
`,

    'report-bug': `
<h1 class="md-title">🐛 Report a Bug</h1>
<p class="md-lead">Found a bug? We appreciate your help in improving AIOS!</p>

<h2 class="md-heading">📋 Before Reporting</h2>
<div class="md-checklist">
  <div class="md-check-item"><span class="md-check">☐</span> Check <a href="https://github.com/Majkee/AI_Operating_System/issues" target="_blank">existing issues</a></div>
  <div class="md-check-item"><span class="md-check">☐</span> Make sure you're on the latest version</div>
  <div class="md-check-item"><span class="md-check">☐</span> Try to reproduce the issue</div>
</div>

<h2 class="md-heading">🔗 Submit a Report</h2>
<a href="https://github.com/Majkee/AI_Operating_System/issues/new" target="_blank" class="md-button">
  🐛 Create New Issue on GitHub
</a>

<h2 class="md-heading">📝 What to Include</h2>
<ul class="md-list">
  <li><span class="md-icon">📌</span> <strong>AIOS version</strong> — run <code>aios --version</code></li>
  <li><span class="md-icon">💻</span> <strong>Operating system</strong> and version</li>
  <li><span class="md-icon">🔄</span> <strong>Steps to reproduce</strong> the bug</li>
  <li><span class="md-icon">✅</span> <strong>Expected behavior</strong></li>
  <li><span class="md-icon">❌</span> <strong>Actual behavior</strong></li>
  <li><span class="md-icon">📸</span> <strong>Screenshots</strong> if applicable</li>
  <li><span class="md-icon">📋</span> <strong>Error messages</strong> or logs</li>
</ul>

<h2 class="md-heading">📄 Bug Report Template</h2>
<div class="md-code-block md-code-block--template">
<code><span class="md-template-header">## Description</span>
A clear description of the bug.

<span class="md-template-header">## Steps to Reproduce</span>
1. Run '...'
2. Type '...'
3. See error

<span class="md-template-header">## Expected Behavior</span>
What should happen.

<span class="md-template-header">## Environment</span>
- AIOS Version: ${version}
- OS: [e.g., macOS 14.0]
- Node.js: [e.g., 20.0.0]</code>
</div>
`,

    contribute: `
<h1 class="md-title">🤝 Become a Contributor</h1>
<p class="md-lead">We welcome contributions from everyone! Here's how you can help.</p>

<h2 class="md-heading">💡 Ways to Contribute</h2>
<div class="md-contrib-grid">
  <div class="md-contrib-item"><span class="md-contrib-icon">🐛</span><strong>Report Bugs</strong><span>Find and report issues</span></div>
  <div class="md-contrib-item"><span class="md-contrib-icon">💡</span><strong>Suggest Features</strong><span>Share your ideas</span></div>
  <div class="md-contrib-item"><span class="md-contrib-icon">📖</span><strong>Improve Docs</strong><span>Help others understand</span></div>
  <div class="md-contrib-item"><span class="md-contrib-icon">🔧</span><strong>Submit Code</strong><span>Fix bugs or add features</span></div>
  <div class="md-contrib-item"><span class="md-contrib-icon">🧪</span><strong>Write Tests</strong><span>Improve coverage</span></div>
  <div class="md-contrib-item"><span class="md-contrib-icon">🌍</span><strong>Translate</strong><span>Help localize AIOS</span></div>
</div>

<h2 class="md-heading">🚀 Getting Started</h2>
<div class="md-steps">
  <div class="md-step">
    <span class="md-step-num">1</span>
    <div class="md-step-content">
      <strong>Fork the repository</strong>
      <a href="https://github.com/Majkee/AI_Operating_System/fork" target="_blank" class="md-link">Fork on GitHub →</a>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">2</span>
    <div class="md-step-content">
      <strong>Clone your fork</strong>
      <div class="md-code">git clone https://github.com/YOUR_USERNAME/AI_Operating_System.git</div>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">3</span>
    <div class="md-step-content">
      <strong>Create a branch</strong>
      <div class="md-code">git checkout -b feature/your-feature-name</div>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">4</span>
    <div class="md-step-content">
      <strong>Make changes and commit</strong>
      <div class="md-code">git commit -m "Add: your feature description"</div>
    </div>
  </div>
  <div class="md-step">
    <span class="md-step-num">5</span>
    <div class="md-step-content">
      <strong>Push and create PR</strong>
      <div class="md-code">git push origin feature/your-feature-name</div>
    </div>
  </div>
</div>

<h2 class="md-heading">📏 Code Guidelines</h2>
<ul class="md-list">
  <li>Follow existing code style</li>
  <li>Write meaningful commit messages</li>
  <li>Add tests for new features</li>
  <li>Update documentation as needed</li>
  <li>Keep pull requests focused</li>
</ul>

<h2 class="md-heading">🌟 Join the Community</h2>
<div class="md-links">
  <a href="https://github.com/Majkee/AI_Operating_System" target="_blank" class="md-link">⭐ Star on GitHub</a>
  <a href="https://github.com/Majkee/AI_Operating_System/issues" target="_blank" class="md-link">💬 Join Discussions</a>
</div>

<p class="md-thanks">Thank you for considering contributing to AIOS! 🎉</p>
`,
  };

  return pages[pageId] || pages.home;
};
