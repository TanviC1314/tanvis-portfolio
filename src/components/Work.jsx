import { useEffect, useState } from 'react';
import { projectFilters, projects, site } from '../data/site';
import { ProjectArt } from '../scenes/MiscScenes';
import { Icon } from './Icons';

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [nameIdx, setNameIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setNameIdx((i) => (i + 1) % projects.length);
        setFade(true);
      }, 300);
    }, 2600);
    return () => clearInterval(t);
  }, []);
  const visible = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <header className="work__head reveal">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Portfolio</p>
            <h2 id="work-title" className="h2">A Few Demos</h2>
            <p className="work__rotating" aria-hidden="true">
              <span className={`hero__rotating-inner ${fade ? 'is-visible' : ''}`}>
                {projects[nameIdx].title.split(' \u2013 ')[0]}
              </span>
            </p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects by category">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        {visible.length > 1 && (
          <p className="swipe-hint" aria-hidden="true">
            Swipe to see all {visible.length} projects <Icon name="arrow" size={14} />
          </p>
        )}

        {visible.length ? (
          <ul className="projects" key={filter}>
            {visible.map((p, i) => (
              <li
                key={p.id}
                className={`project card ${filter === 'All' && i === 0 ? 'project--featured' : ''}`}
                style={{ '--i': i }}
              >
                {filter === 'All' && i === 0 && p.achievement && (
                  <div className="project__badge">
                    <Icon name="spark" size={14} /> {p.achievement}
                  </div>
                )}
                <div className="project__art">
                  <ProjectArt art={p.art} />
                </div>
                <div className="project__body">
                  <p className="project__cats">{p.categories.join(' · ')}</p>
                  <h3>{p.title}</h3>
                  <p className="project__desc">{p.description}</p>
                  <ul className="project__tech" aria-label="Technologies used">
                    {p.tech.map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                  </ul>
                  <div className="project__links">
                    {p.url && p.url !== site.github ? (
                      <a href={p.url} className="btn btn--ghost btn--sm" target="_blank" rel="noopener noreferrer">
                        GitHub <Icon name="arrowUpRight" />
                        <span className="sr-only"> {p.title} repository (opens in new tab)</span>
                      </a>
                    ) : null}
                    {p.demo ? (
                      <a href={p.demo} className="btn btn--accent btn--sm" target="_blank" rel="noopener noreferrer">
                        Watch Demo <Icon name="arrowUpRight" />
                        <span className="sr-only"> {p.title} demo (opens in new tab)</span>
                      </a>
                    ) : null}
                    {(!p.url || p.url === site.github) && !p.demo && (
                      <a href="#contact" className="btn btn--ghost btn--sm">
                        Ask About This Project <Icon name="arrow" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty card">
            <span className="empty__icon"><Icon name="spark" size={24} /></span>
            <div>
              <h3>New {filter} projects are on the way</h3>
              <p>I&apos;m building new {filter} work right now. Have an idea in mind? Let&apos;s talk it through.</p>
            </div>
            <a href="#contact" className="btn btn--accent btn--sm">
              Discuss Your Project <Icon name="arrow" />
            </a>
          </div>
        )}

        {/* More on GitHub */}
        <div className="github-cta card reveal">
          <div className="github-cta__copy">
            <h3>Want to explore more of my work?</h3>
            <p>
              These are just a few of the things I&apos;ve built. Explore my GitHub for more
              projects, experiments and code.
            </p>
          </div>
          <a
            href={site.github}
            className="btn btn--ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore More on GitHub <Icon name="arrowUpRight" />
          </a>
        </div>
      </div>
    </section>
  );
}
