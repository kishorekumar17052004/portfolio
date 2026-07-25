import { Download } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons.jsx';

export function Footer() {
  const navSections = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certificates' },
    { label: 'GitHub', href: '#github' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8 text-slate-400 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">
          {/* Identity Column */}
          <div>
            <h2 className="text-white font-extrabold text-2xl mb-2">
              Kishorekumar A
            </h2>
            <p className="text-purple-400 text-sm font-semibold mb-4">
              MERN Full Stack Developer
            </p>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Navigation</h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navSections.map((sec) => (
                <a
                  key={sec.href}
                  href={sec.href}
                  className="text-sm text-slate-400 hover:text-white hover:text-cyan-400 transition-colors"
                >
                  {sec.label}
                </a>
              ))}
            </div>
          </div>

          {/* Resume & Socials Column */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Connect & Resume</h3>
            <div className="flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-purple-500/40 transition-colors"
                title="GitHub"
              >
                <GithubIcon className="w-5 h-5 text-purple-400" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-blue-500/40 transition-colors"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5 text-blue-400" />
              </a>

              <a
                href="/resume/resume.pdf"
                download="Kishorekumar_A_Resume.pdf"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-purple-700/30 border border-purple-500/30 text-purple-300 hover:bg-purple-700/50 text-sm font-bold transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-slate-400">Kishorekumar A</strong>. All rights reserved.
          </p>
          <p>
            Built with <span className="text-purple-400 font-bold">React</span>, <span className="text-cyan-400 font-bold">Three.js</span> & <span className="text-blue-400 font-bold">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
