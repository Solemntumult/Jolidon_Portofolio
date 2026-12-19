import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Lock, Maximize2 } from 'lucide-react';
import type { Lang } from '../data/profile';
import { PROJECTS, type Project, type ProjectCategory } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { EASE_OUT, fadeUp, VIEWPORT_ONCE } from '../lib/motion';

interface ProjectsSectionProps {
  lang: Lang;
  onSelectProject: (project: Project) => void;
}

const FILTERS: { id: ProjectCategory; label: { fr: string; en: string } }[] = [
  { id: 'all', label: { fr: 'Tous', en: 'All' } },
  { id: 'ai', label: { fr: 'IA & ML', en: 'AI & ML' } },
  { id: 'web', label: { fr: 'Web & ERP', en: 'Web & ERP' } },
  { id: 'telecom', label: { fr: 'Télécom & Signal', en: 'Telecom & Signal' } },
];

export function ProjectsSection({ lang, onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projets"
      className="relative border-t border-white/[0.06] bg-[#101522]/40 py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Header + Filter tabs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#42D9E8]">
              <span>03</span>
              <span className="h-px w-8 bg-[#4D8DFF]/45" />
              <span>{lang === 'fr' ? 'Projets' : 'Projects'}</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F6FA]">
              {lang === 'fr' ? 'Réalisations sélectionnées.' : 'Selected works.'}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#9BA7B8]">
              {lang === 'fr'
                ? 'Cliquez sur un projet pour agrandir la vue et consulter le problème résolu, les fonctionnalités et la stack.'
                : 'Select any project to enlarge its visual and inspect the problem solved, key features and stack.'}
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label={lang === 'fr' ? 'Filtrer les projets' : 'Filter projects'}
            className="flex flex-wrap w-fit rounded-xl border border-white/[0.09] bg-[#0B0F1A] p-1"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                    active ? 'text-[#080B12]' : 'text-[#9BA7B8] hover:text-[#F4F6FA]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-active-filter"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#42D9E8]"
                    />
                  )}
                  <span className="relative z-10 font-medium">{f.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Varied Bento Grid (2 featured large + 3 compact secondary) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isFeatured = filter === 'all' && Boolean(project.featured);
              const isLastPairWide =
                filter === 'all' && idx >= visibleProjects.length - 2;
              const spanClass = isFeatured || isLastPairWide
                ? 'md:col-span-2 lg:col-span-3'
                : 'md:col-span-1 lg:col-span-2';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, delay: idx * 0.04, ease: EASE_OUT }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151C2B]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4D8DFF]/42 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)] ${spanClass}`}
                >
                  {/* Visual clickable to open detail modal */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`${lang === 'fr' ? 'Ouvrir' : 'Open'} ${project.title[lang]}`}
                    className="relative block w-full cursor-pointer text-left"
                  >
                    <ProjectVisual motif={project.motif} featured={isFeatured} />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/[0.15] bg-[#080B12]/80 px-2.5 py-1 font-mono text-[10px] text-[#F4F6FA] opacity-0 backdrop-blur-sm transition-opacity duration-250 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3 text-[#42D9E8]" />
                      {lang === 'fr' ? 'Détails' : 'Inspect'}
                    </span>
                  </button>

                  {/* Body */}
                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#42D9E8]">
                        {project.index} · {project.categoryLabel[lang]}
                      </span>
                    </div>

                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F4F6FA] transition-colors group-hover:text-[#4D8DFF]">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="cursor-pointer text-left"
                      >
                        {project.title[lang]}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#9BA7B8]">
                      {project.summary[lang]}
                    </p>

                    {/* Stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-[#0B0F1A] px-2 py-0.5 font-mono text-[10px] text-[#9BA7B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions footer */}
                    <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="link-underline cursor-pointer text-xs font-medium text-[#F4F6FA]"
                      >
                        {lang === 'fr' ? 'Voir la fiche' : 'View details'}
                      </button>

                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#42D9E8]/35 bg-[#42D9E8]/10 px-2.5 py-1 font-mono text-[10.5px] text-[#42D9E8] transition-colors hover:bg-[#42D9E8]/20"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`GitHub ${project.title[lang]}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-[#0B0F1A] px-2.5 py-1 font-mono text-[10.5px] text-[#F4F6FA] transition-colors hover:border-[#4D8DFF]/50"
                          >
                            <Github className="h-3 w-3" />
                            <span>Code</span>
                          </a>
                        )}
                        {!project.liveUrl && !project.githubUrl && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#9BA7B8]">
                            <Lock className="h-3 w-3" />
                            {lang === 'fr' ? 'Privé' : 'Private'}
                          </span>
                        )}
                      </div>
                    </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
