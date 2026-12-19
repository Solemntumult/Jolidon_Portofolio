import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE, type Lang } from '../data/profile';
import { EASE_OUT } from '../lib/motion';

interface OpticalLinkCardProps {
  lang: Lang;
}

export function OpticalLinkCard({ lang }: OpticalLinkCardProps) {
  const { opticalCard } = PROFILE.about;
  const [activeId, setActiveId] = useState<string>(opticalCard.stages[0].id);

  const active =
    opticalCard.stages.find((s) => s.id === activeId) ?? opticalCard.stages[0];

  const isDesign = active.id === 'design';
  const isSim = active.id === 'simulation';
  const isSplice = active.id === 'splicing';
  const isDiag = active.id === 'diagnostics';

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101522] p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#42D9E8]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9BA7B8]">
            {opticalCard.title[lang]}
          </span>
        </div>
        <span className="rounded-md border border-[#4D8DFF]/30 bg-[#4D8DFF]/10 px-2 py-0.5 font-mono text-[10px] text-[#42D9E8]">
          {active.code}
        </span>
      </div>

      {/* Stage tabs */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {opticalCard.stages.map((stage) => {
          const selected = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`relative rounded-lg px-2.5 py-1.5 font-mono text-[10.5px] transition-colors ${
                selected
                  ? 'text-[#F4F6FA]'
                  : 'text-[#9BA7B8] hover:text-[#F4F6FA]'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="optical-stage-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg border border-[#4D8DFF]/40 bg-[#4D8DFF]/15"
                />
              )}
              <span className="relative z-10">{stage.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Dark technical schematic */}
      <div className="tech-grid-fine relative mt-4 rounded-xl border border-white/[0.06] bg-[#080B12] p-4">
        <svg
          viewBox="0 0 480 200"
          className="h-auto w-full"
          role="img"
          aria-label={opticalCard.title[lang]}
        >
          {/* Trunk */}
          <line x1="76" y1="84" x2="274" y2="84" stroke="rgba(155,167,184,0.28)" strokeWidth="2" />
          <motion.line
            key={`pulse-${active.id}`}
            x1="76"
            y1="84"
            x2="274"
            y2="84"
            stroke={isSim ? '#42D9E8' : '#4D8DFF'}
            strokeWidth={isSim || isDesign ? 2.5 : 1.75}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
          />

          {/* Branches */}
          {[
            { d: 'M 308 84 C 344 84, 352 40, 396 40', y: 40, label: 'ONT-1' },
            { d: 'M 308 84 L 396 84', y: 84, label: 'ONT-2' },
            { d: 'M 308 84 C 344 84, 352 128, 396 128', y: 128, label: 'ONT-3' },
          ].map((b, i) => (
            <g key={b.label}>
              <path d={b.d} fill="none" stroke="rgba(155,167,184,0.22)" strokeWidth="1.4" />
              <motion.path
                key={`branch-${active.id}-${i}`}
                d={b.d}
                fill="none"
                stroke="#42D9E8"
                strokeWidth={isDesign ? 2 : 1.1}
                initial={{ pathLength: 0, opacity: 0.25 }}
                animate={{ pathLength: 1, opacity: isDesign || isSim ? 0.95 : 0.25 }}
                transition={{ duration: 0.65, delay: 0.16 + i * 0.08 }}
              />
              <rect
                x="396"
                y={b.y - 13}
                width="58"
                height="26"
                rx="4"
                fill={isDesign ? '#192946' : '#101522'}
                stroke={isDesign ? '#42D9E8' : 'rgba(244,246,250,0.22)'}
                strokeWidth="1.1"
              />
              <text
                x="425"
                y={b.y + 3.5}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fill="#F4F6FA"
              >
                {b.label}
              </text>
            </g>
          ))}

          {/* OLT */}
          <rect
            x="22"
            y="60"
            width="54"
            height="48"
            rx="6"
            fill={isDesign || isSim ? '#192946' : '#101522'}
            stroke={isDesign || isSim ? '#4D8DFF' : 'rgba(244,246,250,0.28)'}
            strokeWidth="1.3"
          />
          <text x="49" y="83" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500" fill="#F4F6FA">
            OLT
          </text>
          <text x="49" y="96" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#42D9E8">
            1490nm
          </text>

          {/* Fusion Splice */}
          <g>
            {isSplice && (
              <motion.circle
                cx="190"
                cy="84"
                r="18"
                fill="none"
                stroke="#42D9E8"
                strokeDasharray="3 3"
                strokeWidth="1"
                animate={{ r: [15, 21, 15], opacity: [0.9, 0.3, 0.9] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            <circle
              cx="190"
              cy="84"
              r="9"
              fill={isSplice ? '#4D8DFF' : '#101522'}
              stroke={isSplice ? '#42D9E8' : 'rgba(244,246,250,0.3)'}
              strokeWidth="1.3"
            />
            <line x1="186.5" y1="80.5" x2="193.5" y2="87.5" stroke="#F4F6FA" strokeWidth="1.2" />
            <line x1="193.5" y1="80.5" x2="186.5" y2="87.5" stroke="#F4F6FA" strokeWidth="1.2" />
            <text
              x="190"
              y="62"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="7.5"
              fill={isSplice ? '#42D9E8' : '#9BA7B8'}
            >
              {lang === 'fr' ? 'ÉPISSURE' : 'SPLICE'}
            </text>
          </g>

          {/* Splitter */}
          <polygon
            points="274,64 308,84 274,104"
            fill={isDesign ? '#192946' : '#101522'}
            stroke={isDesign ? '#42D9E8' : 'rgba(244,246,250,0.28)'}
            strokeWidth="1.2"
          />
          <text x="287" y="87" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#F4F6FA">
            1:N
          </text>

          {/* Traveling photon pulse */}
          <motion.circle
            r="3"
            fill="#42D9E8"
            animate={{ cx: [76, 274], cy: [84, 84], opacity: [0, 1, 0] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'linear', repeatDelay: 0.25 }}
          />

          {/* OTDR trace */}
          <g opacity={isDiag ? 1 : 0.35}>
            <text x="22" y="156" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill={isDiag ? '#42D9E8' : '#9BA7B8'}>
              OTDR TRACE
            </text>
            <motion.path
              key={`otdr-${active.id}`}
              d="M 22 168 L 88 172 L 90 162 L 93 173 L 188 180 L 190 175 L 192 184 L 274 188 L 277 177 L 280 191 L 398 194"
              fill="none"
              stroke={isDiag ? '#42D9E8' : '#4D8DFF'}
              strokeWidth={isDiag ? 1.8 : 1}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85 }}
            />
            {isDiag && (
              <line
                x1="190"
                y1="100"
                x2="190"
                y2="181"
                stroke="#42D9E8"
                strokeWidth="0.9"
                strokeDasharray="2 3"
                strokeOpacity="0.65"
              />
            )}
          </g>
        </svg>
      </div>

      {/* Caption */}
      <div className="mt-4 min-h-[54px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${active.id}-${lang}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-[13.5px] leading-relaxed text-[#9BA7B8]"
          >
            {active.detail[lang]}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-2 font-mono text-[10px] text-[#9BA7B8]/70">
        {opticalCard.note[lang]}
      </p>
    </div>
  );
}
