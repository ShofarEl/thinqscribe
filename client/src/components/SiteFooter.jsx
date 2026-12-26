import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Brand from './Brand';
import { whatsappLink } from '../config/contact';
import { buildHome, mainSiteLink } from '../config/site';
import { useAuth } from '../contexts/AuthContext';

export default function SiteFooter({
  whatsappHref = whatsappLink('Hello, I’d like to discuss a research project with The Scribe Research.'),
}) {
  const { user } = useAuth();

  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand inverse />
            <p>Research design, data analysis and academic editing.</p>
          </div>
          <nav aria-label="Explore The Scribe Research">
            <h2>Explore</h2>
            <Link to={mainSiteLink('/#services')}>Services</Link>
            <Link to={buildHome}>Student projects</Link>
            <Link to={mainSiteLink('/#approach')}>How we work</Link>
            <Link to={mainSiteLink('/#resources')}>Resources</Link>
            <a href="https://ai.thinqscribe.com" target="_blank" rel="noreferrer">AI tools</a>
            <Link to={mainSiteLink('/about')}>About us</Link>
          </nav>
          <nav aria-label="Research support">
            <h2>Work with us</h2>
            <Link to={mainSiteLink('/#contact')}>Discuss a project</Link>
            <Link to={mainSiteLink('/writers')}>Browse our writers</Link>
            <Link to={mainSiteLink(user ? '/profile' : '/login')}>{user ? 'My account' : 'Client sign in'}</Link>
          </nav>
          <div className="footer-whatsapp">
            <a
              className="button button--line"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} The Scribe Research</small>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
