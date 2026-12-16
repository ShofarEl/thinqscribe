import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import PasswordField from '../components/PasswordField';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setLoading(true);
    const result = await login(fields.get('email').trim(), fields.get('password'));
    setLoading(false);
    if (result.success) navigate('/writers', { replace: true });
  }

  return (
    <AccountLayout title="Sign in" description="Access your account at The Scribe Research." motionScene={0} compact>
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input type="email" id="email" name="email" autoComplete="email" required />
        </div>
        <PasswordField id="password" label="Password" autoComplete="current-password" />
        <Link className="text-link account-forgot" to="/forgot-password">Forgot password?</Link>
        <button className="button button--primary" type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'} <ArrowRight size={17} />
        </button>
      </form>
      <p className="account-secondary">New here? <Link to="/signup">Create an account</Link></p>
    </AccountLayout>
  );
}
