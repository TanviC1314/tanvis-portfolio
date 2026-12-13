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
            Open to full-time &amp; graduate roles, freelance projects and collaborations in Ireland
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
            I&apos;m a University of Galway Computer Science graduate with First Class Honours
            (1:1) and a national hackathon-winning team lead. I build backend systems, full-stack
            applications and practical AI tools, and I&apos;m open to full-time roles, freelance
            projects and collaborations.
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
