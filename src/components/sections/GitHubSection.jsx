import { memo, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code, ExternalLink, Filter, Flame, GitFork, Search, Star, Trophy } from 'lucide-react';
import { useGitHub } from '../../hooks/useGitHub.js';
import { TiltCard } from '../ui/TiltCard.jsx';
import { GithubIcon } from '../common/SocialIcons.jsx';

const PLACEHOLDER_STATS = [
  { label: 'Repositories', value: '...', icon: GitFork },
  { label: 'Total Stars', value: '...', icon: Star },
  { label: 'Total Forks', value: '...', icon: GitFork },
  { label: 'Languages', value: '...', icon: Code },
];

export const GitHubSection = memo(function GitHubSection() {
  const reduceMotion = useReducedMotion();
  const {
    repos,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedLanguage,
    setSelectedLanguage,
    languages,
    stats,
  } = useGitHub();

  const username = 'kishorekumar17052004';

  const statCards = useMemo(() => {
    return [
      { label: 'Repositories', value: stats.public_repos, icon: GitFork },
      { label: 'Total Stars', value: stats.total_stars, icon: Star },
      { label: 'Total Forks', value: stats.total_forks, icon: GitFork },
      { label: 'Languages', value: Object.keys(stats.languages || {}).length, icon: Code },
    ];
  }, [stats]);

  return (
    <section id="github" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Eyebrow 3 of 3) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-mono mb-3">
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Open Source Telemetry</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              GitHub <span className="gradient-text-accent">Live Hub</span>
            </h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base mt-2.5">
              Live synchronization with the GitHub REST API for{' '}
              <span className="text-slate-200 font-mono">@{username}</span>
            </p>
          </div>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Open GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* KPI Telemetry Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-5 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-200 shrink-0">
              <GithubIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">{stats.public_repos}</div>
              <div className="text-xs text-slate-400">Public Repos</div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/25 flex items-center justify-center text-amber-300 shrink-0">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">{stats.total_stars}</div>
              <div className="text-xs text-slate-400">Total Stars</div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
              <GitFork className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">{stats.total_forks}</div>
              <div className="text-xs text-slate-400">Total Forks</div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center text-emerald-300 shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-300">Active</div>
              <div className="text-xs text-slate-400">Git Streak</div>
            </div>
          </div>
        </div>

        {/* Repository Overview & Languages Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <TiltCard className="glass-card rounded-2xl p-6 sm:p-7 border border-white/[0.08]">
            <h3 className="font-display text-sm font-bold text-white mb-5 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-indigo-400" />
              <span>Repository Overview</span>
            </h3>

            <div className="grid grid-cols-2 gap-3.5 mb-6">
              {(loading ? PLACEHOLDER_STATS : statCards).map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl bg-[#070B14] border border-white/[0.06] p-4 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-mono">{label}</span>
                    <Icon className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <span className="text-xl font-bold font-mono text-white mt-1">
                    {loading ? '...' : value}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.06]">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2.5">
                <span>Contribution Cadence</span>
                <span className="text-emerald-300">52-Week Matrix</span>
              </div>
              <div className="flex gap-1 flex-wrap" aria-hidden="true">
                {Array.from({ length: 52 }).map((_, idx) => {
                  const intensity = ((idx * 17 + 5) % 10) / 10;
                  const color =
                    intensity > 0.7
                      ? 'bg-indigo-500'
                      : intensity > 0.4
                        ? 'bg-indigo-700/80'
                        : intensity > 0.2
                          ? 'bg-slate-800'
                          : 'bg-slate-900';
                  return <div key={idx} className={`w-2.5 h-2.5 rounded-[2px] ${color}`} />;
                })}
              </div>
            </div>
          </TiltCard>

          <TiltCard className="glass-card rounded-2xl p-6 sm:p-7 border border-white/[0.08]">
            <h3 className="font-display text-sm font-bold text-white mb-5 flex items-center gap-2">
              <Code className="w-4 h-4 text-sky-400" />
              <span>Languages Distribution</span>
            </h3>

            {loading ? (
              <div className="space-y-3.5 py-2">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="space-y-2 animate-pulse">
                    <div className="h-3 w-28 rounded bg-white/10" />
                    <div className="h-1.5 w-full rounded bg-white/[0.06]" />
                  </div>
                ))}
              </div>
            ) : Object.keys(stats.languages || {}).length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-10">No language data available.</p>
            ) : (
              <div className="space-y-3.5">
                {Object.entries(stats.languages || {})
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, count]) => {
                    const total = Object.values(stats.languages || {}).reduce((s, v) => s + v, 0);
                    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                    return (
                      <div key={lang}>
                        <div className="flex items-center justify-between mb-1.5 text-xs font-mono">
                          <span className="font-medium text-slate-200">{lang}</span>
                          <span className="text-slate-400">{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </TiltCard>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="glass-card p-3.5 rounded-2xl border border-white/[0.08] mb-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <label htmlFor="github-repo-search" className="sr-only">
              Search repositories
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="github-repo-search"
              type="text"
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#070B14] text-xs font-mono text-white placeholder-slate-400 rounded-xl pl-9 pr-3.5 py-2.5 border border-white/[0.08] focus:outline-none focus:border-indigo-400 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-3.5 h-3.5 text-slate-400 hidden sm:block mr-1" />
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 text-xs font-mono rounded-xl transition-all cursor-pointer ${
                  selectedLanguage === lang
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'bg-[#070B14] text-slate-300 hover:text-white border border-white/[0.08]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Repositories Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-5 border border-white/[0.08] h-40 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-10 text-rose-300 text-sm">
            <p>Could not fetch dynamic repositories. Displaying cached showcase repos.</p>
          </div>
        ) : repos.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 border border-white/[0.08] text-center">
            <p className="text-sm text-slate-300 mb-3">
              No repositories match &quot;{searchQuery || selectedLanguage}&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedLanguage('All');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.slice(0, 9).map((repo, idx) => (
              <motion.div
                key={repo.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <TiltCard className="glass-card glass-card-hover rounded-2xl p-5 border border-white/[0.08] flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-display text-base font-bold text-white group-hover:text-indigo-300 transition-colors truncate flex items-center gap-2"
                      >
                        <GithubIcon className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </a>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open repository ${repo.name}`}
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-3 mb-5 leading-relaxed">
                      {repo.description || 'Modern frontend and fullstack software repository.'}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="flex items-center gap-1.5 font-medium text-slate-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3 h-3 text-sky-400" />
                        {repo.forks_count}
                      </span>
                    </div>

                    <span className="text-[11px] text-slate-400">
                      {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: '2-digit' })}
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
});
