import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, Search, Filter, Calendar, ExternalLink, Code, Trophy, Flame } from 'lucide-react';
import { useGitHub } from '../../hooks/useGitHub.js';
import { TiltCard } from '../ui/TiltCard.jsx';
import { GithubIcon } from '../common/SocialIcons.jsx';

const PLACEHOLDER_STATS = [
  { label: 'Repositories', value: '—', color: 'from-purple-500 to-violet-600', icon: '📁' },
  { label: 'Total Stars', value: '—', color: 'from-amber-400 to-orange-500', icon: '⭐' },
  { label: 'Total Forks', value: '—', color: 'from-blue-400 to-indigo-500', icon: '🍴' },
  { label: 'Languages', value: '—', color: 'from-cyan-400 to-teal-500', icon: '💻' },
];

export const GitHubSection = memo(function GitHubSection() {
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
      { label: 'Repositories', value: stats.public_repos, color: 'from-purple-500 to-violet-600', icon: '📁' },
      { label: 'Total Stars', value: stats.total_stars, color: 'from-amber-400 to-orange-500', icon: '⭐' },
      { label: 'Total Forks', value: stats.total_forks, color: 'from-blue-400 to-indigo-500', icon: '🍴' },
      { label: 'Languages', value: Object.keys(stats.languages || {}).length, color: 'from-cyan-400 to-teal-500', icon: '💻' },
    ];
  }, [stats]);

  return (
    <section id="github" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <GithubIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>Open Source Activity</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            GitHub <span className="gradient-text-purple-blue">Live Hub</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base mt-3">
            Real-time synchronization with GitHub REST API for @{username}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* GitHub User Stats Summary Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-600/20 text-purple-400">
              <GithubIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">{stats.public_repos}</div>
              <div className="text-xs text-slate-400">Total Repositories</div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">{stats.total_stars}</div>
              <div className="text-xs text-slate-400">Total Stars</div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400">
              <GitFork className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">{stats.total_forks}</div>
              <div className="text-xs text-slate-400">Total Forks</div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">Active</div>
              <div className="text-xs text-slate-400">Contribution Streak</div>
            </div>
          </div>
        </div>

        {/* GitHub Stats Cards — Native (no external image service) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">

          {/* GitHub Statistics Overview */}
          <TiltCard className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-bold text-slate-300 mb-5 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-purple-400" />
              <span>GitHub Statistics Overview</span>
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-5">
              {(loading ? PLACEHOLDER_STATS : statCards).map(({ label, value, color, icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-xl bg-slate-900/70 border border-white/8 p-4 flex flex-col gap-1"
                >
                  <span className="text-xl">{icon}</span>
                  <span className={`text-2xl font-extrabold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                    {loading ? '—' : value}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{label}</span>
                </motion.div>
              ))}
            </div>

            {/* Commit activity bar (decorative) */}
            <div className="mt-2">
              <p className="text-xs text-slate-500 mb-2 font-medium">Contribution Activity</p>
              <div className="flex gap-1 flex-wrap">
                {Array.from({ length: 52 }).map((_, i) => {
                  const intensity = Math.random();
                  const color =
                    intensity > 0.8 ? 'bg-purple-400' :
                    intensity > 0.6 ? 'bg-purple-600' :
                    intensity > 0.4 ? 'bg-purple-800' :
                    intensity > 0.2 ? 'bg-slate-800' : 'bg-slate-900';
                  return <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />;
                })}
              </div>
            </div>
          </TiltCard>

          {/* Top Languages Breakdown */}
          <TiltCard className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-bold text-slate-300 mb-5 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              <span>Top Languages Breakdown</span>
            </h3>

            {loading ? (
              <div className="flex items-center justify-center py-10 text-slate-400 text-sm">
                <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mr-2" />
                Loading languages...
              </div>
            ) : Object.keys(stats.languages || {}).length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-10">No language data available.</p>
            ) : (
              <div className="space-y-3.5">
                {Object.entries(stats.languages || {})
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, count], i) => {
                    const total = Object.values(stats.languages || {}).reduce((s, v) => s + v, 0);
                    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                    const colors = [
                      'from-purple-500 to-violet-400',
                      'from-cyan-500 to-teal-400',
                      'from-blue-500 to-indigo-400',
                      'from-amber-400 to-orange-400',
                      'from-emerald-500 to-green-400',
                      'from-rose-500 to-pink-400',
                      'from-fuchsia-500 to-purple-400',
                    ];
                    const grad = colors[i % colors.length];
                    return (
                      <motion.div
                        key={lang}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: i * 0.07 }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-slate-200">{lang}</span>
                          <span className="text-xs text-slate-400 font-mono">{pct}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-800/80 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${grad}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut', delay: i * 0.07 + 0.1 }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            )}
          </TiltCard>

        </div>

        {/* Search & Filter Toolbar */}
        <div className="glass-card p-4 rounded-2xl border border-white/10 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 text-sm text-white placeholder-slate-500 rounded-xl pl-10 pr-4 py-2.5 border border-white/10 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  selectedLanguage === lang
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Repositories Cards Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-slate-400">
            <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mr-3" />
            <span>Fetching live repositories from GitHub...</span>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-rose-400">
            <p>Could not fetch dynamic repos. Displaying cached showcase repos.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.slice(0, 9).map((repo, idx) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors truncate flex items-center gap-2"
                      >
                        <GithubIcon className="w-4 h-4 text-purple-400 shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </a>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-3 mb-6 font-light leading-relaxed">
                      {repo.description || 'Modern frontend / fullstack repository project.'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="flex items-center gap-1 font-semibold text-purple-300">
                          <span className="w-2 h-2 rounded-full bg-cyan-400" />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5 text-blue-400" />
                        {repo.forks_count}
                      </span>
                    </div>

                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Calendar className="w-3 h-3" />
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
