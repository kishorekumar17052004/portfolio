import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { BackgroundParticles } from './components/3d/BackgroundParticles.jsx';
import { Navbar } from './components/common/Navbar.jsx';
import { HeroSection } from './components/sections/HeroSection.jsx';
import { AboutSection } from './components/sections/AboutSection.jsx';
import { SkillsSection } from './components/sections/SkillsSection.jsx';
import { ProjectsSection } from './components/sections/ProjectsSection.jsx';
import { ExperienceSection } from './components/sections/ExperienceSection.jsx';
import { EducationSection } from './components/sections/EducationSection.jsx';
import { CertificationsSection } from './components/sections/CertificationsSection.jsx';
import { GitHubSection } from './components/sections/GitHubSection.jsx';
import { ServicesSection } from './components/sections/ServicesSection.jsx';
import { ContactSection } from './components/sections/ContactSection.jsx';
import { Footer } from './components/common/Footer.jsx';
import { ResumeModal } from './components/common/ResumeModal.jsx';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Top scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-purple-600 selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* 3D Background Particles */}
      <BackgroundParticles />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Page Content Sections */}
      <main className="relative z-10">
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <GitHubSection />
        <ServicesSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* PDF Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        pdfUrl="/resume/resume.pdf"
      />
    </div>
  );
}

export default App;
