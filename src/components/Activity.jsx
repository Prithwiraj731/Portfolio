import { useEffect, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Terminal } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { HERO, PROJECTS } from '../data/content';

const username = 'Prithwiraj731';
const describe = day => day.count + ' contributions on ' + day.date;

function Heatmap() {
  const [days, setDays] = useState(null);
  const [detail, setDetail] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    fetch('https://github-contributions-api.jogruber.de/v4/' + username + '?y=last', {
      signal: controller.signal,
    }).then(response => response.json()).then(({ contributions }) => {
      setDays(contributions.slice(-182));
    }).catch(() => setDays([])).finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <article className="tile github">
      <a className="tile-label" href={'https://github.com/' + username} target="_blank" rel="noreferrer">
        <SiGithub size={19} /> GitHub <ArrowUpRight />
      </a>
      {days?.length ? <>
        <h3>{days.reduce((sum, d) => sum + d.count, 0)} contributions</h3>
        <div className="heatmap" onPointerLeave={() => setDetail('')}>
          {days.map(day => <span key={day.date} data-level={day.level} title={describe(day)}
            onPointerEnter={() => setDetail(describe(day))} />)}
        </div>
        <p>{detail || 'Last 26 weeks'}</p>
      </> : <p>{days ? 'Activity unavailable. Visit my GitHub profile above.' : 'Loading activity…'}</p>}
    </article>
  );
}

const commands = {
  whoami: HERO.label + '. ' + HERO.subtitle,
  skills: 'React, Node.js, Python and more. Try the icons in My stack.',
  projects: PROJECTS.filter(p => p.featured).map(p => p.title).join(' · '),
  resume: <a href="/MY_RESUME.pdf" target="_blank" rel="noreferrer">Open my résumé ↗</a>,
  help: 'Try whoami, skills, projects, resume or clear.',
  clear: '',
};

function MiniTerminal() {
  const [command, run] = useState('whoami');
  return (
    <article className="tile console">
      <h3 className="tile-label"><Terminal /> Terminal <i /></h3>
      <div className="output" aria-live="polite">
        {command !== 'clear' && <div><b>~ $</b> {command}</div>}
        {Object.hasOwn(commands, command) ? commands[command] : 'Unknown command. Type help.'}
      </div>
      <div className="shortcuts">
        {Object.keys(commands).slice(0, 4).map(key =>
          <button key={key} onClick={() => run(key)}>{key}</button>)}
      </div>
      <form onSubmit={e => {
        e.preventDefault();
        run(e.currentTarget.elements.query.value.trim().toLowerCase() || 'help');
        e.currentTarget.reset();
      }}>
        <b>~ $</b>
        <input name="query" aria-label="Terminal command" placeholder="Type help" maxLength={32} autoComplete="off" spellCheck="false" />
        <button aria-label="Run command"><CornerDownLeft size={17} /></button>
      </form>
    </article>
  );
}

export default function Activity() {
  return <><Heatmap /><MiniTerminal /></>;
}
