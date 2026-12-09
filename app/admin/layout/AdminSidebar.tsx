import { Flame, Layers3, LayoutDashboard, LogOut, Package, ReceiptText, Store } from 'lucide-react';

export const adminSections = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ReceiptText },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: Layers3 },
  { id: 'shopkeepers', label: 'Shopkeepers', icon: Store },
] as const;

export type Section = typeof adminSections[number]['id'];

type Props = {
  section: Section;
  navigate: (section: Section) => void;
  busy: boolean;
  signOut: () => void;
};

export function AdminSidebar({ section, navigate, busy, signOut }: Props) {
  return (
    <aside className="relative flex flex-col bg-[#1c2f25] px-4 py-4 text-[#f2f4ee] lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:px-5 lg:py-7">
      <div className="flex min-h-10 items-center gap-3 pr-14 lg:pr-0">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eed594] text-[#273a2b]">
          <Flame size={21} strokeWidth={2.25} aria-hidden="true" />
        </span>
        <span className="font-headline text-lg font-bold tracking-tight">Rajdhara Masale</span>
      </div>

      <nav aria-label="Admin navigation" className="mt-4 grid grid-cols-2 gap-1.5 min-[380px]:grid-cols-3 sm:flex sm:flex-wrap lg:mt-10 lg:flex-1 lg:flex-col">
        {adminSections.map(({ id, label, icon: Icon }) => {
          const current = section === id;

          return (
            <button key={id} type="button" aria-current={current ? 'page' : undefined} onClick={() => navigate(id)}
              className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl border px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#eed594] ${current
                ? 'border-[#4b674e] bg-[#334d39] font-bold text-[#f6e2ab]'
                : 'border-transparent font-semibold text-[#d4ded4] hover:bg-[#293e30] hover:text-white'}`}>
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>

      <button type="button" aria-label="Sign out" disabled={busy} onClick={signOut}
        className="absolute right-4 top-4 inline-flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[#d4ded4] hover:bg-[#293e30] hover:text-white disabled:opacity-50 lg:static lg:mt-6 lg:w-full">
        <LogOut size={18} aria-hidden="true" />
        <span className="hidden lg:inline">Sign out</span>
      </button>
    </aside>
  );
}
