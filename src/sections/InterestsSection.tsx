import { motion } from 'framer-motion';
import { Activity, Brain, Compass, Gamepad2, Layers, Radio, Sparkles } from 'lucide-react';
import { PROFILE, type Lang } from '../data/profile';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../lib/motion';

interface InterestsSectionProps {
  lang: Lang;
}

const ICON_MAP = {
  sparkles: Sparkles,
  brain: Brain,
  layers: Layers,
  radio: Radio,
  activity: Activity,
  compass: Compass,
  gamepad: Gamepad2,
};

export function InterestsSection({ lang }: InterestsSectionProps) {
  const { interests } = PROFILE;

  return (
    <section
      id="veille"
      className="relative border-t border-white/[0.06] bg-[#101522]/45 py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#42D9E8]">
            <span>{interests.index}</span>
            <span className="h-px w-8 bg-[#4D8DFF]/45" />
            <span>{interests.eyebrow[lang]}</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F6FA]">
            {interests.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#9BA7B8]">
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
                className="group rounded-2xl border border-white/[0.07] bg-[#0B0F1A]/80 p-5 transition-all duration-300 hover:border-[#42D9E8]/35 hover:bg-[#151C2B]/80"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.09] bg-[#101522] text-[#4D8DFF] transition-colors group-hover:text-[#42D9E8]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F4F6FA]">
                    {item.title[lang]}
                  </h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#9BA7B8]">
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
