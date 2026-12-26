import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BarChart3, Code2, Compass, FileText, GraduationCap,
  Users, FlaskConical, MessageCircle, Plus, Quote,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import ResearchMotion from '../components/ResearchMotion';
import ServicePicker from '../components/ServicePicker';
import SiteFooter from '../components/SiteFooter';
import { whatsappLink } from '../config/contact';
import { buildPath } from '../config/site';
import useTypewriter from '../hooks/useTypewriter';

const services = [
  {
    name: 'Research design',
    theme: 'design',
    icon: Compass,
    description: 'Turn a broad idea into a focused question and a study you can realistically carry out.',
    topics: ['Research questions', 'Methodology', 'Study planning'],
  },
  {
    name: 'Data analysis',
    theme: 'analysis',
    icon: BarChart3,
    description: 'Choose an analysis that fits your question, make sense of the results and communicate what the evidence shows.',
    topics: ['Statistical analysis', 'Interpretation', 'Visualisation'],
  },
  {
    name: 'Academic editing',
    theme: 'editing',
    icon: FileText,
    description: 'Strengthen your argument, tighten your prose and prepare your own draft for review or submission.',
    topics: ['Structure and flow', 'Language editing', 'Submission review'],
  },
];

const inquiryOptions = [
  { value: '', title: 'I’m still figuring it out', summary: 'Tell us where you are in your project.', icon: MessageCircle },
  ...services.map(({ name, icon, topics }) => ({ value: name, title: name, summary: topics.join(' · '), icon })),
];

const audiences = [
  { label: 'Postgraduate students', icon: GraduationCap },
  { label: 'Independent researchers', icon: FlaskConical },
  { label: 'Research teams', icon: Users },
];

const steps = [
  {
    label: 'Discover',
    title: 'Tell us where you are',
    description: 'Share your question, your current stage and any deadlines or requirements you’re working with.',
  },
  {
    label: 'Plan',
    title: 'Agree on the scope',
    description: 'We discuss where support would help most and agree on what you’ll receive before work begins.',
  },
  {
    label: 'Collaborate',
    title: 'Work through it together',
    description: 'We explain our feedback and analytical choices so you can use them in the rest of your project.',
  },
];

const feedback = [
  {
    quote: 'I also think your thesis could be a good basis for one or more conference papers.',
    source: 'Supervisor feedback',
    context: 'Thesis and conference paper opportunity',
  },
  {
    quote: 'The theoretical framework was clearly explained, and the methodology was well designed, with appropriate consideration of the limitations of the available data.',
    source: 'Assessor feedback',
    context: 'Research presentation',
  },
];

const guides = [
  {
    subject: 'Research design',
    title: 'How to frame a research question',
    summary: 'Give your study a focus you can investigate with the evidence available.',
    advice: 'Start with a problem, then specify the population, setting and outcome you want to understand. Check whether the data and time you have can answer that question. If the scope is too broad, narrow one element and test the wording again.',
  },
  {
    subject: 'Computer science',
    title: 'Will it work on unseen data?',
    summary: 'Use a held-out test set to evaluate how well your model generalises.',
    advice: 'Decide on your evaluation metric and reserve a test set before training. Use training and validation data to compare models and tune settings. Once you’ve chosen a final model, report its performance on the held-out set.',
  },
  {
    subject: 'Academic editing',
    title: 'From draft to submission',
    summary: 'Review the argument, the evidence and the submission requirements in that order.',
    advice: 'Read each section for the point it makes and check that the evidence supports it. Then revise paragraph transitions and sentence clarity. Finish by checking citations, figures, word limits and formatting against your submission guidelines.',
  },
];

const headlineLines = ['Research', 'with clarity.'];
const firstLineLength = headlineLines[0].length;
const headlineLength = firstLineLength + headlineLines[1].length;

function HeadlineLine({ text, cursor = false }) {
  const hasPeriod = text.endsWith('.');
  return (
    <span className="hero-type-line">
      {hasPeriod ? <>{text.slice(0, -1)}<span className="hero-type-period">.</span></> : text}
      {cursor && <span aria-hidden="true" className="hero-type-cursor" />}
    </span>
  );
}

function HeroHeading() {
  const typed = useTypewriter(headlineLength);

  return (
    <h1 id="home-title" aria-label={headlineLines.join(' ')}>
      <span className="hero-title-sizer" aria-hidden="true">
        {headlineLines.map((text) => <HeadlineLine text={text} key={text} />)}
      </span>
      <span className="hero-title-typing" aria-hidden="true">
        <HeadlineLine text={headlineLines[0].slice(0, typed)} cursor={typed <= firstLineLength} />
        <HeadlineLine text={headlineLines[1].slice(0, Math.max(0, typed - firstLineLength))} cursor={typed > firstLineLength && typed < headlineLength} />
      </span>
    </h1>
  );
}

