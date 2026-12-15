import { useEffect, useRef } from 'react';
import { ENGINEERING_FOCUS } from '../data/content';
import { Code2, BrainCircuit, ShieldAlert, Server } from 'lucide-react';

const ICON_MAP = { Code2, BrainCircuit, ShieldAlert, Server };

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

    if (ref.current) {
      const reveals = ref.current.querySelectorAll('.reveal');
      reveals.forEach((el, index) => {
        el.style.transitionDelay = `${(index % 4) * 0.05}s`;
        observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.setProperty('--rotate-x', `${rotateX}deg`);
    card.style.setProperty('--rotate-y', `${rotateY}deg`);
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--rotate-x', '0deg');
    card.style.setProperty('--rotate-y', '0deg');
  };

  return (
    <section className="skills" id="expertise" ref={ref}>
      <div className="container">
        <div className="skills__header">
          <h2 className="skills__title">Engineering skills</h2>
        </div>

        {/* 1. Engineering Focus */}
        <div className="skills__focus-grid">
          {ENGINEERING_FOCUS.map((focus) => {
            const Icon = ICON_MAP[focus.icon];

            return (
              <div 
                className="focus-card reveal" 
                key={focus.id}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="focus-card__spotlight" />
                <div className="focus-card__header">
                  <div className="focus-card__icon-wrapper">
                    {Icon && <Icon className="focus-card__icon" />}
                  </div>
                  <h3 className="focus-card__title">{focus.title}</h3>
                </div>
                
                <p className="focus-card__desc">{focus.desc}</p>
                
                <div className="focus-card__tech">
                  {focus.tech.map((t, idx) => (
                    <span key={idx} className="focus-card__tech-tag">{t}</span>
                  ))}
                </div>
                
                <div className="focus-card__glow" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
