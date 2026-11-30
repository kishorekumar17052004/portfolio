import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Eye, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TypingText } from '../ui/TypingText.jsx';
import { TiltCard } from '../ui/TiltCard.jsx';
import { MagneticButton } from '../common/MagneticButton.jsx';

export function HeroSection({ onOpenResume }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] pt-20 lg:pt-24 pb-12 flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Focused Editorial Intro */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Headline + Kinetic Role */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-3">
              Hi, I&apos;m{' '}
              <span className="gradient-text-accent">{PERSONAL_INFO.name}</span>
            </h1>

            <div className="text-lg sm:text-2xl text-slate-300 mb-5 min-h-[2rem] flex items-center justify-center lg:justify-start">
              <TypingText titles={PERSONAL_INFO.typingTitles} />
            </div>

            {/* Concise Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mb-8 leading-relaxed">
              Building fast, scalable web applications with React, interactive 3D graphics, and the MERN Stack.
            </p>

            {/* Primary & Secondary CTAs */}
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
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="font-display font-bold text-base text-white leading-tight">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs font-mono text-sky-300 mt-0.5">
                      MERN Full Stack Developer
                    </p>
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
