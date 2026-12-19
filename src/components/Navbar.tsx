import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE, type Lang } from '../data/profile';
import { EASE_OUT } from '../lib/motion';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  activeSection: string;
}

export function Navbar({ lang, onToggleLang, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#080B12]/84 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#accueil"
            className="group flex items-center gap-3 text-[#F4F6FA]"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#4D8DFF]/35 bg-[#101522] font-mono text-xs font-medium text-[#F4F6FA] transition-colors group-hover:border-[#42D9E8]/70">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden="true">
                <circle cx="12" cy="7" r="3" fill="#F4F6FA" />
                <path d="M9 11.5h6l1.2 6H18v2.5H6v-2.5h1.8l1.2-6Z" fill="#F4F6FA" />
                <circle cx="12" cy="7" r="1.1" fill="#42D9E8" />
              </svg>
            </span>
            <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.02em]">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#101522]/75 px-2 py-1.5 backdrop-blur-md md:flex"
          >
            {PROFILE.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                    isActive
                      ? 'text-[#F4F6FA]'
                      : 'text-[#9BA7B8] hover:text-[#F4F6FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#4D8DFF]/35 bg-[#4D8DFF]/12"
                    />
                  )}
                  <span className="relative z-10">{item.label[lang]}</span>
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Changer de langue / Switch language"
              className="flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#101522]/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9BA7B8] transition-colors hover:border-[#4D8DFF]/50 hover:text-[#F4F6FA]"
            >
              <span className={lang === 'fr' ? 'text-[#42D9E8] font-medium' : ''}>FR</span>
              <span className="text-white/20">/</span>
              <span className={lang === 'en' ? 'text-[#42D9E8] font-medium' : ''}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#101522]/90 text-[#F4F6FA] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress */}
        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] origin-left bg-gradient-to-r from-[#4D8DFF] to-[#42D9E8]"
        />
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080B12]/97 px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PROFILE.nav.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  className="flex items-center justify-between py-4.5"
                >
                  <span className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#F4F6FA]">
                    {item.label[lang]}
                  </span>
                  <span className="font-mono text-xs text-[#4D8DFF]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA7B8]">
                {PROFILE.location[lang]}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm font-medium text-[#42D9E8]"
              >
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
