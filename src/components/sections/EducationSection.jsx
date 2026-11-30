import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/portfolioData.js';

function sanitizeText(value) {
  return String(value || '').replace(/[—–]/g, '-');
}

export function EducationSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-16 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic <span className="gradient-text-accent">Education</span>
          </h2>
        </div>

        <div className="space-y-5">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-sky-300" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {sanitizeText(edu.degree)}
                  </h3>
                  <p className="text-sm font-semibold text-sky-300 mt-1">{edu.institution}</p>
                  <p className="text-slate-300 text-sm mt-2.5 max-w-xl leading-relaxed">
                    {sanitizeText(edu.details)}
                  </p>
                </div>
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between gap-2.5 pt-4 md:pt-0 border-t md:border-t-0 border-white/[0.07] shrink-0 font-mono">
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-200 px-3 py-1.5 rounded-lg bg-[#070B14] border border-white/[0.08]">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{sanitizeText(edu.period)}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-400/25 text-emerald-300">
                  <Award className="w-3.5 h-3.5" />
                  <span>{edu.cgpa}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
