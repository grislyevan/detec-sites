import { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFormEndpoint() {
  return import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
}

function getFriendlyValidationMessage(value) {
  const trimmed = value.trim();
  if (!trimmed) return "We'd love to reach you—drop in your email.";
  if (!trimmed.includes('@')) return "Your email's missing the @—mind adding it?";
  if (!trimmed.includes('.')) return "Almost there—add the domain (e.g. you@company.com).";
  return "Double-check the format (e.g. you@company.com).";
}

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  const isValid = email.trim() !== '' && EMAIL_REGEX.test(email);
  const endpoint = getFormEndpoint();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!isValid) {
      setError(getFriendlyValidationMessage(email));
      return;
    }
    if (!endpoint) {
      setError("Form isn't wired up yet—add VITE_FORMSPREE_ENDPOINT to .env");
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "The internet hiccupped. Give it another try?");
        setStatus('error');
      }
    } catch {
      setError("The internet hiccupped. Give it another try?");
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="waitlist-success" role="status">
        <p>You're in! We'll ping you when the gates open.<span className="success-emoji" aria-hidden>🎉</span></p>
      </div>
    );
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
      <div className="waitlist-fields">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          placeholder="your email address"
          className={`waitlist-input ${isValid ? 'input-valid' : ''}`}
          aria-label="Email address"
          aria-invalid={!!error}
          aria-describedby={error ? 'waitlist-error' : undefined}
          disabled={status === 'loading'}
        />
        <button
          type="submit"
          className="btn-primary waitlist-submit"
          disabled={status === 'loading' || !isValid}
        >
          {status === 'loading' ? (
            <>
              <span className="loading-text">Securing your spot</span>
              <span className="loading-dots" aria-hidden>
                <span /><span /><span />
              </span>
            </>
          ) : (
            'Join the waitlist'
          )}
        </button>
      </div>
      {error && (
        <p id="waitlist-error" className="waitlist-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
