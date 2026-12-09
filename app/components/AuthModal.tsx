import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CustomerAuthForm } from './CustomerAuthForm';

export function AuthModal() {
  const { isAuthOpen } = useApp();
  return isAuthOpen ? <CustomerAccountDialog /> : null;
}

function CustomerAccountDialog() {
  const { setIsAuthOpen, currentUser, logoutCustomer } = useApp();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const close = () => setIsAuthOpen(false);

  async function signOut() {
    setSigningOut(true);
    setError('');
    try {
      await logoutCustomer();
      close();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not sign out.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 px-4 py-8 backdrop-blur-sm sm:items-center"
      onClick={close}>
      <div role="dialog" aria-modal="true" aria-labelledby="customer-account-title"
        onClick={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape') close(); }}
        className="relative w-full max-w-md rounded-2xl bg-surface-container-lowest p-6 shadow-2xl sm:p-8">
        <button type="button" onClick={close} className="absolute right-4 top-4 rounded-md p-1 text-outline hover:text-primary" aria-label="Close">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 id="customer-account-title" className="mb-5 font-headline text-2xl font-bold text-primary">Customer account</h2>

        {currentUser ? (
          <div className="space-y-4">
            <div>
              <p className="font-bold">{currentUser.name}</p>
              <p className="text-sm text-on-surface-variant">+91 {currentUser.phone}</p>
              {currentUser.shopName && <p className="text-sm text-on-surface-variant">{currentUser.shopName}</p>}
            </div>
            {error && <p role="alert" className="text-sm text-error">{error}</p>}
            <button type="button" disabled={signingOut} onClick={() => void signOut()}
              className="rounded-full border border-primary px-4 py-2 text-sm font-bold text-primary disabled:opacity-50">
              {signingOut ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        ) : <CustomerAuthForm onSuccess={close} />}
      </div>
    </div>
  );
}
