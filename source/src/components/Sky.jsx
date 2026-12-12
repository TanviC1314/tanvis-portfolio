import { useEffect, useMemo, useRef } from 'react';

// Fixed starfield behind the page. Three layers drift at different speeds while
// scrolling (parallax). Positions come from a seeded generator so they're stable.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const LAYERS = [
  { count: 70, size: [0.6, 1.2], speed: 0.04, seed: 11 },
  { count: 40, size: [1, 1.8], speed: 0.1, seed: 23 },
  { count: 16, size: [1.6, 2.6], speed: 0.18, seed: 37 },
];

export default function Sky() {
  const refs = useRef([]);

  const layers = useMemo(
    () =>
      LAYERS.map((l) => {
        const rnd = seeded(l.seed);
        return Array.from({ length: l.count }, () => ({
          x: rnd() * 100,
          y: rnd() * 100, // drawn twice (stacked) so the wrap is seamless
          r: l.size[0] + rnd() * (l.size[1] - l.size[0]),
          d: rnd() * 4,
          tw: rnd() > 0.7,
        }));
      }),
    []
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      refs.current.forEach((el, i) => {
        if (!el) return;
        // wrap so the field repeats seamlessly
        const shift = (y * LAYERS[i].speed) % (window.innerHeight);
        el.style.transform = `translate3d(0, ${-shift}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__nebula sky__nebula--a" />
      <div className="sky__nebula sky__nebula--b" />
      {layers.map((stars, i) => (
        <svg
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className="sky__layer"
        >
          {[...stars, ...stars.map((s) => ({ ...s, y: s.y + 100 }))].map((s, j) => (
            <circle
              key={j}
              cx={`${s.x}%`}
              cy={`${s.y / 2}%`}
              r={s.r}
              className={s.tw ? 'anim-twinkle' : undefined}
              style={s.tw ? { animationDelay: `${s.d}s` } : undefined}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
