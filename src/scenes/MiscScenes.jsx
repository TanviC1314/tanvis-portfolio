import { Glow, Planet, Sparkle } from './shapes';

/* ───────────── Projects: each one is a space-station module ───────────── */
const projectTheme = {
  portal:        { planet: '#E8467C', planetShade: '#9E2552', glow: '#E8467C' },
  inventory:     { planet: '#2EC4B6', planetShade: '#147A71', glow: '#2EC4B6' },
  tickets:       { planet: '#FFC93C', planetShade: '#B9861A', glow: '#FFC93C' },
  ledger:        { planet: '#4CC9F0', planetShade: '#1F7EA6', glow: '#4CC9F0' },
  billing:       { planet: '#FF7A3D', planetShade: '#B3471C', glow: '#FF7A3D' },
  // new projects
  agentops:      { planet: '#FF7A3D', planetShade: '#B3471C', glow: '#FF7A3D' },
  kgrag:         { planet: '#9C93FF', planetShade: '#5048B8', glow: '#9C93FF' },
  riskmonitor:   { planet: '#E8467C', planetShade: '#9E2552', glow: '#E8467C' },
  fintrack:      { planet: '#FFC93C', planetShade: '#B9861A', glow: '#FFC93C' },
  accommodation: { planet: '#3DDC97', planetShade: '#14613A', glow: '#3DDC97' },
  shiftsync:     { planet: '#9C93FF', planetShade: '#5048B8', glow: '#9C93FF' },
  returnloop:    { planet: '#06D6A0', planetShade: '#0B7A5A', glow: '#06D6A0' },
  accessable:    { planet: '#4C9AFF', planetShade: '#2456A6', glow: '#4C9AFF' },
};

function Cloud({ x, y, s = 1, fill = '#E9E6F5', shade = '#C5C1DE' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="12" rx="46" ry="14" fill={shade} />
      <circle cx="-22" cy="4" r="16" fill={fill} />
      <circle cx="4" cy="-6" r="22" fill={fill} />
      <circle cx="26" cy="4" r="15" fill={fill} />
      <rect x="-40" y="4" width="80" height="16" rx="8" fill={fill} />
    </g>
  );
}

