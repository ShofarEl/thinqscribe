import { ArrowUpRight, BarChart3, Compass, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import SiteFooter from '../components/SiteFooter';

const principles = [
  { icon: Compass, title: 'Start with the question', copy: 'A useful method starts with a clear question and takes into account the data, time and resources you have.' },
  { icon: BarChart3, title: 'Explain the evidence', copy: 'We make analytical choices and limitations explicit so you can explain how you reached your conclusions.' },
  { icon: FileText, title: 'Keep your voice', copy: 'Our editing focuses on structure, clarity and consistency while preserving your argument and authorship.' },
];

export default function About() {
  return (
    <>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <section className="site-shell internal-hero about-hero">
          <div>
            <span className="eyebrow">About us</span>
            <h1>The Scribe<br />Research<span>.</span></h1>
            <p>Independent research support for students, researchers and teams who want to do rigorous work and communicate it clearly.</p>
            <Link className="button button--primary" to="/#contact">Discuss your project <ArrowUpRight size={18} /></Link>
          </div>
          <img src="/research/research-desk.webp" width="1160" height="870" alt="Printed data visualisations, a notebook and glasses on a research desk" />
        </section>
        <section className="about-principles section-space">
          <div className="site-shell">
            <div className="section-heading">
              <span className="eyebrow">Our approach</span>
              <h2>How we support your work.</h2>
            </div>
            <div className="three-grid">
              {principles.map(({ icon: Icon, title, copy }) => (
                <article className="service-card" key={title}>
                  <div className="service-icon"><Icon size={26} strokeWidth={1.65} /></div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
