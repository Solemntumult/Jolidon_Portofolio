import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROFILE, type Lang } from './data/profile';
import type { Project } from './data/projects';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { NameTransitionOverlay } from './components/NameTransitionOverlay';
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
  const [overlay, setOverlay] = useState<{ visible: boolean; mode: 'intro' | 'transition' }>({
    visible: true,
    mode: 'intro',
  });
  const isTransitioningRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('jl-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Initial light loading screen featuring shimmering name
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 320 : 1450;
    document.body.style.overflow = 'hidden';
    const id = window.setTimeout(() => {
      document.body.style.overflow = '';
      setOverlay((prev) => (prev.mode === 'intro' ? { visible: false, mode: 'intro' } : prev));
    }, delay);

    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(id);
    };
  }, []);

  // Cleanup any pending transition timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  // Smooth name-shimmer transition when navigating between internal sections
  useEffect(() => {
    function handleAnchorClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const sectionId = href.slice(1);
      const sectionEl = document.getElementById(sectionId);
      if (!sectionEl) return;

      e.preventDefault();

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        sectionEl.scrollIntoView({ behavior: 'auto' });
        window.history.pushState(null, '', href);
        setActiveSection(sectionId);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      // Clear previous timers
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];

      // Sweep overlay in
      setOverlay({ visible: true, mode: 'transition' });

      // Jump cleanly to the destination section while covered
      const scrollTimer = window.setTimeout(() => {
        const y = sectionId === 'accueil' ? 0 : sectionEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        window.history.pushState(null, '', href);
        setActiveSection(sectionId);
      }, 310);

      // Sweep overlay out after the brief shimmer pass
      const hideTimer = window.setTimeout(() => {
        setOverlay({ visible: false, mode: 'transition' });
        const unlockTimer = window.setTimeout(() => {
          isTransitioningRef.current = false;
        }, 320);
        timersRef.current.push(unlockTimer);
      }, 720);

      timersRef.current.push(scrollTimer, hideTimer);
    }

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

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
      <div className="relative min-h-screen bg-[#F8F9FC] text-[#0F172A]">
        <NameTransitionOverlay visible={overlay.visible} mode={overlay.mode} />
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
