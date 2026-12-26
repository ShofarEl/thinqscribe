import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, BarChart3, BookOpen, Check,
  Database, FlaskConical, Globe, GraduationCap, Layers,
  MessageCircle, Plus, Smartphone, Wrench,
} from 'lucide-react';
import BuildPlanner from '../components/BuildPlanner';
import BuildPortfolio from '../components/BuildPortfolio';
import Navigation from '../components/Navigation';
import SiteFooter from '../components/SiteFooter';
import { whatsappLink, writerPhones } from '../config/contact';
import './StudentProjects.css';
import './BuildExperience.css';

const studentWhatsApp = whatsappLink('Hello, I’d like to discuss software development for my student project.', writerPhones.general);

const projectTypes = [
  {
    title: 'Final-year project',
    icon: GraduationCap,
    description: 'A working system for your undergraduate defence.',
    level: 'Undergraduate',
    type: 'Final-year project / capstone',
  },
  {
    title: 'Master’s or postgraduate research',
    icon: FlaskConical,
    description: 'A prototype, simulation or data tool for a thesis.',
    level: 'Postgraduate',
    type: 'Dissertation / thesis project',
  },
  {
    title: 'Coursework & term papers',
    icon: BookOpen,
    description: 'An assignment, group build or short experiment.',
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

const steps = [
  { title: 'Project', anchor: '#student-services' },
  { title: 'Software', anchor: '#software' },
  { title: 'Plan', anchor: '#build-lab' },
  { title: 'Brief', anchor: '#student-brief' },
];

const navigation = [
  { name: 'Project planner', to: steps[0].anchor },
  { name: 'Portfolio', to: '#build-portfolio' },
  { name: 'FAQs', to: '#build-faq' },
];

function ChoiceList({ options, selected, onPick, next }) {
  return (
    <div className="build-choices">
      {options.map((option) => {
        const Icon = option.icon;
        const current = selected === option;
        return (
          <Link
            className="build-choice"
            key={option.title}
            aria-current={current ? 'true' : undefined}
            to={next}
            onClick={() => onPick(option)}
          >
            <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
            <span><strong>{option.title}</strong><small>{option.description}</small></span>
            {current ? <Check size={21} aria-hidden="true" /> : <ArrowRight size={21} aria-hidden="true" />}
          </Link>
        );
      })}
    </div>
  );
}

export default function StudentProjects() {
  const { hash } = useLocation();
  const [level, setLevel] = useState('');
  const [projectType, setProjectType] = useState('');
  const [service, setService] = useState(null);
  const [stage, setStage] = useState(null);
  const [reference, setReference] = useState(null);
  const [handover, setHandover] = useState([]);
  const [brief, setBrief] = useState('');
  const [reviewedMessage, setReviewedMessage] = useState('');
  const selectedProject = projectTypes.find(({ type }) => type === projectType);
  const hasPlan = Boolean(stage && service);
  const briefReady = Boolean(level && projectType && (brief.trim() || hasPlan));
  const message = [
    'Hello, I’d like to discuss software development for a student project with The Scribe Research.',
    level && `Academic level: ${level}`,
    projectType && `Project type: ${projectType}`,
    service && `Support needed: ${service.title}`,
    stage && `Current stage: ${stage.title}`,
    reference && `Method I’d like to discuss: ${reference.title}`,
    handover.length > 0 && `Demo deliverables: ${handover.join(', ')}`,
    brief.trim() && `Project brief:\n${brief.trim()}`,
  ].filter(Boolean).join('\n\n');

  const completed = [Boolean(projectType), Boolean(service), Boolean(stage), briefReady && reviewedMessage === message];
  const nextStep = steps.find((_, index) => !completed[index]) ?? steps[3];
  const currentStep = steps.find((step) => step.anchor === hash) ?? steps[0];
  const currentIndex = steps.indexOf(currentStep);
  const resume = briefReady ? steps[3] : nextStep;

  function chooseProject(type) {
    const project = projectTypes.find((option) => option.type === type);
    if (project?.level) setLevel(project.level);
    setProjectType(type);
  }

  function toggleHandover(item) {
    setHandover((current) => current.includes(item) ? current.filter((title) => title !== item) : [...current, item]);
  }

  function openWhatsApp(event) {
    event.preventDefault();
    if (!briefReady) {
      const field = event.currentTarget.elements.brief;
      field.setCustomValidity('Please add a short description of your project.');
      field.reportValidity();
      return;
    }
    window.location.assign(whatsappLink(message, writerPhones.technical));
  }

  return (
    <div className="build-site">
      <Navigation contactTo="#student-brief" sectionLinks={navigation} />
      <main id="main-content" className="student-page" tabIndex={-1}>
        <section className="build-hero" aria-labelledby="student-title">
          <img src="/research/student-projects-hero.webp" alt="Two students working together on a laptop in a university computer lab" width="1280" height="960" fetchPriority="high" />
          <div className="site-shell">
            <div className="build-intro">
              <p className="build-kicker">Undergraduate &amp; postgraduate</p>
              <h1 id="student-title">Software for your <em>student project.</em></h1>
              <p>We help you build web apps, mobile apps and research tools for final-year projects, master’s theses and coursework.</p>
              <div className="build-actions">
                <a
                  className="build-cta"
                  href={studentWhatsApp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get in touch on WhatsApp"
                >
                  <MessageCircle size={19} aria-hidden="true" /> Get in touch
                </a>
                <Link className="build-link" to="#build-portfolio">View portfolio <ArrowDown size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section id={currentStep.anchor.slice(1)} className="site-shell build-workspace" tabIndex={-1} aria-label="Project planner">
          <nav className="build-progress" aria-label="Project planner steps">
            <p className="build-kicker">Project planner</p>
            <ol>
              {steps.map(({ title, anchor }, index) => (
                <li key={anchor}>
                  <Link to={anchor} aria-current={index === currentIndex ? 'step' : undefined} data-done={completed[index]}>
                    <span>{completed[index] ? <Check size={16} aria-label="Complete" /> : index + 1}</span>
                    {title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className="build-work" key={currentStep.anchor}>
            {currentIndex === 0 && (
              <>
                <h2>What’s your project?</h2>
                <ChoiceList options={projectTypes} selected={selectedProject} onPick={({ type }) => chooseProject(type)} next="#software" />
                <Link className="build-link" to="#software" onClick={() => chooseProject('Other student project')}>Another student project <ArrowRight size={16} aria-hidden="true" /></Link>
              </>
            )}
            {currentIndex === 1 && (
              <>
                <h2>What are you building?</h2>
                <ChoiceList options={services} selected={service} onPick={setService} next="#build-lab" />
                <Link className="build-link" to="#build-lab" onClick={() => setService(null)}>Help me decide <ArrowRight size={16} aria-hidden="true" /></Link>
              </>
            )}
            {currentIndex === 2 && (
              <BuildPlanner service={service} stage={stage} onStageChange={setStage} reference={reference} handover={handover} onToggleHandover={toggleHandover} />
            )}
            {currentIndex === 3 && (
              <>
                <h2>Your project brief</h2>
                <p>Tell us your topic, requirements and deadline. We’ll discuss the scope and cost with you on WhatsApp.</p>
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
                    <select value={projectType} onChange={(event) => chooseProject(event.target.value)} required>
                      <option value="" disabled>Select project type</option>
                      {projectOptions.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                  <label className="student-form-wide">
                    Development support
                    <select value={service?.title ?? ''} onChange={(event) => setService(services.find(({ title }) => title === event.target.value))}>
                      <option value="">Help me decide</option>
                      {services.map(({ title }) => <option key={title}>{title}</option>)}
                    </select>
                  </label>
                  <label className="student-form-wide">
                    Project details {hasPlan && '(optional)'}
                    <textarea name="brief" rows={3} maxLength={1000} required={!hasPlan} value={brief} onChange={(event) => {
                      event.target.setCustomValidity('');
                      setBrief(event.target.value);
                    }} placeholder="I’m building a hostel booking app. My first demo is due in June." />
                  </label>
                  {(stage || handover.length > 0) && (
                    <div className="student-form-wide build-review">
                      <p>{[stage?.title, ...handover].filter(Boolean).join(' · ')}</p>
                      <Link className="build-link" to="#build-lab">Edit plan</Link>
                    </div>
                  )}
                  {reference && (
                    <div className="student-form-wide build-review">
                      <p>Saved method · {reference.title}</p>
                      <button className="build-link" type="button" onClick={() => setReference(null)}>Remove</button>
                    </div>
                  )}
                  <details className="student-form-wide build-message-preview" onToggle={(event) => {
                    if (event.currentTarget.open) setReviewedMessage(message);
                  }}>
                    <summary>Preview WhatsApp message <Plus size={18} aria-hidden="true" /></summary>
                    <p>{message}</p>
                  </details>
                  <button className="build-cta student-form-wide" type="submit">
                    <MessageCircle size={18} aria-hidden="true" /> Continue to WhatsApp
                  </button>
                </form>
              </>
            )}
          </div>
        </section>

        <BuildPortfolio reference={reference} onReferenceChange={(method) => setReference(reference === method ? null : method)} resume={resume.anchor} />

        <section className="site-shell build-faq" id="build-faq" tabIndex={-1} aria-labelledby="student-faq-title">
          <div>
            <p className="build-kicker">FAQs</p>
            <h2 id="student-faq-title">Common questions</h2>
          </div>
          <div>
            {questions.map(({ question, answer, link, action }) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
                <p>{answer}</p>
                <Link className="build-link" to={link}>{action} <ArrowRight size={16} aria-hidden="true" /></Link>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter whatsappHref={studentWhatsApp} />
    </div>
  );
}
