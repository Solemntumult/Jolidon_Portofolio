import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

/**
 * Light-mode architectural engineering centerpiece:
 * Minimal geometric drafting composition representing strategy, precision and optical telemetry,
 * framed with authentic telecommunications and applied-math notation.
 */
export function ChessHeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const pawnX = useTransform(sx, [-1, 1], [-8, 8]);
  const pawnY = useTransform(sy, [-1, 1], [-6, 6]);
  const orbitX = useTransform(sx, [-1, 1], [6, -6]);
  const orbitY = useTransform(sy, [-1, 1], [5, -5]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mx.set(nx);
    my.set(ny);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center select-none"
    >
      {/* Subtle architectural halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.09)_0%,rgba(14,116,144,0.04)_44%,transparent_74%)] blur-2xl"
      />

      {/* Concentric drafting rings */}
      <motion.svg
        style={{ x: orbitX, y: orbitY }}
        viewBox="0 0 440 440"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ringGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#0E7490" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Crosshair engineering axes */}
        <line x1="220" y1="24" x2="220" y2="416" stroke="rgba(15,23,42,0.09)" strokeWidth="1" strokeDasharray="3 6" />
        <line x1="24" y1="220" x2="416" y2="220" stroke="rgba(15,23,42,0.09)" strokeWidth="1" strokeDasharray="3 6" />

        {/* Outer calibration ring */}
        <motion.circle
          cx="220"
          cy="220"
          r="182"
          fill="none"
          stroke="rgba(15,23,42,0.10)"
          strokeWidth="1"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        />

        {/* Rotating dashed telemetry arc */}
        <motion.circle
          cx="220"
          cy="220"
          r="156"
          fill="none"
          stroke="url(#ringGradLight)"
          strokeWidth="1.25"
          strokeDasharray="16 14 4 14"
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 220px' }}
        />

        {/* Inner drafting disc */}
        <motion.circle
          cx="220"
          cy="220"
          r="122"
          fill="rgba(255, 255, 255, 0.72)"
          stroke="rgba(29, 78, 216, 0.22)"
          strokeWidth="1"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
        />

        {/* Network node connectors */}
        {[
          { x1: 220, y1: 120, x2: 332, y2: 112 },
          { x1: 220, y1: 220, x2: 356, y2: 266 },
          { x1: 220, y1: 220, x2: 88, y2: 146 },
          { x1: 220, y1: 290, x2: 102, y2: 320 },
        ].map((line, i) => (
          <g key={i}>
            <motion.line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="rgba(14, 116, 144, 0.28)"
              strokeWidth="0.95"
              strokeDasharray="3 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.35 + i * 0.1 }}
            />
            <motion.circle
              cx={line.x2}
              cy={line.y2}
              r="3.2"
              fill={i % 2 === 0 ? '#0E7490' : '#1D4ED8'}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
            />
          </g>
        ))}
      </motion.svg>

      {/* Architectural Chess Pawn rendered as crisp technical blueprint */}
      <motion.div
        style={{ x: pawnX, y: pawnY }}
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT }}
        className="relative z-10 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 220 260"
          className="h-[220px] w-[190px] drop-shadow-[0_18px_36px_rgba(15,23,42,0.10)] sm:h-[250px] sm:w-[215px]"
          role="img"
          aria-label="Schéma géométrique d'un pion d'échecs symbolisant la stratégie et la progression"
        >
          <defs>
            <linearGradient id="pawnStrokeLight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0E7490" />
              <stop offset="48%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="pawnFillLight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EEF2F7" />
            </linearGradient>
          </defs>

          {/* Head */}
          <motion.circle
            cx="110"
            cy="58"
            r="30"
            fill="url(#pawnFillLight)"
            stroke="url(#pawnStrokeLight)"
            strokeWidth="1.7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, delay: 0.25 }}
          />
          <circle cx="110" cy="58" r="14" fill="none" stroke="rgba(14,116,144,0.3)" strokeWidth="1" />
          <motion.circle
            cx="110"
            cy="58"
            r="4.2"
            fill="#0E7490"
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.92, 1.12, 0.92] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '110px 58px' }}
          />

          {/* Collar ring */}
          <path
            d="M 76 96 C 76 90, 144 90, 144 96 C 144 103, 76 103, 76 96 Z"
            fill="url(#pawnFillLight)"
            stroke="#1D4ED8"
            strokeOpacity="0.55"
            strokeWidth="1.35"
          />

          {/* Tapered body with architectural facets */}
          <path
            d="M 88 102 L 132 102 C 138 140, 146 168, 158 192 L 62 192 C 74 168, 82 140, 88 102 Z"
            fill="url(#pawnFillLight)"
            stroke="url(#pawnStrokeLight)"
            strokeWidth="1.6"
          />
          <line x1="110" y1="104" x2="110" y2="190" stroke="rgba(14,116,144,0.28)" strokeWidth="1" />
          <line x1="99" y1="104" x2="88" y2="190" stroke="rgba(15,23,42,0.10)" strokeWidth="0.9" />
          <line x1="121" y1="104" x2="132" y2="190" stroke="rgba(15,23,42,0.10)" strokeWidth="0.9" />

          {/* Subtle horizontal optical scan line */}
          <motion.line
            x1="78"
            x2="142"
            stroke="#1D4ED8"
            strokeOpacity="0.45"
            strokeWidth="1"
            animate={{ y1: [118, 180, 118], y2: [118, 180, 118], opacity: [0.15, 0.7, 0.15] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Stepped pedestal base */}
          <rect
            x="52"
            y="192"
            width="116"
            height="14"
            rx="4"
            fill="#F1F5F9"
            stroke="rgba(15,23,42,0.28)"
            strokeWidth="1.2"
          />
          <rect
            x="40"
            y="206"
            width="140"
            height="18"
            rx="5"
            fill="#FFFFFF"
            stroke="#1D4ED8"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <line x1="60" y1="224" x2="160" y2="224" stroke="#0E7490" strokeWidth="1.8" strokeOpacity="0.8" />
        </svg>
      </motion.div>

      {/* Authentic engineering reference plates */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: EASE_OUT }}
        className="absolute top-[14%] -left-1 hidden rounded-lg border border-slate-900/10 bg-white/95 px-3 py-1.5 font-mono text-[10.5px] text-[#334155] shadow-[0_4px_14px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:block"
      >
        <span className="font-semibold text-[#0E7490]">C</span> = B · log₂(1 + SNR)
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.78, ease: EASE_OUT }}
        className="absolute top-[19%] -right-1 hidden rounded-lg border border-slate-900/10 bg-white/95 px-3 py-1.5 font-mono text-[10.5px] text-[#334155] shadow-[0_4px_14px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:block"
      >
        <span className="font-semibold text-[#1D4ED8]">GPON</span> · 1490 / 1310 nm
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9, ease: EASE_OUT }}
        className="absolute bottom-[14%] left-0 hidden rounded-lg border border-slate-900/10 bg-white/95 px-3 py-1.5 font-mono text-[10.5px] text-[#334155] shadow-[0_4px_14px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:block"
      >
        <span className="font-semibold text-[#0E7490]">OTDR</span> · α (dB/km)
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.0, ease: EASE_OUT }}
        className="absolute right-0 bottom-[18%] hidden rounded-lg border border-slate-900/10 bg-white/95 px-3 py-1.5 font-mono text-[10.5px] text-[#334155] shadow-[0_4px_14px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:block"
      >
        P(d) = P₀ · 10<sup className="font-semibold text-[#1D4ED8]">−αd/10</sup>
      </motion.div>
    </div>
  );
}
