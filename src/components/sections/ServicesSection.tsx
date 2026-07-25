import { motion } from 'framer-motion';
import { Layout, Code, Sparkles, Globe, Zap, Database, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { TiltCard } from '../ui/TiltCard';

export function ServicesSection() {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-purple-400" />;
      case 'Code':
        return <Code className="w-6 h-6 text-blue-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-emerald-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-400" />;
      case 'Database':
        return <Database className="w-6 h-6 text-rose-400" />;
      default:
        return <Code className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Specialized Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Services & <span className="gradient-text-cyan-purple">Solutions</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard className="glass-card glass-card-hover rounded-2xl p-7 border border-white/10 flex flex-col justify-between h-full group relative">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 group-hover:border-purple-500/50 transition-colors shadow-md">
                      {getServiceIcon(srv.icon)}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-slate-300 text-sm font-light leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover:text-cyan-300">
                  <span>Custom Engineering</span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:animate-ping" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
