import type { ReactNode } from 'react';

export function AdminTable({ headers, rows, empty }: { headers: string[]; rows: { id: string | number; cells: ReactNode[] }[]; empty: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-outline-variant/35 bg-surface-container-lowest">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-container-low text-xs font-bold text-on-surface-variant">
          <tr>{headers.map(label => <th scope="col" className="whitespace-nowrap px-4 py-3" key={label}>{label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/25">
          {rows.map(row => <tr key={row.id}>{row.cells.map((cell, index) => <td key={index} className="px-4 py-3 align-middle">{cell}</td>)}</tr>)}
          {!rows.length && <tr><td colSpan={headers.length} className="px-4 py-10 text-center text-on-surface-variant">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
