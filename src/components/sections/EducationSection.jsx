import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';

export function EducationSection() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Education <span className="gradient-text-cyan-purple">Background</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 gap-8">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10 relative">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-2xl bg-purple-900/40 border border-purple-500/30 text-purple-300 shrink-0">
                      <GraduationCap className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                      <h4 className="text-lg font-semibold text-purple-400 mt-1">{edu.institution}</h4>
                      <p className="text-slate-300 text-sm font-light mt-2 max-w-2xl">{edu.details}</p>
                    </div>
                  </div>

                  <div className="flex md:flex-col items-start md:items-end justify-between md:justify-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-white/10 shrink-0">
                    <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{edu.period}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600/30 to-cyan-600/30 border border-cyan-400/40 text-cyan-300">
                      <Award className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{edu.cgpa}</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
