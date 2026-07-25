import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, Briefcase, Sparkles, Shield, Cpu, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { TypingText } from '../ui/TypingText';
import { Logo3D } from '../3d/Logo3D';
import { MagneticButton } from '../common/MagneticButton';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-semibold mb-6 shadow-lg shadow-purple-950/50 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-white">Available for Hire & Full-Time Roles</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>

            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-none">
              Hi, I'm <br />
              <span className="gradient-text-purple-blue drop-shadow-lg">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Dynamic Typewriter Title */}
            <div className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 mb-6 h-12 flex items-center justify-center lg:justify-start gap-2">
              <TypingText titles={PERSONAL_INFO.typingTitles} />
            </div>

            {/* Professional Tagline & Summary Snippet */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed font-light">
              {PERSONAL_INFO.tagline} Empowering businesses with ultra-responsive user interfaces, robust architecture, modern 3D graphics, AI telemetry dashboards, and security-first frontend design.
            </p>

            {/* Action Buttons Grid */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto">
              {/* Download Resume Button */}
              <MagneticButton
                href={PERSONAL_INFO.resumePdf}
                download="Kishorekumar_A_Resume.pdf"
                className="flex items-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 rounded-xl shadow-xl shadow-purple-600/30 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </MagneticButton>

              {/* View Projects Button */}
              <MagneticButton
                href="#projects"
                className="flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-xl transition-all shadow-lg"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </MagneticButton>

              {/* Contact Me */}
              <MagneticButton
                href="#contact"
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-purple-300 hover:text-white bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 rounded-xl transition-all"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Contact Me</span>
              </MagneticButton>

              {/* Hire Me */}
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 rounded-xl transition-all"
              >
                <Briefcase className="w-4 h-4 text-cyan-400" />
                <span>Hire Me</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-white">B.Tech IT</div>
                <div className="text-xs text-slate-400">SRG Engg (2022-26)</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-cyan-400">3+</div>
                <div className="text-xs text-slate-400">Featured Apps</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-purple-400">100%</div>
                <div className="text-xs text-slate-400">Clean Architecture</div>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Canvas Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            {/* Outer Glowing Hexagon Frame */}
            <div className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] flex items-center justify-center">
              {/* Spinning Ambient Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/30 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-cyan-400/20 animate-[spin_15s_linear_infinite_reverse]" />
              
              {/* 3D Custom Logo Canvas */}
              <Logo3D className="w-full h-full" />

              {/* Floating Feature Badges */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 -left-2 glass-card px-4 py-2 rounded-xl border border-purple-500/40 flex items-center gap-2 text-xs font-semibold text-purple-300 shadow-xl"
              >
                <Code2 className="w-4 h-4 text-purple-400" />
                <span>React.js & MERN Expert</span>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -right-2 glass-card px-4 py-2 rounded-xl border border-cyan-400/40 flex items-center gap-2 text-xs font-semibold text-cyan-300 shadow-xl"
              >
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>AI & Cyber Security</span>
              </motion.div>

              <motion.div
                animate={{ x: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/2 -right-6 glass-card px-3 py-1.5 rounded-lg border border-blue-500/40 flex items-center gap-1.5 text-[11px] font-semibold text-blue-300 shadow-lg"
              >
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                <span>Three.js 3D</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
