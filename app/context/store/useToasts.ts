import { useState } from 'react';

type ToastType = 'success' | 'info' | 'error';
export type ShowToast = (message: string, type?: ToastType) => void;

export function useToasts() {
  const [toasts, setToasts] = useState<{ id: string; message: string; type: ToastType }[]>([]);

  const showToast: ShowToast = (message, type = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2);
    setToasts(previous => [...previous, { id, message, type }]);
    window.setTimeout(() => removeToast(id), 3500);
  };
  const removeToast = (id: string) => setToasts(previous => previous.filter(toast => toast.id !== id));

  return { toasts, showToast, removeToast };
}
