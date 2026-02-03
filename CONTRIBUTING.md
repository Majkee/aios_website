# Contributing to AIOS Website

Thank you for your interest in contributing to the AIOS Website! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

When creating a bug report, include:

- **Clear title** describing the issue
- **Steps to reproduce** the behavior
- **Expected behavior** vs actual behavior
- **Screenshots** if applicable
- **Environment details** (browser, OS, etc.)

### Suggesting Features

Feature suggestions are welcome! Please:

- Check if the feature has already been suggested
- Provide a clear description of the feature
- Explain why this feature would be useful
- Include mockups or examples if possible

### Pull Requests

1. **Fork the repository** and create your branch from `master`
2. **Install dependencies**: `npm install`
3. **Make your changes** following our coding standards
4. **Test your changes**: `npm run build`
5. **Commit your changes** with a descriptive message
6. **Push to your fork** and submit a pull request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/aios_website.git
cd aios_website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types/interfaces
- Avoid `any` type when possible
- Use meaningful variable names

### React

- Use functional components with hooks
- Keep components small and focused
- Use proper prop types
- Memoize expensive computations

### CSS

- Use CSS variables for theming
- Follow BEM-like naming convention
- Keep styles modular
- Support responsive design

### Commits

- Use clear, descriptive commit messages
- Start with a verb (Add, Fix, Update, Remove)
- Reference issues when applicable

Examples:
```
Add: keyboard shortcut for navigation
Fix: mobile menu overflow issue
Update: README documentation
Remove: unused dependencies
```

## Project Structure

```
src/
├── components/     # React components
├── context/        # React context providers
├── data/           # Static data and content
├── hooks/          # Custom React hooks
├── services/       # Business logic
├── styles/         # CSS stylesheets
├── types/          # TypeScript types
└── utils/          # Utility functions
```

## Testing

Before submitting a PR:

1. Run `npm run build` to ensure the project builds
2. Test your changes in multiple browsers
3. Check responsive design on different screen sizes
4. Verify keyboard navigation works

## Questions?

Feel free to open an issue for any questions or concerns.

Thank you for contributing! 🎉
