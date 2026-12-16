import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import AccountLayout from '../components/AccountLayout';
import { useAuth } from '../contexts/AuthContext';

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email').trim();
    setError('');
    setLoading(true);
    const result = await requestPasswordReset(email);
    setLoading(false);
    if (result.success) setSent(true);
    else setError(result.error);
  }

  return (
    <AccountLayout
      title={sent ? 'Check your inbox' : 'Recover your account'}
      description={sent
        ? 'If an account exists for that email address, a reset link will arrive shortly. The link expires in 30 minutes.'
        : 'Enter your account email to request a password reset link.'}
      backTo="/login"
      backLabel="Back to sign in"
    >
      {sent ? (
        <div className="account-form">
          <p className="account-help" role="status">If the email doesn’t arrive, check your spam folder.</p>
          <button className="button button--outline" type="button" onClick={() => setSent(false)}>Try another email address</button>
        </div>
      ) : (
        <form className="account-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input type="email" id="email" name="email" autoComplete="email" required />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--primary" type="submit" disabled={loading}>
            <Mail size={18} aria-hidden="true" /> {loading ? 'Requesting link…' : 'Send reset link'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
      )}
    </AccountLayout>
  );
}
