import { useEffect, useState } from 'react';
import { navLinks, site } from '../data/site';
import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icons';

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="brand__mark" aria-hidden="true" focusable="false">
      <circle cx="20" cy="21" r="11" fill="#5B4FD6" />
      <path d="M9.2 23a11 11 0 0 0 21.6 0 17 17 0 0 1-21.6 0z" fill="#3E35A8" />
      <circle cx="16" cy="17" r="3" fill="#9C93FF" opacity="0.6" />
      <ellipse cx="20" cy="21" rx="17" ry="4.5" fill="none" stroke="#FF7A3D" strokeWidth="2.4" transform="rotate(-16 20 21)" />
      <circle cx="33" cy="8" r="2.6" fill="#FFC93C" className="anim-twinkle" />
    </svg>
  );
}

export default function Nav() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the link for the section in view
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="brand" onClick={close} aria-label={`${site.name}, back to top`}>
          <BrandMark />
          <span>{site.name}</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'is-active' : undefined} aria-current={active === l.id ? 'location' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to space (dark) theme' : 'Switch to daylight theme'}
            title={theme === 'light' ? 'Space theme' : 'Daylight theme'}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={19} />
          </button>
          <a href="#contact" className="btn btn--accent btn--sm nav__cta">
            Let&apos;s Collaborate
          </a>
          <button
            type="button"
            className="icon-btn nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.id} style={{ '--i': i }}>
                <a href={`#${l.id}`} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--accent btn--block" onClick={close}>
            Let&apos;s Collaborate <Icon name="arrow" />
          </a>
        </nav>
      </div>
    </header>
  );
}
