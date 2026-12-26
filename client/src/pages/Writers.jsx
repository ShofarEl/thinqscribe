import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowUpRight, BookOpen, Calculator, ChevronDown, Code, Globe, GraduationCap,
  HeartPulse, MessageCircle, Microscope, Music, Palette, Search, Wrench,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import SiteFooter from '../components/SiteFooter';
import { disciplines } from '../config/disciplines';
import { whatsappLink, writerPhones } from '../config/contact';
import { buildPath } from '../config/site';

const fieldIcons = [BookOpen, Microscope, Calculator, Globe, Palette, Code, GraduationCap, Music, Wrench, HeartPulse];
const quickFilters = [
  { id: null, label: 'All disciplines' },
  { id: 9, label: 'Engineering' },
  { id: 6, label: 'Computer Science' },
  { id: 1, label: 'Humanities' },
];
const mobileSpecialtyLimit = 4;

export default function Writers({ alternate = false }) {
  const [search, setSearch] = useState('');
  const [activeField, setActiveField] = useState(null);
  const directoryId = alternate ? 'scribes' : 'writers';
  const query = search.trim().toLowerCase();
  const matchingDisciplines = disciplines
    .map(({ alternateSpecialties, specialties, ...discipline }) => ({
      ...discipline,
      specialties: alternate ? alternateSpecialties ?? specialties : specialties,
    }))
    .filter(({ id, field, specialties }) => (activeField === null || id === activeField)
      && [field, ...specialties].some((text) => text.toLowerCase().includes(query)));

  return (
    <>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <section className="site-shell internal-hero writers-hero" aria-labelledby="writers-title">
          <div className="writers-hero-copy">
            <span className="eyebrow hero-eyebrow"><span aria-hidden="true" /> Academic writers</span>
            <h1 id="writers-title">Find a writer in your field<span>.</span></h1>
            <p>Find academic writing, research and editing support from someone who understands your subject.</p>
            <div className="hero-actions">
              <a className="button button--primary" href={`#${directoryId}`}>Explore disciplines <ArrowDown size={17} /></a>
              <a
                className="button button--outline writers-chat-link"
                href={whatsappLink('Hello, I’d like to speak with a writer at The Scribe Research about my project.', writerPhones.general)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
            <Link className="text-link student-directory-link" to={buildPath}>
              Building an app for a student project? <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <img
            className="writers-hero-image"
            src="/research/writers-collaboration.webp"
            width="1280"
            height="960"
            alt="Two academic collaborators reviewing a printed draft"
            fetchPriority="high"
          />
        </section>

        <section id={directoryId} className="directory-section section-space" aria-labelledby="directory-title" tabIndex={-1}>
          <div className="site-shell">
            <div className="directory-heading">
              <div className="section-heading">
                <span className="eyebrow">Writer directory</span>
                <h2 id="directory-title">Browse by discipline.</h2>
              </div>
              <label className="directory-search">
                <Search size={20} aria-hidden="true" />
                <span className="sr-only">Search disciplines and specialties</span>
                <input
                  type="search"
                  placeholder="Search by field or specialty"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setActiveField(null);
                  }}
                />
              </label>
            </div>

            <div className="directory-tools">
              <div className="directory-filters" role="group" aria-label="Filter by discipline">
                {quickFilters.map(({ id, label }) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={activeField === id && !query}
                    onClick={() => {
                      setActiveField(id);
                      setSearch('');
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="directory-count" role="status">{matchingDisciplines.length} {matchingDisciplines.length === 1 ? 'discipline' : 'disciplines'}</p>
            </div>
            {matchingDisciplines.length === 0 ? (
              <div className="directory-empty">
                <p>No disciplines match “{search.trim()}”.</p>
                <button type="button" className="text-link" onClick={() => setSearch('')}>Clear search</button>
              </div>
            ) : (
              <div className="directory-list">
                {matchingDisciplines.map(({ id, field, specialties, phone }) => {
                  const Icon = fieldIcons[id - 1];
                  const visibleSpecialties = query && !field.toLowerCase().includes(query)
                    ? specialties.filter((specialty) => specialty.toLowerCase().includes(query))
                    : specialties;
                  const additionalSpecialties = visibleSpecialties.slice(mobileSpecialtyLimit);
                  const message = `Hello, I’d like to speak with a writer at The Scribe Research about a project in ${field}.`;

                  return (
                    <article className="discipline-card" key={id} id={`field-${id}`} aria-labelledby={`discipline-title-${id}`}>
                      <div className="discipline-avatar" aria-hidden="true">
                        <img src="/research/tsr-mark.svg" alt="" width="46" height="46" loading="lazy" decoding="async" />
                        <span><Icon size={16} strokeWidth={1.8} /></span>
                      </div>
                      <header className="discipline-heading">
                        <span className="discipline-brand">The Scribe Research</span>
                        <h3 id={`discipline-title-${id}`}>{field}</h3>
                      </header>
                      <div className="discipline-specialties">
                        <p className="specialties-label">Specialties</p>
                        <ul className="specialties" aria-label="Specialties">
                          {visibleSpecialties.map((specialty, index) => (
                            <li key={specialty} className={index >= mobileSpecialtyLimit ? 'specialty-desktop' : undefined}>{specialty}</li>
                          ))}
                        </ul>
                        {additionalSpecialties.length > 0 && (
                          <details className="discipline-more">
                            <summary>
                              <span className="specialties-show">Show {additionalSpecialties.length} more</span>
                              <span className="specialties-hide">Show fewer</span>
                              <ChevronDown size={15} aria-hidden="true" />
                            </summary>
                            <ul className="specialties" aria-label="More specialties">
                              {additionalSpecialties.map((specialty) => <li key={specialty}>{specialty}</li>)}
                            </ul>
                          </details>
                        )}
                      </div>
                      <a
                        className="button discipline-chat"
                        href={whatsappLink(message, phone)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Chat on WhatsApp about ${field}`}
                      >
                        <MessageCircle size={17} aria-hidden="true" />
                        Chat on WhatsApp
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
