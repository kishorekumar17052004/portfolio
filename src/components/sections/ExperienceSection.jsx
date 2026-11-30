import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';

function sanitizeText(value) {
  return String(value || '').replace(/[—–]/g, '-');
}

export function ExperienceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Left-Aligned Heading */}
        <div className="mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="gradient-text-accent">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2.5 max-w-xl">
            Hands-on engineering delivery across cloud-native web apps, AI integration, and agile team workflows.
          </p>
        </div>

        {/* Timeline Rail */}
        <div className="relative border-l border-indigo-500/30 ml-3 sm:ml-5 pl-6 sm:pl-9 space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[43px] top-2 w-3.5 h-3.5 rounded-full bg-indigo-500 ring-4 ring-[#070A12]"
              />

              <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-indigo-500/12 text-indigo-300 border border-indigo-400/25 mb-2.5">
                      {exp.badge}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm font-semibold text-sky-300 mt-0.5">{exp.company}</p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end text-xs text-slate-300 gap-1.5 font-mono shrink-0">
                    <span className="inline-flex items-center gap-1.5 bg-[#070B14] px-3 py-1.5 rounded-lg border border-white/[0.08]">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {sanitizeText(exp.period)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-400 px-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-white/[0.07]">
                  {exp.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                      <span>{sanitizeText(highlight)}</span>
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