function ProjectIcon({ art, color }) {
  switch (art) {
    case 'agentops':
      return (
        <g>
          <Cloud x={170} y={150} s={1.5} />
          <circle cx="170" cy="92" r="46" fill="none" stroke={color} strokeWidth="2" className="anim-pulse" style={{ transformOrigin: '170px 92px', transformBox: 'view-box' }} />
          <g className="anim-bob">
            <rect x="166" y="38" width="8" height="16" rx="2" fill="#A9ADC6" />
            <circle cx="170" cy="34" r="6" fill={color} className="anim-blink" />
            <rect x="130" y="54" width="80" height="62" rx="20" fill="#E9E6F5" />
            <rect x="170" y="54" width="40" height="62" rx="20" fill="#C5C1DE" />
            <rect x="140" y="68" width="60" height="30" rx="12" fill="#1B1F4B" />
            <circle cx="158" cy="83" r="6" fill="#4CC9F0" className="anim-blink" />
            <circle cx="182" cy="83" r="6" fill="#4CC9F0" className="anim-blink" style={{ animationDelay: '0.4s' }} />
            <rect x="124" y="76" width="8" height="18" rx="4" fill="#A9ADC6" />
            <rect x="208" y="76" width="8" height="18" rx="4" fill="#A9ADC6" />
            <path d="M156 106 h28" stroke={color} strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      );
    case 'kgrag': {
      const nodes = [[170, 62, '#FFC93C'], [222, 92, '#4CC9F0'], [204, 142, '#E8467C'], [136, 142, '#3DDC97'], [118, 92, '#FF7A3D']];
      return (
        <g>
          <Cloud x={170} y={158} s={1.4} />
          <g className="anim-bob">
            {nodes.map(([x, y], i) => <line key={i} x1="170" y1="105" x2={x} y2={y} stroke="#9C93FF" strokeWidth="2" strokeDasharray="4 3" />)}
            {nodes.map(([x, y, f], i) => (
              <circle key={i} cx={x} cy={y} r="9" fill={f} className="anim-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
            ))}
            <circle cx="170" cy="105" r="18" fill="#9C93FF" />
            <circle cx="165" cy="100" r="6" fill="#fff" opacity="0.5" />
            <rect x="98" y="44" width="26" height="32" rx="3" fill="#2A3170" stroke="#4CC9F0" />
            <rect x="103" y="52" width="16" height="3" rx="1.5" fill="#4CC9F0" />
            <rect x="103" y="59" width="12" height="3" rx="1.5" fill="#A9ADC6" />
          </g>
        </g>
      );
    }
    case 'riskmonitor':
      return (
        <g>
          <g className="anim-bob-slow">
            <circle cx="170" cy="105" r="62" fill="#12284B" stroke={color} strokeWidth="2" />
            <circle cx="170" cy="105" r="42" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
            <circle cx="170" cy="105" r="22" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
            <path d="M108 105h124M170 43v124" stroke={color} strokeWidth="1" opacity="0.35" />
            <g className="anim-spin" style={{ animationDuration: '5s' }}>
              <circle cx="170" cy="105" r="62" fill="none" />
              <path d="M170 105 L170 43 A62 62 0 0 1 214 61 Z" fill={color} opacity="0.35" />
              <line x1="170" y1="105" x2="170" y2="43" stroke={color} strokeWidth="3" strokeLinecap="round" />
            </g>
            <circle cx="198" cy="82" r="5" fill="#FFC93C" className="anim-blink" />
            <circle cx="148" cy="128" r="4" fill="#3DDC97" className="anim-blink" style={{ animationDelay: '1s' }} />
          </g>
          <Cloud x={262} y={168} s={0.7} />
          <Cloud x={78} y={52} s={0.6} />
        </g>
      );
    case 'fintrack':
      return (
        <g>
          <Cloud x={170} y={160} s={1.5} />
          <g className="anim-bob">
            {[[120, 120, 26], [146, 100, 46], [172, 84, 62], [198, 70, 76]].map(([x, y, h], i) => (
              <rect key={i} x={x} y={y + 20 - 20} width="20" height={h} rx="5" fill={['#3DDC97', '#FFC93C', '#3DDC97', '#4CC9F0'][i]} transform={`translate(0 ${130 - y - h + 0})`} />
            ))}
            <g className="anim-spin" style={{ animationDuration: '8s' }}>
              <circle cx="232" cy="64" r="22" fill="#FFC93C" />
              <circle cx="232" cy="64" r="15" fill="#E8A21F" />
            </g>
            <text x="232" y="70" textAnchor="middle" fill="#FFF0B8" style={{ font: '900 17px Nunito, sans-serif' }}>€</text>
          </g>
        </g>
      );
    case 'accommodation':
      return (
        <g>
          <Cloud x={170} y={150} s={1.9} />
          <g className="anim-bob">
            <rect x="130" y="82" width="80" height="52" rx="6" fill="#F4F1EA" />
            <rect x="170" y="82" width="40" height="52" rx="6" fill="#DAD6EA" />
            <path d="M120 86 L170 46 L220 86 Z" fill="#E9A23B" />
            <path d="M170 46 L220 86 L170 86 Z" fill="#C7851F" />
            <rect x="140" y="96" width="18" height="18" rx="3" fill="#FFC93C" />
            <rect x="176" y="100" width="18" height="34" rx="6" fill="#E8467C" />
          </g>
          <g className="anim-bob-slow">
            <path d="M246 62 c0 -20 32 -20 32 0 c0 14 -16 28 -16 28 s-16 -14 -16 -28z" fill={color} />
            <circle cx="262" cy="62" r="6" fill="#0B1026" />
          </g>
        </g>
      );
    case 'inventory':
      return (
        <g>
          <Cloud x={170} y={160} s={1.6} />
          <g className="anim-bob">
            <rect x="116" y="100" width="48" height="40" rx="4" fill="#C98B4A" />
            <rect x="170" y="100" width="48" height="40" rx="4" fill="#B67A3C" />
            <rect x="143" y="58" width="48" height="40" rx="4" fill="#D9A15F" />
            <rect x="158" y="68" width="18" height="6" rx="2" fill="#F4F1EA" opacity="0.8" />
            <circle cx="224" cy="62" r="18" fill={color} />
            <path d="M215 62 l7 7 l12 -14" fill="none" stroke="#0B1026" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );
    case 'shiftsync':
      return (
        <g>
          <Cloud x={170} y={158} s={1.6} />
          <g className="anim-bob">
            <rect x="126" y="56" width="88" height="76" rx="8" fill="#F4F1EA" />
            <rect x="140" y="48" width="8" height="16" rx="4" fill="#A9ADC6" />
            <rect x="192" y="48" width="8" height="16" rx="4" fill="#A9ADC6" />
            <rect x="126" y="70" width="88" height="10" fill={color} />
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={134 + c * 19}
                  y={90 + r * 14}
                  width="13"
                  height="9"
                  rx="2"
                  fill={(r + c) % 3 === 0 ? color : '#C5C1DE'}
                  opacity={(r + c) % 3 === 0 ? 0.95 : 0.55}
                />
              ))
            )}
          </g>
          <g className="anim-bob-slow">
            <circle cx="222" cy="78" r="20" fill="#1B1F4B" stroke={color} strokeWidth="2.5" />
            <path d="M222 78 V66 M222 78 L231 83" stroke="#E9E6F5" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      );
    case 'returnloop':
      return (
        <g>
          <Cloud x={170} y={158} s={1.6} />
          <g className="anim-bob">
            <rect x="134" y="86" width="64" height="52" rx="6" fill="#C98B4A" />
            <rect x="134" y="86" width="64" height="16" fill="#B67A3C" />
            <path d="M152 86 V72 a14 14 0 0 1 28 0 V86" fill="none" stroke="#8A5A2B" strokeWidth="5" />
          </g>
          <g className="anim-spin" style={{ transformOrigin: '222px 70px' }}>
            <circle cx="222" cy="70" r="22" fill="#1B1F4B" stroke={color} strokeWidth="2.5" />
            <path
              d="M213 62 a12 12 0 1 1 -3 9"
              fill="none"
              stroke={color}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path d="M210 68 l0 -8 l8 2" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Sparkle x={126} y={70} s={5} color={color} />
        </g>
      );
    case 'accessable':
      return (
        <g>
          <Cloud x={170} y={160} s={1.6} />
          <g className="anim-bob">
            <rect x="118" y="96" width="104" height="48" rx="6" fill="#1B1F4B" stroke="#3A3F7A" strokeWidth="2" />
            <path d="M126 112 h20 M126 122 h34 M126 132 h26 M168 112 h20 M168 122 h16" stroke="#5B6099" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g className="anim-bob-slow">
            <path
              d="M214 58 c-14 0 -24 10 -24 23 0 16 24 37 24 37 s24 -21 24 -37 c0 -13 -10 -23 -24 -23 z"
              fill={color}
            />
            <circle cx="214" cy="81" r="10" fill="#0B1026" />
          </g>
          <circle className="anim-pulse" cx="214" cy="120" r="5" fill={color} opacity="0.7" />
        </g>
      );
    default:
      return (
        <g>
          <Cloud x={170} y={150} s={1.6} />
          <g className="anim-bob">
            <rect x="124" y="64" width="92" height="58" rx="6" fill="#1B1F4B" stroke="#E9E6F5" strokeWidth="4" />
            <rect x="112" y="124" width="116" height="8" rx="4" fill="#E9E6F5" />
            <path d="M146 86 l-10 8 l10 8 M194 86 l10 8 l-10 8 M176 80 l-12 28" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );
  }
}

