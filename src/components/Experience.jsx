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
                    <p className="journey__company">{job.company}</p>
                    {job.location && (
                      <p className="journey__loc">
                        <Icon name="pin" size={15} /> {job.location}
                      </p>
                    )}
                  </div>
                </header>
                <div className="journey__roles">
                  {(job.roles || [job]).map((r) => (
                    <div key={r.role} className="journey__role">
                      <header className="journey__role-head">
                        <h3>{r.role}</h3>
                        <p className="journey__when">
                          <span>{r.dates}</span>
                          <span className="journey__dur">{r.duration}</span>
                        </p>
                      </header>
                      <ul className="journey__points">
                        {r.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                      <ul className="journey__tags" aria-label="Skills used">
                        {r.tags.map((t) => (
                          <li key={t} className="tag">{t}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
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
