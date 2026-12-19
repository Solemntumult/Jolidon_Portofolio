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
      className="relative border-t border-white/[0.06] bg-[#101522]/45 py-20 sm:py-26"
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
              className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#42D9E8]"
            >
              <span>{about.index}</span>
              <span className="h-px w-8 bg-[#4D8DFF]/45" />
              <span>{about.eyebrow[lang]}</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={0.05}
              viewport={VIEWPORT_ONCE}
              className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F6FA]"
            >
              {about.title[lang]}
            </motion.h2>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={0.12}
              viewport={VIEWPORT_ONCE}
              className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#9BA7B8]"
            >
              {about.paragraphs[lang].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </motion.div>

            {/* Three concise pillars */}
            <div className="mt-8 grid gap-3.5 sm:grid-cols-3">
              {about.pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title.fr}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={0.16 + i * 0.06}
                  viewport={VIEWPORT_ONCE}
                  className="rounded-xl border border-white/[0.07] bg-[#151C2B]/70 p-4 transition-colors hover:border-[#4D8DFF]/35"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#F4F6FA]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9BA7B8]">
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