export function ProjectArt({ art }) {
  const t = projectTheme[art] || projectTheme.billing;
  return (
    <svg viewBox="0 0 340 210" className="project-art" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="340" height="210" fill="#0F1540" />
      <Glow cx={170} cy={105} r={160} color={t.glow} opacity={0.28} />
      <circle cx="40" cy="30" r="1.6" fill="#fff" opacity="0.7" />
      <circle cx="300" cy="40" r="1.4" fill="#fff" opacity="0.6" />
      <circle cx="260" cy="180" r="1.5" fill="#fff" opacity="0.5" />
      <circle cx="80" cy="170" r="1.2" fill="#fff" opacity="0.5" />
      <Sparkle x={300} y={160} s={5} delay={0.5} />
      <Sparkle x={36} y={120} s={4} delay={1.3} />
      <Planet cx={292} cy={44} r={26} base={t.planet} shade={t.planetShade} light="#ffffff" />
      <g className="module">
        <ProjectIcon art={art} color={t.glow} />
      </g>
    </svg>
  );
}

/* ───────────── Experience waypoint planet ───────────── */
export function WaypointPlanet({ color }) {
  return (
    <svg viewBox="0 0 64 64" className="waypoint" aria-hidden="true" focusable="false">
      <Glow cx={32} cy={32} r={32} color={color} opacity={0.6} />
      <Planet cx={32} cy={32} r={17} base={color} shade="#0B1026" light="#ffffff" />
      <ellipse cx="32" cy="32" rx="27" ry="7" fill="none" stroke="#F4F1EA" strokeOpacity="0.55" strokeWidth="2" transform="rotate(-18 32 32)" />
    </svg>
  );
}

