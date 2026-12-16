import PasswordField from './PasswordField';

const minimumLength = 8;

export function validateNewPassword(password, confirmation) {
  if ([...password].length < minimumLength) return `Use at least ${minimumLength} characters for your password.`;
  if (new TextEncoder().encode(password).length > 72) return 'Use a password that is at most 72 bytes.';
  return password === confirmation ? '' : 'The passwords do not match.';
}

export default function NewPasswordFields({ label = 'New password' }) {
  return (
    <>
      <div className="account-field-pair">
        <PasswordField id="password" label={label} autoComplete="new-password" minLength={minimumLength} aria-describedby="password-help" />
        <PasswordField id="confirm-password" label="Confirm password" autoComplete="new-password" />
      </div>
      <p className="account-help" id="password-help">Use at least {minimumLength} characters.</p>
    </>
  );
}
