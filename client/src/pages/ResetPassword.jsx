import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import NewPasswordFields, { validateNewPassword } from '../components/NewPasswordFields';
import { useAuth } from '../contexts/AuthContext';
import useAccountLinkToken from '../hooks/useAccountLinkToken';

export default function ResetPassword() {
  const { resetPassword } = useAuth();
  const token = useAccountLinkToken();
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const password = fields.get('password');
    const issue = validateNewPassword(password, fields.get('confirm-password'));
    setError(issue);
    if (issue) return;

    setLoading(true);
    const result = await resetPassword(token, password);
    setLoading(false);
    if (result.success) setComplete(true);
    else setError(result.error);
  }

  return (
    <AccountLayout
      title={complete ? 'Password updated' : 'Reset your password'}
      description={complete
        ? 'You can now sign in with your new password.'
        : token ? 'Choose a new password for your account.' : 'Request a new link to reset your password.'}
      backTo="/login"
      backLabel="Back to sign in"
    >
      {token && !complete && (
        <form className="account-form" onSubmit={handleSubmit}>
          <NewPasswordFields />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--primary" type="submit" disabled={loading}>
            {loading ? 'Updating password…' : 'Update password'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
      )}
      {complete ? (
        <div className="account-form"><Link className="button button--primary" to="/login">Sign in <ArrowRight size={17} aria-hidden="true" /></Link></div>
      ) : (
        <p className="account-secondary"><Link to="/forgot-password">Request a new reset link</Link></p>
      )}
    </AccountLayout>
  );
}
