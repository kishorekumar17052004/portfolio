import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, CheckCircle2, ShieldAlert, Workflow, Users, Activity } from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';
import { GithubIcon } from '../common/SocialIcons.jsx';

export function ProjectsSection() {
  const getProjectIcon = (id) => {
    switch (id) {
      case 'skillswap':
        return <Users className="w-6 h-6 text-purple-400" />;
      case 'devflow':
        return <Workflow className="w-6 h-6 text-blue-400" />;
      case 'cyber-attack-detection':
        return <ShieldAlert className="w-6 h-6 text-cyan-400" />;
      case 'mediqueue':
        return <Activity className="w-6 h-6 text-pink-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Handcrafted <span className="gradient-text-purple-blue">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base mt-3">
            Production-ready web applications built with scalable React architecture, custom hooks, real-time cloud databases, and machine learning telemetry.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-white/10 flex flex-col h-full justify-between relative group">
                
                {/* Header info */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300 shadow-md">
                      {getProjectIcon(project.id)}
                    </div>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* Features list */}
                  <div className="mb-6 space-y-2">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Key Highlights:
                    </div>
                    {project.features.slice(0, 4).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-slate-900/90 border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-xl transition-all shadow-md shadow-purple-600/20"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>

              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
