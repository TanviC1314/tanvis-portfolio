import { useEffect, useState } from 'react';
import { capabilities, heroTitles } from '../data/site';
import HeroScene from '../scenes/HeroScene';
import { Icon } from './Icons';

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setTitleIdx((i) => (i + 1) % heroTitles.length);
        setFade(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="status">
            <span className="status__dot" aria-hidden="true" />
            Open to freelance projects, collaborations &amp; graduate/junior roles in Ireland
          </p>
          <h1 id="hero-title" className="hero__title">
            Building ideas into software that{' '}
            <span className="hero__hl">makes a difference.</span>
          </h1>
          <p className="hero__rotating" aria-live="polite" aria-atomic="true">
            <span className={`hero__rotating-inner ${fade ? 'is-visible' : ''}`}>
              {heroTitles[titleIdx]}
            </span>
          </p>
          <p className="hero__lead">
            I&apos;m Tanvi, a Computer Science graduate with First Class Honours (1:1) from the
            University of Galway. I enjoy turning ideas into practical applications, building
            backend systems and exploring how technology and AI can solve real-world problems.
          </p>
          <div className="hero__ctas">
            <a href="#work" className="btn btn--accent">
              Explore My Work <Icon name="arrow" />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Let&apos;s Collaborate
            </a>
          </div>
          <ul className="hero__caps" aria-label="Core areas">
            {capabilities.map((c) => (
              <li key={c}>
                <Icon name="check" size={16} /> {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__art">
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
