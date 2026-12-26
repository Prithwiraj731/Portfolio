import { useState } from 'react';
import { X, Workflow, ArrowRight, ArrowLeft } from 'lucide-react';
import './ProjectFlow.css';
import ProjectDemo from './ProjectDemo';

const journeys = {
  lunaria: [
    'A shopper chooses a garment and supplies a photo for a virtual fitting.',
    'The server checks the upload and sends the images to the try-on service.',
    'The generated preview returns to the shopper before they commit to a purchase.'
  ],
  nodes: [
    'Each partner trains on its own demand history. The sales records stay local.',
    'The coordinator combines updates from the participating models.',
    'The shared model returns to each partner for the next training round.'
  ],
  academy: [
    'A student submits their answers after completing a course quiz.',
    'The server grades the submission without exposing the answer key in the browser.',
    'The result is stored with the student’s progress for their next session.'
  ],
  notes: [
    'A student browses a subject folder or searches for a lecture.',
    'The server looks up the matching resources and checks access.',
    'The selected document opens in the browser for reading.'
  ],
  money: [
    'A learner selects a course module in the dashboard.',
    'The API checks the session and requests the course data.',
    'The database returns the module details for the lesson view.'
  ],
  shield: [
    'The tool collects operating system events for review.',
    'The analysis layer flags unusual activity.',
    'The reviewer can inspect the flagged events and decide what to investigate.'
  ]
};

export default function ProjectFlow({ project, children }) {
  const [step, setStep] = useState(null);
  const { id, title, architecture } = project;
  const stages = architecture.split(' → ');
  const open = step !== null;
  return (
    <div className={`case__art case__art--${id}`}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setStep(null);
          event.currentTarget.querySelector('button').focus();
        }
      }}>
      <div className="flow__cover" aria-hidden="true">{children}</div>
      <button type="button" className="flow__toggle" aria-expanded={open}
        aria-label={`${open ? 'Close' : 'Explore'} system flow for ${title}`}
        onClick={() => setStep(open ? null : 0)}>
        {open ? <X size={16} /> : <><Workflow size={16} /> System flow</>}
      </button>
      {!open && <ProjectDemo project={project} />}
      {open && (
        <div className="flow">
          <div className="flow__rail">
            {stages.map((name, i) => (
              <button type="button" key={name} aria-label={name}
                aria-pressed={i === step} onClick={() => setStep(i)}>0{i + 1}</button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className="flow__text" key={step}>
              <strong>{stages[step]}</strong>
              <p>{journeys[id][step]}</p>
            </div>
          </div>
          <div className="flow__controls">
            <button type="button" disabled={!step} onClick={() => setStep(step - 1)}>
              <ArrowLeft size={15} /> Back
            </button>
            <button type="button" onClick={() => setStep((step + 1) % stages.length)}>
              {step === stages.length - 1 ? 'Restart' : 'Next'} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
