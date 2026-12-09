import { useCallback, useEffect, useState } from 'react';
import { api, ApiError } from '../../api/client';
import { errorMessage } from '../shared/useAdminData';

export type Admin = { id: number; name: string; email: string };
type Session = { admin: Admin | null; setupRequired: boolean };
const signedOut = { admin: null, setupRequired: false };

export function useAdminSession() {
  const [session, setSession] = useState<Session>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  const refresh = useCallback(async () => {
    setError('');
    try {
      setSession(await api<Session>('/admin/session'));
    } catch (error) {
      setError(errorMessage(error));
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const expire = useCallback(() => {
    setSession(signedOut);
    setError('Your session has expired. Please sign in again.');
  }, []);

  async function submit(values: FormData, signup: boolean) {
    setBusy(true);
    setError('');
    try {
      const route = signup ? '/admin/signup' : '/admin/login';
      const { admin } = await api<{ admin: Admin }>(route, 'POST', Object.fromEntries(values));

      if (signup) {
        setRegisteredEmail(admin.email);
        setSession(signedOut);
      } else {
        setRegisteredEmail('');
        setSession({ admin, setupRequired: false });
      }
    } catch (error) {
      if (signup && error instanceof ApiError && error.status === 409) {
        await refresh();
      }

      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    setError('');
    try {
      await api('/admin/logout', 'POST');
      setSession(signedOut);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) setSession(signedOut);
      else setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return { session, error, busy, registeredEmail, refresh, expire, submit, signOut, clearError: () => setError('') };
}
