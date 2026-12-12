import { Glow, Planet, Sparkle } from './shapes';

// A small planet with a workshop on top. Tanvi's character works at a glowing
// laptop while code and data particles drift up into space.
const particles = [
  { x: 286, y: 212, t: '</>', c: '#2EC4B6', d: 0 },
  { x: 300, y: 214, t: '{ }', c: '#FFC93C', d: 1.1 },
  { x: 276, y: 210, t: '01', c: '#4CC9F0', d: 2.2 },
  { x: 308, y: 212, t: '▲', c: '#E8467C', d: 3.1 },
  { x: 292, y: 208, t: '■', c: '#FF7A3D', d: 3.8 },
];

export default function HeroScene() {
  return (
    <svg viewBox="0 0 600 470" className="hero-scene" aria-hidden="true" focusable="false">
      {/* atmosphere glow */}
      <Glow cx={300} cy={420} r={330} color="#5B4FD6" opacity={0.5} />
      <Glow cx={290} cy={230} r={120} color="#2EC4B6" opacity={0.35} />

      {/* background stars */}
      <Sparkle x={70} y={70} s={7} delay={0} />
      <Sparkle x={520} y={60} s={9} color="#FFC93C" delay={0.8} />
      <Sparkle x={560} y={250} s={5} delay={1.6} />
      <Sparkle x={40} y={300} s={6} color="#4CC9F0" delay={2.1} />
      <Sparkle x={420} y={150} s={4} delay={1.2} />
      <circle cx="180" cy="40" r="2" fill="#fff" opacity="0.7" />
      <circle cx="360" cy="30" r="1.6" fill="#fff" opacity="0.6" />
      <circle cx="470" cy="210" r="1.8" fill="#fff" opacity="0.6" />
      <circle cx="110" cy="200" r="1.5" fill="#fff" opacity="0.5" />

      {/* orbit ring + moon */}
      <ellipse cx="300" cy="240" rx="270" ry="270" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="2" strokeDasharray="3 10" />
      <g className="hero-orbit">
        <g transform="translate(570 240)">
          <Glow cx={0} cy={0} r={46} color="#FFC93C" opacity={0.5} />
          <circle r="22" fill="#FFC93C" />
          <circle cx="7" cy="8" r="22" fill="#E8A21F" opacity="0.6" />
          <circle cx="-6" cy="-5" r="5" fill="#F0B52E" />
          <circle cx="6" cy="-10" r="3" fill="#F0B52E" />
        </g>
      </g>

      {/* cloud with graduation cap + code badge */}
      <g className="anim-bob-slow" style={{ transformOrigin: '120px 130px' }}>
        <g transform="translate(120 140)">
          <ellipse cx="0" cy="14" rx="58" ry="16" fill="#C5C1DE" />
          <circle cx="-28" cy="4" r="20" fill="#F4F1EA" />
          <circle cx="4" cy="-8" r="28" fill="#F4F1EA" />
          <circle cx="32" cy="4" r="19" fill="#F4F1EA" />
          <rect x="-50" y="4" width="100" height="20" rx="10" fill="#F4F1EA" />
          <g transform="translate(0 -34)">
            <path d="M-26 0 l26 -12 l26 12 l-26 12z" fill="#1B1F4B" />
            <path d="M-14 6 v10 q14 8 28 0 v-10 l-14 6z" fill="#2A3170" />
            <line x1="26" y1="0" x2="26" y2="14" stroke="#FFC93C" strokeWidth="2" />
            <circle cx="26" cy="16" r="3" fill="#FFC93C" className="anim-blink" />
          </g>
          <text x="0" y="12" textAnchor="middle" fill="#5B4FD6" style={{ font: '900 22px "JetBrains Mono", monospace' }}>&lt;/&gt;</text>
        </g>
      </g>

      {/* planet */}
      <Planet cx={300} cy={690} r={420} base="#5B4FD6" shade="#2E2789" light="#8A80FA">
        <ellipse cx="190" cy="350" rx="44" ry="12" fill="#4A3FC0" />
        <ellipse cx="420" cy="360" rx="30" ry="9" fill="#4A3FC0" />
        <ellipse cx="300" cy="420" rx="70" ry="18" fill="#4A3FC0" />
        <ellipse cx="120" cy="450" rx="34" ry="10" fill="#4A3FC0" />
        <ellipse cx="500" cy="460" rx="40" ry="12" fill="#4A3FC0" />
        <ellipse cx="250" cy="510" rx="24" ry="7" fill="#4A3FC0" />
      </Planet>
      {/* small hill the workshop stands on */}
      <path d="M332 290 Q344 270 396 269 Q450 271 462 302 L462 330 L332 330 Z" fill="#5B4FD6" />
      <path d="M332 290 Q344 270 396 269 Q420 270 432 276 Q392 274 360 284 Q344 290 332 300 Z" fill="#7C72F0" opacity="0.5" />

      {/* round bushes on the horizon */}
      <circle cx="90" cy="324" r="16" fill="#2EC4B6" />
      <circle cx="108" cy="320" r="12" fill="#5FE0D2" />
      <circle cx="486" cy="312" r="14" fill="#2EC4B6" />
      <circle cx="500" cy="308" r="9" fill="#5FE0D2" />

      {/* workshop */}
      <g>
        <rect x="350" y="214" width="92" height="58" rx="10" fill="#E9E6F5" />
        <rect x="396" y="214" width="46" height="58" rx="10" fill="#C5C1DE" />
        <path d="M344 220 Q396 150 448 220 Z" fill="#FF7A3D" />
        <path d="M396 168 Q430 182 448 220 L396 220Z" fill="#D9602A" />
        <circle cx="396" cy="200" r="10" fill="#FFC93C" />
        <circle cx="393" cy="197" r="4" fill="#FFF0B8" />
        <rect x="364" y="232" width="22" height="20" rx="5" fill="#FFC93C" />
        <rect x="364" y="232" width="22" height="7" rx="3" fill="#FFE08A" />
        <rect x="408" y="240" width="20" height="32" rx="8" fill="#5B4FD6" />
        <circle cx="423" cy="257" r="2" fill="#FFC93C" />
        {/* antenna */}
        <rect x="421" y="150" width="3" height="30" fill="#A9ADC6" />
        <circle cx="422.5" cy="148" r="5" fill="#E8467C" className="anim-blink" />
        <Glow cx={422.5} cy={148} r={16} color="#E8467C" opacity={0.6} />
      </g>

      {/* desk + laptop + character */}
      <g>
        {/* stool */}
        <rect x="206" y="262" width="34" height="8" rx="4" fill="#2A2E68" />
        <rect x="219" y="268" width="8" height="18" fill="#2A2E68" />
        {/* desk */}
        <rect x="248" y="250" width="92" height="9" rx="4" fill="#FF7A3D" />
        <rect x="256" y="258" width="7" height="26" fill="#D9602A" />
        <rect x="325" y="258" width="7" height="26" fill="#D9602A" />
        {/* laptop */}
        <Glow cx={296} cy={226} r={52} color="#2EC4B6" opacity={0.55} />
        <rect x="268" y="214" width="52" height="34" rx="5" fill="#1B1F4B" />
        <rect x="272" y="218" width="44" height="26" rx="3" fill="#0F1336" />
        <rect x="276" y="222" width="20" height="3" rx="1.5" fill="#2EC4B6" />
        <rect x="276" y="228" width="30" height="3" rx="1.5" fill="#FFC93C" />
        <rect x="280" y="234" width="16" height="3" rx="1.5" fill="#E8467C" />
        <rect x="276" y="240" width="24" height="3" rx="1.5" fill="#4CC9F0" />
        <rect x="262" y="247" width="66" height="5" rx="2.5" fill="#C5C1DE" />

        {/* character */}
        <g className="hero-person">
          {/* body (hoodie) */}
          <rect x="208" y="214" width="40" height="50" rx="18" fill="#2EC4B6" />
          <rect x="228" y="214" width="20" height="50" rx="12" fill="#21A397" />
          {/* arm reaching to laptop */}
          <rect x="232" y="234" width="44" height="12" rx="6" fill="#2EC4B6" />
          <circle cx="276" cy="240" r="6" fill="#F2C6A2" />
          {/* head */}
          <circle cx="230" cy="196" r="19" fill="#F2C6A2" />
          <circle cx="238" cy="203" r="19" fill="#E3AE87" opacity="0.4" />
          {/* hair + bun */}
          <path d="M211 196 A19 19 0 0 1 247 186 Q234 190 222 200 Q216 206 214 214 Q210 206 211 196Z" fill="#2A1E3F" />
          <circle cx="214" cy="180" r="9" fill="#2A1E3F" />
          {/* eye + cheek */}
          <circle cx="242" cy="196" r="2.2" fill="#2A1E3F" />
          <circle cx="240" cy="204" r="3.5" fill="#FF9A86" opacity="0.6" />
        </g>

        {/* rising code particles */}
        {particles.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={p.y}
            fill={p.c}
            className="anim-rise"
            style={{ animationDelay: `${p.d}s`, font: '700 13px "JetBrains Mono", monospace' }}
          >
            {p.t}
          </text>
        ))}
      </g>

      {/* robot companion */}
      <g className="hero-robot" transform="translate(-340 16)">
        <rect x="470" y="246" width="34" height="30" rx="10" fill="#E9E6F5" />
        <rect x="487" y="246" width="17" height="30" rx="8" fill="#C5C1DE" />
        <rect x="474" y="222" width="26" height="22" rx="9" fill="#E9E6F5" />
        <rect x="478" y="228" width="18" height="10" rx="5" fill="#1B1F4B" />
        <circle cx="483" cy="233" r="2.4" fill="#2EC4B6" className="anim-blink" />
        <circle cx="491" cy="233" r="2.4" fill="#2EC4B6" className="anim-blink" />
        <rect x="486" y="212" width="2" height="10" fill="#A9ADC6" />
        <circle cx="487" cy="211" r="3.5" fill="#FFC93C" />
        <g className="robot-arm">
          <rect x="502" y="250" width="16" height="6" rx="3" fill="#C5C1DE" />
        </g>
        <rect x="474" y="276" width="8" height="8" rx="3" fill="#A9ADC6" />
        <rect x="492" y="276" width="8" height="8" rx="3" fill="#A9ADC6" />
      </g>
    </svg>
  );
}
