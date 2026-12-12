import { useEffect, useState } from 'react';
import Sky from './components/Sky';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import { About, Why, Process, Clients, Testimonials, FAQ } from './components/Sections';
import { Contact, Footer } from './components/Contact';
import OrbitDivider from './components/OrbitDivider';
import { Icon } from './components/Icons';
import { useReveal } from './hooks/useReveal';

function FloatingCTA() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('home');
    const contact = document.getElementById('contact');
    let heroVisible = true;
    let contactVisible = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) heroVisible = e.isIntersecting;
        if (e.target === contact) contactVisible = e.isIntersecting;
      });
      setShown(!heroVisible && !contactVisible);
    });
    hero && io.observe(hero);
    contact && io.observe(contact);
    return () => io.disconnect();
  }, []);
  return (
    <a href="#contact" className={`btn btn--accent float-cta ${shown ? 'is-shown' : ''}`} tabIndex={shown ? 0 : -1} aria-hidden={!shown}>
      Let&apos;s Collaborate <Icon name="arrow" />
    </a>
  );
}

export default function App() {
  const [presetNeed] = useState(null);
  useReveal();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Sky />
      <Nav />
      <main id="main">
        <Hero />
        <OrbitDivider color="#FFC93C" />
        <Work />
        <OrbitDivider color="#FF7A3D" />
        <Experience />
        <OrbitDivider flip color="#4CC9F0" />
        <About />
        <Why />
        <OrbitDivider color="#E8467C" />
        <Process />
        <Clients />
        <OrbitDivider flip color="#FFC93C" />
        <Testimonials />
        <FAQ />
        <OrbitDivider color="#FF7A3D" />
        <Contact presetNeed={presetNeed} />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
