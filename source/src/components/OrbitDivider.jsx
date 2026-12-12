// Dashed orbital path that links one section "world" to the next.
export default function OrbitDivider({ flip = false, color = '#FFC93C' }) {
  return (
    <div className="orbit-divider" aria-hidden="true">
      <svg viewBox="0 0 1200 90" preserveAspectRatio="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <path className="orbit-divider__path" d="M0 70 C300 10 600 90 900 40 S1150 20 1200 30" fill="none" stroke={color} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 12" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="orbit-divider__dot" style={{ background: color, boxShadow: `0 0 16px 4px ${color}` }} />
    </div>
  );
}
