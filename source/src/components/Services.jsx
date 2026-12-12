import { useEffect, useRef, useState } from 'react';
import { services } from '../data/site';
import ServiceScene from '../scenes/ServiceScenes';
import { Icon } from './Icons';

function ServiceDialog({ service, onClose, onDiscuss }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (service && !dlg.open) dlg.showModal();
    else if (!service && dlg.open) dlg.close();
    document.body.style.overflow = service ? 'hidden' : '';
  }, [service]);

  useEffect(() => {
    const dlg = ref.current;
    dlg.addEventListener('close', onClose);
    return () => dlg.removeEventListener('close', onClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="sdialog"
      aria-labelledby="sdialog-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {service && (
        <div className="sdialog__panel">
          <div className="sdialog__art">
            <ServiceScene id={service.id} />
          </div>
          <div className="sdialog__content">
            <header className="sdialog__head">
              <div>
                <p className="eyebrow">Service {service.num}</p>
                <h3 id="sdialog-title">{service.title}</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => ref.current.close()} aria-label="Close">
                <Icon name="close" size={20} />
              </button>
            </header>
            <section>
              <h4>What I provide</h4>
              <p>{service.provide}</p>
            </section>
            <section>
              <h4>Who it's for</h4>
              <p>{service.forWho}</p>
            </section>
            <section>
              <h4>Example deliverables</h4>
              <ul className="checklist">
                {service.deliverables.map((d) => (
                  <li key={d}>
                    <Icon name="check" size={16} /> {d}
                  </li>
                ))}
              </ul>
            </section>
            <footer className="sdialog__foot">
              <p>Not sure it fits? The first conversation is free.</p>
              <button type="button" className="btn btn--accent" onClick={() => onDiscuss(service)}>
                Discuss Your Project <Icon name="arrow" />
              </button>
            </footer>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Services({ onSelectNeed }) {
  const [activeId, setActiveId] = useState(null);
  const active = services.find((s) => s.id === activeId) ?? null;

  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="h2">What I Can Help You With</h2>
          <p className="lead">
            Hire me for anything from websites and custom applications to data, automation and AI
            solutions. One developer who can take your project from idea to launch.
          </p>
        </header>

        <ul className="services">
          {services.map((s, i) => (
            <li key={s.id} className="reveal" style={{ '--delay': `${(i % 3) * 80}ms` }}>
              <button type="button" className="service card" onClick={() => setActiveId(s.id)} aria-haspopup="dialog">
                <span className="service__art">
                  <ServiceScene id={s.id} />
                </span>
                <span className="service__num">{s.num}</span>
                <span className="service__title">{s.title}</span>
                <span className="service__summary">{s.summary}</span>
                <span className="service__items">
                  {s.items.map((it) => (
                    <span key={it} className="tag">{it}</span>
                  ))}
                </span>
                <span className="service__more">
                  Explore this service <Icon name="arrow" size={16} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ServiceDialog
        service={active}
        onClose={() => setActiveId(null)}
        onDiscuss={(s) => {
          setActiveId(null);
          onSelectNeed?.(s);
        }}
      />
    </section>
  );
}
