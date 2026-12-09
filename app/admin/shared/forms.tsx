import type { ReactNode } from 'react';
import { panel, primary, secondary } from './ui';

export const input = 'w-full rounded-lg border border-outline-variant/60 bg-surface px-3 py-2.5 text-sm text-on-surface outline-primary';

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block space-y-1.5 text-xs font-bold text-on-surface-variant"><span>{label}</span>{children}</label>;
}

export type EditorProps<T> = { record?: T; busy: boolean; onCancel: () => void; onSave: (value: unknown) => Promise<void> };
export const formGrid = 'grid gap-4 sm:grid-cols-2';
export const read = (form: FormData, key: string) => String(form.get(key) ?? '');

export function Editor({ title, children, busy, onCancel, submit }: {
  title: string; children: ReactNode; busy: boolean; onCancel: () => void; submit: (data: FormData) => void;
}) {
  return (
    <form className={`${panel} space-y-5`} onSubmit={event => {
      event.preventDefault();
      submit(new FormData(event.currentTarget));
    }}>
      <h2 className="font-headline text-xl font-bold text-primary">{title}</h2>
      <fieldset disabled={busy} className="min-w-0 space-y-4">{children}</fieldset>
      <div className="flex flex-wrap gap-2">
        <button className={primary} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        <button className={secondary} type="button" disabled={busy} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
