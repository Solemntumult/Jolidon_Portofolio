import type { Lang } from '../data/profile';
import type { Project } from '../data/projects';

interface ProjectVisualProps {
  motif: Project['motif'];
  featured?: boolean;
  large?: boolean;
  lang?: Lang;
}

/**
 * Light-mode technical architecture diagrams for each project.
 * Clean blueprint aesthetic without synthetic screenshots.
 */
export function ProjectVisual({ motif, featured = false, large = false, lang = 'fr' }: ProjectVisualProps) {
  const heightClass = large
    ? 'h-56 sm:h-64'
    : featured
      ? 'h-48 sm:h-56'
      : 'h-38 sm:h-42';

  return (
    <div
      className={`tech-grid-fine relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-slate-900/[0.08] bg-[#F8FAFC] ${heightClass}`}
    >
      {/* Subtle light ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(29,78,216,0.06),transparent_55%),radial-gradient(circle_at_82%_78%,rgba(14,116,144,0.06),transparent_55%)]"
      />

      <svg
        viewBox="0 0 380 170"
        className="relative z-10 h-full w-full max-w-[380px] p-3"
        aria-hidden="true"
      >
        {motif === 'agent' && (
          <g>
            {/* User prompt box */}
            <rect x="26" y="48" width="94" height="74" rx="8" fill="#FFFFFF" stroke="rgba(15,23,42,0.18)" />
            <text x="40" y="69" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="500" fill="#0E7490">
              {lang === 'fr' ? '> requête' : '> query'}
            </text>
            <line x1="40" y1="84" x2="104" y2="84" stroke="rgba(15,23,42,0.45)" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="96" x2="88" y2="96" stroke="rgba(71,85,105,0.35)" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="108" x2="96" y2="108" stroke="rgba(71,85,105,0.22)" strokeWidth="2" strokeLinecap="round" />

            {/* Connectors */}
            <line x1="120" y1="85" x2="154" y2="85" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="226" y1="85" x2="260" y2="85" stroke="#0E7490" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Central AI Node */}
            <circle cx="190" cy="85" r="35" fill="rgba(29,78,216,0.06)" stroke="#1D4ED8" strokeOpacity="0.35" />
            <circle cx="190" cy="85" r="24" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.5" />
            <text x="190" y="88" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600" fill="#0F172A">
              AI
            </text>

            {/* Dolibarr ERP block */}
            <rect x="260" y="48" width="94" height="74" rx="8" fill="#FFFFFF" stroke="rgba(14,116,144,0.4)" />
            <text x="307" y="72" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600" fill="#1D4ED8">
              DOLIBARR
            </text>
            <rect x="276" y="84" width="62" height="10" rx="3" fill="rgba(29,78,216,0.14)" />
            <rect x="276" y="100" width="44" height="8" rx="3" fill="rgba(14,116,144,0.16)" />
          </g>
        )}

        {motif === 'doctoral' && (
          <g>
            {/* Portal window */}
            <rect x="46" y="22" width="288" height="126" rx="9" fill="#FFFFFF" stroke="rgba(15,23,42,0.16)" />
            <line x1="46" y1="44" x2="334" y2="44" stroke="rgba(15,23,42,0.08)" />
            <circle cx="62" cy="33" r="3" fill="#1D4ED8" opacity="0.7" />
            <circle cx="74" cy="33" r="3" fill="#0E7490" opacity="0.7" />
            <circle cx="86" cy="33" r="3" fill="rgba(100,116,139,0.35)" />
            <text x="190" y="36" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#475569">
              ed-sea.vercel.app
            </text>
            {/* Sidebar */}
            <rect x="60" y="58" width="64" height="74" rx="5" fill="#F1F5F9" />
            <rect x="70" y="70" width="44" height="5" rx="2" fill="#1D4ED8" opacity="0.7" />
            <rect x="70" y="83" width="36" height="4" rx="2" fill="rgba(15,23,42,0.22)" />
            <rect x="70" y="94" width="40" height="4" rx="2" fill="rgba(15,23,42,0.16)" />
            <rect x="70" y="105" width="32" height="4" rx="2" fill="rgba(15,23,42,0.16)" />
            {/* Main panel */}
            <rect x="138" y="58" width="182" height="32" rx="5" fill="rgba(29,78,216,0.05)" stroke="rgba(29,78,216,0.28)" />
            <text x="150" y="77" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500" fill="#0F172A">
              {lang === 'fr' ? 'Dépôt de thèse · Admin' : 'Thesis submission · Admin'}
            </text>
            <rect x="138" y="100" width="86" height="32" rx="5" fill="#F8FAFC" stroke="rgba(15,23,42,0.1)" />
            <rect x="234" y="100" width="86" height="32" rx="5" fill="#F8FAFC" stroke="rgba(14,116,144,0.28)" />
            <rect x="248" y="112" width="52" height="6" rx="3" fill="#0E7490" opacity="0.6" />
          </g>
        )}

        {motif === 'energy' && (
          <g>
            <circle cx="190" cy="85" r="56" fill="none" stroke="rgba(29,78,216,0.22)" strokeDasharray="4 6" />
            <circle cx="190" cy="85" r="36" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.5" />
            <path d="M194 63 177 88h12l-3 19 17-25h-12l3-19Z" fill="#0E7490" />
            <line x1="60" y1="85" x2="134" y2="85" stroke="rgba(29,78,216,0.35)" strokeWidth="1.2" />
            <line x1="246" y1="85" x2="320" y2="85" stroke="rgba(29,78,216,0.35)" strokeWidth="1.2" />
            <text x="190" y="156" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#475569">
              iffen.fr · AI × Dolibarr
            </text>
          </g>
        )}

        {motif === 'guidance' && (
          <g>
            <circle cx="64" cy="85" r="10" fill="#1D4ED8" />
            <path d="M74 85C130 85 138 40 240 40" fill="none" stroke="rgba(100,116,139,0.35)" strokeWidth="1.4" />
            <path d="M74 85H264" fill="none" stroke="#0E7490" strokeWidth="2" />
            <path d="M74 85C130 85 138 130 240 130" fill="none" stroke="rgba(100,116,139,0.35)" strokeWidth="1.4" />
            <rect x="264" y="68" width="66" height="34" rx="6" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.3" />
            <text x="297" y="88" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="600" fill="#0F172A">
              {lang === 'fr' ? 'FILIÈRE' : 'PROGRAM'}
            </text>
            <circle cx="246" cy="40" r="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
            <circle cx="246" cy="130" r="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
          </g>
        )}

        {motif === 'school' && (
          <g>
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={92 + col * 52}
                  y={32 + row * 38}
                  width="42"
                  height="28"
                  rx="5"
                  fill={
                    row === 0 && col === 0
                      ? 'rgba(29,78,216,0.12)'
                      : row === 1 && col === 2
                        ? 'rgba(14,116,144,0.12)'
                        : '#FFFFFF'
                  }
                  stroke={
                    row === 1 && col === 2
                      ? '#0E7490'
                      : row === 0 && col === 0
                        ? '#1D4ED8'
                        : 'rgba(15,23,42,0.14)'
                  }
                />
              ))
            )}
          </g>
        )}

        {motif === 'ml' && (
          <g>
            <rect x="64" y="24" width="252" height="122" rx="8" fill="#FFFFFF" stroke="rgba(15,23,42,0.14)" />
            <path d="M 88 128 C 150 112, 200 66, 294 38" fill="none" stroke="#0E7490" strokeWidth="1.6" strokeDasharray="5 4" />
            {[
              [104, 62], [126, 48], [148, 70], [170, 52], [120, 84],
            ].map(([cx, cy], i) => (
              <circle key={`a-${i}`} cx={cx} cy={cy} r="5" fill="rgba(29,78,216,0.85)" />
            ))}
            {[
              [216, 118], [244, 102], [268, 122], [232, 88], [280, 90],
            ].map(([cx, cy], i) => (
              <circle key={`b-${i}`} cx={cx} cy={cy} r="5" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2" />
            ))}
            <text x="190" y="138" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#475569">
              {lang === 'fr'
                ? '8 variables · classification binaire'
                : '8 features · binary classification'}
            </text>
          </g>
        )}

        {motif === 'biometrics' && (
          <g>
            {[20, 32, 44, 56].map((r, i) => (
              <ellipse
                key={r}
                cx="190"
                cy="85"
                rx={r * 0.78}
                ry={r}
                fill="none"
                stroke={i % 2 === 0 ? '#1D4ED8' : '#0E7490'}
                strokeOpacity={0.75 - i * 0.12}
                strokeWidth="1.5"
                strokeDasharray={`${16 + i * 6} ${6 + i * 2}`}
              />
            ))}
            <circle cx="176" cy="68" r="3" fill="#0E7490" />
            <circle cx="206" cy="96" r="3" fill="#0E7490" />
            <circle cx="188" cy="112" r="3" fill="#1D4ED8" />
            <line x1="120" y1="85" x2="260" y2="85" stroke="#0E7490" strokeOpacity="0.45" strokeWidth="1" />
            <path d="M126 38h18M126 38v18M254 38h-18M254 38v18M126 132h18M126 132v-18M254 132h-18M254 132v-18" stroke="rgba(15,23,42,0.4)" strokeWidth="1.4" fill="none" />
          </g>
        )}

        {motif === 'transmission' && (
          <g>
            <path
              d="M 28 85 Q 46 38, 64 85 T 100 85 Q 112 62, 124 85 T 148 85 T 172 85 Q 190 26, 208 85 T 244 85 Q 258 58, 272 85 T 300 85 Q 318 36, 336 85 T 356 85"
              fill="none"
              stroke="#0E7490"
              strokeWidth="1.9"
            />
            <line x1="28" y1="85" x2="356" y2="85" stroke="rgba(100,116,139,0.28)" strokeDasharray="3 4" />
            <text x="190" y="142" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#475569">
              AM / FM · ASK · BPSK · QPSK · 8PSK · PON
            </text>
          </g>
        )}

        {motif === 'activities' && (
          <g>
            <rect x="74" y="28" width="232" height="114" rx="9" fill="#FFFFFF" stroke="rgba(15,23,42,0.16)" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(94, ${48 + i * 28})`}>
                <circle cx="8" cy="8" r="6" fill={i < 2 ? '#1D4ED8' : 'none'} stroke="#0E7490" strokeWidth="1.3" />
                <rect x="26" y="4" width={i === 0 ? 118 : i === 1 ? 142 : 94} height="8" rx="4" fill={i === 1 ? 'rgba(14,116,144,0.32)' : 'rgba(15,23,42,0.14)'} />
                <rect x="176" y="3" width="18" height="10" rx="3" fill={i < 2 ? 'rgba(14,116,144,0.2)' : 'rgba(15,23,42,0.08)'} />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