function AudienceStrip() {
  const railRef = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia('(max-width: 740px) and (prefers-reduced-motion: no-preference)');
    if (!motion.matches || !window.IntersectionObserver) return;

    const rail = railRef.current;
    let frame = 0;
    let start;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (rail.scrollWidth <= rail.clientWidth) return;
      rail.dataset.panning = '';
      frame = window.requestAnimationFrame(pan);
    }, { threshold: .65 });

    function stop() {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      delete rail.dataset.panning;
    }

    function pan(now) {
      start ??= now;
      const progress = Math.min((now - start) / 4300, 1);
      const distance = rail.scrollWidth - rail.clientWidth;
      rail.scrollLeft = distance * Math.sin(progress * Math.PI) ** 2;
      if (progress < 1) frame = window.requestAnimationFrame(pan);
      else stop();
    }

    observer.observe(rail);
    rail.addEventListener('pointerdown', stop, { passive: true });
    rail.addEventListener('wheel', stop, { passive: true });
    rail.addEventListener('focus', stop);
    motion.addEventListener('change', stop);
    return () => {
      stop();
      rail.removeEventListener('pointerdown', stop);
      rail.removeEventListener('wheel', stop);
      rail.removeEventListener('focus', stop);
      motion.removeEventListener('change', stop);
    };
  }, []);

  return (
    <section className="site-shell audience" aria-labelledby="audience-label">
      <h2 className="eyebrow audience-label" id="audience-label">Who we work with</h2>
      <div className="audience-rail" ref={railRef} tabIndex={0}>
        <ul>
          {audiences.map(({ label, icon: Icon }) => (
            <li key={label}><Icon size={19} strokeWidth={1.75} aria-hidden="true" />{label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Hero() {
  function trackPointer(event) {
    if (event.pointerType !== 'mouse') return;
    const { currentTarget: frame } = event;
    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty('--hero-x', ((event.clientX - bounds.left) / bounds.width - .5).toFixed(3));
    frame.style.setProperty('--hero-y', ((event.clientY - bounds.top) / bounds.height - .5).toFixed(3));
  }

  function resetPointer(event) {
    event.currentTarget.style.removeProperty('--hero-x');
    event.currentTarget.style.removeProperty('--hero-y');
  }

  return (
    <>
      <section className="site-shell hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span aria-hidden="true" /> Independent research support</span>
          <HeroHeading />
          <p>Research design, data analysis and academic editing for students, researchers and teams.</p>
          <div className="hero-actions">
            <Link className="button button--primary" to="/writers">Browse our writers <ArrowUpRight size={19} /></Link>
            <a className="button button--outline" href="#contact">Discuss your project <ArrowRight size={17} /></a>
          </div>
        </div>
        <div className="hero-visual" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
          <div className="hero-photo">
            <img
              src="/research/researcher-portrait.webp"
              alt="Researcher at a laptop against a cobalt backdrop"
              width="1280"
              height="960"
              fetchPriority="high"
            />
            <div className="hero-scan" aria-hidden="true" />
          </div>
          <div className="hero-orbits" aria-hidden="true">
            <span className="hero-orbit" />
            <span className="hero-orbit" />
            <span className="hero-orbit" />
          </div>
          <div className="hero-signal" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-chart" aria-hidden="true">
            <span /><span /><span /><span /><span /><span />
          </div>
        </div>
      </section>
      <AudienceStrip />
    </>
  );
}

function Approach() {
  const [activeStep, setActiveStep] = useState(0);
  const step = steps[activeStep];

  function moveStep(event) {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (direction === undefined) return;

    const buttons = Array.from(event.currentTarget.children);
    const current = buttons.indexOf(event.target);
    if (current < 0) return;

    event.preventDefault();
    const next = (current + direction + buttons.length) % buttons.length;
    setActiveStep(next);
    buttons[next].focus();
  }

  return (
    <section className="section-space approach-section" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="site-shell approach-layout">
        <div className="approach-intro" data-reveal>
          <span className="eyebrow">How we work</span>
          <h2 id="approach-title">A clear plan.<br />A collaborative process.</h2>
          <p>You stay in charge of your research. We help you make decisions you can explain and stand behind.</p>
          <a className="text-link" href="#contact">Start a conversation <ArrowRight size={17} /></a>
        </div>

        <div className="approach-motion" data-reveal>
          <div className="approach-steps" role="group" aria-label="Research process steps" onKeyDown={moveStep}>
            {steps.map(({ label }, index) => (
              <button
                type="button"
                key={label}
                aria-pressed={activeStep === index}
                aria-controls="approach-step-panel"
                onClick={() => setActiveStep(index)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="research-motion-stage">
            <ResearchMotion scene={activeStep} duration={4.5} />
          </div>
          <div className="approach-caption" id="approach-step-panel" aria-live="polite">
            <div key={step.label}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectContact({ service, setService }) {
  const [details, setDetails] = useState('');

  function openConsultation(event) {
    event.preventDefault();
    const message = [
      'Hello, I’d like to discuss a project with The Scribe Research.',
      service && `I’m looking for support with ${service.toLowerCase()}.`,
      details.trim(),
    ].filter(Boolean).join('\n\n');

    window.location.assign(whatsappLink(message));
  }

  return (
    <section className="site-shell contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-panel" data-reveal>
        <div className="brand-rings" aria-hidden="true" />
        <div className="contact-copy">
          <span className="eyebrow">Get in touch</span>
          <h2 id="contact-title">Let’s talk about<br />your research.</h2>
          <p>Share your project and the kind of support you need. We’ll continue the conversation on WhatsApp.</p>
        </div>
        <form className="contact-form" onSubmit={openConsultation}>
          <div className="contact-field">
            <label id="project-service-label" htmlFor="project-service">What do you need help with?</label>
            <ServicePicker id="project-service" options={inquiryOptions} value={service} onChange={setService} />
          </div>
          <div className="contact-field">
            <label htmlFor="project-brief">About your project <span>(optional)</span></label>
            <textarea
              id="project-brief"
              rows="3"
              maxLength={800}
              placeholder="Your topic, research stage or deadline"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
          </div>
          <button className="button button--primary contact-submit" type="submit">
            <MessageCircle size={18} aria-hidden="true" /> Continue to WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [service, setService] = useState('');
  const main = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = [...main.current.querySelectorAll('[data-reveal]')]
      .filter((element) => element.getBoundingClientRect().bottom > 0);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.reveal = 'shown';
        observer.unobserve(entry.target);
      }
    });

    for (const element of elements) {
      element.dataset.reveal = 'pending';
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) element.dataset.reveal = '';
    };
  }, []);

  return (
    <>
      <Navigation />
      <main id="main-content" className="home-page" tabIndex={-1} ref={main}>
        <Hero />
        <section className="section-space services-section" id="services" aria-labelledby="services-title" tabIndex={-1}>
          <div className="site-shell">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Our services</span>
              <h2 id="services-title">From question to submission.</h2>
              <p>Get specialist support at the stage where you need it.</p>
            </div>
            <div className="three-grid service-grid">
              {services.map(({ icon: Icon, name, theme, description, topics }) => (
                <article className={`service-card service-card--${theme}`} key={name} data-reveal>
                  <div className="service-visual" aria-hidden="true">
                    <span className="service-visual-tracer" />
                    <div className="service-icon"><Icon size={25} strokeWidth={1.65} /></div>
                  </div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <ul>
                    {topics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                  <a className="text-link" href="#contact" onClick={() => setService(name)} aria-label={`Discuss ${name.toLowerCase()}`}>
                    Discuss this service <span className="service-arrow"><ArrowUpRight size={17} /></span>
                  </a>
                </article>
              ))}
            </div>
            <aside className="student-home-link" aria-labelledby="student-home-title">
              <div>
                <Code2 size={24} aria-hidden="true" />
                <div>
                  <h3 id="student-home-title">Software development for students</h3>
                  <p>Web apps, mobile apps and prototypes for final-year projects, postgraduate research and coursework.</p>
                </div>
              </div>
              <Link to={buildPath} className="text-link">Explore student services <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </aside>
          </div>
        </section>

        <Approach />

        <section className="site-shell section-space feedback-section" aria-labelledby="feedback-title">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Selected feedback</span>
            <h2 id="feedback-title">What reviewers said.</h2>
          </div>
          <div className="feedback-grid">
            {feedback.map(({ quote, source, context }) => (
              <figure className="feedback-card" key={source} data-reveal>
                <span className="quote-icon" aria-hidden="true"><Quote size={22} /></span>
                <blockquote>“{quote}”</blockquote>
                <figcaption><strong>{source}</strong><span>{context}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section-space resource-section" id="resources" aria-labelledby="resource-title" tabIndex={-1}>
          <div className="site-shell resource-layout">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Resources</span>
              <h2 id="resource-title">Research notes.</h2>
              <p>Short guides for making better decisions as your research takes shape.</p>
            </div>
            <div className="resource-list">
              {guides.map(({ subject, title, summary, advice }) => (
                <details className="resource-guide" key={title} data-reveal>
                  <summary>
                    <span>
                      <span className="eyebrow">{subject}</span>
                      <span className="guide-title">{title}</span>
                      <span className="guide-summary">{summary}</span>
                    </span>
                    <span className="resource-toggle" aria-hidden="true"><Plus size={20} /></span>
                  </summary>
                  <p className="guide-advice">{advice}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="site-shell section-space about-preview" aria-labelledby="about-preview-title" data-reveal>
          <img src="/research/research-desk.webp" alt="Research notes and printed charts on a desk" width="1160" height="870" loading="lazy" />
          <div>
            <span className="eyebrow">About us</span>
            <h2 id="about-preview-title">Meet The Scribe Research.</h2>
            <p>We’re an independent research support practice. We help people ask better questions, make careful use of evidence and communicate their work clearly.</p>
            <Link className="button button--outline" to="/about">More about us <ArrowUpRight size={18} /></Link>
          </div>
        </section>

        <ProjectContact service={service} setService={setService} />
      </main>
      <SiteFooter />
    </>
  );
}
