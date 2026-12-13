import { useEffect, useState } from 'react';
import { budgetOptions, navLinks, needOptions, site } from '../data/site';
import { Horizon, TelescopeScene } from '../scenes/MiscScenes';
import { GitHubIcon, Icon, IrishFlag, LinkedInIcon } from './Icons';

const empty = { name: '', email: '', company: '', need: '', budget: '', details: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.';
  if (!v.need) e.need = 'Please choose what you need.';
  if (v.details.trim().length < 10) e.details = 'A sentence or two about your project helps a lot.';
  return e;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked: select the address so it can be copied manually
      const el = document.getElementById('contact-email');
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  };
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
      <Icon name={copied ? 'check' : 'copy'} size={16} />
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function Contact({ presetNeed }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error

  useEffect(() => {
    if (presetNeed) setValues((v) => ({ ...v, need: presetNeed.value }));
  }, [presetNeed]);

  const field = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange: (e) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    },
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
  });

  const err = (name) =>
    errors[name] ? (
      <span id={`e-${name}`} className="field__error" role="alert">
        {errors[name]}
      </span>
    ) : null;

  // Plain-text version of the inquiry, used for the email-app fallback.
  const mailtoHref = () => {
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.company && `Company: ${values.company}`,
      `Need: ${values.need}`,
      values.budget && `Budget: ${values.budget}`,
      '',
      values.details,
    ]
      .filter((l) => l !== false && l !== '')
      .join('\n');
    const subject = `Project inquiry: ${values.need} — ${values.name}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // honeypot: bots fill hidden fields, people don't
    if (e.currentTarget.elements._honey?.value) {
      setStatus('sent');
      return;
    }
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    if (!site.formEndpoint) {
      window.location.href = mailtoHref();
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          company: values.company || '—',
          'what do you need': values.need,
          budget: values.budget || 'Not specified',
          message: values.details,
          // FormSubmit options: subject line, readable table layout, reply goes to the client
          _subject: `New project inquiry: ${values.need} — ${values.name}`,
          _template: 'table',
          _replyto: values.email,
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || String(res.status));
      setStatus('sent');
      setValues(empty);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro reveal">
          <div className="contact__art">
            <TelescopeScene />
          </div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="contact__title">
            Have an idea or a problem worth solving?{' '}
            <span>Let&apos;s build something together.</span>
          </h2>
          <p className="lead">
            Whether you&apos;re hiring for a graduate or junior role, have a freelance project in
            mind, or just want to talk technology and potential collaborations &mdash; I&apos;d
            love to hear from you.
          </p>

          <dl className="contact__info">
            <div>
              <dt><Icon name="mail" size={17} /> Email</dt>
              <dd className="contact__email">
                <a id="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
                <CopyEmail />
              </dd>
            </div>
            {site.phone && (
              <div>
                <dt><Icon name="phone" size={17} /> Phone</dt>
                <dd><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></dd>
              </div>
            )}
            <div>
              <dt><Icon name="pin" size={17} /> Based in</dt>
              <dd>
                {site.location} <IrishFlag /> · working with clients worldwide
              </dd>
            </div>
          </dl>

          {(site.linkedin || site.github) && (
            <div className="contact__social">
              {site.linkedin && (
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                  <LinkedInIcon />
                </a>
              )}
              {site.github && (
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                  <GitHubIcon />
                </a>
              )}
            </div>
          )}

          <ul className="contact__promises">
            <li><Icon name="check" size={16} /> Graduate &amp; junior full-time opportunities</li>
            <li><Icon name="check" size={16} /> Freelance software development</li>
            <li><Icon name="check" size={16} /> Technical collaborations &amp; networking</li>
          </ul>
        </div>

        <div className="contact__form card reveal" style={{ '--delay': '100ms' }}>
          {status === 'sent' ? (
            <div className="contact__done" role="status">
              <span className="contact__done-icon"><Icon name="check" /></span>
              <h3>Thanks, your inquiry has been sent.</h3>
              <p>It's on its way to my inbox. I'll read through your project details and reply by email.</p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus('idle')}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              <div className="form__row">
                <div className="field">
                  <label htmlFor="f-name">Name</label>
                  <input type="text" autoComplete="name" placeholder="Your name" {...field('name')} />
                  {err('name')}
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input type="email" autoComplete="email" placeholder="you@company.com" {...field('email')} />
                  {err('email')}
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-company">Company <span className="field__opt">(optional)</span></label>
                <input type="text" autoComplete="organization" placeholder="Business or project name" {...field('company')} />
              </div>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="f-need">What do you need?</label>
                  <div className="select">
                    <select {...field('need')}>
                      <option value="" disabled>Select a service</option>
                      {needOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  {err('need')}
                </div>
                <div className="field">
                  <label htmlFor="f-budget">Budget range <span className="field__opt">(optional)</span></label>
                  <div className="select">
                    <select {...field('budget')}>
                      <option value="">Select a range</option>
                      {budgetOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-details">Project details</label>
                <textarea rows={5} placeholder="What are you trying to build or solve? Deadlines or links help." {...field('details')} />
                {err('details')}
              </div>
              <button type="submit" className="btn btn--accent btn--block form__submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Submit Project Inquiry'}
                {status !== 'sending' && <Icon name="arrow" />}
              </button>
              <div aria-live="polite">
                {status === 'mailto' && (
                  <p className="form__note">
                    Your email app should open with the inquiry filled in; just press send. If it didn't
                    open, email me at <strong>{site.email}</strong>.
                  </p>
                )}
                {status === 'error' && (
                  <div className="form__note form__note--error">
                    <p>
                      The message couldn't be sent from here. You can send it from your email app
                      instead, or write to <strong>{site.email}</strong>.
                    </p>
                    <a href={mailtoHref()} className="btn btn--ghost btn--sm form__fallback">
                      <Icon name="mail" /> Open my email app
                    </a>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const links = navLinks.filter((l) => ['home', 'services', 'work', 'experience', 'about', 'contact'].includes(l.id));
  return (
    <footer className="footer">
      <Horizon />
      <div className="footer__band">
        <div className="container footer__inner">
          <div>
            <p className="footer__name">{site.name}</p>
            <p className="footer__tag">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="footer__links">
              {links.map((l) => (
                <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
              ))}
              {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
              {site.github && <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>}
            </ul>
          </nav>
        </div>
        <div className="container footer__bottom">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
