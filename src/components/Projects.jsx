import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Code2, ShieldCheck, X } from 'lucide-react';
import { PROJECTS } from '../data/content';
import ProjectFlow from './ProjectFlow';
import certificate from '../assets/Internship_Certificate.png';

const selected = PROJECTS.filter(p => p.featured).sort((a, b) => a.featured - b.featured);
const archive = PROJECTS.filter(p => !p.featured);

function ProjectVisual({ id }) {
  if (id === 'nodes') {
    return (
      <svg viewBox="0 0 480 240" aria-hidden="true">
        {[0, 1, 2, 3, 4].map(i => (
          <g key={i} transform={`rotate(${i * 72} 240 120)`}>
            <path d="M240 120V28" stroke="currentColor" strokeDasharray="4 5" />
            <circle cx="240" cy="28" r="14" fill="#112d29" stroke="currentColor" />
            <circle cx="240" cy="28" r="4" fill="currentColor" />
          </g>
        ))}
        <circle cx="240" cy="120" r="53" stroke="currentColor" opacity=".3" fill="none" />
        <circle cx="240" cy="120" r="32" fill="#08231c" stroke="currentColor" />
        <path d="m240 103 17 9-17 9-17-9z M223 120l17 9 17-9 M223 128l17 9 17-9"
          stroke="currentColor" strokeWidth="2.5" fill="none" />
      </svg>
    );
  }
  if (id === 'shield') return <ShieldCheck size={104} strokeWidth={1.2} />;
  return <img src={`/projects/${id}.webp`} alt="" loading="lazy" />;
}

function ProjectCard({ project, onPreview }) {
  const { title, id, links, summary, stack, status, impact, resultIndex } = project;
  return (
    <article className="case" aria-labelledby={id}>
      <div className="case__intro">
        <p className="case__type">{project.category} <span> / </span> {status}</p>
        <h3 id={id}>{title}</h3>
      </div>
      <ProjectFlow project={project}>
        <ProjectVisual id={id} />
      </ProjectFlow>
      <div className="case__body">
        <p>{summary}</p>
        <p className="case__result">{impact[resultIndex]}</p>
        <p className="case__stack">{stack}</p>
        <div className="case__links">
          {links.live && (
            <a href={links.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16} /></a>
          )}
          <a href={links.github} target="_blank" rel="noreferrer"><Code2 size={17} /> Source code</a>
          {links.certificate && <button onClick={onPreview}>Certificate <ArrowUpRight size={16} /></button>}
        </div>
      </div>
      <details className="case__details">
        <summary>Case study <ChevronDown size={18} /></summary>
        <div className="case__notes">
          <div>
            <h4>Why I built it</h4>
            <p>{project.whyBuilt}</p>
            <h4>Architecture</h4>
            <p>{project.architecture}</p>
            <h4>Engineering challenges</h4>
            <ul>{project.challenges.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h4>Decisions and trade-offs</h4>
            {project.decisions.map(({ choice, reason }) => (
              <p key={choice}><strong>{choice}</strong> {reason}</p>
            ))}
            <h4>Results</h4>
            <ul>{impact.map(item => <li key={item}>{item}</li>)}</ul>
            <h4>What I learned</h4>
            <p>{project.lessons}</p>
          </div>
        </div>
      </details>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const dialog = useRef(null);

  function card(project) {
    return <ProjectCard key={project.id} project={project} onPreview={() => dialog.current.showModal()} />;
  }

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="projects__title">Featured projects<span>.</span></h2>
        {selected.map(card)}
        <button className="btn btn--outline-light projects__toggle"
          aria-expanded={showAll} aria-controls="more-projects" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show fewer projects' : 'View all projects'} <ChevronDown size={18} />
        </button>
        <div id="more-projects" hidden={!showAll}>
          {showAll && archive.map(card)}
        </div>
        <dialog className="certificate" aria-label="Internship certificate" ref={dialog}
          onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
          <button aria-label="Close certificate" onClick={() => dialog.current.close()}><X /></button>
          <img src={certificate} loading="lazy" alt="Euphoria GenX internship certificate" />
        </dialog>
      </div>
    </section>
  );
}
