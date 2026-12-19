import type { Project } from '../data/projects';

interface ProjectVisualProps {
  motif: Project['motif'];
  featured?: boolean;
  large?: boolean;
}

/**
 * Bespoke dark-mode architectural compositions for each project.
 * Clean visual storytelling without fake screenshots.
 */
export function ProjectVisual({ motif, featured = false, large = false }: ProjectVisualProps) {
  const heightClass = large
    ? 'h-56 sm:h-64'
    : featured
      ? 'h-48 sm:h-56'
      : 'h-38 sm:h-42';

  return (
    <div
      className={`tech-grid-fine relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#0B0F1A] ${heightClass}`}
    >
      {/* Subtle corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(77,141,255,0.16),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(66,217,232,0.10),transparent_55%)]"
      />

      <svg
        viewBox="0 0 380 170"
        className="relative z-10 h-full w-full max-w-[380px] p-3"
        aria-hidden="true"
      >
        {motif === 'agent' && (
          <g>
            {/* User prompt box */}
            <rect x="26" y="48" width="94" height="74" rx="8" fill="#101522" stroke="rgba(244,246,250,0.2)" />
            <text x="40" y="69" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#42D9E8">
              &gt; prompt
            </text>
            <line x1="40" y1="84" x2="104" y2="84" stroke="rgba(244,246,250,0.4)" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="96" x2="88" y2="96" stroke="rgba(155,167,184,0.35)" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="108" x2="96" y2="108" stroke="rgba(155,167,184,0.22)" strokeWidth="2" strokeLinecap="round" />

            {/* Connectors */}
            <line x1="120" y1="85" x2="154" y2="85" stroke="#4D8DFF" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="226" y1="85" x2="260" y2="85" stroke="#42D9E8" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Central AI Node */}
            <circle cx="190" cy="85" r="35" fill="rgba(77,141,255,0.12)" stroke="#4D8DFF" strokeOpacity="0.45" />
            <circle cx="190" cy="85" r="24" fill="#151C2B" stroke="#42D9E8" strokeWidth="1.4" />
            <text x="190" y="88" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500" fill="#F4F6FA">
              AI
            </text>

            {/* Dolibarr ERP block */}
            <rect x="260" y="48" width="94" height="74" rx="8" fill="#101522" stroke="rgba(66,217,232,0.35)" />
            <text x="307" y="72" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#4D8DFF">
              DOLIBARR
            </text>
            <rect x="276" y="84" width="62" height="10" rx="3" fill="rgba(77,141,255,0.22)" />
            <rect x="276" y="100" width="44" height="8" rx="3" fill="rgba(66,217,232,0.22)" />
          </g>
        )}

        {motif === 'doctoral' && (
          <g>
            {/* Browser/Portal window */}
            <rect x="46" y="22" width="288" height="126" rx="9" fill="#101522" stroke="rgba(244,246,250,0.18)" />
            <line x1="46" y1="44" x2="334" y2="44" stroke="rgba(244,246,250,0.1)" />
            <circle cx="62" cy="33" r="3" fill="#4D8DFF" opacity="0.7" />
            <circle cx="74" cy="33" r="3" fill="#42D9E8" opacity="0.7" />
            <circle cx="86" cy="33" r="3" fill="rgba(244,246,250,0.25)" />
            <text x="190" y="36" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#9BA7B8">
              ed-sea.vercel.app
            </text>
            {/* Sidebar */}
            <rect x="60" y="58" width="64" height="74" rx="5" fill="#151C2B" />
            <rect x="70" y="70" width="44" height="5" rx="2" fill="#4D8DFF" opacity="0.7" />
            <rect x="70" y="83" width="36" height="4" rx="2" fill="rgba(244,246,250,0.25)" />
            <rect x="70" y="94" width="40" height="4" rx="2" fill="rgba(244,246,250,0.18)" />
            <rect x="70" y="105" width="32" height="4" rx="2" fill="rgba(244,246,250,0.18)" />
            {/* Main panel */}
            <rect x="138" y="58" width="182" height="32" rx="5" fill="rgba(77,141,255,0.1)" stroke="rgba(77,141,255,0.32)" />
            <text x="150" y="77" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#F4F6FA">
              Dépôt de thèse · Admin
            </text>
            <rect x="138" y="100" width="86" height="32" rx="5" fill="#151C2B" stroke="rgba(244,246,250,0.08)" />
            <rect x="234" y="100" width="86" height="32" rx="5" fill="#151C2B" stroke="rgba(66,217,232,0.24)" />
            <rect x="248" y="112" width="52" height="6" rx="3" fill="#42D9E8" opacity="0.65" />
          </g>
        )}

        {motif === 'energy' && (
          <g>
            <circle cx="190" cy="85" r="56" fill="none" stroke="rgba(77,141,255,0.22)" strokeDasharray="4 6" />
            <circle cx="190" cy="85" r="36" fill="#101522" stroke="#42D9E8" strokeWidth="1.4" />
            <path d="M194 63 177 88h12l-3 19 17-25h-12l3-19Z" fill="#42D9E8" />
            <line x1="60" y1="85" x2="134" y2="85" stroke="rgba(77,141,255,0.35)" strokeWidth="1.2" />
            <line x1="246" y1="85" x2="320" y2="85" stroke="rgba(77,141,255,0.35)" strokeWidth="1.2" />
            <text x="190" y="156" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#9BA7B8">
              iffen.fr · AI × Dolibarr
            </text>
          </g>
        )}

        {motif === 'guidance' && (
          <g>
            <circle cx="64" cy="85" r="10" fill="#4D8DFF" />
            <path d="M74 85C130 85 138 40 240 40" fill="none" stroke="rgba(155,167,184,0.32)" strokeWidth="1.4" />
            <path d="M74 85H264" fill="none" stroke="#42D9E8" strokeWidth="2" />
            <path d="M74 85C130 85 138 130 240 130" fill="none" stroke="rgba(155,167,184,0.32)" strokeWidth="1.4" />
            <rect x="264" y="68" width="66" height="34" rx="6" fill="#151C2B" stroke="#42D9E8" />
            <text x="297" y="88" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F4F6FA">
              FILIÈRE
            </text>
            <circle cx="246" cy="40" r="6" fill="#151C2B" stroke="#9BA7B8" />
            <circle cx="246" cy="130" r="6" fill="#151C2B" stroke="#9BA7B8" />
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
                      ? 'rgba(77,141,255,0.28)'
                      : row === 1 && col === 2
                        ? 'rgba(66,217,232,0.22)'
                        : '#101522'
                  }
                  stroke={
                    row === 1 && col === 2
                      ? '#42D9E8'
                      : row === 0 && col === 0
                        ? '#4D8DFF'
                        : 'rgba(244,246,250,0.12)'
                  }
                />
              ))
            )}
          </g>
        )}

        {motif === 'ml' && (
          <g>
            {/* Classification scatter & decision boundary */}
            <rect x="64" y="24" width="252" height="122" rx="8" fill="#101522" stroke="rgba(244,246,250,0.12)" />
            <path d="M 88 128 C 150 112, 200 66, 294 38" fill="none" stroke="#42D9E8" strokeWidth="1.6" strokeDasharray="5 4" />
            {[
              [104, 62], [126, 48], [148, 70], [170, 52], [120, 84],
            ].map(([cx, cy], i) => (
              <circle key={`a-${i}`} cx={cx} cy={cy} r="5" fill="rgba(77,141,255,0.85)" />
            ))}
            {[
              [216, 118], [244, 102], [268, 122], [232, 88], [280, 90],
            ].map(([cx, cy], i) => (
              <circle key={`b-${i}`} cx={cx} cy={cy} r="5" fill="#101522" stroke="#42D9E8" strokeWidth="2" />
            ))}
            <text x="190" y="138" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#9BA7B8">
              8 features · binary classifier
            </text>
          </g>
        )}

        {motif === 'biometrics' && (
          <g>
            {/* Stylized fingerprint ridges */}
            {[20, 32, 44, 56].map((r, i) => (
              <ellipse
                key={r}
                cx="190"
                cy="85"
                rx={r * 0.78}
                ry={r}
                fill="none"
                stroke={i % 2 === 0 ? '#4D8DFF' : '#42D9E8'}
                strokeOpacity={0.75 - i * 0.12}
                strokeWidth="1.5"
                strokeDasharray={`${16 + i * 6} ${6 + i * 2}`}
              />
            ))}
            {/* Minutiae markers */}
            <circle cx="176" cy="68" r="3" fill="#42D9E8" />
            <circle cx="206" cy="96" r="3" fill="#42D9E8" />
            <circle cx="188" cy="112" r="3" fill="#4D8DFF" />
            {/* Scanning frame */}
            <line x1="120" y1="85" x2="260" y2="85" stroke="#42D9E8" strokeOpacity="0.45" strokeWidth="1" />
            <path d="M126 38h18M126 38v18M254 38h-18M254 38v18M126 132h18M126 132v-18M254 132h-18M254 132v-18" stroke="rgba(244,246,250,0.4)" strokeWidth="1.4" fill="none" />
          </g>
        )}

        {motif === 'transmission' && (
          <g>
            {/* Modulated wave */}
            <path
              d="M 28 85 Q 46 38, 64 85 T 100 85 Q 112 62, 124 85 T 148 85 T 172 85 Q 190 26, 208 85 T 244 85 Q 258 58, 272 85 T 300 85 Q 318 36, 336 85 T 356 85"
              fill="none"
              stroke="#42D9E8"
              strokeWidth="1.8"
            />
            <line x1="28" y1="85" x2="356" y2="85" stroke="rgba(155,167,184,0.22)" strokeDasharray="3 4" />
            {/* Digital constellation mini badges */}
            <text x="190" y="142" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#9BA7B8">
              AM / FM · ASK · BPSK · QPSK · 8PSK · PON
            </text>
          </g>
        )}

        {motif === 'activities' && (
          <g>
            <rect x="74" y="28" width="232" height="114" rx="9" fill="#101522" stroke="rgba(244,246,250,0.16)" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(94, ${48 + i * 28})`}>
                <circle cx="8" cy="8" r="6" fill={i < 2 ? '#4D8DFF' : 'none'} stroke="#42D9E8" strokeWidth="1.3" />
                <rect x="26" y="4" width={i === 0 ? 118 : i === 1 ? 142 : 94} height="8" rx="4" fill={i === 1 ? 'rgba(66,217,232,0.38)' : 'rgba(244,246,250,0.2)'} />
                <rect x="176" y="3" width="18" height="10" rx="3" fill={i < 2 ? 'rgba(66,217,232,0.22)' : 'rgba(244,246,250,0.08)'} />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
