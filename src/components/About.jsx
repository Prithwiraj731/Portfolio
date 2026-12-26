import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Eye, EyeOff, FileText, Globe2, Radar } from 'lucide-react';
import { ABOUT, PROJECTS } from '../data/content';
import heroImage2 from '../assets/hero2.webp';
import TechStack from './TechStack';
import Activity from './Activity';
import './Bento.css';

const resumePdf = '/MY_RESUME.pdf';
const research = PROJECTS.find(project => project.id === 'shield');
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
});

function WorldClock() {
  const canvas = useRef(null);
  const angle = useRef(-2.93);
  const pointerX = useRef(0);
  const [time, setTime] = useState(() => clock.format(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 10000);
    const el = canvas.current;
    let globe;
    let visible = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      if (globe) return globe.toggle(visible);
      if (!visible || !el.getContext('webgl', { alpha: true })) return;
      const { default: createGlobe } = await import('cobe');
      if (!visible || globe) return;
      globe = createGlobe(el, {
        devicePixelRatio: 2, width: 520, height: 520, phi: angle.current, theta: .28,
        dark: 1, diffuse: 1.5, mapSamples: 12500, mapBrightness: 6,
        baseColor: [.28, .65, .51], markerColor: [0, 1, .52], glowColor: [.04, .29, .2],
        markers: [{ location: [21, 78], size: .085 }],
        onRender(state) { state.phi = angle.current; },
      });
    });
    observer.observe(el);
    return () => {
      visible = false;
      clearInterval(timer);
      observer.disconnect();
      globe?.destroy();
    };
  }, []);

  return (
    <article className="tile world">
      <h3 className="tile-label"><Globe2 /> India</h3>
      <time>{time} <small>IST</small></time>
      <canvas ref={canvas} width="520" height="520" aria-label="Globe centered on India. Drag or use arrow keys to rotate."
        tabIndex={0} onPointerDown={e => {
          pointerX.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          angle.current += (e.clientX - pointerX.current) * .01;
          pointerX.current = e.clientX;
        }}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') angle.current += .15;
          if (e.key === 'ArrowLeft') angle.current -= .15;
        }} />
    </article>
  );
}

export default function About() {
  const [showPreview, setShowPreview] = useState(false);
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="about__title">Beyond the code<span>.</span></h2>
        <div className="bento">
          <article className="tile bio">
            <div className="tile-label"><span className="status-dot" /> {ABOUT.label}</div>
            <h3>Design &amp;<br />engineering.</h3>
            <p>{ABOUT.desc}</p>
            <a href="#services">Explore services <ArrowUpRight size={18} /></a>
            <img src={heroImage2} alt="" width="1080" height="1350" loading="lazy" />
          </article>
          <WorldClock />
          <a className="tile research" href={research.links.github} target="_blank" rel="noreferrer">
            <div className="tile-label">Active research <ArrowUpRight /></div>
            <h3>{research.title}</h3>
            <p>Windows threat detection</p>
            <Radar className="radar" strokeWidth={0.7} aria-hidden="true" />
          </a>
          <TechStack />
          <Activity />
        </div>
        {/* ── Resume Section (Full-Width Row) ── */}
        <div className="resume-section">
          <div className="resume-section__bar">
            <div className="resume-section__header">
              <div className="resume-section__icon">
                <FileText size={20} />
              </div>
              <div className="resume-section__meta">
                <span className="resume-section__label">My Resume</span>
                <span className="resume-section__sublabel">Curriculum Vitae · Tech Stack & Experience</span>
              </div>
            </div>
            <div className="resume-section__actions">
              <a
                href={resumePdf}
                download="Prithwiraj_Resume.pdf"
                className="resume-btn resume-btn--download"
                id="resume-download-btn"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                className={`resume-btn resume-btn--preview ${showPreview ? 'resume-btn--active' : ''}`}
                onClick={() => setShowPreview((prev) => !prev)}
                id="resume-preview-btn"
                aria-expanded={showPreview}
              >
                {showPreview ? <EyeOff size={18} /> : <Eye size={18} />}
                <span>{showPreview ? 'Hide Preview' : 'Preview Resume'}</span>
              </button>
            </div>
          </div>

          <div className={`resume-preview ${showPreview ? 'resume-preview--open' : ''}`}>
            <div className="resume-preview__inner">
              {showPreview && (
                <iframe
                  src={`${resumePdf}#toolbar=0&navpanes=0`}
                  title="Resume Preview"
                  className="resume-preview__iframe"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
