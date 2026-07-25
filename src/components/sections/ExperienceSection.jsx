import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>Professional Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Work <span className="gradient-text-purple-blue">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative"
            >
              {/* Glowing Timeline Marker Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-purple-600 border-4 border-[#050816] shadow-lg shadow-purple-600/50 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
              </div>

              {/* Timeline Card */}
              <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-900/40 text-purple-300 border border-purple-500/30 uppercase tracking-wider mb-2 inline-block">
                      {exp.badge}
                    </span>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <h4 className="text-base font-semibold text-cyan-400 mt-1">{exp.company}</h4>
                  </div>

                  <div className="flex flex-col items-start sm:items-end text-xs text-slate-400 gap-1.5">
                    <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-white/5">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  {exp.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-slate-300 font-light">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </div>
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
