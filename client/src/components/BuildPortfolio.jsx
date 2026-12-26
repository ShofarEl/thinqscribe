import { Activity, ArrowRight, Bookmark, Check, FlaskConical, GitCompare, LockKeyhole, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Georgetown Traffic AI Management System',
    category: 'Master’s thesis · Traffic simulation',
    theme: 'traffic',
    icon: Activity,
    visual: ['Traffic simulation', 'Congestion prediction', 'Adaptive signals'],
    summary: 'A research platform for testing how machine learning and adaptive traffic signals could reduce congestion in Georgetown, Guyana.',
    detail: 'A dashboard lets researchers compare traffic demand and signal strategies across simulated scenarios. In the reported simulations, average vehicle delay fell from 42.7 to 27.5 seconds.',
    stack: ['React', 'FastAPI', 'PyTorch', 'SUMO'],
    method: { title: 'Baseline comparison', tip: 'Measure the current system first, then compare your prototype against it with the same inputs.' },
  },
  {
    title: 'AI-Assisted Data Science Problem Framing Study',
    category: 'Education research · Experiment platform',
    theme: 'experiment',
    icon: FlaskConical,
    visual: ['Timed tasks', 'AI suggestions', 'Research export'],
    summary: 'A mobile-first study platform that compares when students receive AI suggestions and whether they’re asked to reflect on them.',
    detail: 'The platform assigns participants to counterbalanced conditions, guides them through timed dataset tasks and exports responses and interaction logs for analysis.',
    stack: ['React', 'Node.js', 'MongoDB', 'OpenAI'],
    method: { title: 'Timed user testing', tip: 'Give users the same task and time limit so you can compare how each version performs.' },
  },
  {
    title: 'Beyond Polishing',
    category: 'Thesis research · AI feedback',
    theme: 'feedback',
    icon: GitCompare,
    visual: ['Editor mode', 'Challenger mode', 'Wi-Fi case study'],
    summary: 'A research application that compares two AI feedback styles as students frame a data science problem about Wi-Fi infrastructure.',
    detail: 'Editor mode helps refine an idea, while Challenger mode suggests alternative framings and questions assumptions. The app tracks how ideas develop under each mode.',
    stack: ['React', 'Zustand', 'MongoDB', 'OpenAI'],
    method: { title: 'Test two approaches', tip: 'Give two versions of a feature the same starting problem and compare what each helps the user do.' },
  },
];

export default function BuildPortfolio({ reference, onReferenceChange }) {
  return (
    <section className="section-space build-portfolio build-section" id="build-portfolio" aria-labelledby="build-portfolio-title" tabIndex={-1}>
      <div className="site-shell">
        <div className="student-section-heading">
          <h2 id="build-portfolio-title">Student project portfolio</h2>
          <p>Open a case study and save a method you could use in your own project.</p>
        </div>
        <div className="build-portfolio-grid">
          {projects.map(({ title, category, theme, icon: Icon, visual, summary, detail, stack, method }) => (
            <article className="build-case" key={title} data-saved={reference?.title === method.title}>
              <div className={`build-case-visual build-case-visual--${theme}`}>
                <span className="build-case-symbol"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
                <ul aria-label="Project features">
                  {visual.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
              <div className="build-case-content">
                <p className="build-case-category">{category}</p>
                <h3>{title}</h3>
                <p>{summary}</p>
                <details className="build-case-detail">
                  <summary>Read case study <Plus size={17} aria-hidden="true" /></summary>
                  <p>{detail}</p>
                  <ul className="build-case-stack" aria-label="Technologies used">
                    {stack.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="build-case-method"><strong>{method.title}</strong><p>{method.tip}</p></div>
                  <button className="build-case-save" type="button" aria-pressed={reference?.title === method.title} onClick={() => onReferenceChange(method)}>
                    {reference?.title === method.title ? <Check size={17} aria-hidden="true" /> : <Bookmark size={17} aria-hidden="true" />}
                    Save {method.title.toLowerCase()}
                  </button>
                </details>
              </div>
            </article>
          ))}
        </div>
        <p className="build-portfolio-note"><LockKeyhole size={17} aria-hidden="true" /> Live demos are private. Research materials and project assets are shared only with permission.</p>
        <div className="build-step-actions"><Link className="button button--primary" to="#build-lab">Plan your milestone <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
