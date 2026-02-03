import { CommandDefinition } from '../types/command';

export const commands: CommandDefinition[] = [
  {
    patterns: ['help', 'h', '?', 'commands'],
    category: 'help',
    description: 'Show available commands',
    response: `
┌─────────────────────────────────────────────────────────────────────────┐
│                           AIOS Command Help                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  System Commands                                                        │
│  ──────────────                                                         │
│    help              Show this help message                             │
│    clear             Clear the terminal                                 │
│    home              Return to welcome screen                           │
│    about             About AIOS                                         │
│                                                                         │
│  AI-Powered Queries (Natural Language)                                  │
│  ─────────────────────────────────────                                  │
│    show my recent downloads       List Downloads folder                 │
│    find large files               Show disk usage analysis              │
│    what's using my disk           Disk space breakdown                  │
│    show running processes         Process table                         │
│    check system performance       System health overview                │
│                                                                         │
│  Capabilities                                                           │
│  ────────────                                                           │
│    skills             List available AI skills                          │
│    tools              List available tools                              │
│    recipes            List automation recipes                           │
│                                                                         │
│  Tips: Type naturally! AIOS understands conversational queries.         │
│        Try: "what files did I download today?"                          │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘`,
    isTyped: false,
  },
  {
    patterns: ['clear', 'cls', 'reset'],
    category: 'system',
    description: 'Clear terminal',
    response: '__CLEAR__',
    isTyped: false,
  },
  {
    patterns: ['home', 'welcome', 'start', 'back'],
    category: 'system',
    description: 'Return to welcome screen',
    response: '__HOME__',
    isTyped: false,
  },
  {
    patterns: ['about', 'version', 'info'],
    category: 'help',
    description: 'About AIOS',
    response: () => {
      // Try to get cached version from localStorage
      let version = 'v0.1.0';
      try {
        const cached = localStorage.getItem('aios_version_cache');
        if (cached) {
          const { version: cachedVersion } = JSON.parse(cached);
          version = cachedVersion;
        }
      } catch {
        // Use default
      }
      return `
AIOS ${version} - AI-powered Operating System Interface

AIOS transforms how you interact with your computer by providing
a natural language interface powered by advanced AI.

Key Features:
  • Natural language commands - no syntax to memorize
  • Smart file operations - find, organize, analyze
  • System monitoring - performance at a glance
  • Automation recipes - complex tasks made simple
  • Extensible skills - customize and extend

Learn more: https://aios.dev
GitHub: https://github.com/Majkee/AI_Operating_System
`;
    },
    isTyped: true,
  },
  {
    patterns: [
      'show my recent downloads',
      'recent downloads',
      'downloads',
      'what did i download',
      'show downloads',
      'list downloads',
      'downloaded files',
    ],
    category: 'files',
    description: 'Show recent downloads',
    response: `
📂 ~/Downloads - Recent Files
────────────────────────────────────────────────────────────────────

  Name                                    Size        Modified
  ──────────────────────────────────────────────────────────────
  project-assets.zip                      45.2 MB     2 hours ago
  invoice-2024-march.pdf                  1.2 MB      5 hours ago
  screenshot-2024-03-15.png               856 KB      Yesterday
  meeting-notes.docx                      234 KB      Yesterday
  setup-installer.exe                     128.5 MB    2 days ago
  presentation-final-v3.pptx              12.8 MB     3 days ago
  data-export-20240312.csv                8.9 MB      4 days ago

  7 files, 197.7 MB total

💡 Tip: Say "organize my downloads" to auto-sort these files
`,
    isTyped: true,
  },
  {
    patterns: [
      'find large files',
      'large files',
      'big files',
      'disk usage',
      'disk space',
      "what's taking space",
      'storage usage',
    ],
    category: 'files',
    description: 'Find large files',
    response: `
🔍 Analyzing disk usage...

Largest Files on System
────────────────────────────────────────────────────────────────────

  Path                                          Size        Type
  ──────────────────────────────────────────────────────────────
  ~/Library/Caches/com.docker.docker           12.4 GB     Cache
  ~/Movies/vacation-2023.mp4                    8.2 GB      Video
  ~/.local/share/Steam/steamapps                6.8 GB      Games
  ~/Library/Application Support/Slack          4.1 GB      App Data
  ~/Downloads/setup-installer.exe               128.5 MB    Install
  ~/.npm/_cacache                              98.2 MB     Cache

  Total analyzed: 31.7 GB

  [████████████░░░░░░░░] 62% of identified space is cache/temp files

💡 Tip: Say "clean up caches" to safely free 16.5 GB
`,
    isTyped: true,
  },
  {
    patterns: [
      "what's using my disk",
      'disk breakdown',
      'storage breakdown',
      'where is my space',
      'disk analysis',
    ],
    category: 'files',
    description: 'Disk usage breakdown',
    response: `
💾 Disk Usage Analysis - Macintosh HD
────────────────────────────────────────────────────────────────────

  Category              Usage          Bar
  ──────────────────────────────────────────────────────────────
  Applications          89.2 GB        [████████░░░░░░░░░░░░]  34%
  Documents             45.6 GB        [████░░░░░░░░░░░░░░░░]  18%
  System                38.1 GB        [███░░░░░░░░░░░░░░░░░]  15%
  Developer             32.4 GB        [███░░░░░░░░░░░░░░░░░]  12%
  Media                 28.9 GB        [██░░░░░░░░░░░░░░░░░░]  11%
  Other                 25.8 GB        [██░░░░░░░░░░░░░░░░░░]  10%

  ────────────────────────────────────────────────────────────────
  Total Used: 260 GB / 500 GB (52%)
  Available:  240 GB

💡 Tip: Say "show largest folders" for detailed breakdown
`,
    isTyped: true,
  },
  {
    patterns: [
      'show running processes',
      'running processes',
      'processes',
      'ps',
      'top',
      'what is running',
      'active processes',
    ],
    category: 'system',
    description: 'Show running processes',
    response: `
⚙️ Active Processes
────────────────────────────────────────────────────────────────────

  PID      Name                      CPU      Memory    Status
  ──────────────────────────────────────────────────────────────
  1842     Google Chrome             12.4%    1.2 GB    Running
  2156     Code                      8.2%     890 MB    Running
  1523     Slack                     3.1%     456 MB    Running
  1891     Docker Desktop            2.8%     2.1 GB    Running
  1245     Spotify                   1.2%     234 MB    Running
  892      Finder                    0.4%     89 MB     Running
  445      WindowServer              0.3%     156 MB    Running

  Showing 7 of 234 processes (filtered by resource usage)

  System Summary:
    CPU: 28.4% average  |  Memory: 8.2 GB / 16 GB  |  234 processes

💡 Tip: Say "kill Chrome" to end a process
`,
    isTyped: true,
  },
  {
    patterns: [
      'check system performance',
      'system performance',
      'performance',
      'system health',
      'system status',
      'health check',
    ],
    category: 'system',
    description: 'System performance overview',
    response: `
📊 System Performance Overview
────────────────────────────────────────────────────────────────────

  Metric              Value           Status      Trend
  ──────────────────────────────────────────────────────────────
  CPU Usage           23%             ✅ Good      ↓ -5%
  Memory              51%  (8.2/16GB) ✅ Good      → Stable
  Disk I/O            12 MB/s         ✅ Normal    → Stable
  Network             2.4 MB/s        ✅ Active    ↑ +12%
  Battery             78%             ✅ Good      ↓ Discharging

  Temperature:
    CPU: 52°C (Normal)  |  GPU: 45°C (Cool)  |  SSD: 38°C (Cool)

  Uptime: 3 days, 14 hours, 22 minutes
  Last reboot: March 12, 2024 at 09:15 AM

  ✅ All systems operating normally

💡 Tip: Say "monitor performance" for real-time tracking
`,
    isTyped: true,
  },
  {
    patterns: ['skills', 'list skills', 'available skills', 'what can you do'],
    category: 'ai',
    description: 'List AI skills',
    response: `
🧠 Available Skills
────────────────────────────────────────────────────────────────────

  File Operations
  ───────────────
    📁 find-files        Search files by name, content, or type
    📊 analyze-disk      Analyze disk usage and find large files
    🗂️  organize-files    Auto-organize files into folders
    🔍 search-content    Search inside documents and code

  System Management
  ─────────────────
    ⚙️  manage-processes  View, filter, and manage processes
    📈 monitor-system    Real-time performance monitoring
    🔧 system-info       Detailed hardware and software info
    🧹 cleanup           Safe cleanup of temp files and caches

  Productivity
  ────────────
    📝 quick-notes       Create and manage quick notes
    📅 reminders         Set and manage reminders
    🔗 shortcuts         Create custom command shortcuts
    📋 clipboard         Clipboard history and management

  24 skills available | Say "help <skill>" for details
`,
    isTyped: true,
  },
  {
    patterns: ['tools', 'list tools', 'available tools'],
    category: 'ai',
    description: 'List available tools',
    response: `
🔧 Available Tools
────────────────────────────────────────────────────────────────────

  Built-in Tools
  ──────────────
    terminal        Execute shell commands safely
    browser         Open URLs and search the web
    calculator      Quick calculations and conversions
    clipboard       Read/write clipboard content
    notifications   Send system notifications

  File Tools
  ──────────
    file-read       Read file contents
    file-write      Write/create files
    file-move       Move and rename files
    file-delete     Delete files (with confirmation)

  Integration Tools
  ─────────────────
    git             Git operations (status, commit, push)
    npm             Node package management
    docker          Docker container management

  18 tools available | All tools run with your permission
`,
    isTyped: true,
  },
  {
    patterns: ['recipes', 'list recipes', 'automations', 'workflows'],
    category: 'ai',
    description: 'List automation recipes',
    response: `
📜 Automation Recipes
────────────────────────────────────────────────────────────────────

  Popular Recipes
  ───────────────
    🌅 morning-routine      Start your day: open apps, show calendar
    🌙 end-of-day          Close apps, create summary, set reminders
    📸 screenshot-organize  Auto-organize screenshots by date/app
    💾 backup-important     Backup key folders to cloud storage

  Developer Recipes
  ─────────────────
    🚀 project-setup       Init git, install deps, open in editor
    🧪 run-tests           Run tests and format results
    📦 deploy-prep         Build, lint, and prepare for deploy
    📊 code-stats          Generate code statistics report

  Maintenance Recipes
  ───────────────────
    🧹 weekly-cleanup      Clear caches, update apps, optimize
    📁 download-sort       Sort downloads into organized folders
    🔒 security-check      Check for updates and vulnerabilities

  12 recipes available | Say "run <recipe>" to execute
`,
    isTyped: true,
  },
];

export const defaultResponse = `
I'm not sure I understand that command. Here are some things you can try:

  • "help" - See all available commands
  • "show my recent downloads" - List your Downloads folder
  • "find large files" - Analyze disk usage
  • "skills" - See what I can do

Or just describe what you want in plain English!
`;

export const getCommandByInput = (input: string): CommandDefinition | null => {
  const normalizedInput = input.toLowerCase().trim();

  for (const cmd of commands) {
    for (const pattern of cmd.patterns) {
      if (normalizedInput === pattern.toLowerCase()) {
        return cmd;
      }
    }
  }

  // Fuzzy matching - check if input contains key patterns
  for (const cmd of commands) {
    for (const pattern of cmd.patterns) {
      const words = pattern.toLowerCase().split(' ');
      const inputWords = normalizedInput.split(' ');
      const matchCount = words.filter(w => inputWords.some(iw => iw.includes(w) || w.includes(iw))).length;
      if (matchCount >= Math.ceil(words.length * 0.6)) {
        return cmd;
      }
    }
  }

  return null;
};
