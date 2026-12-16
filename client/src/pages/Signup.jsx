import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import NewPasswordFields, { validateNewPassword } from '../components/NewPasswordFields';
import { useAuth } from '../contexts/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    const fields = new FormData(event.currentTarget);
    const name = fields.get('name').trim();
    const password = fields.get('password');

    const issue = name.length < 2 ? 'Enter a name with at least two characters.' : validateNewPassword(password, fields.get('confirm-password'));
    if (issue) return setError(issue);

    setLoading(true);
    const result = await signup(name, fields.get('email').trim(), password);
    setLoading(false);
    if (result.success) navigate('/writers', { replace: true });
    else setError(result.error);
  }

  return (
    <AccountLayout title="Create an account" motionScene={2} compact>
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="account-field-pair">
          <div className="form-field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" autoComplete="name" minLength={2} maxLength={100} required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input type="email" id="email" name="email" autoComplete="email" required />
          </div>
        </div>
        <NewPasswordFields label="Password" />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button--primary" type="submit" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'} <ArrowRight size={17} />
        </button>
      </form>
      <p className="account-secondary">Already have an account? <Link to="/login">Sign in</Link></p>
    </AccountLayout>
  );
}
