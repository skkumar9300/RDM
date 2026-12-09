import { useRef, useState, type FormEvent } from 'react';
import { useApp } from '../context/AppContext';

const inputClass = 'mt-1.5 block w-full rounded-lg border border-outline-variant/60 bg-surface px-3 py-2.5 text-sm focus:outline-2 focus:outline-primary';

export function CustomerAuthForm({ onSuccess }: { onSuccess?: () => void }) {
  const { signInCustomer, customerSessionLoading, customerSessionError, refreshCustomerSession } = useApp();
  const [registering, setRegistering] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const requestPending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestPending.current) return;

    requestPending.current = true;
    setSubmitting(true);
    setError('');

    try {
      await signInCustomer(new FormData(event.currentTarget), registering);
      onSuccess?.();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not sign in. Please try again.');
    } finally {
      requestPending.current = false;
      setSubmitting(false);
    }
  }

  if (customerSessionLoading) {
    return <p role="status" className="text-sm text-on-surface-variant">Checking your account…</p>;
  }

  if (customerSessionError) {
    return (
      <div className="space-y-3">
        <p role="alert" className="text-sm font-medium text-error">{customerSessionError}</p>
        <button type="button" className="font-bold text-primary underline" onClick={() => void refreshCustomerSession()}>Try again</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {registering && (
        <label className="block text-sm font-bold">
          Full name
          <input className={inputClass} name="name" autoComplete="name" maxLength={120} required />
        </label>
      )}
      <label className="block text-sm font-bold">
        Mobile number
        <input className={inputClass} name="phone" type="tel" autoComplete="username"
          inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required />
      </label>
      <label className="block text-sm font-bold">
        Password
        <input key={String(registering)} className={inputClass} name="password" type="password"
          autoComplete={registering ? 'new-password' : 'current-password'}
          minLength={registering ? 12 : undefined} maxLength={128} required />
        {registering && <span className="mt-1 block text-xs font-normal text-on-surface-variant">Use at least 12 characters.</span>}
      </label>
      {error && <p role="alert" className="rounded-lg bg-error-container/35 p-3 text-sm text-error">{error}</p>}
      <button type="submit" disabled={submitting}
        className="w-full rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-on-primary disabled:opacity-50">
        {submitting ? 'Please wait…' : registering ? 'Create customer account' : 'Sign in'}
      </button>
      <button type="button" disabled={submitting}
        onClick={() => { setError(''); setRegistering(!registering); }}
        className="block w-full text-center text-sm font-bold text-primary underline-offset-4 hover:underline">
        {registering ? 'Already registered? Sign in' : 'New customer? Create an account'}
      </button>
    </form>
  );
}
