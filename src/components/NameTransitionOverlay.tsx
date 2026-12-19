import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { EASE_OUT } from '../lib/motion';

interface NameTransitionOverlayProps {
  visible: boolean;
  mode: 'intro' | 'transition';
}

/**
 * Minimal light-theme loading screen and inter-section transition curtain.
 * Displays solely the engineer's name with a restrained specular shimmer across the letters.
 */
export function NameTransitionOverlay({ visible, mode }: NameTransitionOverlayProps) {
  const isIntro = mode === 'intro';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`overlay-${mode}`}
          role="status"
          aria-live="polite"
          aria-label={PROFILE.name}
          initial={isIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={
            isIntro
              ? { duration: 0.58, ease: EASE_OUT }
              : { duration: 0.34, ease: EASE_OUT }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F9FC] px-6 select-none"
        >
          {/* Very faint architectural grid for continuity */}
          <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-60" />

          {/* Soft ambient light behind the name */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[240px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.065)_0%,rgba(14,116,144,0.035)_45%,transparent_72%)] blur-2xl"
          />

          <div className="relative flex flex-col items-center">
            <motion.span
              initial={isIntro ? { opacity: 0, y: 12 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: isIntro ? 0.55 : 0.22, ease: EASE_OUT }}
              className={`name-shimmer font-[family-name:var(--font-display)] text-[clamp(2rem,5.6vw,3.85rem)] font-semibold tracking-[-0.035em] ${
                isIntro ? '' : 'name-shimmer-fast'
              }`}
            >
              {PROFILE.name}
            </motion.span>

            {/* Hairline loading sweep on initial entrance */}
            <div className="mt-5 h-[1.5px] w-28 overflow-hidden rounded-full bg-slate-900/[0.08]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: isIntro ? 1.25 : 0.42,
                  ease: EASE_OUT,
                }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#1D4ED8] to-[#0E7490]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
