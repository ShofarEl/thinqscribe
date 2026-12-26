import { ArrowRight, Check, ClipboardCheck, Code2, Lightbulb } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const stages = [
  { title: 'I have an idea', icon: Lightbulb, next: 'Write down who will use it and the one problem it should solve.' },
  { title: 'I have a brief', icon: ClipboardCheck, next: 'Identify what your supervisor or marking rubric requires for the first demo.' },
  { title: 'I’ve started building', icon: Code2, next: 'List what already works and the first issue or missing feature you want to tackle.' },
];

const handoverItems = [
  { title: 'Source code', description: 'The files you need to review and extend the project.' },
  { title: 'Setup guide', description: 'Instructions for running it on another machine.' },
  { title: 'Demo walkthrough', description: 'A run-through of the features and decisions you’ll explain at your defence.' },
];

export default function BuildPlanner({ service, stage, onStageChange, reference, handover, onToggleHandover }) {
  const firstStage = useRef(null);

  return (
    <section className="site-shell section-space build-lab build-section" id="build-lab" aria-labelledby="build-lab-title" tabIndex={-1}>
      <div className="student-section-heading">
        <h2 id="build-lab-title">Plan your first milestone</h2>
        <p>Choose where you’re starting from, then decide what you’ll need for the demo.</p>
      </div>

      <div className="build-lab-panel">
        <fieldset className="build-stage">
          <legend>Where are you starting from?</legend>
          <div className="build-lab-options">
            {stages.map((option, index) => (
              <label className="build-lab-option" key={option.title}>
                <input ref={index === 0 ? firstStage : undefined} type="radio" name="build-stage" checked={stage?.title === option.title} onChange={() => onStageChange(option)} />
                <option.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                <span>{option.title}</span>
                <span className="build-lab-option-mark" aria-hidden="true" />
              </label>
            ))}
          </div>
          {stage && <button className="build-clear-stage" type="button" onClick={() => { onStageChange(null); firstStage.current?.focus(); }}>Clear starting point</button>}
        </fieldset>

        <div className="build-milestone">
          <h3><ClipboardCheck size={22} aria-hidden="true" /> Your first milestone</h3>
          {service ? (
            <p>{service.milestone}</p>
          ) : (
            <p><Link className="build-inline-link" to="#student-services">Choose what you want to build</Link> to see a suggested milestone.</p>
          )}
          {stage && <p className="build-milestone-stage"><strong>Next action</strong> {stage.next}</p>}
          {reference && <p className="build-milestone-reference"><strong>From the portfolio</strong> {reference.tip}</p>}
        </div>
      </div>

      <div className="build-handover">
        <div className="build-handover-heading">
          <h3>What should be ready for your demo?</h3>
          <p>{handover.length} of {handoverItems.length} selected</p>
        </div>
        <div className="build-handover-options" role="group" aria-label="Demo deliverables">
          {handoverItems.map(({ title, description }) => (
            <button type="button" key={title} className="build-handover-option" aria-pressed={handover.includes(title)} onClick={() => onToggleHandover(title)}>
              <span><strong>{title}</strong><small>{description}</small></span>
              <span className="build-handover-mark" aria-hidden="true">{handover.includes(title) && <Check size={15} />}</span>
            </button>
          ))}
        </div>
        <Link className="button button--primary" to="#student-brief">Review your brief <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
