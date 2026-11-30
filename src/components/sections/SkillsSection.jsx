import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Layers, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData.js';

const CATEGORY_CONFIG = {
  'Frontend Development': {
    icon: Layers,
    badgeColor: 'text-indigo-300 bg-indigo-500/12 border-indigo-400/25',
    barColor: 'from-indigo-500 to-sky-400',
  },
  'Backend Development': {
    icon: Cpu,
    badgeColor: 'text-sky-300 bg-sky-500/12 border-sky-400/25',
    barColor: 'from-sky-500 to-indigo-400',
  },
  'Database & Cloud': {
    icon: Database,
    badgeColor: 'text-cyan-300 bg-cyan-500/12 border-cyan-400/25',
    barColor: 'from-cyan-400 to-sky-500',
  },
  'Tools & Libraries': {
    icon: Wrench,
    badgeColor: 'text-emerald-300 bg-emerald-500/12 border-emerald-400/25',
    barColor: 'from-emerald-400 to-cyan-400',
  },
};

function getProficiencyTag(level) {
  if (level >= 90) return 'Advanced';
  if (level >= 80) return 'Proficient';
  return 'Competent';
}

function SkillWorkbench({ catGroup, config, reduceMotion }) {
  const Icon = config.icon;

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-white/[0.08] flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.07]">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${config.badgeColor}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-white tracking-tight">{catGroup.category}</h3>
            <p className="text-xs text-slate-400 font-mono">{catGroup.skills.length} Technologies</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {catGroup.skills.map((skill, idx) => (
          <div key={skill.name} className="group/item">
            <div className="flex items-center justify-between mb-1.5 gap-2">
              <span className="text-sm font-medium text-slate-200 group-hover/item:text-white transition-colors truncate">
                {skill.name}
              </span>
              <span className="text-[11px] font-mono text-slate-400 shrink-0">
                {getProficiencyTag(skill.level)} · {skill.level}%
              </span>
            </div>
            <div className="h-[3px] rounded-full bg-white/[0.07] overflow-hidden">
              <motion.div
                initial={reduceMotion ? { width: `${skill.level}%` } : { width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full rounded-full bg-gradient-to-r ${config.barColor}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const reduceMotion = useReducedMotion();

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)];

  const filteredCategories = SKILL_CATEGORIES.filter(
    (cat) => activeCategory === 'All' || activeCategory === cat.category
  );

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Skills &amp; <span className="gradient-text-accent">Proficiency</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2.5 max-w-xl">
              Core engineering stack refined across production web applications, REST APIs, and 3D interactive UI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'bg-[#0D1322]/85 hover:bg-[#141C33] text-slate-300 border border-white/[0.08]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-tab-pill"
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

        {/* Skills Workbench Grid */}
        <div className={`grid grid-cols-1 ${filteredCategories.length > 1 ? 'lg:grid-cols-2' : ''} gap-6`}>
          {filteredCategories.map((catGroup) => {
            const config = CATEGORY_CONFIG[catGroup.category] || CATEGORY_CONFIG['Tools & Libraries'];
            return (
              <SkillWorkbench
                key={catGroup.category}
                catGroup={catGroup}
                config={config}
                reduceMotion={reduceMotion}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
