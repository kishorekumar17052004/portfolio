import { Download, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { GithubIcon, LinkedinIcon } from './SocialIcons.jsx';

export function Footer() {
  const navSections = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certificates' },
    { label: 'GitHub', href: '#github' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#05080F]/90 backdrop-blur-md border-t border-white/[0.08] pt-14 pb-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Identity Column */}
          <div className="md:col-span-5">
            <h2 className="text-white font-display font-bold text-lg mb-1 tracking-tight">
              {PERSONAL_INFO.name}
            </h2>
            <p className="text-indigo-400 text-xs font-mono mb-3">
              Frontend &amp; MERN Stack Developer
            </p>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm mb-4">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for Full-time &amp; Freelance Roles</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-3.5">
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navSections.map((sec) => (
                <a
                  key={sec.href}
                  href={sec.href}
                  className="text-xs text-slate-400 hover:text-white transition-colors"
                >
                  {sec.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-3.5">
                Profiles &amp; CV
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[#0D1322] border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20 transition-colors"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[#0D1322] border border-white/[0.08] text-slate-400 hover:text-sky-400 hover:border-white/20 transition-colors"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4 text-sky-400" />
                </a>

                <a
                  href={PERSONAL_INFO.resumePdf}
                  download="Kishorekumar_A_Resume.pdf"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-slate-200 hover:text-white text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="self-start flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-indigo-300 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-2">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React, Three.js &amp; Tailwind CSS.
          </p>
          <p className="text-slate-500">
            {PERSONAL_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
