import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Box, Eye, Mail, Sparkles, Zap } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TypingText } from '../ui/TypingText.jsx';
import { TiltCard } from '../ui/TiltCard.jsx';
import { MagneticButton } from '../common/MagneticButton.jsx';

export function HeroSection({
  onOpenResume,
  wireframeMode = false,
  onToggleWireframe,
  speedBoost = false,
  onToggleSpeedBoost,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] pt-20 lg:pt-24 pb-12 flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Focused Editorial Intro (Max 4 text elements) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* 1. Eyebrow: Availability Signal */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 mb-5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Full-time Roles &amp; Projects</span>
            </div>

            {/* 2. Headline + Kinetic Role */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-3">
              Hi, I&apos;m{' '}
              <span className="gradient-text-accent">{PERSONAL_INFO.name}</span>
            </h1>

            <div className="text-lg sm:text-2xl text-slate-300 mb-5 min-h-[2rem] flex items-center justify-center lg:justify-start">
              <TypingText titles={PERSONAL_INFO.typingTitles} />
            </div>

            {/* 3. Concise Subtext (<= 20 words) */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mb-8 leading-relaxed">
              Building fast, scalable web applications with React, interactive 3D graphics, and the MERN Stack.
            </p>

            {/* 4. Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 justify-center lg:justify-start">
              <MagneticButton
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/25 cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                <span>Preview Resume</span>
              </MagneticButton>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] hover:border-white/25 active:scale-[0.98] text-slate-100 hover:text-white font-semibold text-sm transition-all backdrop-blur-md whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Spatial Portrait Stage */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[340px] sm:max-w-[365px] perspective-1200">
              <TiltCard
                intensity={10}
                className="glass-card rounded-2xl p-3 border border-white/12 shadow-2xl"
              >
                <div className="relative rounded-xl overflow-hidden bg-[#080C17] aspect-[4/4.6]">
                  <img
                    src="/hero-avatar.png"
                    alt="Kishorekumar A portrait"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/15 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-base text-white leading-tight">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="text-xs font-mono text-sky-300 mt-0.5">
                        React / Node.js / Three.js
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-mono backdrop-blur-md whitespace-nowrap">
                      Open to Work
                    </span>
                  </div>
                </div>

                {/* Interactive 3D Stage Controls */}
                <div className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 px-1">
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <span>3D Stage</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onToggleWireframe}
                      aria-pressed={wireframeMode}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                        wireframeMode
                          ? 'bg-indigo-600/30 border-indigo-400/50 text-indigo-200'
                          : 'bg-white/[0.04] border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Box className="w-3 h-3" />
                      <span>Mesh</span>
                    </button>

                    <button
                      type="button"
                      onClick={onToggleSpeedBoost}
                      aria-pressed={speedBoost}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                        speedBoost
                          ? 'bg-sky-500/25 border-sky-400/50 text-sky-200'
                          : 'bg-white/[0.04] border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Zap className="w-3 h-3" />
                      <span>Orbit</span>
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
