import { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { GithubIcon, LinkedinIcon } from './SocialIcons.jsx';

function LogoMark() {
  return (
    <svg viewBox="0 0 80 80" className="w-8 h-8" aria-hidden="true">
      <rect x="10" y="10" width="60" height="60" rx="18" fill="url(#logoGradient)" />
      <path d="M25 26h12l8 10-8 10H25l8-10-8-10Z" fill="#fff" opacity="0.95" />
      <path d="M43 26h12l-8 10 8 10H43l-8-10 8-10Z" fill="#cbd5e1" opacity="0.9" />
      <defs>
        <linearGradient id="logoGradient" x1="10" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'GitHub', href: '#github' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const handleNavLinkClick = (event, href) => {
    if (!href.startsWith('#')) {
      return;
    }

    event.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (!targetElement) {
      window.history.replaceState({}, '', href);
      return;
    }

    window.setTimeout(() => {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      window.history.replaceState({}, '', href);
    }, 120);
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);

          const sections = NAV_LINKS.map((link) => link.href.substring(1));
          const scrollPosition = window.scrollY + 220;

          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPosition >= top && scrollPosition < top + height) {
                setActiveSection(section);
                break;
              }
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050816]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl shadow-purple-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between min-[1500px]:grid min-[1500px]:grid-cols-[minmax(250px,1fr)_auto_minmax(350px,1fr)] min-[1500px]:gap-10">
        {/* Brand Logo with 3D Canvas */}
        <a
          href="#hero"
          onClick={(event) => handleNavLinkClick(event, '#hero')}
          className="flex items-center gap-3 group min-[1500px]:justify-self-start"
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-900/30 border border-purple-500/30 group-hover:border-cyan-400/50 transition-colors shadow-lg shadow-purple-500/20">
            <LogoMark />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg text-white tracking-wide group-hover:text-cyan-400 transition-colors flex items-center gap-1.5 whitespace-nowrap">
              Kishorekumar A
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            </span>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium whitespace-nowrap">
              MERN Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden min-[1500px]:flex items-center gap-1 bg-slate-900/50 p-1.5 rounded-full border border-white/5 backdrop-blur-md min-[1500px]:justify-self-center">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) => handleNavLinkClick(event, link.href)}
                className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-md shadow-purple-500/30 -z-10" />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions & Social Icons */}
        <div className="hidden min-[1500px]:flex items-center gap-3 min-[1500px]:justify-self-end">
          {/* Social Quick Links */}
          <div className="flex items-center gap-2 border-r border-white/10 pr-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-white hover:bg-purple-500/10 rounded-lg transition-colors"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

          {/* View Resume Button */}
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3.5 py-px text-xs font-semibold text-purple-300 hover:text-white bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 rounded-lg transition-all"
          >
            <FileText className="w-3.5 h-3.5 text-purple-400" />
            <span>View Resume</span>
          </button>

          {/* Download Resume Button */}
          <a
            href={PERSONAL_INFO.resumePdf}
            download="Kishorekumar_A_Resume.pdf"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-lg transition-all shadow-lg shadow-purple-600/30"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="ml-auto min-[1500px]:hidden p-2 text-slate-300 hover:text-white bg-slate-800/80 rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="min-[1500px]:hidden bg-[#0a0f24] border-b border-white/10 px-6 py-6">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavLinkClick(event, link.href)}
                  className="text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-purple-300 bg-purple-950/50 border border-purple-500/40 rounded-xl"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </button>

                <a
                  href={PERSONAL_INFO.resumePdf}
                  download="Kishorekumar_A_Resume.pdf"
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl shadow-lg shadow-purple-600/30"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
        </div>
      )}
    </header>
  );
}
