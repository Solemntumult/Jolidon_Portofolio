import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Network, Wrench } from 'lucide-react';
import type { Lang } from '../data/profile';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/skills';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../lib/motion';

interface SkillsSectionProps {
  lang: Lang;
}

const ICONS: Record<SkillCategory['icon'], typeof Code2> = {
  network: Network,
  code: Code2,
  cpu: Cpu,
  database: Database,
  wrench: Wrench,
};

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section id="competences" className="relative border-t border-white/[0.06] py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#42D9E8]">
            <span>02</span>
            <span className="h-px w-8 bg-[#4D8DFF]/45" />
            <span>{lang === 'fr' ? 'Compétences' : 'Skills'}</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F6FA]">
            {lang === 'fr'
              ? 'Un socle technique entre réseaux et ingénierie logicielle.'
              : 'A technical foundation across networks and software engineering.'}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#9BA7B8]">
            {lang === 'fr'
              ? 'Technologies et outils réellement mobilisés en formation, en travaux pratiques et dans mes projets — sans pourcentages artificiels.'
              : 'Technologies and tools actually used in coursework, lab sessions and projects — with no artificial percentages.'}
          </p>
        </motion.div>

        {/* Varied bento grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-6"
        >
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICONS[category.icon];
            // First 2 categories take 3 cols each, remaining 3 take 2 cols each on desktop
            const spanClass =
              idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <motion.article
                key={category.id}
                variants={fadeUp}
                className={`group flex flex-col rounded-2xl border border-white/[0.08] bg-[#101522] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4D8DFF]/35 hover:bg-[#151C2B]/90 ${spanClass}`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#4D8DFF]/25 bg-[#4D8DFF]/10 text-[#42D9E8] transition-colors group-hover:border-[#42D9E8]/50">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F4F6FA]">
                      {category.title[lang]}
                    </h3>
                    <p className="text-xs text-[#9BA7B8]">
                      {category.subtitle[lang]}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 border-t border-white/[0.06] pt-4">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4D8DFF]" />
                        <span className="font-mono text-[12.5px] font-medium text-[#F4F6FA]">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-0.5 pl-3.5 text-xs leading-relaxed text-[#9BA7B8]">
                        {item.description[lang]}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
