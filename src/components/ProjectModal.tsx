import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Lock, X } from 'lucide-react';
import type { Lang } from '../data/profile';
import type { Project } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';
import { EASE_OUT } from '../lib/motion';

interface ProjectModalProps {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-900/12 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.18)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0E7490]">
                  <span>{project.index}</span>
                  <span className="text-slate-300">/</span>
                  <span>{project.categoryLabel[lang]}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#0F172A] sm:text-3xl"
                >
                  {project.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'fr' ? 'Fermer' : 'Close'}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-900/12 bg-[#F8F9FC] text-[#475569] transition-colors hover:border-[#1D4ED8]/45 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Enlarged technical schematic */}
            <div className="mt-6">
              <ProjectVisual motif={project.motif} large lang={lang} />
            </div>

            {/* Description & Problem solved */}
            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#64748B]">
                  {lang === 'fr' ? 'Objectif technique' : 'Technical objective'}
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#1E293B]">
                  {project.problem[lang]}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#64748B]">
                  {lang === 'fr' ? 'Réalisations clés' : 'Key deliverables'}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.features[lang].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#475569]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#64748B]">
                  {lang === 'fr' ? 'Environnement technique' : 'Technical stack'}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => {
                    const label = typeof tech === 'string' ? tech : tech[lang];
                    const key = typeof tech === 'string' ? tech : tech.fr;
                    return (
                      <span
                        key={key}
                        className="rounded-md border border-slate-900/10 bg-[#F1F5F9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A]"
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-900/[0.08] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>{lang === 'fr' ? 'Consulter le site' : 'View live site'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-900/15 bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8]"
                >
                  <Github className="h-4 w-4" />
                  <span>{lang === 'fr' ? 'Dépôt GitHub' : 'GitHub repository'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && project.privateNote && (
                <span className="inline-flex items-center gap-2 rounded-lg border border-slate-900/10 bg-[#F1F5F9] px-4 py-2 text-xs text-[#475569]">
                  <Lock className="h-3.5 w-3.5 text-[#0E7490]" />
                  {project.privateNote[lang]}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
