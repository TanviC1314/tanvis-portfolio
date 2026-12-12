import { capabilities } from '../data/site';
import HeroScene from '../scenes/HeroScene';
import { Icon } from './Icons';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="status">
            <span className="status__dot" aria-hidden="true" />
            Available for freelance projects
          </p>
          <h1 id="hero-title" className="hero__title">
            I build digital solutions that help <span className="hero__hl">businesses grow.</span>
          </h1>
          <p className="hero__lead">
            Full-stack development, data analytics, automation and AI solutions for businesses,
            startups and individuals.
          </p>
          <div className="hero__ctas">
            <a href="#contact" className="btn btn--accent">
              Start a Project <Icon name="arrow" />
            </a>
            <a href="#work" className="btn btn--ghost">
              View My Work
            </a>
          </div>
          <ul className="hero__caps" aria-label="Core services">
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
