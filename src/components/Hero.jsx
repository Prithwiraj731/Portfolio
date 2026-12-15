import { useEffect, useRef } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import gsap from 'gsap';
import { HERO } from '../data/content';
import Portrait from './Portrait';

export default function Hero() {
  const section = useRef(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero__content > *', {
        y: 16, opacity: 0, stagger: 0.07, duration: 0.55, ease: 'power3.out'
      });
      gsap.from('.hero__visual', { y: 24, duration: 0.85, ease: 'power3.out' });
    }, section);
    return () => media.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={section}>
      <div className="container">
        <div className="hero__content">
          <p className="hero__label">{HERO.label}</p>
          <h1 className="hero__title">Full-stack<br />developer<span>.</span></h1>
          <p className="hero__subtitle">{HERO.subtitle}</p>
          <div className="hero__buttons">
            <a href="#projects" className="btn btn--primary">View My Work <ArrowDownRight size={18} /></a>
            <a href="/MY_RESUME.pdf" download="Prithwiraj_Resume.pdf" className="btn btn--outline">
              <Download size={16} /> Resume
            </a>
          </div>
          <dl className="hero__stats">
            {HERO.stats.map(({ number, label }) => (
              <div key={label}><dt>{label}</dt><dd>{number}</dd></div>
            ))}
          </dl>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
