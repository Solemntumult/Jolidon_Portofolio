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
    <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/[0.08] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#0E7490]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#334155]">
            {opticalCard.title[lang]}
          </span>
        </div>
        <span className="rounded-md border border-[#1D4ED8]/20 bg-[#1D4ED8]/[0.06] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1D4ED8]">
          {active.code}
        </span>
      </div>

      {/* Stage tabs */}
      <div className="mt-4 flex flex-wrap gap-1 sm:flex-nowrap sm:justify-between">
        {opticalCard.stages.map((stage) => {
          const selected = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`relative cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-[10.5px] transition-colors ${
                selected
                  ? 'font-medium text-[#1D4ED8]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="optical-stage-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg border border-[#1D4ED8]/25 bg-[#1D4ED8]/[0.08]"
                />
              )}
              <span className="relative z-10">{stage.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Light engineering blueprint schematic */}
      <div className="tech-grid-fine relative mt-4 rounded-xl border border-slate-900/[0.08] bg-[#F8FAFC] p-4">
        <svg
          viewBox="0 0 480 200"
          className="h-auto w-full"
          role="img"
          aria-label={opticalCard.title[lang]}
        >
          {/* Trunk */}
          <line x1="76" y1="84" x2="274" y2="84" stroke="rgba(100,116,139,0.35)" strokeWidth="2" />
          <motion.line
            key={`pulse-${active.id}`}
            x1="76"
            y1="84"
            x2="274"
            y2="84"
            stroke={isSim ? '#0E7490' : '#1D4ED8'}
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
              <path d={b.d} fill="none" stroke="rgba(100,116,139,0.28)" strokeWidth="1.4" />
              <motion.path
                key={`branch-${active.id}-${i}`}
                d={b.d}
                fill="none"
                stroke="#0E7490"
                strokeWidth={isDesign ? 2 : 1.2}
                initial={{ pathLength: 0, opacity: 0.25 }}
                animate={{ pathLength: 1, opacity: isDesign || isSim ? 0.95 : 0.3 }}
                transition={{ duration: 0.65, delay: 0.16 + i * 0.08 }}
              />
              <rect
                x="396"
                y={b.y - 13}
                width="58"
                height="26"
                rx="4"
                fill={isDesign ? '#EFF6FF' : '#FFFFFF'}
                stroke={isDesign ? '#1D4ED8' : 'rgba(15,23,42,0.22)'}
                strokeWidth="1.2"
              />
              <text
                x="425"
                y={b.y + 3.5}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fontWeight="500"
                fill="#0F172A"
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
            fill={isDesign || isSim ? '#EFF6FF' : '#FFFFFF'}
            stroke={isDesign || isSim ? '#1D4ED8' : 'rgba(15,23,42,0.28)'}
            strokeWidth="1.35"
          />
          <text x="49" y="83" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600" fill="#0F172A">
            OLT
          </text>
          <text x="49" y="96" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="500" fill="#0E7490">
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
                stroke="#0E7490"
                strokeDasharray="3 3"
                strokeWidth="1.1"
                animate={{ r: [15, 21, 15], opacity: [0.9, 0.3, 0.9] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            <circle
              cx="190"
              cy="84"
              r="9"
              fill={isSplice ? '#1D4ED8' : '#FFFFFF'}
              stroke={isSplice ? '#0E7490' : 'rgba(15,23,42,0.3)'}
              strokeWidth="1.3"
            />
            <line x1="186.5" y1="80.5" x2="193.5" y2="87.5" stroke={isSplice ? '#FFFFFF' : '#0F172A'} strokeWidth="1.2" />
            <line x1="193.5" y1="80.5" x2="186.5" y2="87.5" stroke={isSplice ? '#FFFFFF' : '#0F172A'} strokeWidth="1.2" />
            <text
              x="190"
              y="62"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="7.5"
              fontWeight="500"
              fill={isSplice ? '#0E7490' : '#475569'}
            >
              {lang === 'fr' ? 'ÉPISSURE' : 'SPLICE'}
            </text>
          </g>

          {/* Splitter */}
          <polygon
            points="274,64 308,84 274,104"
            fill={isDesign ? '#EFF6FF' : '#FFFFFF'}
            stroke={isDesign ? '#0E7490' : 'rgba(15,23,42,0.28)'}
            strokeWidth="1.25"
          />
          <text x="287" y="87" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600" fill="#0F172A">
            1:N
          </text>

          {/* Traveling optical pulse */}
          <motion.circle
            r="3"
            fill="#1D4ED8"
            animate={{ cx: [76, 274], cy: [84, 84], opacity: [0, 1, 0] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'linear', repeatDelay: 0.25 }}
          />

          {/* OTDR trace */}
          <g opacity={isDiag ? 1 : 0.42}>
            <text x="22" y="156" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fontWeight="500" fill={isDiag ? '#0E7490' : '#475569'}>
              OTDR TRACE
            </text>
            <motion.path
              key={`otdr-${active.id}`}
              d="M 22 168 L 88 172 L 90 162 L 93 173 L 188 180 L 190 175 L 192 184 L 274 188 L 277 177 L 280 191 L 398 194"
              fill="none"
              stroke={isDiag ? '#0E7490' : '#1D4ED8'}
              strokeWidth={isDiag ? 1.9 : 1.1}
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
                stroke="#0E7490"
                strokeWidth="1"
                strokeDasharray="2 3"
                strokeOpacity="0.7"
              />
            )}
          </g>
        </svg>
      </div>

      {/* Caption */}
      <div className="mt-4 min-h-[58px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${active.id}-${lang}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-[13.5px] leading-relaxed text-[#475569]"
          >
            {active.detail[lang]}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-2 font-mono text-[10px] text-[#64748B]">
        {opticalCard.note[lang]}
      </p>
    </div>
  );
}
