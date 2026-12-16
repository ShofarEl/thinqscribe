import { Link } from 'react-router-dom';

export default function Brand({ inverse = false }) {
  return (
    <Link
      className={`brand${inverse ? ' brand--inverse' : ''}`}
      to="/"
      aria-label="The Scribe Research home"
    >
      <img src="/research/tsr-mark.svg" width="42" height="42" alt="" />
      <span>The Scribe<br />Research</span>
    </Link>
  );
}
