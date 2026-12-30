import { useMemo, useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import SoftSkills from './components/SoftSkills';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import { useActiveSection, useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const sectionIds = useMemo(
    () => ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'],
    []
  );

  const activeSection = useActiveSection(sectionIds);
  useScrollReveal();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#04070f] text-slate-100">
      <AmbientBackground />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects onSelectProject={setSelectedProject} />
        <Education />
        <SoftSkills />
        <ResumeSection onOpenResume={() => setResumeOpen(true)} />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
