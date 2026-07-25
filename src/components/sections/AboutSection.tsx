import { FileText, Download, UserCheck, ShieldCheck, Terminal, MapPin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { TiltCard } from '../ui/TiltCard';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Recruiter Spotlight</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            About <span className="gradient-text-purple-blue">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Card Left: Highlights & Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10 relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-500 p-0.5 shadow-lg shadow-purple-600/30">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-black text-2xl text-cyan-400">
                    KA
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs font-medium text-cyan-400">Frontend / React Developer</p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-purple-400" />
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Contact Info Pills */}
              <div className="flex flex-col gap-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-white/5">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-purple-400" />
                    Email:
                  </span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="font-medium text-cyan-400 hover:underline">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-white/5">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    Phone:
                  </span>
                  <span className="font-medium text-slate-200">{PERSONAL_INFO.phone}</span>
                </div>
              </div>
            </TiltCard>

            {/* Specialization Tags */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-xl border border-purple-500/20 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-purple-600/20 text-purple-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Component Architecture</div>
                  <div className="text-[11px] text-slate-400">React & Context API</div>
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl border border-cyan-500/20 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-600/20 text-cyan-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Cybersecurity & AI</div>
                  <div className="text-[11px] text-slate-400">Threat Detection Dashboard</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Right: Recruiter Summary & Action Buttons */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Building Scalable, Modern Web Interfaces with <span className="text-purple-400">React & MERN</span>
            </h3>

            <p className="text-slate-300 leading-relaxed mb-6 font-light text-base">
              {PERSONAL_INFO.summary}
            </p>

            <p className="text-slate-300 leading-relaxed mb-8 font-light text-base">
              I specialize in transforming complex requirements into slick, component-driven web applications. From building real-time skill matching platforms like <span className="text-cyan-400 font-semibold">SkillSwap</span> to developer productivity engines (<span className="text-cyan-400 font-semibold">DevFlow</span>) and ML-powered security telemetry tools, I write clean, maintainable, and high-performance code.
            </p>

            {/* Resume Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl transition-all shadow-lg shadow-purple-600/30"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePdf}
                download="Kishorekumar_A_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
