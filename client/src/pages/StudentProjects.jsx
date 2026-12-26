import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BookOpen, Check, ClipboardList,
  Code2, Compass, Database, FileText, FlaskConical, Globe, GraduationCap, Layers,
  ListChecks, MessageCircle, Plus, Smartphone, Wrench,
} from 'lucide-react';
import BuildPlanner from '../components/BuildPlanner';
import BuildPortfolio from '../components/BuildPortfolio';
import Navigation from '../components/Navigation';
import SiteFooter from '../components/SiteFooter';
import { whatsappLink, writerPhones } from '../config/contact';
import './StudentProjects.css';
import './BuildExperience.css';

const projectTypes = [
  {
    title: 'Final-year projects',
    icon: GraduationCap,
    description: 'Build a web app, mobile app or working system you can demonstrate and explain at your defence.',
    level: 'Undergraduate',
    type: 'Final-year project / capstone',
  },
  {
    title: 'Master’s & postgraduate projects',
    icon: FlaskConical,
    description: 'Develop a research prototype, simulation or data tool that supports your dissertation or thesis.',
    level: 'Postgraduate',
    type: 'Dissertation / thesis project',
  },
  {
    title: 'Coursework & term papers',
    icon: BookOpen,
    description: 'Get help with a coding assignment, group build or the software component of a term paper.',
    type: 'Coursework / term paper',
  },
];

const services = [
  {
    title: 'Web applications', icon: Globe,
    description: 'Portals, booking platforms and management systems that run in a browser.',
    milestone: 'Build one complete browser workflow. A booking app could start with finding an available slot and confirming a booking.',
  },
  {
    title: 'Mobile applications', icon: Smartphone,
    description: 'Android and iOS app prototypes, from navigation and screens to data storage.',
    milestone: 'Prototype one core flow and test it on a phone. Connect the main screens before adding accounts or notifications.',
  },
  {
    title: 'APIs & databases', icon: Database,
    description: 'Connect your front end to a backend, model your data and build the features your brief requires.',
    milestone: 'Model the main records, then demonstrate one API operation that writes and reads the data.',
  },
  {
    title: 'Data, AI & machine learning', icon: BarChart3,
    description: 'Dashboards, data tools and models you can evaluate, explain and demonstrate.',
    milestone: 'Choose a dataset and one measure of success, then build a simple baseline to compare with later results.',
  },
  {
    title: 'Prototypes & technical tools', icon: Layers,
    description: 'Proofs of concept, simulations, automation scripts and small tools for experiments.',
    milestone: 'Pick one scenario and demonstrate how your tool turns a realistic input into the expected output.',
  },
  {
    title: 'Debugging & deployment', icon: Wrench,
    description: 'Fix issues in an existing codebase and get your project running for a demo or review.',
    milestone: 'Get the current project running from a fresh setup and write down the first error or deployment blocker you can reproduce.',
  },
];

const questions = [
  {
    question: 'Can I get help before my topic is approved?',
    answer: 'Yes. Tell us the problem you’re interested in and what your department requires. We can help you assess what’s feasible and narrow down the features to discuss with your supervisor.',
    link: '#student-services', action: 'Explore project types',
  },
  {
    question: 'Can you help if I already have code?',
    answer: 'Yes. Share what works, where you’re stuck and what you still need to build. We can scope debugging, feature development or help getting it ready for a demo.',
    link: '#build-lab', action: 'Choose your starting point',
  },
  {
    question: 'Will I be able to explain it at my defence?',
    answer: 'We can plan a walkthrough of the code, data flow and setup so you can practise running the project and explain the decisions behind it. Let us know what your department expects you to demonstrate.',
    link: '#build-lab', action: 'Choose your demo deliverables',
  },
  {
    question: 'How much does a student project cost?',
    answer: 'Cost depends on what needs to be built, what you’ve already completed and your timeline. We confirm the scope, deliverables and quote with you before work starts.',
    link: '#student-brief', action: 'Share your requirements',
  },
];

const studyLevels = ['Undergraduate', 'Postgraduate', 'Other / not sure'];
const projectOptions = [...projectTypes.map(({ type }) => type), 'Other student project'];

