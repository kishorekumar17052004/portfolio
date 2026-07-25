import { FileText, Download, UserCheck, ShieldCheck, Terminal, MapPin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';

export function AboutSection({ onOpenResume }) {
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
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-10 items-center">

          {/* Card Left: Highlights & Stats */}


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
          </div>

        </div>
      </div>
    </section>
  );
}
