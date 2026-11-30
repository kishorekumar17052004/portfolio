import { motion, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData.js';

function sanitizeText(value) {
  return String(value || '').replace(/[—–]/g, '-');
}

export function CertificationsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="certificates" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="gradient-text-accent">Certifications</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2.5 max-w-xl">
            Verified credentials across AI, cloud computing, and modern web engineering.
          </p>
        </div>

        {/* Clean Hairline Credential Band (no heavy card repetition) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/[0.1] pt-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col justify-between p-5 rounded-2xl bg-[#0D1322]/55 hover:bg-[#11192E]/80 border border-white/[0.06] hover:border-indigo-400/30 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center text-indigo-300">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-white mb-1 group-hover:text-indigo-200 transition-colors">
                  {sanitizeText(cert.title)}
                </h3>
                <p className="text-xs font-mono text-slate-400">{cert.issuer}</p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Issued {cert.date || 'Verified'}</span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Completed</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
