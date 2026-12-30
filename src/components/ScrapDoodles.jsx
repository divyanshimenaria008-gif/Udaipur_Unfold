/**
 * Small, purposeful inline SVG scrapbook illustrations:
 * Postage stamp, blossom doodle, sparkle star, paper plane, and torn-paper edge.
 * Kept crisp, light, and minimal so photos remain the star.
 */

export function SparkleDoodle({ size = 24, color = '#E98BA8', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" style={style}>
      <path
        d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
        fill={color}
      />
    </svg>
  );
}

export function FlowerDoodle({ size = 34, petal = '#F8C9D8', center = '#FFF0A8', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" style={style}>
      <circle cx="20" cy="11" r="7" fill={petal} />
      <circle cx="29" cy="18" r="7" fill={petal} />
      <circle cx="25" cy="28" r="7" fill={petal} />
      <circle cx="15" cy="28" r="7" fill={petal} />
      <circle cx="11" cy="18" r="7" fill={petal} />
      <circle cx="20" cy="20" r="6" fill={center} />
    </svg>
  );
}

export function PaperPlaneDoodle({ size = 44, color = '#514047', style }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 60 42" fill="none" aria-hidden="true" style={style}>
      <path
        d="M5 20L55 5L38 36L25 23L5 20Z"
        fill="#FFF8EE"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M55 5L25 23L27 33" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TravelStamp({ label = 'UDAIPUR', sub = '24.5° N · 73.7° E', color = '#E98BA8', style }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.55rem 0.9rem',
        border: `2px dashed ${color}`,
        borderRadius: '10px',
        color,
        fontFamily: 'var(--font-display)',
        background: 'rgba(255, 248, 238, 0.85)',
        transform: 'rotate(-8deg)',
        lineHeight: 1.15,
        ...style,
      }}
    >
      <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', fontWeight: 700 }}>{label}</span>
      <span style={{ fontSize: '0.58rem', letterSpacing: '0.12em', opacity: 0.85 }}>{sub}</span>
    </div>
  );
}

export function TornEdge({ fill = '#FDF0F4', flip = false }) {
  return (
    <svg
      className="torn-divider"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <path
        d="M0,22 L48,14 L96,26 L154,12 L212,24 L274,10 L338,25 L402,13 L468,28 L534,11 L598,22 L668,9 L734,26 L804,13 L872,24 L942,11 L1010,25 L1076,13 L1144,27 L1212,12 L1278,23 L1348,10 L1404,22 L1440,16 L1440,40 L0,40 Z"
        fill={fill}
      />
    </svg>
  );
}
