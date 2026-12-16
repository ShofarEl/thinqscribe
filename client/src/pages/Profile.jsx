import { useState } from 'react';
import { ArrowUpRight, KeyRound, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import SiteFooter from '../components/SiteFooter';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { user, logout, resendVerification } = useAuth();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [verification, setVerification] = useState(null);

  async function sendConfirmation() {
    setSending(true);
    setVerification(null);
    setVerification(await resendVerification());
    setSending(false);
  }

  function signOut() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <>
      <Navigation />
      <main id="main-content" className="site-shell profile-page" tabIndex={-1}>
        <div className="internal-hero profile-hero">
          <span className="eyebrow">Client account</span>
          <h1>My account<span>.</span></h1>
        </div>
        <section className="profile-card" aria-labelledby="profile-details">
          <div>
            <h2 id="profile-details">Account details</h2>
            <dl>
              <div><dt>Full name</dt><dd>{user.name}</dd></div>
              <div><dt>Email address</dt><dd>{user.email}</dd></div>
            </dl>
            <div className="profile-email-status">
              <span className="profile-email-badge" data-confirmed={Boolean(user.emailVerified)}>
                {user.emailVerified ? 'Email confirmed' : 'Email awaiting confirmation'}
              </span>
              {!user.emailVerified && (
                <button className="text-link" type="button" onClick={sendConfirmation} disabled={sending}>
                  {sending ? 'Requesting link…' : 'Send confirmation link'}
                </button>
              )}
            </div>
            {verification && <p className={verification.success ? 'profile-email-message' : 'form-error'} role="status">{verification.message}</p>}
          </div>
          <button className="button button--outline" type="button" onClick={signOut}>
            Sign out <LogOut size={17} />
          </button>
        </section>
        <div className="profile-actions">
          <Link className="button button--outline" to="/profile/password">Change password <KeyRound size={17} /></Link>
          <Link className="button button--primary" to="/#contact">Discuss a project <ArrowUpRight size={17} /></Link>
          <Link className="button button--outline" to="/writers">Browse disciplines <ArrowUpRight size={17} /></Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
