import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AccountLayout from '../components/AccountLayout';
import NewPasswordFields, { validateNewPassword } from '../components/NewPasswordFields';
import PasswordField from '../components/PasswordField';
import { useAuth } from '../contexts/AuthContext';

export default function ChangePassword() {
  const { changePassword } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const password = fields.get('password');
    const issue = validateNewPassword(password, fields.get('confirm-password'));
    setError(issue);
    if (issue) return;

    setLoading(true);
    const result = await changePassword(fields.get('current-password'), password);
    setLoading(false);
    if (result.success) navigate('/profile', { replace: true });
    else setError(result.error);
  }

  return (
    <AccountLayout title="Change your password" description="Updating your password signs out your other sessions." backTo="/profile" backLabel="Back to my account">
      <form className="account-form" onSubmit={handleSubmit}>
        <PasswordField id="current-password" label="Current password" autoComplete="current-password" />
        <NewPasswordFields />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button--primary" type="submit" disabled={loading}>
          {loading ? 'Changing password…' : 'Change password'} <ArrowRight size={17} aria-hidden="true" />
        </button>
      </form>
    </AccountLayout>
  );
}
