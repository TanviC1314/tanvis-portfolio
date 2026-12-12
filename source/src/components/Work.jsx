import { useState } from 'react';
import { projectFilters, projects, site } from '../data/site';
import { ProjectArt } from '../scenes/MiscScenes';
import { Icon } from './Icons';

export default function Work() {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <header className="work__head reveal">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Portfolio</p>
            <h2 id="work-title" className="h2">Selected Work</h2>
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
            {visible.map((p, i) => {
              const link = p.url || site.github;
              return (
                <li key={p.id} className={`project card ${filter === 'All' && i === 0 ? 'project--featured' : ''}`} style={{ '--i': i }}>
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
                    {link ? (
                      <a href={link} className="btn btn--ghost btn--sm" target="_blank" rel="noopener noreferrer">
                        View Project <Icon name="arrowUpRight" />
                        <span className="sr-only"> {p.title} (opens in a new tab)</span>
                      </a>
                    ) : (
                      <a href="#contact" className="btn btn--ghost btn--sm">
                        Ask About This Project <Icon name="arrow" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="empty card">
            <span className="empty__icon"><Icon name="spark" size={24} /></span>
            <div>
              <h3>New {filter} projects are on the way</h3>
              <p>I'm building new {filter} work right now. Have an idea in mind? Let's talk it through.</p>
            </div>
            <a href="#contact" className="btn btn--accent btn--sm">
              Discuss Your Project <Icon name="arrow" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
