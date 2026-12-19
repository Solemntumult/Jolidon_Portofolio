import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Globe } from 'lucide-react';
import { PROFILE, type Lang } from '../data/profile';
import { fadeUp, VIEWPORT_ONCE } from '../lib/motion';

interface TimelineSectionProps {
  lang: Lang;
}

export function TimelineSection({ lang }: TimelineSectionProps) {
  const { timeline } = PROFILE;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 75%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="parcours" className="relative border-t border-white/[0.06] py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#42D9E8]">
            <span>{timeline.index}</span>
            <span className="h-px w-8 bg-[#4D8DFF]/45" />
            <span>{timeline.eyebrow[lang]}</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F6FA]">
            {timeline.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#9BA7B8]">
            {timeline.subtitle[lang]}
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-white/[0.09] sm:left-[9px]"
          />
          {/* Scroll-driven electric gradient rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: 'top center' }}
            className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-gradient-to-b from-[#4D8DFF] to-[#42D9E8] sm:left-[9px]"
          />

          <div className="space-y-8">
            {timeline.items.map((item, idx) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={idx * 0.08}
                viewport={VIEWPORT_ONCE}
                className="relative rounded-2xl border border-white/[0.08] bg-[#101522] p-6 transition-colors hover:border-[#4D8DFF]/35 sm:p-7"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-8 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#42D9E8]/70 bg-[#080B12] sm:-left-[48px] sm:h-[19px] sm:w-[19px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4D8DFF] sm:h-2 sm:w-2" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-[#4D8DFF]/28 bg-[#4D8DFF]/10 px-2.5 py-0.5 font-mono text-[10.5px] text-[#42D9E8]">
                    {item.tag[lang]}
                  </span>
                  <span className="font-mono text-xs text-[#9BA7B8]">
                    {item.org[lang]}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F4F6FA] sm:text-2xl">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-[#9BA7B8]">
                  {item.description[lang]}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Certifications & Languages */}
        <div className="mt-14 grid gap-6 md:grid-cols-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="rounded-2xl border border-white/[0.08] bg-[#101522] p-6 md:col-span-7"
          >
            <div className="flex items-center gap-2.5">
              <Award className="h-4.5 w-4.5 text-[#42D9E8]" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F4F6FA]">
                {timeline.certificationsTitle[lang]}
              </h3>
            </div>
            <div className="mt-5 divide-y divide-white/[0.07]">
              {timeline.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex flex-col justify-between gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-mono text-sm font-medium text-[#F4F6FA]">
                      {cert.name}
                    </p>
                    <p className="text-xs text-[#9BA7B8]">{cert.issuer}</p>
                  </div>
                  <span className="w-fit rounded-md border border-[#42D9E8]/28 bg-[#42D9E8]/10 px-2.5 py-0.5 font-mono text-[10.5px] text-[#42D9E8]">
                    {cert.date[lang]}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10.5px] text-[#9BA7B8]">
              {timeline.certificationsNote[lang]}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0.08}
            viewport={VIEWPORT_ONCE}
            className="rounded-2xl border border-white/[0.08] bg-[#101522] p-6 md:col-span-5"
          >
            <div className="flex items-center gap-2.5">
              <Globe className="h-4.5 w-4.5 text-[#4D8DFF]" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F4F6FA]">
                {timeline.languagesTitle[lang]}
              </h3>
            </div>
            <ul className="mt-5 divide-y divide-white/[0.07]">
              {timeline.languages.map((language) => (
                <li
                  key={language.name.fr}
                  className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-[#F4F6FA]">
                    {language.name[lang]}
                  </span>
                  <span className="rounded-md border border-white/[0.1] bg-[#151C2B] px-2.5 py-0.5 font-mono text-[11px] text-[#9BA7B8]">
                    {language.level[lang]}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
