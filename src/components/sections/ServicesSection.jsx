import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code, Database, Globe, Layout, Sparkles, Zap } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData.js';

function getServiceIcon(iconName) {
  switch (iconName) {
    case 'Layout':
      return <Layout className="w-5 h-5 text-indigo-300" />;
    case 'Code':
      return <Code className="w-5 h-5 text-sky-300" />;
    case 'Sparkles':
      return <Sparkles className="w-5 h-5 text-cyan-300" />;
    case 'Globe':
      return <Globe className="w-5 h-5 text-emerald-300" />;
    case 'Zap':
      return <Zap className="w-5 h-5 text-amber-300" />;
    case 'Database':
      return <Database className="w-5 h-5 text-indigo-300" />;
    default:
      return <Code className="w-5 h-5 text-indigo-300" />;
  }
}

export function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Services &amp; <span className="gradient-text-accent">Solutions</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2.5 max-w-xl">
            End-to-end frontend engineering, API orchestration, and high-frame-rate web experiences.
          </p>
        </div>

        {/* Architectural Grid with Top Accent Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv, idx) => (
            <motion.a
              key={srv.id}
              href="#contact"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative rounded-2xl p-6 sm:p-7 bg-[#0D1322]/60 hover:bg-[#131C32]/85 border border-white/[0.07] hover:border-indigo-400/35 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    {getServiceIcon(srv.icon)}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-indigo-200 transition-colors">
                  {srv.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Architecture</span>
                <span className="text-indigo-300">Discuss scope</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
