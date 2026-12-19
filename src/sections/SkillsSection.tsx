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
    <section
      id="competences"
      className="relative border-t border-slate-900/[0.08] bg-[#F8F9FC] py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E7490]">
            <span>02</span>
            <span className="h-px w-8 bg-[#1D4ED8]/45" />
            <span>{lang === 'fr' ? 'Compétences' : 'Skills'}</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
            {lang === 'fr'
              ? 'Socle technique réseaux, logiciel et IA.'
              : 'Technical foundation in networks, software and AI.'}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            {lang === 'fr'
              ? 'Domaines, langages et instruments effectivement pratiqués en formation, en travaux pratiques et dans mes réalisations.'
              : 'Domains, languages and instruments actively used across coursework, laboratory sessions and delivered projects.'}
          </p>
        </motion.div>

        {/* Varied grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-6"
        >
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICONS[category.icon];
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <motion.article
                key={category.id}
                variants={fadeUp}
                className={`group flex flex-col rounded-2xl border border-slate-900/10 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)] ${spanClass}`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1D4ED8]/18 bg-[#1D4ED8]/[0.06] text-[#1D4ED8] transition-colors group-hover:border-[#0E7490]/35 group-hover:text-[#0E7490]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0F172A]">
                      {category.title[lang]}
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      {category.subtitle[lang]}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 border-t border-slate-900/[0.07] pt-4">
                  {category.items.map((item) => {
                    const label =
                      typeof item.name === 'string' ? item.name : item.name[lang];
                    const key =
                      typeof item.name === 'string' ? item.name : item.name.fr;
                    return (
                      <li key={key}>
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                          <span className="font-mono text-[12.5px] font-medium text-[#0F172A]">
                            {label}
                          </span>
                        </div>
                        <p className="mt-0.5 pl-3.5 text-xs leading-relaxed text-[#475569]">
                          {item.description[lang]}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
