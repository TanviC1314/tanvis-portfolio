import { Glow, Island, Sparkle, gearPath } from './shapes';

// One floating island per service. viewBox 200×180, island surface at y=118.
const Frame = ({ children, glow }) => (
  <svg viewBox="0 0 200 190" className="svc-scene" aria-hidden="true" focusable="false">
    <Glow cx={100} cy={100} r={95} color={glow} opacity={0.35} />
    <g className="svc-float">{children}</g>
  </svg>
);

function Web() {
  return (
    <Frame glow="#FF7A3D">
      <Island grass="#2EC4B6" grassLight="#5FE0D2" />
      {/* storefront */}
      <rect x="62" y="62" width="76" height="54" rx="6" fill="#E9E6F5" />
      <rect x="100" y="62" width="38" height="54" rx="6" fill="#C5C1DE" />
      {/* awning */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${58 + i * 14} 58 h14 v12 a7 7 0 0 1 -14 0z`}
          fill={i % 2 ? '#F4F1EA' : '#FF7A3D'}
        />
      ))}
      <rect x="56" y="50" width="88" height="10" rx="5" fill="#D9602A" />
      {/* window + door */}
      <rect x="70" y="80" width="30" height="22" rx="4" fill="#FFC93C" className="svc-light" />
      <rect x="72" y="82" width="26" height="6" rx="3" fill="#FFE08A" />
      <rect x="110" y="84" width="18" height="32" rx="6" fill="#5B4FD6" />
      <circle cx="124" cy="100" r="1.8" fill="#FFC93C" />
      {/* sign */}
      <rect x="84" y="34" width="32" height="13" rx="4" fill="#1B1F4B" />
      <text x="100" y="44" textAnchor="middle" fill="#2EC4B6" style={{ font: '800 8px Nunito, sans-serif' }}>OPEN</text>
      <circle cx="44" cy="108" r="9" fill="#2EC4B6" />
      <circle cx="52" cy="104" r="7" fill="#5FE0D2" />
      <Sparkle x={160} y={40} s={6} delay={0.4} />
    </Frame>
  );
}

function Software() {
  return (
    <Frame glow="#4CC9F0">
      <Island grass="#4CC9F0" grassLight="#9BE3F8" />
      {/* machine body */}
      <rect x="56" y="78" width="88" height="40" rx="10" fill="#E9E6F5" />
      <rect x="100" y="78" width="44" height="40" rx="10" fill="#C5C1DE" />
      <rect x="66" y="88" width="28" height="18" rx="4" fill="#1B1F4B" />
      <rect x="70" y="92" width="14" height="3" rx="1.5" fill="#2EC4B6" />
      <rect x="70" y="98" width="20" height="3" rx="1.5" fill="#FFC93C" />
      <circle cx="116" cy="97" r="4" fill="#E8467C" className="anim-blink" />
      <circle cx="130" cy="97" r="4" fill="#2EC4B6" />
      {/* gears */}
      <g className="anim-spin">
        <path d={gearPath(82, 56, 18, 9, 6)} fill="#FF7A3D" />
        <circle cx="82" cy="56" r="7" fill="#D9602A" />
      </g>
      <g className="anim-spin-rev">
        <path d={gearPath(118, 50, 13, 7, 5)} fill="#FFC93C" />
        <circle cx="118" cy="50" r="5" fill="#E8A21F" />
      </g>
      <Sparkle x={160} y={36} s={5} delay={1} />
      <Sparkle x={40} y={60} s={4} delay={0.2} />
    </Frame>
  );
}

function Data() {
  const bars = [
    { x: 60, h: 30, c: '#4CC9F0' },
    { x: 84, h: 46, c: '#2EC4B6' },
    { x: 108, h: 38, c: '#FFC93C' },
    { x: 132, h: 62, c: '#FF7A3D' },
  ];
  return (
    <Frame glow="#2EC4B6">
      <Island grass="#3DDC97" grassLight="#8EF0C4" rock="#3A3F86" />
      {bars.map((b, i) => (
        <g key={b.x}>
          <rect x={b.x} y={118 - b.h} width="16" height={b.h} rx="5" fill={b.c} className="svc-bar" style={{ animationDelay: `${i * 0.15}s` }} />
          <rect x={b.x + 8} y={118 - b.h} width="8" height={b.h} rx="4" fill="#000" opacity="0.15" />
          {/* leaves */}
          <ellipse cx={b.x + 2} cy={118 - b.h - 2} rx="7" ry="4" fill="#3DDC97" transform={`rotate(-30 ${b.x + 2} ${118 - b.h - 2})`} />
          <ellipse cx={b.x + 14} cy={118 - b.h - 4} rx="7" ry="4" fill="#8EF0C4" transform={`rotate(30 ${b.x + 14} ${118 - b.h - 4})`} />
        </g>
      ))}
      {/* trend line */}
      <path d="M62 82 L92 66 L116 74 L144 46" fill="none" stroke="#F4F1EA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 6" />
      <circle cx="144" cy="46" r="5" fill="#F4F1EA" />
      <Glow cx={144} cy={46} r={16} color="#F4F1EA" opacity={0.5} />
      <Sparkle x={40} y={40} s={5} delay={0.6} />
    </Frame>
  );
}

function AI() {
  return (
    <Frame glow="#E8467C">
      <Island grass="#E8467C" grassLight="#F58BAD" />
      {/* robot */}
      <rect x="76" y="78" width="48" height="40" rx="14" fill="#E9E6F5" />
      <rect x="100" y="78" width="24" height="40" rx="12" fill="#C5C1DE" />
      <rect x="84" y="88" width="32" height="8" rx="4" fill="#5B4FD6" />
      <rect x="80" y="44" width="40" height="32" rx="12" fill="#E9E6F5" />
      <rect x="86" y="52" width="28" height="16" rx="8" fill="#1B1F4B" />
      <circle cx="94" cy="60" r="3.2" fill="#2EC4B6" className="anim-blink" />
      <circle cx="106" cy="60" r="3.2" fill="#2EC4B6" className="anim-blink" />
      <rect x="99" y="32" width="2" height="12" fill="#A9ADC6" />
      <circle cx="100" cy="30" r="4.5" fill="#FFC93C" />
      <Glow cx={100} cy={30} r={12} color="#FFC93C" opacity={0.6} />
      <g className="svc-wave">
        <rect x="122" y="82" width="20" height="7" rx="3.5" fill="#C5C1DE" />
      </g>
      <rect x="62" y="84" width="16" height="7" rx="3.5" fill="#C5C1DE" />
      {/* speech bubble */}
      <rect x="128" y="34" width="42" height="24" rx="12" fill="#F4F1EA" />
      <path d="M134 56 l-4 8 l10 -6z" fill="#F4F1EA" />
      <circle cx="140" cy="46" r="3" fill="#E8467C" className="anim-blink" />
      <circle cx="149" cy="46" r="3" fill="#E8467C" className="anim-blink" style={{ animationDelay: '0.3s' }} />
      <circle cx="158" cy="46" r="3" fill="#E8467C" className="anim-blink" style={{ animationDelay: '0.6s' }} />
    </Frame>
  );
}

function Technical() {
  return (
    <Frame glow="#FFC93C">
      <Island grass="#FFC93C" grassLight="#FFE08A" />
      {/* server rack */}
      <rect x="58" y="52" width="46" height="66" rx="8" fill="#1B1F4B" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="64" y={60 + i * 18} width="34" height="12" rx="3" fill="#2A3170" />
          <circle cx="71" cy={66 + i * 18} r="2.2" fill={['#2EC4B6', '#FFC93C', '#E8467C'][i]} className="anim-blink" style={{ animationDelay: `${i * 0.5}s` }} />
          <rect x="78" y={65 + i * 18} width="14" height="2" rx="1" fill="#4CC9F0" opacity="0.6" />
        </g>
      ))}
      {/* plug cable to dish */}
      <path d="M104 100 Q122 112 130 96" fill="none" stroke="#FF7A3D" strokeWidth="4" strokeLinecap="round" />
      {/* dish */}
      <rect x="128" y="88" width="6" height="30" fill="#A9ADC6" />
      <path d="M112 74 A24 24 0 0 0 152 90 Z" fill="#E9E6F5" />
      <circle cx="140" cy="70" r="3" fill="#FF7A3D" />
      {/* wrench */}
      <g transform="rotate(35 150 48)">
        <rect x="146" y="38" width="8" height="30" rx="4" fill="#A9ADC6" />
        <path d="M142 38 a8 8 0 1 1 16 0 l-4 0 l0 -5 l-8 0 l0 5z" fill="#A9ADC6" />
      </g>
      <Sparkle x={40} y={44} s={5} delay={0.9} />
    </Frame>
  );
}

function Students() {
  return (
    <Frame glow="#5B4FD6">
      <Island grass="#5B4FD6" grassLight="#9C93FF" rock="#2A2E68" rockDark="#1E2152" />
      {/* observatory */}
      <rect x="64" y="80" width="64" height="38" rx="6" fill="#E9E6F5" />
      <rect x="96" y="80" width="32" height="38" rx="6" fill="#C5C1DE" />
      <path d="M60 82 A36 36 0 0 1 132 82 Z" fill="#4CC9F0" />
      <path d="M96 46 A36 36 0 0 1 132 82 L96 82Z" fill="#2A8DB5" />
      <rect x="92" y="48" width="8" height="34" fill="#1B1F4B" />
      {/* telescope */}
      <g transform="rotate(-38 104 60)">
        <rect x="96" y="54" width="44" height="12" rx="6" fill="#FF7A3D" />
        <rect x="134" y="52" width="10" height="16" rx="4" fill="#D9602A" />
      </g>
      <rect x="84" y="96" width="16" height="22" rx="6" fill="#5B4FD6" />
      {/* graduation cap floating */}
      <g className="anim-bob">
        <path d="M30 52 l20 -9 l20 9 l-20 9z" fill="#1B1F4B" />
        <path d="M38 56 v8 q12 6 24 0 v-8 l-12 5z" fill="#2A3170" />
        <rect x="66" y="52" width="2" height="12" fill="#FFC93C" />
        <circle cx="67" cy="65" r="2.5" fill="#FFC93C" />
      </g>
      <Sparkle x={160} y={30} s={7} color="#FFC93C" delay={0.3} />
      <Sparkle x={176} y={62} s={4} delay={1.4} />
    </Frame>
  );
}

const map = { web: Web, software: Software, data: Data, ai: AI, technical: Technical, students: Students };

export default function ServiceScene({ id }) {
  const C = map[id];
  return C ? <C /> : null;
}
