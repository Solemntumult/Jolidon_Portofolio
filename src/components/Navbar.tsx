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
            ? 'border-b border-slate-900/[0.08] bg-[#F8F9FC]/90 backdrop-blur-md shadow-[0_1px_12px_rgba(15,23,42,0.04)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#accueil"
            className="group flex items-center gap-3 text-[#0F172A]"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/15 bg-white font-mono text-xs font-semibold tracking-tight text-[#0F172A] shadow-xs transition-colors group-hover:border-[#1D4ED8]/50 group-hover:text-[#1D4ED8]">
              {PROFILE.initials}
              <span className="absolute right-1.5 bottom-1.5 left-1.5 h-[2px] rounded-full bg-[#1D4ED8]" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.02em]">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 rounded-full border border-slate-900/[0.09] bg-white/85 px-2 py-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] backdrop-blur-md md:flex"
          >
            {PROFILE.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#1D4ED8]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#1D4ED8]/20 bg-[#1D4ED8]/[0.07]"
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
              className="flex cursor-pointer items-center gap-1 rounded-full border border-slate-900/12 bg-white/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#475569] shadow-xs transition-colors hover:border-[#1D4ED8]/45 hover:text-[#0F172A]"
            >
              <span className={lang === 'fr' ? 'font-semibold text-[#1D4ED8]' : ''}>FR</span>
              <span className="text-slate-300">/</span>
              <span className={lang === 'en' ? 'font-semibold text-[#1D4ED8]' : ''}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-900/12 bg-white text-[#0F172A] shadow-xs md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-[#1D4ED8] to-[#0E7490]"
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
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F8F9FC]/98 px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col divide-y divide-slate-900/[0.08] border-y border-slate-900/[0.08]">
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
                  <span className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#0F172A]">
                    {item.label[lang]}
                  </span>
                  <span className="font-mono text-xs text-[#1D4ED8]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569]">
                {PROFILE.location[lang]}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm font-medium text-[#1D4ED8]"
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
