import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const stages = [
  { title: 'I have an idea', next: 'Write down who will use it and the one problem it should solve.' },
  { title: 'I have a brief', next: 'Identify what your supervisor or marking rubric requires for the first demo.' },
  { title: 'I’ve started building', next: 'List what already works and the first issue or missing feature you want to tackle.' },
];

const handoverItems = [
  { title: 'Source code', description: 'The files you need to review and extend the project.' },
  { title: 'Setup guide', description: 'Instructions for running it on another machine.' },
  { title: 'Demo walkthrough', description: 'A run-through of the features and decisions you’ll explain at your defence.' },
];

export default function BuildPlanner({ service, stage, onStageChange, reference, handover, onToggleHandover }) {
  return (
    <>
      <h2>Plan your first demo</h2>
      <fieldset className="build-stage">
        <legend>Where are you starting from?</legend>
        {stages.map((option) => (
          <label key={option.title}>
            <input type="radio" name="stage" checked={stage === option} onChange={() => onStageChange(option)} />
            {option.title}
          </label>
        ))}
        {stage && <button type="button" className="build-link" onClick={() => onStageChange(null)}>Clear choice</button>}
      </fieldset>
      <div className="build-milestone" aria-live="polite">
        <h3>Your first milestone</h3>
        {service ? <p>{service.milestone}</p> : <Link className="build-link" to="#software">Select software for a suggested milestone <ArrowRight size={16} /></Link>}
        {stage && <p>{stage.next}</p>}
        {reference && <p><strong>{reference.title}</strong> · {reference.tip}</p>}
      </div>
      <fieldset className="build-deliverables">
        <legend>What would you like to take away?</legend>
        {handoverItems.map(({ title, description }) => (
          <label key={title}>
            <input type="checkbox" checked={handover.includes(title)} onChange={() => onToggleHandover(title)} />
            <span>{title}<small>{description}</small></span>
          </label>
        ))}
      </fieldset>
      <Link className="build-cta" to="#student-brief">Review your brief <ArrowRight size={18} aria-hidden="true" /></Link>
    </>
  );
}
