import { useState, useEffect, useMemo } from 'react';
import { fetchGitHubRepos } from '../services/githubService';
import type { GitHubRepo, GitHubUserStats } from '../services/githubService';

export function useGitHub() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');

  useEffect(() => {
    let isMounted = true;
    fetchGitHubRepos()
      .then((data) => {
        if (isMounted) {
          setRepos(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load repos');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((repo) => {
      if (repo.language) set.add(repo.language);
    });
    return ['All', ...Array.from(set)];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos.filter((repo) => {
      const matchesSearch =
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesLang =
        selectedLanguage === 'All' || repo.language === selectedLanguage;
      return matchesSearch && matchesLang;
    });
  }, [repos, searchQuery, selectedLanguage]);

  const stats: GitHubUserStats = useMemo(() => {
    let stars = 0;
    let forks = 0;
    const langMap: { [key: string]: number } = {};

    repos.forEach((repo) => {
      stars += repo.stargazers_count || 0;
      forks += repo.forks_count || 0;
      if (repo.language) {
        langMap[repo.language] = (langMap[repo.language] || 0) + 1;
      }
    });

    return {
      public_repos: repos.length,
      total_stars: stars,
      total_forks: forks,
      languages: langMap,
    };
  }, [repos]);

  return {
    repos: filteredRepos,
    allRepos: repos,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedLanguage,
    setSelectedLanguage,
    languages,
    stats,
  };
}
