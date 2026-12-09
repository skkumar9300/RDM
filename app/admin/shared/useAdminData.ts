import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError } from '../../api/client';

export type PageProps = { onSessionExpired: () => void };
export const errorMessage = (error: unknown) => error instanceof Error
  ? error.message
  : 'Something went wrong. Please try again.';

export function useAdminData<T>(load: () => Promise<T>, onSessionExpired: () => void) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const latestRequest = useRef(0);

  const reportError = useCallback((error: unknown) => {
    if (error instanceof ApiError && error.status === 401) onSessionExpired();
    else setError(errorMessage(error));
  }, [onSessionExpired]);

  const refresh = useCallback(async () => {
    const request = ++latestRequest.current;
    setError('');
    try {
      const result = await load();
      if (request === latestRequest.current) setData(result);
    } catch (error) {
      if (request === latestRequest.current) reportError(error);
    }
  }, [load, reportError]);

  useEffect(() => {
    void refresh();
    return () => { latestRequest.current++; };
  }, [refresh]);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  }

  return { data, error, busy, refresh, run, clearError: () => setError('') };
}
