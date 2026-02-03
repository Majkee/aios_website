import { useState, useEffect } from 'react';

interface UseGitHubReadmeReturn {
  content: string | null;
  isLoading: boolean;
  error: string | null;
}

const GITHUB_REPO = 'Majkee/AI_Operating_System';
const CACHE_KEY = 'aios_readme_cache';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

interface CachedReadme {
  content: string;
  timestamp: number;
}

function getCachedReadme(): string | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { content, timestamp }: CachedReadme = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_DURATION) {
        return content;
      }
    }
  } catch {
    // Ignore cache errors
  }
  return null;
}

function setCachedReadme(content: string): void {
  try {
    const cache: CachedReadme = { content, timestamp: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore cache errors
  }
}

// Simple markdown to HTML converter
function parseMarkdown(md: string): string {
  let html = md;

  // Escape HTML
  html = html.replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="md-subheading">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="md-heading">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="md-title">$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.*?)_/g, '<em>$1</em>');

  // Code blocks (fenced)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, _lang, code) => {
    return `<div class="md-code-block"><code>${code.trim()}</code></div>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="md-link">$1</a>');

  // Images (convert to links for now)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="md-link">🖼️ $1</a>');

  // Unordered lists
  html = html.replace(/^\s*[-*+] (.*$)/gim, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)(\n<li>)/g, '$1$2');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul class="md-list">$1</ul>');

  // Fix multiple lists
  html = html.replace(/<\/ul>\s*<ul class="md-list">/g, '');

  // Ordered lists
  html = html.replace(/^\d+\. (.*$)/gim, '<li>$1</li>');

  // Blockquotes
  html = html.replace(/^&gt; (.*$)/gim, '<div class="md-card">$1</div>');

  // Horizontal rules
  html = html.replace(/^---$/gim, '<hr class="md-hr">');
  html = html.replace(/^\*\*\*$/gim, '<hr class="md-hr">');

  // Line breaks - paragraphs
  html = html.replace(/\n\n/g, '</p><p>');
  html = '<p>' + html + '</p>';

  // Clean up empty paragraphs
  html = html.replace(/<p>\s*<\/p>/g, '');
  html = html.replace(/<p>\s*(<h[1-6])/g, '$1');
  html = html.replace(/(<\/h[1-6]>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<ul)/g, '$1');
  html = html.replace(/(<\/ul>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<div)/g, '$1');
  html = html.replace(/(<\/div>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<hr)/g, '$1');

  return html;
}

export function useGitHubReadme(): UseGitHubReadmeReturn {
  const [content, setContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = getCachedReadme();
    if (cached) {
      setContent(cached);
      setIsLoading(false);
      return;
    }

    const fetchReadme = async () => {
      try {
        // Fetch raw README from GitHub
        const response = await fetch(
          `https://raw.githubusercontent.com/${GITHUB_REPO}/main/README.md`
        );

        if (!response.ok) {
          // Try master branch
          const masterResponse = await fetch(
            `https://raw.githubusercontent.com/${GITHUB_REPO}/master/README.md`
          );

          if (!masterResponse.ok) {
            throw new Error('README not found');
          }

          const text = await masterResponse.text();
          const html = parseMarkdown(text);
          setContent(html);
          setCachedReadme(html);
        } else {
          const text = await response.text();
          const html = parseMarkdown(text);
          setContent(html);
          setCachedReadme(html);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch README');
      } finally {
        setIsLoading(false);
      }
    };

    fetchReadme();
  }, []);

  return { content, isLoading, error };
}

export default useGitHubReadme;
