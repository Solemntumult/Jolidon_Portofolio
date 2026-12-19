import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, type Lang } from '../data/profile';
import { ChessHeroVisual } from '../components/ChessHeroVisual';
import { NeuralGridCanvas } from '../components/NeuralGridCanvas';
import { EASE_OUT } from '../lib/motion';

interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const { hero } = PROFILE;

  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-26 pb-12 sm:pt-30"
    >
      {/* Subtle engineering grid + ambient network canvas */}
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-65" />
      <NeuralGridCanvas />

      {/* Restrained directional glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[520px] rounded-full bg-[#4D8DFF]/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-[#42D9E8]/[0.06] blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-7">
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#4D8DFF]/28 bg-[#101522]/85 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#42D9E8] opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#42D9E8]" />
              </span>
              <span className="font-mono text-[11px] text-[#F4F6FA]/90">
                {hero.status[lang]}
              </span>
            </motion.div>

            {/* Role label */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-[#42D9E8]"
            >
              {hero.role[lang]}
            </motion.p>

            {/* Headline */}
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.15rem,4.9vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F6FA]">
              {hero.headline[lang].map((line, i) => (
                <span key={`${lang}-${i}`} className="block overflow-hidden pb-0.5">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.72, delay: 0.14 + i * 0.08, ease: EASE_OUT }}
                    className={`block ${
                      i === 1
                        ? 'bg-gradient-to-r from-[#4D8DFF] to-[#42D9E8] bg-clip-text text-transparent'
                        : ''
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtitle & description */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT }}
              className="mt-6 max-w-xl space-y-2.5"
            >
              <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[#F4F6FA]/95 sm:text-xl">
                {hero.accentLine[lang]}
              </p>
              <p className="text-[15px] leading-relaxed text-[#9BA7B8]">
                {hero.description[lang]}
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projets"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#4D8DFF] px-6 py-3 text-sm font-medium text-[#080B12] transition-all duration-250 hover:bg-[#669EFF] hover:shadow-[0_0_28px_rgba(77,141,255,0.35)]"
              >
                <span>{hero.primaryCta[lang]}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/[0.14] bg-[#101522]/80 px-6 py-3 text-sm font-medium text-[#F4F6FA] backdrop-blur-sm transition-all duration-250 hover:border-[#42D9E8]/55 hover:bg-[#151C2B]"
              >
                <span>{hero.secondaryCta[lang]}</span>
                <ArrowUpRight className="h-4 w-4 text-[#42D9E8] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Compact factual identity metrics */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.64, ease: EASE_OUT }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label.fr}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9BA7B8]">
                    {stat.label[lang]}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#F4F6FA] sm:text-sm">
                    {typeof stat.value === 'string' ? stat.value : stat.value[lang]}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right symbolic Chess Pawn centerpiece */}
          <div className="lg:col-span-5">
            <ChessHeroVisual />
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-12 flex justify-center lg:mt-10"
        >
          <a
            href="#apropos"
            className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BA7B8] transition-colors hover:text-[#42D9E8]"
          >
            <span>{hero.scrollCue[lang]}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
