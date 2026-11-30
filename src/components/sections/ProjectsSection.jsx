import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';
import { GithubIcon } from '../common/SocialIcons.jsx';

function sanitizeText(value) {
  return String(value || '').replace(/[—–]/g, '-');
}

function getProjectIcon(id) {
  switch (id) {
    case 'papermind-ai':
      return <BrainCircuit className="w-5 h-5 text-sky-300" />;
    case 'skillswap':
      return <Users className="w-5 h-5 text-indigo-300" />;
    case 'cyber-attack-detection':
      return <ShieldAlert className="w-5 h-5 text-cyan-300" />;
    case 'mediqueue':
      return <Activity className="w-5 h-5 text-emerald-300" />;
    default:
      return <FolderGit2 className="w-5 h-5 text-indigo-300" />;
  }
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const reduceMotion = useReducedMotion();

  const categories = ['All', 'AI & Full Stack', 'AI & Security', 'Full Stack'];

  const filteredProjects = FEATURED_PROJECTS.filter((proj) => {
    if (filter === 'All') return true;
    return proj.category === filter;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-mono mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Featured Case Studies</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Selected <span className="gradient-text-accent">Projects</span>
            </h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base mt-2.5">
              Ranked production applications spanning evidence-grounded AI RAG systems, cyber threat telemetry, and full-stack MERN platforms.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-white font-semibold'
                      : 'bg-[#0D1322]/85 hover:bg-[#141C33] text-slate-300 border border-white/[0.08]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-indigo-600 -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ranked Case Studies Grid: #1 Spotlight + 2-column grid + balanced #4 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => {
            const isSpotlight =
              (idx === 0 && filteredProjects.length >= 3) ||
              (filteredProjects.length === 4 && idx === 3);

            return (
              <motion.div
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={isSpotlight ? 'lg:col-span-2' : ''}
              >
                <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/[0.08] h-full group">
                  <div
                    className={
                      isSpotlight
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                        : 'flex flex-col h-full justify-between'
                    }
                  >
                    {/* Main Info */}
                    <div className={isSpotlight ? 'lg:col-span-7' : ''}>
                      <div className="flex items-center justify-between mb-5 gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                            {getProjectIcon(project.id)}
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-[11px] font-mono font-semibold">
                            Rank #{project.rank || idx + 1}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.09] text-slate-300">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                        {sanitizeText(project.title)}
                      </h3>

                      <p className="text-slate-300 text-sm leading-relaxed mb-6">
                        {sanitizeText(project.description)}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] rounded-xl transition-all whitespace-nowrap"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 rounded-xl transition-colors whitespace-nowrap"
                          >
                            <GithubIcon className="w-3.5 h-3.5 text-slate-300" />
                            <span>Source Code</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Capabilities Panel */}
                    <div
                      className={
                        isSpotlight
                          ? 'lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#070B14]/80 border border-white/[0.08]'
                          : 'mt-6 p-4 rounded-xl bg-[#070B14]/70 border border-white/[0.06]'
                      }
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300 mb-3">
                        Key Capabilities
                      </div>
                      <div className={`grid grid-cols-1 ${isSpotlight ? 'gap-3' : 'sm:grid-cols-2 gap-2.5'}`}>
                        {project.features.slice(0, isSpotlight ? 6 : 4).map((feat, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{sanitizeText(feat)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
