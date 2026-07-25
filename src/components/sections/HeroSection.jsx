import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, Sparkles, Code2, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TypingText } from '../ui/TypingText.jsx';
import { Logo3D } from '../3d/Logo3D.jsx';
import { BackgroundParticles } from '../3d/BackgroundParticles.jsx';
import { services } from '../../data/portfolioData.js';

export function HeroSection({ onOpenResume }) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <BackgroundParticles />

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />

      {/* 3D Logo background (centered, subtle) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        className="absolute inset-0 z-[1] pointer-events-none flex items-center justify-end pr-8 lg:pr-16"
        aria-hidden
      >
        <div className="relative w-[min(80vw,480px)] h-[min(80vw,480px)] sm:w-[520px] sm:h-[520px] opacity-30">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/40 animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-cyan-400/35 animate-[spin_15s_linear_infinite_reverse]" />
          <Logo3D className="w-full h-full" />
        </div>
      </motion.div>

      {/* Left gradient overlay to separate text from avatar */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 80% at 20% 50%, #050816 0%, rgba(5,8,22,0.75) 50%, transparent 80%)',
        }}
        aria-hidden
      />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-12rem)]">

          {/* ── LEFT COLUMN — Text Content ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Available badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-semibold mb-6 shadow-lg shadow-purple-950/50 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-white">Available for Hire &amp; Full-Time Roles</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-none">
              Hi, I'm <br />
              <span className="gradient-text-purple-blue drop-shadow-lg">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Typing animation */}
            <div className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 mb-6 h-12 flex items-center justify-center lg:justify-start gap-2">
              <TypingText titles={PERSONAL_INFO.typingTitles} />
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mb-8 leading-relaxed font-light">
              {PERSONAL_INFO.tagline} Empowering businesses with ultra-responsive user interfaces, robust architecture, modern 3D graphics, AI telemetry dashboards, and security-first frontend design.
            </p>

            {/* Service pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mb-10 w-full">
              {services.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl border border-white/10
                   bg-white/5 backdrop-blur-xl
                   p-5 hover:border-cyan-400/40
                   hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-cyan-500/20">
                      <Icon className="w-5 h-5 text-cyan-300" />
                    </div>
                    <h3 className="font-semibold text-white">{title}</h3>
                  </div>
                  <p className="text-sm text-slate-400">{desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30 transition-all hover:scale-105 hover:shadow-purple-500/40"
              >
                <Download className="w-4 h-4" />
                View Resume
              </button>
              <a
                href="#contact"
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-cyan-400/40 text-white font-bold text-sm backdrop-blur-sm transition-all hover:scale-105"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                Contact Me
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN — Avatar Image ── */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[420px] h-[420px] rounded-full bg-purple-600/15 blur-[80px]" />
            </div>

            {/* Rotating decorative rings */}
            <div className="absolute w-[440px] h-[440px] rounded-full border border-dashed border-purple-500/30 animate-[spin_25s_linear_infinite]" />
            <div className="absolute w-[380px] h-[380px] rounded-full border border-cyan-400/20 animate-[spin_18s_linear_infinite_reverse]" />

            {/* Floating tech badges */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-purple-900/80 border border-purple-400/40 text-purple-200 text-xs font-bold backdrop-blur-md shadow-lg"
            >
              ⚛️ React.js
            </motion.div>
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-8 right-0 px-3 py-1.5 rounded-full bg-cyan-900/80 border border-cyan-400/40 text-cyan-200 text-xs font-bold backdrop-blur-md shadow-lg"
            >
              🌐 MERN Stack
            </motion.div>
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-16 left-0 px-3 py-1.5 rounded-full bg-blue-900/80 border border-blue-400/40 text-blue-200 text-xs font-bold backdrop-blur-md shadow-lg"
            >
              🔥 Firebase
            </motion.div>
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute bottom-8 right-4 px-3 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-400/40 text-emerald-200 text-xs font-bold backdrop-blur-md shadow-lg"
            >
              🤖 AI/ML
            </motion.div>

            {/* Avatar card */}
            <div className="relative w-[340px] h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/40 backdrop-blur-sm">
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/40 via-transparent to-transparent z-10 pointer-events-none" />

              <img
                src="/hero-avatar.jpg"
                alt="Kishorekumar A - Frontend Developer"
                className="w-full h-full object-cover object-top"
              />

              {/* Bottom info chip */}
              <div className="absolute bottom-4 left-4 right-4 z-20 px-4 py-3 rounded-2xl bg-[#050816]/80 backdrop-blur-xl border border-white/10 flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <div>
                  <p className="text-white font-bold text-sm">Kishorekumar A</p>
                  <p className="text-slate-400 text-xs">MERN Stack Developer • Open to Work</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
