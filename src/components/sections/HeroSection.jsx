import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, Briefcase, Sparkles, Shield, Cpu, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TypingText } from '../ui/TypingText.jsx';
import { Logo3D } from '../3d/Logo3D.jsx';
import { BackgroundParticles } from '../3d/BackgroundParticles.jsx';
import { MagneticButton } from '../common/MagneticButton.jsx';

export function HeroSection({ onOpenResume }) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <BackgroundParticles />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(100vw,780px)] h-[min(100vw,780px)] bg-purple-600/25 rounded-full blur-[120px] pointer-events-none z-[1]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(80vw,520px)] h-[min(80vw,520px)] bg-cyan-500/15 rounded-full blur-[90px] pointer-events-none z-[1]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        className="absolute inset-0 z-[1] pointer-events-none flex items-center justify-center"
        aria-hidden
      >
        <div className="relative w-[min(95vw,440px)] h-[min(95vw,440px)] sm:w-[520px] sm:h-[520px] lg:w-[640px] lg:h-[640px] xl:w-[720px] xl:h-[720px]">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/40 animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-cyan-400/35 animate-[spin_15s_linear_infinite_reverse]" />
          <Logo3D className="w-full h-full" />
        </div>
      </motion.div>

      <div
        className="absolute inset-0 z-[2] pointer-events-none bg-[radial-gradient(ellipse_85%_75%_at_22%_50%,#050816_0%,rgba(5,8,22,0.55)_42%,transparent_72%)]"
        aria-hidden
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-semibold mb-6 shadow-lg shadow-purple-950/50 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-white">Available for Hire & Full-Time Roles</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-none">
              Hi, I'm <br />
              <span className="gradient-text-purple-blue drop-shadow-lg">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            <div className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 mb-6 h-12 flex items-center justify-center lg:justify-start gap-2">
              <TypingText titles={PERSONAL_INFO.typingTitles} />
            </div>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed font-light">
              {PERSONAL_INFO.tagline} Empowering businesses with ultra-responsive user interfaces, robust architecture, modern 3D graphics, AI telemetry dashboards, and security-first frontend design.
            </p>
          </motion.div>

          <div className="hidden lg:block lg:col-span-5 min-h-[320px]" aria-hidden />
        </div>
      </div>
    </section>
  );
}
