import { achievements, awards, certifications, clients, education, faqs, publications, reasons, site, skillCategories, steps } from '../data/site';
import { EducationScene, IconPlanet, IrelandScene, StepArt } from '../scenes/MiscScenes';
import { Icon, IrishFlag } from './Icons';

/* ───────── About + Education ───────── */
export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="about">
          <div className="about__art reveal">
            <IrelandScene />
          </div>
          <div className="about__copy reveal" style={{ '--delay': '80ms' }}>
            <p className="eyebrow">About</p>
            <h2 id="about-title" className="h2">Engineer, builder, problem solver</h2>
            <p className="about__name">
              <strong>Tanvi Chiman</strong>, Full-Stack Software Developer &amp; Data/AI Enthusiast
            </p>
            <p className="about__big">
              First Class Honours (1:1) in MSc Computer Science from University of Galway.
              Backend-leaning full-stack engineer who ships real products, not just demos.
            </p>
            <p>
              Python, Java, React, data pipelines and practical AI — built across internships,
              a hackathon win and independent projects. Fast learner, clear communicator, ready
              to deliver from day one.
            </p>
            <p className="about__where">
              <Icon name="pin" size={18} /> Based in {site.location} <IrishFlag size={14} />
            </p>
          </div>
        </div>

        <div className="about__lower">
          <div className="skills card reveal">
            <h3>Technical skills</h3>
            <div className="skills__categories">
              {skillCategories.map((cat) => (
                <div key={cat.label} className="skills__cat">
                  <p className="skills__cat-label" style={{ '--c': cat.color }}>{cat.label}</p>
                  <ul className="skills__list">
                    {cat.items.map((s, i) => (
                      <li key={s} className="skill" style={{ '--c': cat.color }}>
                        <span className="skill__star" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="about__right">
            <div className="education card reveal" style={{ '--delay': '80ms' }} aria-labelledby="education-title">
              <div className="education__art">
                <EducationScene />
              </div>
              <div className="education__body">
                <p className="eyebrow">Education</p>
                <h3 id="education-title" className="sr-only">Education</h3>
                <ul className="education__list">
                  {education.map((e) => (
                    <li key={e.degree}>
                      <p className="education__degree">{e.degree}</p>
                      <p className="education__school">
                        {e.school} &middot; {e.place}
                      </p>
                      <span className="education__status">{e.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="achievements card reveal" style={{ '--delay': '160ms' }}>
              <p className="eyebrow">Achievements</p>
              <ul className="achievements__list">
                {achievements.map((a) => (
                  <li key={a.title} className="achievement" style={{ '--c': a.color }}>
                    <span className="achievement__icon" aria-hidden="true">
                      <Icon name={a.icon} size={18} />
                    </span>
                    <div>
                      <p className="achievement__title">{a.title}</p>
                      <p className="achievement__detail">{a.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="highlights card reveal" style={{ '--delay': '220ms' }}>
          <div className="highlights__col">
            <p className="eyebrow">Certifications</p>
            <ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="highlights__col">
            <p className="eyebrow">Awards</p>
            <ul>{awards.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="highlights__col">
            <p className="eyebrow">Publications</p>
            <ul>{publications.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Why work with me ───────── */
const reasonGlyphs = {
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" />,
  spark: <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />,
  chat: <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />,
};

export function Why() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="eyebrow">Why work with me</p>
          <h2 id="why-title" className="h2">Built around your goals, not the tech</h2>
          <p className="lead">
            One point of contact who understands the whole picture, from the screen your customers
            see to the data behind it.
          </p>
        </header>
        <ul className="why">
          {reasons.map((r, i) => (
            <li key={r.title} className="why__item card reveal" style={{ '--delay': `${i * 80}ms` }}>
              <IconPlanet color={r.color}>{reasonGlyphs[r.icon]}</IconPlanet>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── How it works: launch sequence ───────── */
export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title" className="h2">From idea to launch in four stages</h2>
          <p className="lead">No jargon and no surprises. You always know what's happening and what comes next.</p>
        </header>
        <ol className="launch">
          {steps.map((s, i) => (
            <li key={s.title} className="launch__step reveal" style={{ '--delay': `${i * 90}ms` }}>
              <div className="launch__art">
                <StepArt step={i} />
              </div>
              <p className="launch__stage">Stage {i + 1}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="launch__cta card reveal">
          <p>Ready for stage one?</p>
          <a href="#contact" className="btn btn--accent">
            Tell Me Your Idea <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── Who I work with ───────── */
export function Clients() {
  return (
    <section className="section" aria-labelledby="clients-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Clients</p>
          <h2 id="clients-title" className="h2">Who I Work With</h2>
          <p className="lead">
            Projects range from a simple website to a fully custom software solution. If you have a
            problem technology can solve, let's talk.
          </p>
        </header>
        <ul className="clients">
          {clients.map((c, i) => (
            <li key={c.title} className="client card reveal" style={{ '--delay': `${(i % 3) * 70}ms`, '--c': ['#FF7A3D', '#E8467C', '#FFC93C', '#9C93FF', '#4CC9F0', '#2EC4B6'][i] }}>
              <span className="client__icon">
                <Icon name={c.icon} size={22} />
              </span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Testimonials (honest placeholders) ───────── */
export function Testimonials() {
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Testimonials</p>
          <h2 id="testimonials-title" className="h2">Kind words, coming soon</h2>
          <p className="lead">
            I'm building my freelance client base. Rather than show made-up reviews, these spaces are
            saved for real feedback from the people I work with.
          </p>
        </header>
        <p className="swipe-hint" aria-hidden="true">
          Swipe for more <Icon name="arrow" size={14} />
        </p>
        <ul className="testimonials">
          {[0, 1, 2].map((i) => (
            <li key={i} className="tcard card reveal" style={{ '--delay': `${i * 80}ms` }}>
              <span className="tcard__badge">Placeholder</span>
              <span className="tcard__quote" aria-hidden="true">&ldquo;</span>
              <p className="tcard__text">Your testimonial could appear here.</p>
              <p className="tcard__who">Future client · Your business</p>
            </li>
          ))}
        </ul>
        <p className="testimonials__cta">
          <a href={`mailto:${site.email}?subject=${encodeURIComponent('Testimonial')}`} className="text-link">
            Worked with me? Leave a testimonial <Icon name="arrow" size={16} />
          </a>
        </p>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function FAQ() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq">
        <header className="faq__head reveal">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="h2">Questions, answered</h2>
          <p className="lead">
            Can't find what you're looking for?{' '}
            <a href="#contact" className="text-link">Ask me directly</a>
          </p>
        </header>
        <div className="faq__list reveal" style={{ '--delay': '80ms' }}>
          {faqs.map((f, i) => (
            <details key={f.q} className="faq__item" open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className="faq__icon" aria-hidden="true">
                  <Icon name="plus" size={18} />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
