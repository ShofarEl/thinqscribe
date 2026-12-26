import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Brand from './Brand';
import { buildHome, buildPath, isBuildHost, mainSiteLink } from '../config/site';
import { useAuth } from '../contexts/AuthContext';

const links = [
  { name: 'Expertise', to: '/#services' },
  { name: 'How we work', to: '/#approach' },
  { name: 'Resources', to: '/#resources' },
];

export default function Navigation({ contactTo = '/#contact', sectionLinks }) {
  const { user } = useAuth();
  const { pathname, hash, key } = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const toggle = useRef(null);
  const open = openAt === key;
  const accountLabel = user ? 'My account' : 'Sign in';
  const accountPath = user ? '/profile' : '/login';

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenAt(null);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header" id="top">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="site-shell header-inner">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpenAt(open ? null : key)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="primary-navigation" className="site-nav" data-open={open} aria-label="Main navigation">
          <div className="nav-pages">
            {sectionLinks ? sectionLinks.map(({ name, to }) => (
              <Link key={to} to={to} aria-current={hash === to ? 'location' : undefined} onClick={() => setOpenAt(null)}>
                {name}
              </Link>
            )) : (
              <>
                <NavLink to={mainSiteLink('/writers')} onClick={() => setOpenAt(null)}>Writers</NavLink>
                <Link
                  to={buildHome}
                  aria-current={pathname.replace(/\/$/, '') === buildPath || (isBuildHost && pathname === '/') ? 'page' : undefined}
                  onClick={() => setOpenAt(null)}
                >For students</Link>
                {links.map(({ name, to }) => (
                  <Link
                    key={to}
                    to={mainSiteLink(to)}
                    aria-current={!isBuildHost && pathname + hash === to ? 'location' : undefined}
                    onClick={() => setOpenAt(null)}
                  >
                    {name}
                  </Link>
                ))}
                <NavLink to={mainSiteLink('/about')} onClick={() => setOpenAt(null)}>About</NavLink>
              </>
            )}
          </div>
          <div className="nav-actions">
            <Link to={mainSiteLink(accountPath)} onClick={() => setOpenAt(null)}>{accountLabel}</Link>
            <Link className="button button--primary button--small" to={contactTo} onClick={() => setOpenAt(null)}>
              Get in touch <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
