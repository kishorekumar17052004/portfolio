import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/common/Navbar.jsx';
import { HeroSection } from './components/sections/HeroSection.jsx';
import { AboutSection } from './components/sections/AboutSection.jsx';
import { SkillsSection } from './components/sections/SkillsSection.jsx';
import { Footer } from './components/common/Footer.jsx';
import { createLazySection } from './components/common/LazySection.jsx';

const ResumeModal = lazy(() => import('./components/common/ResumeModal.jsx').then((module) => ({ default: module.ResumeModal })));

const LazyProjectsSection = createLazySection(() => import('./components/sections/ProjectsSection.jsx').then((module) => ({ default: module.ProjectsSection })));
const LazyExperienceSection = createLazySection(() => import('./components/sections/ExperienceSection.jsx').then((module) => ({ default: module.ExperienceSection })));
const LazyEducationSection = createLazySection(() => import('./components/sections/EducationSection.jsx').then((module) => ({ default: module.EducationSection })));
const LazyCertificationsSection = createLazySection(() => import('./components/sections/CertificationsSection.jsx').then((module) => ({ default: module.CertificationsSection })));
const LazyGitHubSection = createLazySection(() => import('./components/sections/GitHubSection.jsx').then((module) => ({ default: module.GitHubSection })));
const LazyServicesSection = createLazySection(() => import('./components/sections/ServicesSection.jsx').then((module) => ({ default: module.ServicesSection })));
const LazyContactSection = createLazySection(() => import('./components/sections/ContactSection.jsx').then((module) => ({ default: module.ContactSection })));

function SectionFallback() {
  return <div className="h-64" />;
}

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [shouldLoadResume, setShouldLoadResume] = useState(false);
  const scrollProgressRef = useRef(null);

  const openResume = () => {
    setShouldLoadResume(true);
    setIsResumeOpen(true);
  };

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(window.scrollY / maxScroll, 1);

      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        update();
        frame = 0;
      });
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-purple-600 selection:text-white">
      <div
        ref={scrollProgressRef}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 z-50 origin-left"
        style={{ transform: 'scaleX(0)' }}
      />

      <Navbar onOpenResume={openResume} />

      <main className="relative z-10">
        <HeroSection onOpenResume={openResume} />
        <AboutSection onOpenResume={openResume} />
        <SkillsSection />

        <Suspense fallback={<SectionFallback />}>
          <LazyProjectsSection id="projects" />
          <LazyExperienceSection id="experience" />
          <LazyEducationSection id="education" />
          <LazyCertificationsSection id="certificates" />
          <LazyGitHubSection id="github" />
          <LazyServicesSection id="services" />
          <LazyContactSection id="contact" />
        </Suspense>
      </main>

      <Footer onOpenResume={openResume} />

      {shouldLoadResume && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            pdfUrl="/resume/Kishorekumar_A_Resume_ATS_Frontend.pdf"
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
