import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Brand from './Brand';
import { whatsappLink } from '../config/contact';
import { useAuth } from '../contexts/AuthContext';

export default function SiteFooter() {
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
            <Link to="/#services">Services</Link>
            <Link to="/#approach">How we work</Link>
            <Link to="/#resources">Resources</Link>
            <a href="https://ai.thinqscribe.com" target="_blank" rel="noreferrer">AI tools</a>
            <Link to="/about">About us</Link>
          </nav>
          <nav aria-label="Research support">
            <h2>Work with us</h2>
            <Link to="/#contact">Discuss a project</Link>
            <Link to="/writers">Browse our writers</Link>
            <Link to={user ? '/profile' : '/login'}>{user ? 'My account' : 'Client sign in'}</Link>
          </nav>
          <div className="footer-whatsapp">
            <a
              className="button button--line"
              href={whatsappLink('Hello, I’d like to discuss a research project with The Scribe Research.')}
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
