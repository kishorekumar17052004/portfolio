import { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/common/Navbar.jsx';
import { HeroSection } from './components/sections/HeroSection.jsx';
import { AboutSection } from './components/sections/AboutSection.jsx';
import { SkillsSection } from './components/sections/SkillsSection.jsx';
import { Footer } from './components/common/Footer.jsx';
import { createLazySection } from './components/common/LazySection.jsx';

const PortfolioScene3D = lazy(() =>
  import('./components/3d/PortfolioScene3D.jsx').then((module) => ({ default: module.PortfolioScene3D }))
);
const ResumeModal = lazy(() =>
  import('./components/common/ResumeModal.jsx').then((module) => ({ default: module.ResumeModal }))
);

const LazyProjectsSection = createLazySection(() =>
  import('./components/sections/ProjectsSection.jsx').then((module) => ({ default: module.ProjectsSection }))
);
const LazyExperienceSection = createLazySection(() =>
  import('./components/sections/ExperienceSection.jsx').then((module) => ({ default: module.ExperienceSection }))
);
const LazyEducationSection = createLazySection(() =>
  import('./components/sections/EducationSection.jsx').then((module) => ({ default: module.EducationSection }))
);
const LazyCertificationsSection = createLazySection(() =>
  import('./components/sections/CertificationsSection.jsx').then((module) => ({ default: module.CertificationsSection }))
);
const LazyGitHubSection = createLazySection(() =>
  import('./components/sections/GitHubSection.jsx').then((module) => ({ default: module.GitHubSection }))
);
const LazyServicesSection = createLazySection(() =>
  import('./components/sections/ServicesSection.jsx').then((module) => ({ default: module.ServicesSection }))
);
const LazyContactSection = createLazySection(() =>
  import('./components/sections/ContactSection.jsx').then((module) => ({ default: module.ContactSection }))
);

function SectionFallback() {
  return <div className="h-64" />;
}

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [shouldLoadResume, setShouldLoadResume] = useState(false);
  const [mount3D, setMount3D] = useState(false);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [speedBoost, setSpeedBoost] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const openResume = () => {
    setShouldLoadResume(true);
    setIsResumeOpen(true);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const timer = window.requestIdleCallback
      ? window.requestIdleCallback(() => setMount3D(true))
      : window.setTimeout(() => setMount3D(true), 80);

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(timer);
      } else {
        window.clearTimeout(timer);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070A12] text-[#F8FAFC] selection:bg-indigo-600/90 selection:text-white">
      {/* Scroll Progress Indicator driven by Motion (zero scroll event listeners) */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-300 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Unified Single-Renderer 3D WebGL Scene */}
      {mount3D && (
        <Suspense fallback={null}>
          <PortfolioScene3D
            scrollProgress={scrollYProgress}
            wireframeMode={wireframeMode}
            speedBoost={speedBoost}
          />
        </Suspense>
      )}

      {/* Atmospheric Grid & Depth Vignette */}
      <div aria-hidden="true" className="fixed inset-0 z-[1] pointer-events-none bg-grid-pattern opacity-35" />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[2] pointer-events-none bg-[radial-gradient(circle_at_75%_22%,rgba(99,102,241,0.12),transparent_45%),radial-gradient(circle_at_15%_75%,rgba(56,189,248,0.08),transparent_45%)]"
      />

      <Navbar onOpenResume={openResume} />

      <main className="relative z-10">
        <HeroSection
          onOpenResume={openResume}
          wireframeMode={wireframeMode}
          onToggleWireframe={() => setWireframeMode((prev) => !prev)}
          speedBoost={speedBoost}
          onToggleSpeedBoost={() => setSpeedBoost((prev) => !prev)}
        />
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

      <Footer />

      {shouldLoadResume && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            pdfUrl="/resume/Kishorekumar_A_Resume_Updated.pdf"
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
