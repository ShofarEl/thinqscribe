import { ArrowRight, Bookmark, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Georgetown Traffic AI Management System',
    category: 'Master’s thesis · Traffic simulation',
    theme: 'traffic',
    summary: 'A research platform for testing how machine learning and adaptive traffic signals could reduce congestion in Georgetown, Guyana.',
    detail: 'A dashboard lets researchers compare traffic demand and signal strategies across simulated scenarios. In the reported simulations, average vehicle delay fell from 42.7 to 27.5 seconds.',
    stack: ['React', 'FastAPI', 'PyTorch', 'SUMO'],
    method: { title: 'Baseline comparison', tip: 'Measure the current system first, then compare your prototype against it with the same inputs.' },
  },
  {
    title: 'AI-Assisted Data Science Problem Framing Study',
    category: 'Education research · Experiment platform',
    theme: 'data',
    summary: 'A mobile-first study platform that compares when students receive AI suggestions and whether they’re asked to reflect on them.',
    detail: 'The platform assigns participants to counterbalanced conditions, guides them through timed dataset tasks and exports responses and interaction logs for analysis.',
    stack: ['React', 'Node.js', 'MongoDB', 'OpenAI'],
    method: { title: 'Timed user testing', tip: 'Give users the same task and time limit so you can compare how each version performs.' },
  },
  {
    title: 'Beyond Refinement',
    category: 'Thesis research · AI feedback',
    theme: 'wifi',
    summary: 'A research application that compares two AI feedback styles as students frame a data science problem about Wi-Fi infrastructure.',
    detail: 'Editor mode helps refine an idea, while Challenger mode suggests alternative framings and questions assumptions. The app tracks how ideas develop under each mode.',
    stack: ['React', 'Zustand', 'MongoDB', 'OpenAI'],
    method: { title: 'Test two approaches', tip: 'Give two versions of a feature the same starting problem and compare what each helps the user do.' },
  },
];


export default function BuildPortfolio({ reference, onReferenceChange, resume }) {
  return (
    <section className="build-portfolio" id="build-portfolio" aria-labelledby="build-portfolio-title" tabIndex={-1}>
      <div className="site-shell">
        <p className="build-kicker">Student portfolio</p>
        <h2 id="build-portfolio-title">Selected projects</h2>
        <div className="build-studies">
          {projects.map(({ title, category, theme, summary, detail, stack, method }) => (
            <article key={title}>
              <img src={`/research/build-${theme}.webp`} alt="" width="1200" height="800" loading="lazy" />
              <p className="build-category">{category}</p>
              <h3>{title}</h3>
              <p>{summary}</p>
              <details>
                <summary>Case study <Plus size={17} aria-hidden="true" /></summary>
                <p>{detail}</p>
                <p className="build-stack">{stack.join(' · ')}</p>
                <h4>{method.title}</h4>
                <p>{method.tip}</p>
                <button className="build-link" type="button" aria-pressed={reference === method} onClick={() => onReferenceChange(method)}>
                  {reference === method ? <><Check size={16} /> Remove saved method</> : <><Bookmark size={16} /> {reference ? 'Replace saved method' : 'Save method to brief'}</>}
                </button>
                {reference === method && <Link className="build-link" to={resume}>Continue planning <ArrowRight size={16} /></Link>}
              </details>
            </article>
          ))}
        </div>
        <p className="build-rights">To respect copyright, we share live demos and research materials only with permission.</p>
      </div>
    </section>
  );
}
