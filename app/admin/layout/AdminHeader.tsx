import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function AdminHeader({ name, section }: { name: string; section: string }) {
  const { setActiveView } = useApp();
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();

  return (
    <header className="flex min-h-[4.5rem] items-center justify-between gap-3 border-b border-[#e5e9e0] bg-white px-4 py-3 sm:px-7">
      <div className="flex min-w-0 items-center gap-1.5 text-sm sm:gap-2">
        <span className="hidden text-[#58645b] sm:inline">Admin</span>
        <ChevronRight size={15} className="hidden text-[#767e75] sm:block" aria-hidden="true" />
        <span className="truncate font-bold">{section}</span>
      </div>
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button type="button" onClick={() => setActiveView('home')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#dfe5dc] px-3 py-2 text-xs font-bold text-[#354a3b] hover:bg-[#f0f4ee] sm:text-sm">
          View store <ArrowUpRight size={14} aria-hidden="true" />
        </button>
        <div title={name} className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8eee1] text-xs font-extrabold text-[#334b35]" aria-label={name}>
          {initials}
        </div>
      </div>
    </header>
  );
}
