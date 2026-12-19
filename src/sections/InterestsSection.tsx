import { motion } from 'framer-motion';
import { Activity, Brain, Code2, Compass, Cpu, Layers, Radio } from 'lucide-react';
import { PROFILE, type Lang } from '../data/profile';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../lib/motion';

interface InterestsSectionProps {
  lang: Lang;
}

const ICON_MAP = {
  cpu: Cpu,
  brain: Brain,
  layers: Layers,
  radio: Radio,
  activity: Activity,
  compass: Compass,
  code: Code2,
};

export function InterestsSection({ lang }: InterestsSectionProps) {
  const { interests } = PROFILE;

  return (
    <section
      id="veille"
      className="relative border-t border-slate-900/[0.08] bg-[#F1F4F9]/75 py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E7490]">
            <span>{interests.index}</span>
            <span className="h-px w-8 bg-[#1D4ED8]/45" />
            <span>{interests.eyebrow[lang]}</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
            {interests.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            {interests.subtitle[lang]}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {interests.items.map((item) => {
            const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className="group rounded-2xl border border-slate-900/10 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition-all duration-300 hover:border-[#1D4ED8]/35 hover:shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-[#F8FAFC] text-[#1D4ED8] transition-colors group-hover:border-[#0E7490]/30 group-hover:text-[#0E7490]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#0F172A]">
                    {item.title[lang]}
                  </h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">
                  {item.text[lang]}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
