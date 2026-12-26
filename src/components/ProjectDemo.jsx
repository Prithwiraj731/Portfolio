import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeftRight, ArrowRight, Check, FileText, Folder, Layers, Play, Search, X } from 'lucide-react';
import './ProjectDemo.css';

function FittingRoom() {
  const [split, setSplit] = useState(50);
  return (
    <div className="fitting">
      <div className="fitting__image" style={{ '--split': split + '%' }}>
        <div className="fitting__before" />
        <span><ArrowLeftRight size={18} /></span>
        <input type="range" aria-label="Compare outfits" aria-valuetext={split + '% T-shirt, ' + (100 - split) + '% jacket'}
          value={split} onChange={e => setSplit(Number(e.target.value))} />
      </div>
      <div className="fit-options">
        <h3>Virtual fitting room</h3>
        <p>Drag the divider to see how a forest green jacket layers over a cotton tee.</p>
        {[['Cotton tee', 100], ['Compare', 50], ['Corduroy jacket', 0]].map(([label, value]) =>
          <button key={label} aria-pressed={split === value} onClick={() => setSplit(value)}>{label}</button>)}
        <small>Illustrative AI-generated images. This preview uses a fixed sample pair.</small>
      </div>
    </div>
  );
}

const partners = [
  ['A', 50, 14, 120], ['B', 85, 41, 95], ['C', 72, 84, 130],
  ['D', 28, 84, 110], ['E', 15, 41, 145],
];
const stages = [
  'Select a partner to inspect its local update.',
  'Each partner trains locally. Sales records stay with the partner.',
  'The coordinator averages five model updates.',
  'The coordinator sends the shared model back to all five partners.',
  'Round complete. All five partners now have the same model.',
];

function TrainingRound() {
  const [phase, setPhase] = useState(0);
  const [selected, setSelected] = useState(0);
  const [round, setRound] = useState(0);
  const running = phase > 0 && phase < 4;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setPhase(p => p + 1), 1800);
    return () => clearTimeout(timer);
  }, [phase, running]);

  // A one-parameter example with equal client weights and a 50% learning rate.
  const mean = partners.reduce((sum, p) => sum + p[3], 0) / partners.length;
  const start = mean + (80 - mean) * .5 ** round;
  const delta = (partners[selected][3] - start) / 2;
  const updated = (start + mean) / 2;
  const format = n => n.toFixed(2);

  return (
    <div className="training">
      <div className="training-map">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {[14, 25, 36].map(r => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#ffffff12" strokeWidth=".25" />)}
          {partners.map(([id,x,y], i) => (
            <g key={id} style={{ '--dx': x-50 + 'px', '--dy': y-50 + 'px' }}>
              <path d={['M',x,y,'L50 50'].join(' ')} stroke={selected===i ? '#00ff84' : '#568477'} strokeDasharray="1 1" strokeWidth=".45" />
              {(phase === 2 || phase === 3) && <circle key={phase} className={phase===2 ? 'upload' : 'download'} cx="50" cy="50" r="1.5" fill="#a6ffcf" />}
            </g>
          ))}
        </svg>
        <div className="coordinator"><Layers size={23} />{format(phase >= 3 ? updated : start)}</div>
        {partners.map(([name,x,y], i) => (
          <button key={name} style={{ left: x+'%', top: y+'%' }} aria-label={'Partner ' + name}
            aria-pressed={selected === i} onClick={() => setSelected(i)}>{name}</button>
        ))}
      </div>
      <div className="training-data">
        <small>Simulation · Round {round + 1}</small>
        <h3>Shared forecast</h3>
        <p aria-live="polite">{stages[phase]}</p>
        <dl>
          <dt>Partner {partners[selected][0]} demand</dt><dd>{partners[selected][3]} units</dd>
          <dt>Starting forecast</dt><dd>{format(start)}</dd>
          <dt>Local update</dt><dd>{delta > 0 && '+'}{format(delta)}</dd>
          <dt>New forecast</dt><dd>{phase >= 3 ? format(updated) : '—'}</dd>
        </dl>
        <button className="demo-action" disabled={running} onClick={() => {
          if (phase === 4) setRound(r => r + 1);
          setPhase(1);
        }}>{running ? 'Training…' : phase === 4 ? 'Run next round' : 'Run training round'} <Play size={14} /></button>
        <small>Sample data. Each partner moves halfway toward local demand. All updates carry equal weight.</small>
      </div>
    </div>
  );
}

const questions = [
  ['Which HTML element links to another page?', ['<a>', '<span>', '<section>'], 0, 'An anchor uses the href attribute to point to a destination.'],
  ['Which CSS unit is relative to the root font size?', ['px', 'vw', 'rem'], 2, 'One rem equals the computed font size of the root element.'],
  ['Which JavaScript method creates an array of matching items?', ['map()', 'filter()', 'join()'], 1, 'filter() keeps the items that pass a test.'],
];

function Quiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [prompt, choices, key, explanation] = questions[index];
  const answer = answers[index];
  const score = answers.filter((a,i) => a === questions[i][2]).length;
  const done = answers.length === questions.length;
  return (
    <div className="quiz">
      <small>Web fundamentals · Sample quiz</small>
      <div className="quiz-progress">{questions.map(([q,,correct],i) =>
        <i key={q} className={answers[i] === undefined ? '' : answers[i] === correct ? 'right' : 'wrong'} />)}</div>
      <h3>{index + 1}. {prompt}</h3>
      {choices.map((choice,i) => <button key={choice} disabled={answer !== undefined}
        className={answer === undefined ? '' : i === key ? 'right' : answer === i ? 'wrong' : ''}
        onClick={() => setAnswers([...answers,i])}>
        <span>{'ABC'[i]}</span>{choice}
        {answer !== undefined && (i === key ? <Check size={18} /> : i === answer && <X size={18} />)}
      </button>)}
      <p aria-live="polite">{answer !== undefined && (answer === key ? 'Correct. ' : 'Not quite. ') + explanation}</p>
      <div><strong>{done ? 'Final score' : 'Score'} · {score}/{questions.length}</strong>
        <button className="demo-action" disabled={answer === undefined} onClick={() => {
          if (done) { setAnswers([]); setIndex(0); }
          else setIndex(index+1);
        }}>{done ? 'Try again' : 'Next question'} <ArrowRight size={16} /></button>
      </div>
    </div>
  );
}

