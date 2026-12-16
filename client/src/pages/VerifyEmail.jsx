import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import { useAuth } from '../contexts/AuthContext';
import useAccountLinkToken from '../hooks/useAccountLinkToken';

export default function VerifyEmail() {
  const { user, verifyEmail } = useAuth();
  const token = useAccountLinkToken();
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState('');
  const accountUrl = user ? '/profile' : '/login';

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    const result = await verifyEmail(token);
    setLoading(false);
    if (result.success) setComplete(true);
    else setError(result.error);
  }

  return (
    <AccountLayout
      title={complete ? 'Email confirmed' : 'Confirm your email'}
      description={complete
        ? 'Your email address has been confirmed.'
        : token ? 'Confirm this email address to finish setting up your account.' : 'Sign in to request a new confirmation link from your account.'}
      backTo={accountUrl}
      backLabel={user ? 'Back to my account' : 'Back to sign in'}
    >
      {token && !complete ? (
        <form className="account-form" onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--primary" type="submit" disabled={loading}>
            {loading ? 'Confirming email…' : 'Confirm email address'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <div className="account-form">
          <Link className="button button--primary" to={accountUrl}>{user ? 'My account' : 'Sign in'} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      )}
    </AccountLayout>
  );
}
