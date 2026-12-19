import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

/**
 * Original hero centerpiece: symbolic architectural Chess Pawn
 * symbolizing strategy, reasoning, evolution and progression,
 * surrounded by delicate telecom/AI formulas, orbital rings and code telemetry.
 */
export function ChessHeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const pawnX = useTransform(sx, [-1, 1], [-10, 10]);
  const pawnY = useTransform(sy, [-1, 1], [-8, 8]);
  const orbitX = useTransform(sx, [-1, 1], [8, -8]);
  const orbitY = useTransform(sy, [-1, 1], [6, -6]);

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
      {/* Subtle deep radial halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(77,141,255,0.20)_0%,rgba(66,217,232,0.08)_38%,transparent_72%)] blur-2xl"
      />

      {/* Concentric technical orbital rings */}
      <motion.svg
        style={{ x: orbitX, y: orbitY }}
        viewBox="0 0 440 440"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#42D9E8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4D8DFF" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Crosshair engineering axes */}
        <line x1="220" y1="24" x2="220" y2="416" stroke="rgba(244,246,250,0.06)" strokeWidth="1" strokeDasharray="3 6" />
        <line x1="24" y1="220" x2="416" y2="220" stroke="rgba(244,246,250,0.06)" strokeWidth="1" strokeDasharray="3 6" />

        {/* Outer ring */}
        <motion.circle
          cx="220"
          cy="220"
          r="182"
          fill="none"
          stroke="rgba(244,246,250,0.07)"
          strokeWidth="1"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        />

        {/* Rotating dashed telemetry arc */}
        <motion.circle
          cx="220"
          cy="220"
          r="156"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="1.2"
          strokeDasharray="16 14 4 14"
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 220px' }}
        />

        {/* Inner crisp circle */}
        <motion.circle
          cx="220"
          cy="220"
          r="122"
          fill="rgba(16, 21, 34, 0.42)"
          stroke="rgba(77, 141, 255, 0.22)"
          strokeWidth="1"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
        />

        {/* Neural/network node connectors */}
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
              stroke="rgba(66, 217, 232, 0.24)"
              strokeWidth="0.9"
              strokeDasharray="3 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.1 }}
            />
            <motion.circle
              cx={line.x2}
              cy={line.y2}
              r="3.2"
              fill={i % 2 === 0 ? '#42D9E8' : '#4D8DFF'}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.75 + i * 0.1 }}
            />
          </g>
        ))}
      </motion.svg>

      {/* Architectural Chess Pawn centerpiece */}
      <motion.div
        style={{ x: pawnX, y: pawnY }}
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT }}
        className="relative z-10 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 220 260"
          className="h-[220px] w-[190px] drop-shadow-[0_24px_48px_rgba(77,141,255,0.2)] sm:h-[255px] sm:w-[220px]"
          role="img"
          aria-label="Représentation géométrique d'un pion d'échecs symbolisant la stratégie et la progression"
        >
          <defs>
            <linearGradient id="pawnStroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#42D9E8" />
              <stop offset="45%" stopColor="#F4F6FA" />
              <stop offset="100%" stopColor="#4D8DFF" />
            </linearGradient>
            <linearGradient id="pawnFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1D2840" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#0C111C" stopOpacity="0.98" />
            </linearGradient>
          </defs>
          {/* Head */}
          <motion.circle
            cx="110"
            cy="58"
            r="30"
            fill="url(#pawnFill)"
            stroke="url(#pawnStroke)"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.25 }}
          />
          {/* Inner optical core inside the pawn head */}
          <circle cx="110" cy="58" r="14" fill="none" stroke="rgba(66,217,232,0.35)" strokeWidth="1" />
          <motion.circle
            cx="110"
            cy="58"
            r="4.5"
            fill="#42D9E8"
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.92, 1.14, 0.92] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '110px 58px' }}
          />

          {/* Collar ring */}
          <path
            d="M 76 96 C 76 90, 144 90, 144 96 C 144 103, 76 103, 76 96 Z"
            fill="url(#pawnFill)"
            stroke="#4D8DFF"
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />

          {/* Tapered body with geometric facets */}
          <path
            d="M 88 102 L 132 102 C 138 140, 146 168, 158 192 L 62 192 C 74 168, 82 140, 88 102 Z"
            fill="url(#pawnFill)"
            stroke="url(#pawnStroke)"
            strokeWidth="1.5"
          />
          {/* Central light facet */}
          <line x1="110" y1="104" x2="110" y2="190" stroke="rgba(66,217,232,0.28)" strokeWidth="1" />
          <line x1="99" y1="104" x2="88" y2="190" stroke="rgba(244,246,250,0.08)" strokeWidth="0.9" />
          <line x1="121" y1="104" x2="132" y2="190" stroke="rgba(244,246,250,0.08)" strokeWidth="0.9" />

          {/* Signal horizontal scan line inside body */}
          <motion.line
            x1="78"
            x2="142"
            stroke="#42D9E8"
            strokeOpacity="0.55"
            strokeWidth="1"
            animate={{ y1: [118, 180, 118], y2: [118, 180, 118], opacity: [0.15, 0.75, 0.15] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Stepped pedestal base */}
          <rect
            x="52"
            y="192"
            width="116"
            height="14"
            rx="4"
            fill="#151C2B"
            stroke="rgba(244,246,250,0.3)"
            strokeWidth="1.2"
          />
          <rect
            x="40"
            y="206"
            width="140"
            height="18"
            rx="5"
            fill="#101522"
            stroke="#4D8DFF"
            strokeOpacity="0.48"
            strokeWidth="1.4"
          />
          {/* Bottom precision glow line */}
          <line x1="60" y1="224" x2="160" y2="224" stroke="#42D9E8" strokeWidth="1.6" strokeOpacity="0.7" />
        </svg>
      </motion.div>

      {/* Subtle floating mathematical formulas & code tags (desktop / tablet clean) */}
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: EASE_OUT }}
        className="absolute top-[14%] -left-1 hidden rounded-lg border border-white/[0.08] bg-[#101522]/85 px-3 py-1.5 font-mono text-[10.5px] text-[#9BA7B8] backdrop-blur-md sm:block"
      >
        <span className="text-[#42D9E8]">C</span> = B · log₂(1 + SNR)
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.78, ease: EASE_OUT }}
        className="absolute top-[19%] -right-1 hidden rounded-lg border border-white/[0.08] bg-[#101522]/85 px-3 py-1.5 font-mono text-[10.5px] text-[#9BA7B8] backdrop-blur-md sm:block"
      >
        <span className="text-[#4D8DFF]">GPON</span> · 1490 / 1310 nm
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9, ease: EASE_OUT }}
        className="absolute bottom-[14%] left-0 hidden rounded-lg border border-white/[0.08] bg-[#101522]/85 px-3 py-1.5 font-mono text-[10.5px] text-[#9BA7B8] backdrop-blur-md sm:block"
      >
        <span className="text-[#42D9E8]">∇</span>L(θ) · agent.call()
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.0, ease: EASE_OUT }}
        className="absolute right-0 bottom-[18%] hidden rounded-lg border border-white/[0.08] bg-[#101522]/85 px-3 py-1.5 font-mono text-[10.5px] text-[#9BA7B8] backdrop-blur-md sm:block"
      >
        P(d) = P₀ · 10<sup className="text-[#4D8DFF]">−αd/10</sup>
      </motion.div>
    </div>
  );
}
