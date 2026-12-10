// Decorative scene for the intro: a quiet corner of a room in the evening. A desk lamp with a warm
// shade spills light over a wooden desk, where a hand rests a pencil on a sheet of paper that has
// just started to char at its corners, next to a steaming mug. Colours come from the --scene-* tokens so the room dims in dark mode.
export function IntroIllustration() {
  return (
    <svg
      data-testid="intro-illustration"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 320 180"
      className="h-auto w-full max-w-[340px]"
    >
      <defs>
        <clipPath id="scene-frame">
          <rect width="320" height="180" rx="20" />
        </clipPath>
        <linearGradient id="scene-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--scene-wall-1)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--scene-wall-2)' }} />
        </linearGradient>
        <radialGradient id="scene-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{ stopColor: 'var(--scene-glow)', stopOpacity: 0.75 }} />
          <stop offset="45%" style={{ stopColor: 'var(--scene-glow)', stopOpacity: 0.28 }} />
          <stop offset="100%" style={{ stopColor: 'var(--scene-glow)', stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="scene-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{ stopColor: 'var(--scene-glow)', stopOpacity: 0.6 }} />
          <stop offset="100%" style={{ stopColor: 'var(--scene-glow)', stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="scene-bulb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="60%" stopColor="#ffe7a8" />
          <stop offset="100%" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="scene-char">
          <stop offset="60%" stopColor="rgb(45,25,10)" stopOpacity="0.95" />
          <stop offset="74%" stopColor="rgb(95,58,25)" stopOpacity="0.6" />
          <stop offset="88%" stopColor="rgb(160,115,60)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="rgb(160,115,60)" stopOpacity="0" />
        </radialGradient>
        <filter id="scene-ragged" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="scene-soft" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <clipPath id="scene-sheet">
          <polygon points="150,114 244,111 260,134 136,137" />
        </clipPath>
        <mask id="scene-burnt" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="180">
          <rect width="320" height="180" fill="white" />
          <g filter="url(#scene-ragged)" fill="black">
            <circle cx="244" cy="111" r="10" />
            <circle cx="136" cy="137" r="7.5" />
          </g>
        </mask>
      </defs>

      <g clipPath="url(#scene-frame)">
        {/* the corner: back wall and a slightly shaded side wall */}
        <rect width="320" height="180" fill="url(#scene-wall)" />
        <rect width="54" height="110" style={{ fill: 'var(--scene-wall-side)' }} />
        <line x1="54" y1="0" x2="54" y2="110" strokeWidth="1" style={{ stroke: 'var(--scene-desk-front)', opacity: 0.18 }} />

        {/* lamplight on the wall */}
        <circle cx="118" cy="56" r="132" fill="url(#scene-glow)" className="intro-glow" />

        {/* wooden desk */}
        <rect y="108" width="320" height="30" style={{ fill: 'var(--scene-desk-top)' }} />
        <rect y="136" width="320" height="4" style={{ fill: 'var(--scene-desk-edge)' }} />
        <rect y="140" width="320" height="40" style={{ fill: 'var(--scene-desk-front)' }} />
        <g strokeWidth="1" strokeLinecap="round" style={{ stroke: 'var(--scene-desk-edge)', opacity: 0.35 }}>
          <path d="M14 152 Q80 148 150 153 T300 150" fill="none" />
          <path d="M30 165 Q120 160 200 166 T318 163" fill="none" />
        </g>
        <ellipse cx="192" cy="124" rx="118" ry="16" fill="url(#scene-pool)" className="intro-glow" />

        {/* desk lamp */}
        <ellipse cx="92" cy="111" rx="24" ry="4" style={{ fill: 'var(--scene-desk-front)', opacity: 0.35 }} filter="url(#scene-soft)" />
        <path d="M70 110 Q92 96 114 110 Z" style={{ fill: 'var(--scene-brass)' }} />
        <path
          d="M92 104 L76 68 L97 28"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ stroke: 'var(--scene-brass)' }}
        />
        <circle cx="76" cy="68" r="4.5" style={{ fill: 'var(--scene-brass)' }} />
        <g transform="rotate(-35 108 40)">
          <path d="M90 56 L96 26 Q108 16 120 26 L126 56 Q108 62 90 56 Z" style={{ fill: 'var(--scene-shade)' }} />
          <path d="M96 26 Q108 16 120 26 L118 30 Q108 22 98 30 Z" style={{ fill: 'var(--scene-shade-in)', opacity: 0.6 }} />
          <ellipse cx="108" cy="56.5" rx="18" ry="4.5" style={{ fill: 'var(--scene-shade-in)' }} />
          <circle cx="108" cy="58" r="11" fill="url(#scene-bulb)" className="intro-glow" />
        </g>
        <circle cx="97" cy="28" r="4" style={{ fill: 'var(--scene-brass)' }} />

        {/* paper on the desk, charring at two corners */}
        <polygon points="152,117 246,114 263,137 138,140" style={{ fill: 'var(--scene-desk-front)', opacity: 0.25 }} filter="url(#scene-soft)" />
        <g mask="url(#scene-burnt)">
          <g clipPath="url(#scene-sheet)">
            <rect x="130" y="105" width="140" height="40" style={{ fill: 'var(--paper)' }} />
            <g strokeWidth="1.4" strokeLinecap="round" style={{ stroke: 'var(--paper-ink)', opacity: 0.3 }}>
              <line x1="156" y1="118.5" x2="232" y2="116.5" />
              <line x1="153" y1="123.5" x2="240" y2="121.5" />
              <line x1="150" y1="128.5" x2="228" y2="126.5" />
              <line x1="147" y1="133.5" x2="198" y2="132.5" />
            </g>
            <g filter="url(#scene-ragged)">
              <circle cx="244" cy="111" r="16" fill="url(#scene-char)" />
              <circle cx="136" cy="137" r="12" fill="url(#scene-char)" />
            </g>
            <g className="intro-ember" filter="url(#scene-ragged)" fill="none" stroke="rgb(255,150,50)" strokeWidth="1.3">
              <circle cx="244" cy="111" r="10.5" />
              <circle cx="136" cy="137" r="8" />
            </g>
          </g>
        </g>

        {/* a hand resting a pencil on the paper */}
        <ellipse cx="214" cy="132" rx="15" ry="2.5" style={{ fill: 'var(--scene-desk-front)', opacity: 0.35 }} filter="url(#scene-soft)" />
        <path d="M224 131 Q236 122 248 133 L280 180 L234 180 Z" style={{ fill: 'var(--scene-sleeve)' }} />
        <path d="M224 131 Q236 122 248 133" fill="none" strokeWidth="4" strokeLinecap="round" style={{ stroke: 'var(--scene-sleeve-cuff)' }} />
        <g strokeLinecap="round">
          <line x1="241" y1="150" x2="262" y2="180" strokeWidth="1" style={{ stroke: 'var(--scene-sleeve-cuff)', opacity: 0.5 }} />
          <line x1="233" y1="152" x2="248" y2="180" strokeWidth="1" style={{ stroke: 'var(--scene-sleeve-cuff)', opacity: 0.5 }} />
        </g>
        <g>
          <line x1="205" y1="123" x2="232" y2="96" strokeWidth="4.5" stroke="#f2c14e" />
          <line x1="205.8" y1="123.8" x2="232.8" y2="96.8" strokeWidth="1.2" stroke="#d9a032" />
          <line x1="232" y1="96" x2="235" y2="93" strokeWidth="4.5" stroke="#b8b2a6" />
          <line x1="235" y1="93" x2="238.5" y2="89.5" strokeWidth="4.5" strokeLinecap="round" stroke="#e8908a" />
          <polygon points="200,128 206.6,124.6 203.4,121.4" fill="#ecd2aa" />
          <circle cx="200.6" cy="127.4" r="1.1" fill="#3a2c22" />
        </g>
        <g strokeLinecap="round" style={{ stroke: 'var(--scene-skin-shade)' }}>
          <line x1="223" y1="128" x2="212" y2="125" strokeWidth="6" />
          <line x1="226" y1="131" x2="216" y2="129.5" strokeWidth="5.5" />
        </g>
        <ellipse cx="226" cy="123" rx="11.5" ry="8.5" transform="rotate(-30 226 123)" style={{ fill: 'var(--scene-skin)' }} />
        <g strokeLinecap="round" style={{ stroke: 'var(--scene-skin)' }}>
          <line x1="227" y1="112" x2="210" y2="118.5" strokeWidth="6.5" />
          <line x1="231" y1="121" x2="214" y2="121.5" strokeWidth="6" />
        </g>
        <g fill="none" strokeWidth="0.9" strokeLinecap="round" style={{ stroke: 'var(--scene-skin-shade)' }}>
          <path d="M216 119.5 q2 1 4 0.5" />
          <path d="M224 124.5 q2.5 1.5 5 0.5" />
          <path d="M226 128 q2.5 1.2 5 0.2" />
          <path d="M230 115 q1.5 2.5 1 5" />
        </g>

        {/* a mug of something warm */}
        <ellipse cx="285" cy="119" rx="16" ry="3" style={{ fill: 'var(--scene-desk-front)', opacity: 0.35 }} filter="url(#scene-soft)" />
        <path d="M296 95 q10 1 9 8 q-1 7 -9 7" fill="none" strokeWidth="3.5" style={{ stroke: 'var(--scene-mug-shade)' }} />
        <rect x="272" y="89" width="25" height="30" rx="5" style={{ fill: 'var(--scene-mug)' }} />
        <rect x="272" y="89" width="7" height="30" rx="3.5" style={{ fill: 'var(--scene-glow)', opacity: 0.25 }} />
        <ellipse cx="284.5" cy="89.5" rx="12.5" ry="3" style={{ fill: 'var(--scene-mug-shade)' }} />
        <g fill="none" strokeWidth="1.6" strokeLinecap="round" style={{ stroke: 'var(--scene-steam)' }}>
          <path className="intro-steam" d="M280 82 q-4 -5 0 -10 q4 -5 0 -10" />
          <path className="intro-steam intro-steam-late" d="M289 83 q-4 -5 0 -10 q4 -5 0 -10" />
        </g>
      </g>
    </svg>
  )
}
