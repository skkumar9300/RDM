import { ArrowLeft, ArrowRight, CheckCircle2, Flame, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Notice } from '../shared/ui';

type Props = {
  ready: boolean;
  canRegister: boolean;
  busy: boolean;
  error: string;
  registeredEmail: string;
  clearError: () => void;
  retry: () => void;
  submit: (data: FormData, signup: boolean) => void;
};

const fieldStyle = 'mt-2 block w-full rounded-xl border border-[#dce2d9] bg-[#f8f9f6] px-3.5 py-3 text-sm text-[#19221c] placeholder:text-[#737d74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386343]';

export function AdminSignIn({ ready, canRegister, busy, error, registeredEmail, clearError, retry, submit }: Props) {
  const { setActiveView } = useApp();
  const [registering, setRegistering] = useState(false);
  const signup = canRegister && registering;

  function switchForm(next: boolean) {
    clearError();
    setRegistering(next);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eef2eb] px-5 py-6 font-body text-[#19221c] sm:px-10 sm:py-8">
      <button type="button" onClick={() => setActiveView('home')}
        className="inline-flex w-fit items-center gap-2 rounded-lg px-2 py-2 text-sm font-bold text-[#365440] hover:bg-[#dfe8dc]">
        <ArrowLeft size={16} aria-hidden="true" /> Back to store
      </button>

      <div className="mx-auto my-auto w-full max-w-[440px] py-8">
        <section className="rounded-[1.75rem] border border-[#e0e6dd] bg-white p-6 shadow-[0_16px_55px_-38px_#24382b] sm:p-9">
          <div className="mb-7 flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#223e2e] text-[#f5db94]">
              <Flame size={21} aria-hidden="true" />
            </span>
            <span className="font-headline text-lg font-bold">Rajdhara Masale</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight">{signup ? 'Create the first admin' : 'Admin sign in'}</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#525d53]">
            {signup ? 'Create a store administrator, then sign in with your new account.' : 'Sign in to manage your catalog and orders.'}
          </p>

          <div className="mt-5 space-y-3">
            {error && <Notice message={error} />}
            {registeredEmail && !signup && !error && (
              <p role="status" className="flex items-center gap-2 rounded-xl bg-[#e8f1e6] px-3.5 py-3 text-sm font-semibold text-[#2f5738]">
                <CheckCircle2 className="shrink-0" size={18} aria-hidden="true" /> Account created. Sign in to continue.
              </p>
            )}
            {!ready && (error
              ? <button type="button" className="rounded-lg border border-[#dce2d9] px-3 py-2 text-sm font-semibold" onClick={retry}>Try again</button>
              : <p role="status" className="text-sm text-[#525d53]">Checking account status…</p>)}
          </div>

          <form key={signup ? 'signup' : 'login'} className="mt-5 space-y-4" onSubmit={event => {
            event.preventDefault();
            submit(new FormData(event.currentTarget), signup);
          }}>
            {signup && (
              <label className="block text-sm font-semibold">
                Full name
                <input className={fieldStyle} name="name" autoComplete="name" maxLength={120} required />
              </label>
            )}
            <label className="block text-sm font-semibold">
              Email
              <input className={fieldStyle} name="email" type="email" autoComplete="username"
                defaultValue={registeredEmail} placeholder="you@example.com" maxLength={254} required />
            </label>
            <label className="block text-sm font-semibold">
              Password
              <input className={fieldStyle} name="password" type="password"
                autoComplete={signup ? 'new-password' : 'current-password'} minLength={signup ? 12 : undefined} maxLength={128} required />
              {signup && <span className="mt-1.5 block text-xs font-normal text-[#525d53]">Use at least 12 characters.</span>}
            </label>
            {signup && (
              <label className="block text-sm font-semibold">
                First-time setup key
                <input className={fieldStyle} name="setupKey" type="password" autoComplete="off" maxLength={512} required />
                <span className="mt-1.5 block text-xs font-normal text-[#525d53]">Use the ADMIN_SETUP_KEY value in the project’s .env file.</span>
              </label>
            )}
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#264732] px-4 py-3 text-sm font-bold text-white hover:bg-[#355b41] disabled:opacity-50" disabled={!ready || busy}>
              {busy ? 'Please wait…' : signup ? 'Create admin account' : 'Sign in'}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>

          {canRegister && (
            <button type="button" disabled={busy} onClick={() => switchForm(!signup)}
              className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg py-1 text-sm font-bold text-[#365b40] underline-offset-4 hover:underline disabled:opacity-50">
              {signup ? <ArrowLeft size={15} aria-hidden="true" /> : <LockKeyhole size={15} aria-hidden="true" />}
              {signup ? 'Back to sign in' : 'Create first admin'}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
