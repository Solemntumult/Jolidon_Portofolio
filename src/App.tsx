import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROFILE, type Lang } from './data/profile';
import type { Project } from './data/projects';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { ProjectModal } from './components/ProjectModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TimelineSection } from './sections/TimelineSection';
import { InterestsSection } from './sections/InterestsSection';
import { ContactSection } from './sections/ContactSection';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('jl-lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  const browser = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  return browser === 'en' ? 'en' : 'fr';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('jl-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const ids = PROFILE.nav.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function toggleLang() {
    setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080B12] text-[#F4F6FA]">
        <div className="noise-overlay" aria-hidden="true" />
        <CustomCursor />

        <Navbar
          lang={lang}
          onToggleLang={toggleLang}
          activeSection={activeSection}
        />

        <main>
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <SkillsSection lang={lang} />
          <ProjectsSection
            lang={lang}
            onSelectProject={setSelectedProject}
          />
          <TimelineSection lang={lang} />
          <InterestsSection lang={lang} />
        </main>

        <ContactSection lang={lang} />

        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
