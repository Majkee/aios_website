import { useState, useEffect } from 'react';

interface VersionInfo {
  version: string;
  isLoading: boolean;
  error: string | null;
}

const GITHUB_REPO = 'Majkee/AI_Operating_System';
const CACHE_KEY = 'aios_version_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CachedVersion {
  version: string;
  timestamp: number;
}

function getCachedVersion(): string | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { version, timestamp }: CachedVersion = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_DURATION) {
        return version;
      }
    }
  } catch {
    // Ignore cache errors
  }
  return null;
}

function setCachedVersion(version: string): void {
  try {
    const cache: CachedVersion = { version, timestamp: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore cache errors
  }
}

export function useGitHubVersion(): VersionInfo {
  const [version, setVersion] = useState<string>('v0.1.0');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = getCachedVersion();
    if (cached) {
      setVersion(cached);
      setIsLoading(false);
      return;
    }

    const fetchVersion = async () => {
      try {
        // Try latest release first
        const releaseRes = await fetch(
          `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`
        );

        if (releaseRes.ok) {
          const release = await releaseRes.json();
          const ver = release.tag_name || release.name;
          if (ver) {
            setVersion(ver);
            setCachedVersion(ver);
            setIsLoading(false);
            return;
          }
        }

        // Fall back to latest tag
        const tagsRes = await fetch(
          `https://api.github.com/repos/${GITHUB_REPO}/tags`
        );

        if (tagsRes.ok) {
          const tags = await tagsRes.json();
          if (tags.length > 0) {
            const ver = tags[0].name;
            setVersion(ver);
            setCachedVersion(ver);
            setIsLoading(false);
            return;
          }
        }

        // Fall back to latest commit (short SHA)
        const commitsRes = await fetch(
          `https://api.github.com/repos/${GITHUB_REPO}/commits?per_page=1`
        );

        if (commitsRes.ok) {
          const commits = await commitsRes.json();
          if (commits.length > 0) {
            const shortSha = commits[0].sha.substring(0, 7);
            const ver = `dev-${shortSha}`;
            setVersion(ver);
            setCachedVersion(ver);
            setIsLoading(false);
            return;
          }
        }

        // If all else fails, use default
        setVersion('v0.1.0');
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch version');
        setVersion('v0.1.0');
        setIsLoading(false);
      }
    };

    fetchVersion();
  }, []);

  return { version, isLoading, error };
}

export default useGitHubVersion;