const library = [
  ['Databases', 'Primary keys', 'Lecture notes', 'A primary key uniquely identifies each row. A student ID works even when two students share a name.'],
  ['Databases', 'Joining tables', 'Lab manual', 'Link a table of students to a table of enrollments using student ID. Compare the rows returned by an inner join and a left join.'],
  ['Networks', 'DNS lookup', 'Lecture notes', 'A DNS resolver finds the address associated with a domain. Cached answers can save a trip to the authoritative server.'],
  ['Networks', 'TCP and UDP', 'Practice exam', 'Compare how TCP and UDP handle delivery and ordering. Which would you choose for a file transfer, and why?'],
];

function StudyLibrary() {
  const [query, setQuery] = useState('');
  const [folder, setFolder] = useState('All');
  const [file, setFile] = useState(null);
  const results = library.filter(row => (folder === 'All' || row[0] === folder)
    && row.join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <div className="study">
      <small>Sample study library</small>
      <label><Search size={18} /><input type="search" placeholder="Search notes and manuals" aria-label="Search notes"
        value={query} onChange={e => { setQuery(e.target.value); setFile(null); }} /></label>
      <div className="subjects">{['All', 'Databases', 'Networks'].map(name =>
        <button key={name} aria-pressed={name === folder} onClick={() => { setFolder(name); setFile(null); }}>
          <Folder size={16} />{name}</button>)}</div>
      <div className="study-files">
        <div>{results.map(row => <button key={row[1]} aria-pressed={row === file} onClick={() => setFile(row)}>
          <FileText size={18} />{row[1]}</button>)}
          {!results.length && <p>No matches. Try another subject or search.</p>}</div>
        <section aria-live="polite">{file ? <><small>{file[2]}</small><h3>{file[1]}</h3><p>{file[3]}</p></> :
          <p>Choose a document to read a sample here.</p>}</section>
      </div>
    </div>
  );
}

const demos = {
  lunaria: ['Compare outfits', FittingRoom],
  nodes: ['Simulate training', TrainingRound],
  academy: ['Take a quiz', Quiz],
  notes: ['Browse notes', StudyLibrary],
};

function Preview({ title, Demo, onClose }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  return createPortal(
    <dialog className="project-demo" aria-label={title + ' interactive preview'} ref={dialog}
      onCancel={onClose} onClick={e => { if (e.target === dialog.current) onClose(); }}>
      <div>
        <div className="demo-header"><strong>{title}</strong>
          <button aria-label="Close demo" onClick={onClose}><X size={20} /></button>
        </div>
        <Demo />
      </div>
    </dialog>, document.body
  );
}

export default function ProjectDemo({ project }) {
  const [open, setOpen] = useState(false);
  const demo = demos[project.id];
  if (!demo) return null;
  const [label, Demo] = demo;
  return <>
    <button className="demo-launch" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <Play size={14} fill="currentColor" />{label}
    </button>
    {open && <Preview title={project.title} Demo={Demo} onClose={() => setOpen(false)} />}
  </>;
}
