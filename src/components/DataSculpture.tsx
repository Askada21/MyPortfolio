const leaders = [
  { id: 'sql', x1: 448, y1: 192, x2: 626, y2: 418, color: '#ff978d' },
  { id: 'python', x1: 327, y1: 607, x2: 567, y2: 496, color: '#ff978d' },
  { id: 'pandas', x1: 559, y1: 721, x2: 644, y2: 618, color: '#ce52bb' },
] as const

export default function DataSculpture() {
  return (
    <div
      className="data-sculpture"
      role="img"
      aria-label="A glowing coral, pink and violet organic sculpture, with SQL, Python and Pandas annotations"
    >
      <svg viewBox="0 0 1040 982" aria-hidden="true" focusable="false">
        <defs>
          {leaders.map(({ id, x1, y1, x2, y2, color }) => (
            <linearGradient
              key={id}
              id={`leader-${id}-depth`}
              gradientUnits="userSpaceOnUse"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
            >
              <stop offset="0%" stopColor={color} />
              <stop offset="60%" stopColor={color} />
              <stop offset="82%" stopColor={color} stopOpacity="0.45" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          ))}
          {/* The supplied PNG has white paper. Key it out without modifying the asset. */}
          <filter
            id="sculpture-paper"
            x="-25%"
            y="-30%"
            width="150%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 -1 -1 0 3" />
            <feComposite in2="SourceGraphic" operator="in" />
            <feColorMatrix type="saturate" values="1.05" />
            {/* Smooth the grain and feather the silhouette, then add a wider, faint glow. */}
            <feGaussianBlur stdDeviation="16" result="soft-shape" />
            <feGaussianBlur in="soft-shape" stdDeviation="22" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.4" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="soft-shape" />
            </feMerge>
          </filter>
        </defs>

        <image
          href={`${import.meta.env.BASE_URL}assets/images/PHOTO.png`}
          x="405"
          y="274"
          width="558"
          height="452"
          filter="url(#sculpture-paper)"
        />

        <g className="sculpture-leaders" fill="none" strokeWidth="5" strokeLinecap="round">
          {leaders.map(({ id, x1, y1, x2, y2 }) => (
            <path key={id} d={`M${x1} ${y1} ${x2} ${y2}`} stroke={`url(#leader-${id}-depth)`} />
          ))}
        </g>

        <g className="sculpture-labels" fill="#fff">
          <text x="458" y="169" textAnchor="middle">
            [SQL]
          </text>
          <text x="315" y="617" textAnchor="end">
            [Python]
          </text>
          <text x="550" y="766" textAnchor="middle">
            [Pandas]
          </text>
        </g>
      </svg>
    </div>
  )
}
