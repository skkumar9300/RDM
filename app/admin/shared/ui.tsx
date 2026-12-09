import type { ReactNode } from 'react';

export const panel = 'rounded-2xl border border-outline-variant/35 bg-surface-container-lowest p-5 shadow-xs sm:p-6';

export const primary = 'inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-on-primary hover:opacity-90 disabled:opacity-50';
export const secondary = 'inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant px-4 py-2.5 text-sm font-bold text-primary hover:bg-surface-container disabled:opacity-50';
export const money = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

export function Icon({ name }: { name: string }) {
  return <span aria-hidden="true" className="material-symbols-outlined text-[21px]">{name}</span>;
}

export function Notice({ message }: { message: string }) {
  return <p role="alert" className="rounded-xl border border-error/25 bg-error-container/35 px-4 py-3 text-sm font-semibold text-error">{message}</p>;
}

export function PageTitle({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <section className={`${panel} flex flex-wrap items-center justify-between gap-4`}>
      <div>
        <h1 className="font-headline text-2xl font-bold text-primary sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-on-surface-variant">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export function PageStatus({ loading, error, retry }: { loading: boolean; error: string; retry: () => void }) {
  return <>
    {error && <Notice message={error} />}
    {loading && (error
      ? <button type="button" className={secondary} onClick={retry}>Retry loading data</button>
      : <p role="status">Loading admin data…</p>)}
  </>;
}

export function AddRecord({ children, onClick, disabled }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return <button type="button" className={primary} disabled={disabled} onClick={onClick}><Icon name="add" /> {children}</button>;
}

export function RecordActions({ edit, remove, disabled }: { edit: () => void; remove: () => void; disabled: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" className="font-bold text-primary hover:underline" disabled={disabled} onClick={edit}>Edit</button>
      <button type="button" className="font-bold text-error hover:underline" disabled={disabled} onClick={remove}>Delete</button>
    </div>
  );
}

export function DeleteRecord({ name, busy, cancel, confirm }: { name: string; busy: boolean; cancel: () => void; confirm: () => void }) {
  return (
    <div className={`${panel} flex flex-wrap items-center justify-between gap-3`}>
      <p className="text-sm font-semibold">Delete {name}?</p>
      <div className="flex gap-2">
        <button type="button" className={secondary} disabled={busy} onClick={cancel}>Cancel</button>
        <button type="button" className={`${primary} !bg-error`} disabled={busy} onClick={confirm}>{busy ? 'Deleting…' : 'Confirm delete'}</button>
      </div>
    </div>
  );
}
