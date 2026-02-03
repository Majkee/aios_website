# AIOS Terminal Website

A promotional website for [AIOS (AI-powered Operating System)](https://github.com/Majkee/AI_Operating_System) that replicates the terminal interface experience. Users can interact via keyboard or mouse to explore AIOS features.

![AIOS Terminal](https://img.shields.io/badge/AIOS-Terminal-58a6ff?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite)

## Features

- **Interactive Terminal UI** - Authentic terminal experience with command input and history
- **Welcome Screen** - ASCII logo, system widgets (CPU, Memory, Disk), and navigation menu
- **Documentation Pages** - About, Installation, Usage, Changelog, and more
- **GitHub Integration** - Live version fetching and README display from the main AIOS repo
- **Responsive Design** - Optimized for desktop and mobile devices
- **Keyboard Navigation** - Full keyboard support including shortcuts
- **Browser History** - Back/forward button support with URL hash routing

## Quick Start

### Prerequisites

- Node.js 18.0 or higher
- npm 9.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/Majkee/aios_website.git
cd aios_website

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Project Structure

```
aios_website/
├── src/
│   ├── components/
│   │   ├── common/          # Shared components (ErrorBoundary, Cursor, etc.)
│   │   ├── cta/             # Call-to-action components
│   │   ├── terminal/        # Terminal UI components
│   │   ├── welcome/         # Welcome screen components
│   │   └── widgets/         # System monitoring widgets
│   ├── context/             # React context (TerminalContext)
│   ├── data/                # Static data (commands, pages, examples)
│   ├── hooks/               # Custom React hooks
│   ├── services/            # Business logic (command processor)
│   ├── styles/              # CSS stylesheets
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Utility functions
├── public/                  # Static assets
└── index.html               # Entry HTML file
```

## Available Commands

The terminal supports these simulated commands:

| Command | Description |
|---------|-------------|
| `help` | Show available commands |
| `about` | About AIOS |
| `skills` | List AI capabilities |
| `tools` | Show available tools |
| `recipes` | View automation workflows |
| `clear` | Clear the terminal |
| `home` | Return to welcome screen |

Natural language queries are also supported:
- "show my recent downloads"
- "find large files"
- "check system performance"

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `↑` / `↓` | Navigate command history |
| `Esc` | Return to home |
| `Ctrl+L` | Clear screen |
| `Ctrl+C` | Cancel input |
| `1-7` | Quick menu navigation |

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Plain CSS** - Styling with CSS variables

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Related Projects

- [AIOS - AI Operating System](https://github.com/Majkee/AI_Operating_System) - The main AIOS project

## Acknowledgments

- Inspired by modern terminal emulators and CLI tools
- Built with React and Vite
