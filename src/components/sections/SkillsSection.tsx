import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { CircularProgress } from '../ui/CircularProgress';
import { TiltCard } from '../ui/TiltCard';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)];

  const getCategoryIcon = (catName: string) => {
    switch (catName) {
      case 'Frontend Development':
        return <Layers className="w-4 h-4 text-purple-400" />;
      case 'Backend Development':
        return <Cpu className="w-4 h-4 text-blue-400" />;
      case 'Database & Cloud':
        return <Database className="w-4 h-4 text-cyan-400" />;
      case 'Tools & Libraries':
        return <Wrench className="w-4 h-4 text-emerald-400" />;
      default:
        return <Cpu className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Technical Proficiency</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Skills & <span className="gradient-text-cyan-purple">Capabilities</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-600/30 scale-105'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 border border-white/10'
                }`}
              >
                {cat !== 'All' && getCategoryIcon(cat)}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Category Cards & Circular Progress Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.filter(
            (cat) => activeCategory === 'All' || activeCategory === cat.category
          ).map((catGroup, idx) => (
            <motion.div
              key={catGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-purple-600/20 border border-purple-500/30">
                    {getCategoryIcon(catGroup.category)}
                  </div>
                  <h3 className="text-xl font-bold text-white">{catGroup.category}</h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 items-center justify-items-center">
                  {catGroup.skills.map((skill) => (
                    <CircularProgress
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      size={100}
                      strokeWidth={7}
                    />
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