/* ───────────── About: a cosy Irish planet with a friendly rain cloud ───────────── */
export function IrelandScene() {
  return (
    <svg viewBox="0 0 360 300" className="about-scene" aria-hidden="true" focusable="false">
      <Glow cx={180} cy={200} r={170} color="#3DDC97" opacity={0.3} />
      <Sparkle x={40} y={40} s={6} delay={0.4} />
      <Sparkle x={320} y={70} s={5} color="#FFC93C" delay={1.1} />
      <circle cx="300" cy="24" r="1.8" fill="#fff" opacity="0.6" />
      <Planet cx={180} cy={300} r={150} base="#2EAE6B" shade="#14613A" light="#9BF0BE">
        <ellipse cx="120" cy="190" rx="70" ry="30" fill="#3DDC97" />
        <ellipse cx="240" cy="200" rx="60" ry="26" fill="#3DDC97" />
        <ellipse cx="180" cy="240" rx="40" ry="10" fill="#228A55" />
      </Planet>
      {/* stone walls */}
      <path d="M86 186 q30 -6 60 0" stroke="#C5C1DE" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 5" />
      {/* cottage */}
      <rect x="160" y="138" width="56" height="34" rx="4" fill="#F4F1EA" />
      <rect x="188" y="138" width="28" height="34" rx="4" fill="#DAD6EA" />
      <path d="M154 142 L188 116 L222 142 Z" fill="#E9A23B" />
      <path d="M188 116 L222 142 L188 142 Z" fill="#C7851F" />
      <rect x="168" y="150" width="12" height="12" rx="2" fill="#FFC93C" />
      <rect x="194" y="150" width="12" height="22" rx="4" fill="#E8467C" />
      <rect x="202" y="118" width="8" height="14" fill="#A9ADC6" />
      {/* tree */}
      <rect x="250" y="146" width="6" height="22" fill="#7A5230" />
      <circle cx="253" cy="138" r="16" fill="#3DDC97" />
      <circle cx="247" cy="134" r="9" fill="#8EF0C4" opacity="0.6" />
      {/* sheep */}
      <g transform="translate(110 168)">
        <ellipse cx="0" cy="0" rx="12" ry="8" fill="#F4F1EA" />
        <circle cx="11" cy="-3" r="5" fill="#2A1E3F" />
        <rect x="-7" y="6" width="3" height="6" fill="#2A1E3F" />
        <rect x="4" y="6" width="3" height="6" fill="#2A1E3F" />
      </g>
      {/* location pin */}
      <g className="anim-bob">
        <path d="M290 150 c0 -16 26 -16 26 0 c0 12 -13 24 -13 24 s-13 -12 -13 -24z" fill="#FF7A3D" />
        <circle cx="303" cy="150" r="5" fill="#0B1026" />
      </g>
      {/* rain cloud */}
      <g className="anim-bob-slow">
        <ellipse cx="90" cy="76" rx="40" ry="20" fill="#E9E6F5" />
        <circle cx="76" cy="66" r="18" fill="#E9E6F5" />
        <circle cx="102" cy="60" r="22" fill="#F4F1EA" />
        <ellipse cx="90" cy="86" rx="38" ry="8" fill="#C5C1DE" />
        {[66, 84, 102, 116].map((x, i) => (
          <rect key={x} x={x} y="98" width="4" height="10" rx="2" fill="#4CC9F0" className="anim-rain" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
      </g>
    </svg>
  );
}

/* ───────────── Education: a university-observatory planetoid ───────────── */
export function EducationScene() {
  return (
    <svg viewBox="0 0 360 240" className="edu-scene" aria-hidden="true" focusable="false">
      <Glow cx={180} cy={150} r={150} color="#5B4FD6" opacity={0.45} />
      <Sparkle x={50} y={50} s={7} color="#FFC93C" delay={0.2} />
      <Sparkle x={310} y={40} s={5} delay={1} />
      <Sparkle x={290} y={110} s={4} delay={1.6} />
      <Planet cx={180} cy={330} r={170} base="#5B4FD6" shade="#2E2789" light="#9C93FF" />
      {/* stylised campus building (original, no real logos) */}
      <rect x="104" y="112" width="152" height="56" rx="4" fill="#E9E6F5" />
      <rect x="180" y="112" width="76" height="56" rx="4" fill="#D3CFE6" />
      {[116, 140, 164, 196, 220, 244].map((x) => (
        <path key={x} d={`M${x - 6} 168 v-28 a6 6 0 0 1 12 0 v28z`} fill="#FFC93C" opacity={x % 3 ? 0.95 : 0.7} />
      ))}
      <rect x="96" y="104" width="168" height="10" rx="4" fill="#C5C1DE" />
      {/* clock tower */}
      <rect x="162" y="62" width="36" height="50" rx="3" fill="#E9E6F5" />
      <rect x="180" y="62" width="18" height="50" rx="3" fill="#D3CFE6" />
      <path d="M158 64 L180 38 L202 64 Z" fill="#E8467C" />
      <circle cx="180" cy="82" r="9" fill="#F4F1EA" />
      <path d="M180 76 v6 h5" stroke="#1B1F4B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="172" y="146" width="16" height="22" rx="7" fill="#5B4FD6" />
      {/* graduation cap */}
      <g className="anim-bob">
        <path d="M262 64 l26 -11 l26 11 l-26 11z" fill="#1B1F4B" />
        <path d="M272 69 v10 q16 8 32 0 v-10 l-16 6z" fill="#2A3170" />
        <rect x="310" y="64" width="2" height="14" fill="#FFC93C" />
        <circle cx="311" cy="79" r="3" fill="#FFC93C" />
      </g>
    </svg>
  );
}

/* ───────────── Process: a 4-stage launch sequence ───────────── */
export function StepArt({ step }) {
  const arts = [
    // 0 idea — a glowing bulb
    <g key="0">
      <Glow cx={60} cy={44} r={40} color="#FFC93C" opacity={0.6} />
      <circle cx="60" cy="44" r="22" fill="#FFC93C" />
      <circle cx="54" cy="38" r="8" fill="#FFF0B8" opacity="0.8" />
      <rect x="50" y="64" width="20" height="10" rx="3" fill="#A9ADC6" />
      <rect x="53" y="74" width="14" height="5" rx="2.5" fill="#7C80A8" />
    </g>,
    // 1 plan — a blueprint
    <g key="1">
      <Glow cx={60} cy={48} r={40} color="#4CC9F0" opacity={0.5} />
      <rect x="28" y="22" width="64" height="52" rx="6" fill="#2A8DB5" />
      <path d="M36 32 h48 M36 42 h30 M36 52 h40 M36 62 h22" stroke="#B9ECFB" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="76" cy="58" r="8" fill="none" stroke="#FFC93C" strokeWidth="2.5" />
    </g>,
    // 2 build — gears
    <g key="2">
      <Glow cx={60} cy={48} r={40} color="#FF7A3D" opacity={0.5} />
      <g className="anim-spin"><circle cx="50" cy="50" r="18" fill="#FF7A3D" /><circle cx="50" cy="50" r="7" fill="#D9602A" /></g>
      <g className="anim-spin-rev"><circle cx="78" cy="34" r="11" fill="#FFC93C" /><circle cx="78" cy="34" r="4" fill="#E8A21F" /></g>
    </g>,
    // 3 launch — rocket
    <g key="3" className="step-rocket">
      <Glow cx={60} cy={40} r={42} color="#E8467C" opacity={0.5} />
      <path d="M60 10 C76 22 78 44 72 62 H48 C42 44 44 22 60 10Z" fill="#F4F1EA" />
      <path d="M60 10 C76 22 78 44 72 62 H60Z" fill="#D3CFE6" />
      <circle cx="60" cy="34" r="7" fill="#4CC9F0" />
      <path d="M48 52 L38 66 L48 64Z" fill="#E8467C" />
      <path d="M72 52 L82 66 L72 64Z" fill="#E8467C" />
      <path d="M52 62 h16 l-8 18z" fill="#FFC93C" className="anim-blink" />
    </g>,
  ];
  return (
    <svg viewBox="0 0 120 90" className="step-art" aria-hidden="true" focusable="false">
      {arts[step]}
    </svg>
  );
}

/* ───────────── Contact: a radio telescope beaming a signal ───────────── */
export function TelescopeScene() {
  return (
    <svg viewBox="0 0 360 230" className="contact-scene" aria-hidden="true" focusable="false">
      <Glow cx={250} cy={70} r={120} color="#FF7A3D" opacity={0.35} />
      {/* signal waves */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${214 + i * 26} ${92 - i * 24} a${40 + i * 26} ${40 + i * 26} 0 0 1 ${34 + i * 22} ${34 + i * 22}`}
          fill="none"
          stroke="#FFC93C"
          strokeWidth="5"
          strokeLinecap="round"
          className="contact-wave"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <Sparkle x={330} y={30} s={7} color="#FFC93C" delay={0.4} />
      <Sparkle x={40} y={60} s={5} delay={1.2} />
      <circle cx="120" cy="30" r="1.8" fill="#fff" opacity="0.6" />
      <Planet cx={150} cy={390} r={220} base="#5B4FD6" shade="#2E2789" light="#9C93FF" />
      {/* tower */}
      <path d="M126 196 L146 132 L166 196 Z" fill="#C5C1DE" />
      <path d="M146 132 L166 196 L146 196 Z" fill="#A9ADC6" />
      <rect x="116" y="192" width="60" height="10" rx="4" fill="#E9E6F5" />
      {/* dish */}
      <g transform="rotate(-35 150 120)">
        <path d="M100 118 A52 52 0 0 0 200 118 Z" fill="#E9E6F5" />
        <rect x="148" y="90" width="4" height="28" fill="#A9ADC6" />
        <circle cx="150" cy="88" r="6" fill="#FF7A3D" />
      </g>
      <Glow cx={186} cy={95} r={20} color="#FF7A3D" opacity={0.7} />
      {/* little control hut */}
      <rect x="196" y="178" width="44" height="26" rx="6" fill="#E9E6F5" />
      <rect x="204" y="186" width="12" height="9" rx="2" fill="#FFC93C" />
      <rect x="222" y="186" width="10" height="18" rx="4" fill="#E8467C" />
    </svg>
  );
}

/* ───────────── Footer horizon ───────────── */
export function Horizon() {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="horizon" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="horizon-atmo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4CC9F0" stopOpacity="0" />
          <stop offset="1" stopColor="#4CC9F0" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path d="M0 120 Q600 -10 1200 120 Z" fill="url(#horizon-atmo)" />
      <path d="M0 120 Q600 20 1200 120 Z" fill="#5B4FD6" />
      <path d="M0 120 Q600 50 1200 120 Z" fill="#4A3FC0" />
    </svg>
  );
}

/* ───────────── Small glowing planet icon for "Why work with me" ───────────── */
export function IconPlanet({ color, children }) {
  return (
    <svg viewBox="0 0 80 80" className="icon-planet" aria-hidden="true" focusable="false">
      <Glow cx={40} cy={40} r={40} color={color} opacity={0.55} />
      <Planet cx={40} cy={40} r={24} base={color} shade="#0B1026" light="#ffffff" />
      <g transform="translate(28 28)" fill="none" stroke="#0B1026" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}
