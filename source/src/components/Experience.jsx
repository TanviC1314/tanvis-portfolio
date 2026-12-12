import { experience, site } from '../data/site';
import { WaypointPlanet } from '../scenes/MiscScenes';
import { Icon } from './Icons';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title" className="h2">Where I've Built Things</h2>
          <p className="lead">
            Real-world experience across full-stack development, data engineering and web
            development, from product teams to a non-profit.
          </p>
        </header>

        <ol className="journey">
          {experience.map((job, i) => (
            <li key={job.company} className="journey__stop reveal" style={{ '--delay': `${i * 80}ms`, '--c': job.color }}>
              <div className="journey__marker">
                <WaypointPlanet color={job.color} />
              </div>
              <article className="journey__card card">
                <header className="journey__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="journey__company">{job.company}</p>
                  </div>
                  <p className="journey__when">
                    <span>{job.dates}</span>
                    <span className="journey__dur">{job.duration}</span>
                  </p>
                </header>
                {job.location && (
                  <p className="journey__loc">
                    <Icon name="pin" size={15} /> {job.location}
                  </p>
                )}
                <ul className="journey__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <ul className="journey__tags" aria-label="Skills used">
                  {job.tags.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        {site.cvUrl && (
          <p className="journey__cv reveal">
            <a href={site.cvUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <Icon name="download" /> Download CV
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
