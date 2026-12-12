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
};

function ScreenArt({ art }) {
  // mini UI shown in the module window (window: x 118..222, y 70..136)
  switch (art) {
    case 'portal':
      return (
        <g>
          {[0, 1, 2].map((c) => (
            <g key={c}>
              <rect x={124 + c * 33} y="76" width="29" height="54" rx="4" fill="#2A3170" />
              {[0, 1, 2].slice(0, 3 - c).map((r) => (
                <rect key={r} x={127 + c * 33} y={82 + r * 15} width="23" height="11" rx="3" fill={c === 2 ? '#3DDC97' : '#E8467C'} opacity={c === 2 ? 1 : 0.85 - r * 0.2} />
              ))}
            </g>
          ))}
        </g>
      );
    case 'inventory':
      return (
        <g>
          <rect x="130" y="104" width="26" height="24" rx="3" fill="#C98B4A" />
          <rect x="158" y="104" width="26" height="24" rx="3" fill="#B67A3C" />
          <rect x="144" y="80" width="26" height="24" rx="3" fill="#D9A15F" />
          <rect x="140" y="112" width="6" height="8" fill="#F4F1EA" opacity="0.7" />
          <rect x="190" y="84" width="24" height="5" rx="2.5" fill="#2EC4B6" />
          <rect x="190" y="94" width="16" height="5" rx="2.5" fill="#FFC93C" />
          <rect x="190" y="104" width="20" height="5" rx="2.5" fill="#E8467C" />
          <rect x="190" y="114" width="12" height="5" rx="2.5" fill="#2EC4B6" />
        </g>
      );
    case 'tickets':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 18})`}>
              <path d="M128 78 h68 a4 4 0 0 0 0 8 a4 4 0 0 0 0 4 v0 h-68 a4 4 0 0 0 0 -12z" fill={['#FFC93C', '#F4F1EA', '#F4F1EA'][i]} />
              <rect x="136" y="82" width="34" height="4" rx="2" fill="#1B1F4B" opacity="0.5" />
              <circle cx="210" cy="84" r="5" fill={['#E8467C', '#FFC93C', '#3DDC97'][i]} />
            </g>
          ))}
        </g>
      );
    case 'ledger':
      return (
        <g>
          <text x="126" y="88" fill="#3DDC97" style={{ font: '700 9px "JetBrains Mono", monospace' }}>POST /payments</text>
          <rect x="126" y="96" width="60" height="4" rx="2" fill="#4CC9F0" />
          <rect x="126" y="106" width="44" height="4" rx="2" fill="#FFC93C" />
          <rect x="126" y="116" width="52" height="4" rx="2" fill="#E8467C" />
          <circle cx="204" cy="112" r="13" fill="#FFC93C" />
          <circle cx="204" cy="112" r="9" fill="#E8A21F" />
          <text x="204" y="116" textAnchor="middle" fill="#FFF0B8" style={{ font: '900 11px Nunito, sans-serif' }}>€</text>
        </g>
      );
    case 'billing':
      return (
        <g>
          <rect x="140" y="74" width="50" height="60" rx="4" fill="#F4F1EA" />
          <rect x="146" y="82" width="24" height="5" rx="2.5" fill="#1B1F4B" />
          <rect x="146" y="94" width="38" height="3" rx="1.5" fill="#A9ADC6" />
          <rect x="146" y="101" width="30" height="3" rx="1.5" fill="#A9ADC6" />
          <rect x="146" y="108" width="34" height="3" rx="1.5" fill="#A9ADC6" />
          <rect x="164" y="118" width="20" height="7" rx="3.5" fill="#3DDC97" />
          <circle cx="204" cy="86" r="10" fill="#FF7A3D" />
          <path d="M199 86 l4 4 l7 -8" fill="none" stroke="#0B1026" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    /* AgentOps: AI incident response — alert wave + agent nodes */
    case 'agentops':
      return (
        <g>
          {/* alert pulse rings */}
          <circle cx="170" cy="103" r="28" fill="none" stroke="#FF7A3D" strokeWidth="1.5" opacity="0.4" />
          <circle cx="170" cy="103" r="18" fill="none" stroke="#FF7A3D" strokeWidth="2" opacity="0.65" />
          <circle cx="170" cy="103" r="9" fill="#FF7A3D" />
          {/* agent nodes */}
          {[[130,80],[210,80],[130,126],[210,126]].map(([x,y],i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="#1B1F4B" stroke="#9C93FF" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="2.5" fill="#9C93FF" />
              <line x1={x > 170 ? x-7 : x+7} y1={y} x2={x > 170 ? 179 : 161} y2={y > 103 ? 112 : 94} stroke="#FF7A3D" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
            </g>
          ))}
          {/* status badge */}
          <rect x="186" y="72" width="28" height="10" rx="5" fill="#3DDC97" />
          <text x="200" y="80" textAnchor="middle" fill="#0B1026" style={{ font: '700 6px Nunito, sans-serif' }}>ACTIVE</text>
        </g>
      );

    /* MP-KG-RAG: knowledge graph nodes */
    case 'kgrag':
      return (
        <g>
          {/* graph edges */}
          {[[150,80,170,103],[170,103,195,85],[170,103,155,126],[170,103,195,120],[195,85,210,105],[195,120,210,105]].map(([x1,y1,x2,y2],i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9C93FF" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.7" />
          ))}
          {/* nodes */}
          {[[150,80,6,'#FFC93C'],[170,103,8,'#9C93FF'],[195,85,6,'#4CC9F0'],[155,126,6,'#E8467C'],[195,120,6,'#3DDC97'],[210,105,5,'#FF7A3D']].map(([cx,cy,r,fill],i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={fill} opacity="0.9" />
          ))}
          {/* doc stack */}
          <rect x="118" y="88" width="22" height="28" rx="3" fill="#2A3170" stroke="#4CC9F0" strokeWidth="1" />
          <rect x="121" y="93" width="16" height="3" rx="1.5" fill="#4CC9F0" opacity="0.8" />
          <rect x="121" y="100" width="12" height="3" rx="1.5" fill="#A9ADC6" opacity="0.6" />
          <rect x="121" y="107" width="14" height="3" rx="1.5" fill="#A9ADC6" opacity="0.6" />
        </g>
      );

    /* RiskMonitor: waveform + alert bar */
    case 'riskmonitor':
      return (
        <g>
          {/* waveform */}
          <polyline points="118,105 130,105 136,88 142,122 148,95 154,112 160,100 166,100 172,78 178,122 184,98 190,110 196,103 202,103 208,95 214,105 220,105" fill="none" stroke="#E8467C" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          {/* anomaly spike highlight */}
          <rect x="168" y="74" width="14" height="52" rx="3" fill="#E8467C" opacity="0.12" />
          <line x1="175" y1="72" x2="175" y2="128" stroke="#E8467C" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.5" />
          {/* alert badge */}
          <rect x="162" y="62" width="30" height="12" rx="6" fill="#E8467C" />
          <text x="177" y="71" textAnchor="middle" fill="#fff" style={{ font: '700 6.5px Nunito, sans-serif' }}>ALERT</text>
          {/* score bar */}
          <rect x="118" y="130" width="104" height="6" rx="3" fill="#2A3170" />
          <rect x="118" y="130" width="78" height="6" rx="3" fill="#E8467C" />
        </g>
      );

    /* FinTrack: bar chart + balance */
    case 'fintrack':
      return (
        <g>
          {/* bar chart */}
          {[[126,114,8,22,'#3DDC97'],[140,100,8,36,'#FFC93C'],[154,88,8,48,'#3DDC97'],[168,106,8,30,'#E8467C'],[182,92,8,44,'#3DDC97'],[196,96,8,40,'#FFC93C']].map(([x,y,w,h,fill],i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill={fill} opacity="0.9" />
          ))}
          {/* balance card */}
          <rect x="118" y="68" width="58" height="26" rx="4" fill="#1B1F4B" stroke="#FFC93C" strokeWidth="1" />
          <text x="127" y="78" fill="#A9ADC6" style={{ font: '500 5.5px Nunito, sans-serif' }}>BALANCE</text>
          <text x="127" y="88" fill="#FFC93C" style={{ font: '700 9px Nunito, sans-serif' }}>&euro;4,820</text>
          {/* x-axis baseline */}
          <line x1="118" y1="136" x2="222" y2="136" stroke="#A9ADC6" strokeWidth="1" opacity="0.4" />
        </g>
      );

    /* Ireland Accommodation: map pin + property cards */
    case 'accommodation':
      return (
        <g>
          {/* map background */}
          <rect x="118" y="70" width="104" height="66" rx="6" fill="#12284B" />
          {/* stylised paths */}
          <path d="M130 110 q20 -24 40 -10 q20 14 42 -8" stroke="#3DDC97" strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M130 120 q24 -10 50 -4" stroke="#4CC9F0" strokeWidth="1" fill="none" opacity="0.4" />
          {/* map pins */}
          <circle cx="158" cy="98" r="5" fill="#E8467C" />
          <line x1="158" y1="103" x2="158" y2="110" stroke="#E8467C" strokeWidth="1.5" />
          <circle cx="181" cy="90" r="4" fill="#FFC93C" />
          <line x1="181" y1="94" x2="181" y2="100" stroke="#FFC93C" strokeWidth="1.5" />
          {/* property badge */}
          <rect x="130" y="68" width="34" height="12" rx="3" fill="#3DDC97" />
          <text x="147" y="77" textAnchor="middle" fill="#0B1026" style={{ font: '700 6px Nunito, sans-serif' }}>3 LISTINGS</text>
        </g>
      );

    default:
      return (
        <g>
          <rect x="140" y="74" width="50" height="60" rx="4" fill="#F4F1EA" />
          <rect x="146" y="82" width="24" height="5" rx="2.5" fill="#1B1F4B" />
          <rect x="146" y="94" width="38" height="3" rx="1.5" fill="#A9ADC6" />
          <rect x="146" y="101" width="30" height="3" rx="1.5" fill="#A9ADC6" />
          <rect x="146" y="108" width="34" height="3" rx="1.5" fill="#A9ADC6" />
          <rect x="164" y="118" width="20" height="7" rx="3.5" fill="#3DDC97" />
          <circle cx="204" cy="86" r="10" fill="#FF7A3D" />
          <path d="M199 86 l4 4 l7 -8" fill="none" stroke="#0B1026" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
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
      {/* background planet */}
      <Planet cx={292} cy={58} r={34} base={t.planet} shade={t.planetShade} light="#ffffff" />
      {/* station module */}
      <g className="module">
        {/* solar wings */}
        <rect x="34" y="88" width="66" height="34" rx="4" fill="#4CC9F0" />
        <rect x="240" y="88" width="66" height="34" rx="4" fill="#4CC9F0" />
        {[50, 66, 82].map((x) => <rect key={x} x={x} y="88" width="2" height="34" fill="#2A8DB5" />)}
        {[256, 272, 288].map((x) => <rect key={x} x={x} y="88" width="2" height="34" fill="#2A8DB5" />)}
        <rect x="98" y="101" width="14" height="8" fill="#A9ADC6" />
        <rect x="228" y="101" width="14" height="8" fill="#A9ADC6" />
        {/* body */}
        <rect x="108" y="58" width="124" height="92" rx="26" fill="#E9E6F5" />
        <rect x="170" y="58" width="62" height="92" rx="26" fill="#C5C1DE" />
        <rect x="108" y="128" width="124" height="22" rx="11" fill="#C5C1DE" />
        {/* window */}
        <rect x="118" y="70" width="104" height="66" rx="12" fill="#1B1F4B" />
        <ScreenArt art={art} />
        {/* lights */}
        <circle cx="122" cy="143" r="3" fill={t.glow} className="anim-blink" />
        <circle cx="218" cy="143" r="3" fill="#3DDC97" className="anim-blink" style={{ animationDelay: '1.2s' }} />
        {/* antenna */}
        <rect x="168" y="38" width="3" height="20" fill="#A9ADC6" />
        <circle cx="169.5" cy="36" r="4" fill={t.glow} />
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
