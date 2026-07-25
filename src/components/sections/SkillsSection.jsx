import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Database, Wrench, ChevronRight } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData.js';

// Color palettes per category
const CATEGORY_CONFIG = {
  'Frontend Development': {
    icon: Layers,
    gradient: 'from-purple-500 to-violet-600',
    border: 'border-purple-500/30',
    glow: 'rgba(139,92,246,0.25)',
    badge: 'bg-purple-900/60 text-purple-200 border-purple-500/30',
    bar: 'from-purple-500 to-violet-400',
    accent: 'text-purple-400',
  },
  'Backend Development': {
    icon: Cpu,
    gradient: 'from-blue-500 to-indigo-600',
    border: 'border-blue-500/30',
    glow: 'rgba(59,130,246,0.25)',
    badge: 'bg-blue-900/60 text-blue-200 border-blue-500/30',
    bar: 'from-blue-500 to-indigo-400',
    accent: 'text-blue-400',
  },
  'Database & Cloud': {
    icon: Database,
    gradient: 'from-cyan-500 to-teal-600',
    border: 'border-cyan-500/30',
    glow: 'rgba(6,182,212,0.25)',
    badge: 'bg-cyan-900/60 text-cyan-200 border-cyan-500/30',
    bar: 'from-cyan-500 to-teal-400',
    accent: 'text-cyan-400',
  },
  'Tools & Libraries': {
    icon: Wrench,
    gradient: 'from-emerald-500 to-green-600',
    border: 'border-emerald-500/30',
    glow: 'rgba(16,185,129,0.25)',
    badge: 'bg-emerald-900/60 text-emerald-200 border-emerald-500/30',
    bar: 'from-emerald-500 to-green-400',
    accent: 'text-emerald-400',
  },
};

function getLevelLabel(level) {
  if (level >= 90) return 'Expert';
  if (level >= 80) return 'Advanced';
  if (level >= 70) return 'Proficient';
  return 'Intermediate';
}

function SkillBar({ name, level, bar, accent, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">{name}</span>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold ${accent}`}>{getLevelLabel(level)}</span>
          <span className="text-xs text-slate-500 font-mono">{level}%</span>
        </div>
      </div>
      <div className="h-2 rounded-full bg-slate-800/80 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${bar}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: delay + 0.1 }}
          style={{
            boxShadow: `0 0 12px rgba(139,92,246,0.4)`,
          }}
        />
      </div>
    </motion.div>
  );
}

function SkillCard({ catGroup, config, idx }) {
  const [hovered, setHovered] = useState(false);
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: idx * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden transition-all duration-500"
      style={{
        background: 'rgba(10, 15, 35, 0.75)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: hovered
          ? `0 20px 60px 0 ${config.glow}, 0 0 0 1px ${config.glow}`
          : '0 8px 32px 0 rgba(0,0,0,0.35)',
      }}
    >
      {/* Top gradient line */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${config.gradient}`} />

      {/* Card inner glow on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${config.glow} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 p-6">
        {/* Card Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-lg`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{catGroup.category}</h3>
              <p className={`text-xs font-medium ${config.accent}`}>{catGroup.skills.length} skills</p>
            </div>
          </div>
          <ChevronRight className={`w-4 h-4 ${config.accent} transition-transform duration-300 ${hovered ? 'translate-x-1' : ''}`} />
        </div>

        {/* Skill Bars */}
        <div className="space-y-4">
          {catGroup.skills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              bar={config.bar}
              accent={config.accent}
              delay={i * 0.06}
            />
          ))}
        </div>

        {/* Bottom badge row */}
        <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
          {catGroup.skills.map((skill) => (
            <span
              key={skill.name}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${config.badge} backdrop-blur-sm`}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)];

  const filteredCategories = SKILL_CATEGORIES.filter(
    (cat) => activeCategory === 'All' || activeCategory === cat.category
  );

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-cyan-500/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Technical Proficiency</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Skills &amp; <span className="gradient-text-cyan-purple">Capabilities</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4" />
          <p className="text-slate-400 text-sm mt-4 max-w-lg">
            A snapshot of my core technical skills, built through real-world projects, internships, and continuous self-learning.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const config = cat !== 'All' ? CATEGORY_CONFIG[cat] : null;
            const Icon = config?.icon;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-600/30 scale-105'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 border border-white/10 hover:border-white/20'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{cat}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Skill Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredCategories.map((catGroup, idx) => {
              const config = CATEGORY_CONFIG[catGroup.category] || CATEGORY_CONFIG['Tools & Libraries'];
              return (
                <SkillCard
                  key={catGroup.category}
                  catGroup={catGroup}
                  config={config}
                  idx={idx}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