function BuildCheckpoints({ checkpoints }) {
  const completeCount = checkpoints.filter(({ complete }) => complete).length;
  const next = checkpoints.find(({ complete }) => !complete);

  return (
    <nav className="build-checkpoints" aria-label="Build checkpoints">
      <div className="site-shell build-checkpoints-inner">
        <p className="build-checkpoints-count">{completeCount} of {checkpoints.length} complete</p>
        <p className="sr-only" role="status">{completeCount} of {checkpoints.length} build checkpoints complete</p>
        <ol>
          {checkpoints.map(({ title, anchor, icon: Icon, complete }) => (
            <li key={anchor} data-complete={complete}>
              <Link to={anchor} aria-current={next?.anchor === anchor ? 'step' : undefined}>
                {complete ? <Check size={18} aria-hidden="true" /> : <Icon size={18} aria-hidden="true" />}
                <span>{title}{complete && <span className="sr-only"> complete</span>}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

export default function StudentProjects() {
  const [level, setLevel] = useState('');
  const [projectType, setProjectType] = useState('');
  const [service, setService] = useState('');
  const [stage, setStage] = useState(null);
  const [reference, setReference] = useState(null);
  const [handover, setHandover] = useState([]);
  const [brief, setBrief] = useState('');
  const [hasReviewedBrief, setHasReviewedBrief] = useState(false);
  const briefInput = useRef(null);
  const selectedService = services.find(({ title }) => title === service);
  const hasPlan = Boolean(stage && service);
  const briefReady = Boolean(level && projectType && (brief.trim() || hasPlan));
  const checkpoints = [
    { title: 'Scope', anchor: '#student-services', icon: Layers, complete: Boolean(projectType && service) },
    { title: 'Explore', anchor: '#build-portfolio', icon: Compass, complete: Boolean(reference) },
    { title: 'Plan', anchor: '#build-lab', icon: ListChecks, complete: Boolean(stage) },
    { title: 'Brief', anchor: '#student-brief', icon: FileText, complete: briefReady && hasReviewedBrief },
  ];
  const nextCheckpoint = checkpoints.find(({ complete }) => !complete);
  const heroDestination = briefReady ? '#student-brief' : nextCheckpoint.anchor;
  const message = [
    'Hello, I’d like to discuss software development for a student project with The Scribe Research.',
    level && `Academic level: ${level}`,
    projectType && `Project type: ${projectType}`,
    service && `Support needed: ${service}`,
    stage && `Current stage: ${stage.title}`,
    reference && `Method I’d like to discuss: ${reference.title}`,
    handover.length > 0 && `Demo deliverables: ${handover.join(', ')}`,
    brief.trim() && `Project brief:\n${brief.trim()}`,
  ].filter(Boolean).join('\n\n');

  function pickStage(option) {
    setStage(option);
    briefInput.current?.setCustomValidity('');
  }

  function pickService(title) {
    setService(title);
    briefInput.current?.setCustomValidity('');
  }

  function toggleHandover(item) {
    setHandover((current) => current.includes(item) ? current.filter((title) => title !== item) : [...current, item]);
  }

  function openWhatsApp(event) {
    event.preventDefault();
    if (!briefReady) {
      briefInput.current.setCustomValidity('Please add a short description of your project.');
      briefInput.current.reportValidity();
      return;
    }
    window.location.assign(whatsappLink(message, writerPhones.technical));
  }

  return (
    <>
      <Navigation contactTo="#student-brief" />
      <main id="main-content" className="student-page" tabIndex={-1}>
        <div className="student-hero-background">
          <section className="site-shell student-hero" aria-labelledby="student-title">
            <div className="student-hero-copy">
              <span className="eyebrow student-context"><Code2 size={16} aria-hidden="true" /> Undergraduate & postgraduate</span>
              <h1 id="student-title">Software for your <span>student project.</span></h1>
              <p>Turn your final-year project, master’s research or coursework into a working web app, mobile app or prototype you can explain and demonstrate.</p>
              <div className="student-hero-actions">
                <Link className="button button--primary" to={heroDestination}>
                  {briefReady ? 'Review your brief' : projectType || service ? 'Continue your build' : 'Start your build'} <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
                <Link className="button button--outline" to="#build-portfolio">See our portfolio <ArrowDown size={17} aria-hidden="true" /></Link>
              </div>
            </div>

            <div className="student-hero-visual">
              <img src="/research/student-projects-hero.webp" alt="Two students working together on a laptop in a university computer lab" width="1280" height="960" fetchPriority="high" />
              <div className="student-handover">
                <p><ClipboardList size={16} aria-hidden="true" /> Your workspace</p>
                <ul>
                  <li>{projectType || 'Choose a project type'}</li>
                  <li>{service || 'Choose what to build'}</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <BuildCheckpoints checkpoints={checkpoints} />

        <section className="site-shell section-space student-services build-section" id="student-services" aria-labelledby="student-services-title" tabIndex={-1}>
          <div className="student-section-heading">
            <h2 id="student-services-title">Scope your project</h2>
            <p>Choose your academic project and the software you need. Both go into your brief.</p>
          </div>
          <h3 className="build-scope-label" id="student-project-types-title">Project type</h3>
          <div className="student-project-types" role="group" aria-labelledby="student-project-types-title">
            {projectTypes.map(({ title, icon: Icon, description, level: projectLevel, type }) => (
              <button
                className="student-type"
                key={type}
                type="button"
                aria-pressed={type === projectType}
                onClick={() => {
                  if (projectLevel) setLevel(projectLevel);
                  setProjectType(type);
                }}
              >
                <span className="student-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className="student-type-copy">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
                {type === projectType && <Check className="student-type-selection" size={18} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <h3 className="build-scope-label build-scope-label--software" id="build-software-label">Software you need</h3>
          <div className="student-services-grid" role="group" aria-labelledby="build-software-label">
            {services.map(({ title, icon: Icon, description }) => (
              <button className="student-service" key={title} type="button" aria-pressed={title === service} onClick={() => pickService(title === service ? '' : title)}>
                <span className="student-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="student-service-copy"><strong>{title}</strong><span>{description}</span></span>
                {title === service && <Check className="student-type-selection" size={18} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <div className="build-step-actions">
            <Link className="button button--primary" to="#build-portfolio">Explore case studies <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link className="button button--outline" to="#build-lab">Go to planning</Link>
          </div>
        </section>

        <BuildPortfolio reference={reference} onReferenceChange={(method) => setReference(reference?.title === method.title ? null : method)} />
        <BuildPlanner service={selectedService} stage={stage} onStageChange={pickStage} reference={reference} handover={handover} onToggleHandover={toggleHandover} />

        <section className="site-shell student-contact build-section" id="student-brief" aria-labelledby="student-brief-title" tabIndex={-1}>
          <div className="student-contact-panel">
            <div className="student-contact-copy">
              <div className="student-section-heading">
                <h2 id="student-brief-title">Review your project brief</h2>
                <p>Your choices are already here. Add your requirements and deadline, then review the message you’ll send on WhatsApp.</p>
              </div>
              <div className="build-brief-summary">
                <p><FileText size={17} aria-hidden="true" /> {briefReady ? 'Ready to share' : 'Draft in progress'}</p>
                <dl>
                  <div><dt>Starting point</dt><dd>{stage?.title ?? 'Not selected'}</dd></div>
                  <div><dt>Saved method</dt><dd>{reference?.title ?? 'None saved'}</dd></div>
                  <div><dt>Demo deliverables</dt><dd>{handover.length ? handover.join(', ') : 'Not selected'}</dd></div>
                </dl>
                <Link to="#build-lab" className="build-inline-link">Edit your plan <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>

            <form className="student-form" onSubmit={openWhatsApp}>
              <label>
                Academic level
                <select value={level} onChange={(event) => setLevel(event.target.value)} required>
                  <option value="" disabled>Select your level</option>
                  {studyLevels.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label>
                Project type
                <select value={projectType} onChange={(event) => setProjectType(event.target.value)} required>
                  <option value="" disabled>Select your project type</option>
                  {projectOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="student-form-wide">
                <span>Development support <span className="student-optional">(optional)</span></span>
                <select value={service} onChange={(event) => pickService(event.target.value)}>
                  <option value="">Help me decide</option>
                  {services.map(({ title }) => <option key={title}>{title}</option>)}
                </select>
              </label>
              <label className="student-form-wide">
                <span>Project brief {hasPlan && <span className="student-optional">(optional)</span>}</span>
                <textarea ref={briefInput} name="brief" rows={4} maxLength={1000} required={!hasPlan} autoComplete="off" value={brief} onChange={(event) => { event.target.setCustomValidity(''); setBrief(event.target.value); }} placeholder="For example, a hostel booking app for my final-year project, with a demo due in June." />
              </label>
              <details className="student-form-wide build-message-preview" onToggle={(event) => { if (event.currentTarget.open && briefReady) setHasReviewedBrief(true); }}>
                <summary>Preview WhatsApp message <Plus size={17} aria-hidden="true" /></summary>
                <p>{message}</p>
              </details>
              <button className="button button--primary student-form-wide" type="submit">
                <MessageCircle size={19} aria-hidden="true" /> Continue to WhatsApp <ArrowRight size={18} aria-hidden="true" />
              </button>
              <p className="student-form-note student-form-wide">Review and send your message in WhatsApp.</p>
            </form>
          </div>
        </section>

        <section className="site-shell section-space student-faq" aria-labelledby="student-faq-title">
          <div className="student-section-heading"><h2 id="student-faq-title">Questions about your build</h2></div>
          <div className="student-faq-list">
            {questions.map(({ question, answer, link, action }) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
                <p>{answer}</p>
                <Link className="text-link" to={link}>{action} <ArrowRight size={16} aria-hidden="true" /></Link>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
