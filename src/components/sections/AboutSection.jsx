import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Layers, Terminal } from 'lucide-react';
import { PERSONAL_INFO, services } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';

const CORE_COMPETENCIES = [
  'Component Architecture',
  'State Management',
  'RESTful Integration',
  'Responsive Design',
  'Performance Tuning',
  'Clean Code Practices',
];

export function AboutSection({ onOpenResume }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Section Heading (No repetitive eyebrow) */}
        <div className="mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text-accent">Me</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2.5 max-w-2xl">
            Engineering reliable, component-driven web applications with React, MERN, and spatial interfaces.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Narrative & Core Engineering Pillars */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] flex-1">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">
                Transforming ideas into fast, maintainable products with{' '}
                <span className="text-indigo-300">React &amp; MERN</span>
              </h3>

              <p className="text-slate-300 leading-relaxed mb-4 text-sm sm:text-base">
                {PERSONAL_INFO.summary}
              </p>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                From building real-time skill matching platforms like{' '}
                <span className="text-sky-300 font-semibold">SkillSwap</span> to developer productivity suites (
                <span className="text-sky-300 font-semibold">DevFlow</span>) and ML-powered security telemetry tools, I focus on clean architecture and 60fps user experiences.
              </p>
            </div>

            {/* Two Primary Pillars from portfolioData */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="glass-card glass-card-hover rounded-2xl p-5 border border-white/[0.08] flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-500/12 border border-indigo-400/25 text-indigo-300 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">{title}</h4>
                    <p className="text-xs text-slate-400 font-mono mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 5 Cols: 3D Tilt Snapshot Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-white/[0.08] h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.08]">
                  <div className="p-2.5 rounded-xl bg-indigo-500/12 border border-indigo-400/25 text-indigo-300">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white">Developer Snapshot</h4>
                    <p className="text-xs text-slate-400 font-mono">Profile Specifications</p>
                  </div>
                </div>

                <dl className="space-y-3.5 text-xs font-mono">
                  <div className="flex items-start justify-between gap-3 py-2 border-b border-white/[0.05]">
                    <dt className="text-slate-400">Role</dt>
                    <dd className="text-white font-medium text-right">Frontend &amp; MERN Stack</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2 border-b border-white/[0.05]">
                    <dt className="text-slate-400">Location</dt>
                    <dd className="text-slate-200 text-right">{PERSONAL_INFO.location}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2 border-b border-white/[0.05]">
                    <dt className="text-slate-400">Education</dt>
                    <dd className="text-slate-200 text-right">B.Tech IT (2022-2026)</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2 border-b border-white/[0.05]">
                    <dt className="text-slate-400">Focus Areas</dt>
                    <dd className="text-indigo-300 text-right">React, State, APIs, 3D UI</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2">
                    <dt className="text-slate-400">Status</dt>
                    <dd className="text-emerald-400 font-semibold text-right">Open to Opportunities</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="text-xs font-semibold text-indigo-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Review Complete Resume</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Core Competencies Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CORE_COMPETENCIES.map((item) => (
            <div
              key={item}
              className="px-3.5 py-3 rounded-xl bg-[#0D1322]/75 border border-white/[0.07] flex items-center gap-2 text-xs text-slate-200 font-medium"
            >
              <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
