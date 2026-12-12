// Shared flat-vector building blocks for every scene.
// Style rules: no outlines, lighter top / darker bottom, soft radial glows.
import { useId } from 'react';

// SVG ids can't contain the colons React's useId produces
export function useSvgId(prefix) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/** Soft radial glow. */
export function Glow({ cx, cy, r, color, opacity = 0.55 }) {
  const id = useSvgId('glow');
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={color} stopOpacity={opacity} />
          <stop offset="45%" stopColor={color} stopOpacity={opacity * 0.35} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </>
  );
}

/** Planet with a shaded night side, a highlight cap and optional surface details. */
export function Planet({ cx, cy, r, base, shade, light, children, glow }) {
  const clip = useSvgId('planet');
  return (
    <g>
      {glow && <Glow cx={cx} cy={cy} r={r * 1.6} color={glow} opacity={0.45} />}
      <defs>
        <clipPath id={clip}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={base} />
      <g clipPath={`url(#${clip})`}>
        {children}
        {/* night side */}
        <circle cx={cx + r * 0.38} cy={cy + r * 0.42} r={r * 1.02} fill={shade} opacity="0.55" />
        {/* highlight cap */}
        <circle cx={cx - r * 0.42} cy={cy - r * 0.48} r={r * 0.62} fill={light} opacity="0.35" />
      </g>
    </g>
  );
}

/** Four-point sparkle star. */
export function Sparkle({ x, y, s = 6, color = '#FFF7D6', className = 'anim-twinkle', delay = 0 }) {
  const d = `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`;
  return <path d={d} fill={color} className={className} style={{ animationDelay: `${delay}s` }} />;
}

/** Floating rock island used under each service scene. */
export function Island({ cx = 100, top = 118, w = 150, grass = '#2EC4B6', grassLight = '#5FE0D2', rock = '#3A3F86', rockDark = '#2A2E68' }) {
  const half = w / 2;
  return (
    <g>
      {/* rock body */}
      <path
        d={`M${cx - half} ${top} Q${cx - half + 6} ${top + 26} ${cx - half * 0.45} ${top + 34} L${cx - 10} ${top + 58} Q${cx} ${top + 66} ${cx + 10} ${top + 56} L${cx + half * 0.5} ${top + 32} Q${cx + half - 4} ${top + 24} ${cx + half} ${top} Z`}
        fill={rock}
      />
      <path
        d={`M${cx + 4} ${top + 6} L${cx + half} ${top} Q${cx + half - 4} ${top + 24} ${cx + half * 0.5} ${top + 32} L${cx + 10} ${top + 56} Q${cx + 2} ${top + 30} ${cx + 4} ${top + 6}Z`}
        fill={rockDark}
      />
      {/* grass top */}
      <ellipse cx={cx} cy={top} rx={half} ry="11" fill={grass} />
      <ellipse cx={cx - half * 0.22} cy={top - 3} rx={half * 0.6} ry="5" fill={grassLight} opacity="0.55" />
    </g>
  );
}

/** Ring of evenly spaced gear teeth around a circle, as a single path. */
export function gearPath(cx, cy, r, teeth = 8, depth = 6) {
  const pts = [];
  const step = (Math.PI * 2) / (teeth * 2);
  for (let i = 0; i < teeth * 2; i++) {
    const rad = i % 2 === 0 ? r + depth : r;
    const a1 = i * step - step / 2;
    const a2 = i * step + step / 2;
    pts.push([cx + rad * Math.cos(a1), cy + rad * Math.sin(a1)]);
    pts.push([cx + rad * Math.cos(a2), cy + rad * Math.sin(a2)]);
  }
  return `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L')}Z`;
}
