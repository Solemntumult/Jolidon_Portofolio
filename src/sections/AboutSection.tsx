import { motion } from 'framer-motion';
import { PROFILE, type Lang } from '../data/profile';
import { OpticalLinkCard } from '../components/OpticalLinkCard';
import { fadeUp, VIEWPORT_ONCE } from '../lib/motion';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const { about } = PROFILE;

  return (
    <section
      id="apropos"
      className="relative border-t border-slate-900/[0.08] bg-[#F1F4F9]/75 py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <div className="lg:col-span-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E7490]"
            >
              <span>{about.index}</span>
              <span className="h-px w-8 bg-[#1D4ED8]/45" />
              <span>{about.eyebrow[lang]}</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={0.05}
              viewport={VIEWPORT_ONCE}
              className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A]"
            >
              {about.title[lang]}
            </motion.h2>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={0.12}
              viewport={VIEWPORT_ONCE}
              className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#475569]"
            >
              {about.paragraphs[lang].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </motion.div>

            {/* Three concise engineering pillars */}
            <div className="mt-8 grid gap-3.5 sm:grid-cols-3">
              {about.pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title.fr}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={0.16 + i * 0.06}
                  viewport={VIEWPORT_ONCE}
                  className="rounded-xl border border-slate-900/10 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition-colors hover:border-[#1D4ED8]/35"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#0F172A]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {pillar.text[lang]}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Interactive Optical Fiber Link schematic */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0.14}
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6 lg:mt-8"
          >
            <OpticalLinkCard lang={lang} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
