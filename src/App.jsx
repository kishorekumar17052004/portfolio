import { Suspense, lazy, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/common/Navbar.jsx';
import { HeroSection } from './components/sections/HeroSection.jsx';
import { AboutSection } from './components/sections/AboutSection.jsx';
import { SkillsSection } from './components/sections/SkillsSection.jsx';
import { Footer } from './components/common/Footer.jsx';
import { ResumeModal } from './components/common/ResumeModal.jsx';

const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection.jsx').then((module) => ({ default: module.ProjectsSection })));
const ExperienceSection = lazy(() => import('./components/sections/ExperienceSection.jsx').then((module) => ({ default: module.ExperienceSection })));
const EducationSection = lazy(() => import('./components/sections/EducationSection.jsx').then((module) => ({ default: module.EducationSection })));
const CertificationsSection = lazy(() => import('./components/sections/CertificationsSection.jsx').then((module) => ({ default: module.CertificationsSection })));
const GitHubSection = lazy(() => import('./components/sections/GitHubSection.jsx').then((module) => ({ default: module.GitHubSection })));
const ServicesSection = lazy(() => import('./components/sections/ServicesSection.jsx').then((module) => ({ default: module.ServicesSection })));
const ContactSection = lazy(() => import('./components/sections/ContactSection.jsx').then((module) => ({ default: module.ContactSection })));

function SectionFallback() {
  return <div className="h-64" />;
}

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-purple-600 selection:text-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 z-50 origin-left"
        style={{ scaleX: reduceMotion ? 1 : scaleX }}
      />

      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main className="relative z-10">
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
        <SkillsSection />

        <Suspense fallback={<SectionFallback />}>
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <CertificationsSection />
          <GitHubSection />
          <ServicesSection />
          <ContactSection />
        </Suspense>
      </main>

      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        pdfUrl="/resume/Kishorekumar_A_Resume_ATS_Frontend.pdf"
      />
    </div>
  );
}

export default App;
