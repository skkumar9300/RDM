import { ChartNoAxesColumnIncreasing, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { AdminDashboard } from '../../types';
import { money } from '../shared/ui';

const shortDate = new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const compactValue = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 1,
});
const wholeNumber = new Intl.NumberFormat('en-IN');

export function OrderActivity({ activity }: { activity: AdminDashboard['activity'] }) {
  const [days, setDays] = useState(7);
  const [metric, setMetric] = useState<'value' | 'orders'>('value');
  const visibleDays = activity.slice(-days);
  const values = visibleDays.map(day => day[metric]);
  const total = values.reduce((sum, value) => sum + value, 0);
  const maximum = Math.max(0, ...values);
  const compact = metric === 'value' ? compactValue : wholeNumber;
  const step = Math.max(1, Math.ceil(maximum / 4));
  const ticks = [step * 4, step * 3, step * 2, step, 0];
  const first = visibleDays[0];
  const last = visibleDays.at(-1);
  const middle = visibleDays[Math.floor(visibleDays.length / 2)];

  return (
    <section className="rounded-2xl border border-[#e0e6dd] bg-white px-4 py-5 sm:p-5" aria-labelledby="activity-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="activity-heading" className="text-base font-extrabold tracking-tight">Order activity</h2>
        <label className="relative inline-flex shrink-0 items-center">
          <span className="sr-only">Activity date range</span>
          <select value={days} onChange={event => setDays(Number(event.target.value))}
            className="appearance-none rounded-lg border border-[#e0e6dd] bg-[#f8faf7] py-2 pr-8 pl-3 text-xs font-bold text-[#3b5041]">
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 text-[#4e5f50]" size={14} aria-hidden="true" />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div aria-live="polite">
          <p className="text-2xl font-extrabold tracking-tight">{metric === 'value' ? money(total) : wholeNumber.format(total)}</p>
          <p className="mt-1 text-xs font-medium text-[#5b665e]">{metric === 'value' ? 'Order value in this period' : 'Orders placed in this period'}</p>
        </div>
        <div aria-label="Chart metric" role="group" className="inline-flex gap-0.5 rounded-lg bg-[#eef2eb] p-0.5">
          {(['value', 'orders'] as const).map(option => (
            <button key={option} type="button" aria-pressed={metric === option} onClick={() => setMetric(option)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-bold ${metric === option ? 'bg-white text-[#294b35] shadow-sm' : 'text-[#58685a] hover:bg-white/60'}`}>
              {option === 'value' ? 'Value' : 'Orders'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
        <div aria-hidden="true" className="flex h-36 flex-col justify-between pb-px text-right text-[10px] font-semibold text-[#616e63]">
          {ticks.map(tick => <span key={tick}>{maximum > 0 || tick === 0 ? compact.format(tick) : '\u00a0'}</span>)}
        </div>
        <div className="relative h-36">
          <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between">
            {ticks.map(tick => <div key={tick} className="border-t border-dashed border-[#e4eae0]" />)}
          </div>
          {total === 0 ? (
            <div className="absolute inset-0 grid place-items-center">
              <p className="flex items-center gap-2 rounded-full bg-[#f1f5ee] px-3 py-2 text-xs font-semibold text-[#4b6050]">
                <ChartNoAxesColumnIncreasing size={15} aria-hidden="true" />
                {metric === 'value' ? 'No order value in this period' : 'No orders in this period'}
              </p>
            </div>
          ) : (
            <div className="relative flex h-full items-end gap-1 px-1 sm:gap-2">
              {visibleDays.map(day => {
                const value = day[metric];
                const label = shortDate.format(new Date(day.date)) + ' · ' + (metric === 'value' ? money(value) : wholeNumber.format(value) + ' orders');

                return (
                  <div key={day.date} className="flex h-full min-w-0 flex-1 items-end justify-center" title={label} role="img" aria-label={label}>
                    <span className="w-full max-w-12 rounded-t-[4px] bg-[#6f9270] transition-[height] duration-200 hover:bg-[#2e573c]"
                      style={{ height: value > 0 ? Math.max(2, 100 * value / ticks[0]) + '%' : '0' }} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="col-start-2 mt-2 flex justify-between gap-2 text-[10px] font-semibold text-[#616e63] sm:text-xs" aria-hidden="true">
          {first && <span>{shortDate.format(new Date(first.date))}</span>}
          {middle && <span>{shortDate.format(new Date(middle.date))}</span>}
          {last && <span>{shortDate.format(new Date(last.date))}</span>}
        </div>
      </div>
    </section>
  );
}
