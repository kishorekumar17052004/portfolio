import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { FileText, Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { GithubIcon, LinkedinIcon } from './SocialIcons.jsx';

function LogoMark() {
  return (
    <img src="/logo.jpg" alt="Kishorekumar A Logo" className="w-7 h-7 rounded-lg object-cover" />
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
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isScrolled = latest > 24;
    setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const sectionIds = ['hero', ...NAV_LINKS.map((link) => link.href.substring(1))];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavLinkClick = (event, href) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (!targetElement) {
      window.history.replaceState({}, '', href);
      return;
    }

    window.setTimeout(() => {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState({}, '', href);
    }, 60);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070A12]/88 backdrop-blur-xl border-b border-white/[0.08] py-2.5 shadow-lg shadow-black/40'
          : 'bg-transparent py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <a
          href="#hero"
          onClick={(event) => handleNavLinkClick(event, '#hero')}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl p-1 shrink-0"
        >
          <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-indigo-500/50 transition-colors">
            <LogoMark />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-sm tracking-tight text-white group-hover:text-indigo-300 transition-colors whitespace-nowrap">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase whitespace-nowrap">
              MERN Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 bg-[#0D1322]/85 px-1.5 py-1 rounded-full border border-white/[0.08] backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) => handleNavLinkClick(event, link.href)}
                className={`relative px-2.5 xl:px-3 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-indigo-600/30 border border-indigo-400/40 -z-10"
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions & Social Icons */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 border-r border-white/10 pr-2">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-slate-400 hover:text-sky-400 hover:bg-white/[0.06] rounded-lg transition-colors"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 hover:border-white/20 rounded-xl transition-all cursor-pointer whitespace-nowrap active:scale-[0.98]"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span>Resume</span>
          </button>

          <a
            href={PERSONAL_INFO.resumePdf}
            download="Kishorekumar_A_Resume.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] rounded-xl transition-all shadow-sm whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          className="lg:hidden p-2 text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 rounded-xl cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0F1D]/96 backdrop-blur-xl border-b border-white/10 px-5 py-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavLinkClick(event, link.href)}
                  className={`text-sm font-medium py-2.5 px-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/30 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/10 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-slate-200 bg-white/[0.06] border border-white/10 rounded-xl cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                <span>View Resume</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePdf}
                download="Kishorekumar_A_Resume.pdf"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl text-center"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>

            <div className="pt-3 flex items-center justify-center gap-5 text-xs text-slate-400">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white">
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <span className="text-white/20">/</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white">
                <LinkedinIcon className="w-3.5 h-3.5 text-sky-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
