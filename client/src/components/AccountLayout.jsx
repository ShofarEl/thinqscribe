import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Brand from './Brand';
import ResearchMotion from './ResearchMotion';
import useTypewriter from '../hooks/useTypewriter';

const lineOne = 'Research';
const lineTwo = 'with clarity';
const textLength = lineOne.length + lineTwo.length + 1;

function AccountTagline() {
  const visible = useTypewriter(textLength, 78);
  const cursor = <span className="account-type-cursor" />;

  return (
    <p className="account-aside-caption">
      <span className="sr-only">Research with clarity.</span>
      <span className="account-tagline-full" aria-hidden="true">{lineOne}<br />{lineTwo}<span className="account-period">.</span></span>
      <span className="account-tagline-typing" aria-hidden="true">
        {lineOne.slice(0, visible)}{visible <= lineOne.length && cursor}
        <br />
        {lineTwo.slice(0, Math.max(0, visible - lineOne.length))}
        {visible === textLength && <span className="account-period">.</span>}
        {visible > lineOne.length && visible < textLength && cursor}
      </span>
    </p>
  );
}

export default function AccountLayout({ title, description, children, backTo = '/', backLabel = 'Back to home', motionScene, compact = false }) {
  const animated = motionScene !== undefined;

  return (
    <div className={`account-layout${compact ? ' account-layout--compact' : ''}`}>
      <aside className="account-aside" aria-label="The Scribe Research">
        <Brand inverse />
        {animated ? (
          <>
            <div className="account-motion-art" aria-hidden="true">
              <ResearchMotion scene={motionScene} duration={4.8} />
            </div>
            <AccountTagline />
          </>
        ) : (
          <>
            <div className="brand-rings" aria-hidden="true" />
            <p className="account-aside-caption">Research<br />with clarity<span className="account-period">.</span></p>
          </>
        )}
      </aside>
      <main className="account-main" id="main-content" tabIndex={-1}>
        <div className="account-card">
          <div className="account-toolbar">
            <div className="account-mobile-brand"><Brand /></div>
            <Link className="text-link account-back" to={backTo}>
              <ArrowLeft size={16} aria-hidden="true" /> {backLabel}
            </Link>
          </div>
          <div className="account-content">
            <h1>{title}</h1>
            {description && <p className="account-description">{description}</p>}
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
