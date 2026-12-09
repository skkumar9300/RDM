import type { PackSizeOption, SpiceProduct } from '../../types';
import { Field, input } from '../shared/forms';
import { secondary } from '../shared/ui';

export const stockUnit = (unit: SpiceProduct['unitType']) => unit === 'pieces' || unit === 'packets' ? unit : 'kg';

export type DraftPack = { key: number; size: string; price: string; originalPrice: string; stockPerPack: string; popular: boolean };
export function draftPack(option: PackSizeOption | undefined, key: number): DraftPack {
  return {
    key, size: option?.size || '', price: String(option?.price ?? ''), originalPrice: String(option?.originalPrice ?? ''),
    stockPerPack: String(option?.stockPerPack ?? ''), popular: option?.popular ?? false,
  };
}

type Unit = NonNullable<SpiceProduct['unitType']>;
type Props = {
  unit: Unit;
  packs: DraftPack[];
  defaultKey: number;
  chooseDefault: (key: number) => void;
  updatePack: (key: number, patch: Partial<DraftPack>) => void;
  addPack: () => void;
  removePack: (key: number) => void;
};

export function ProductPackFields({ unit, packs, defaultKey, chooseDefault, updatePack, addPack, removePack }: Props) {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-primary">Pack sizes and prices</h3>
      {packs.map((pack, index) => (
        <div key={pack.key} className="rounded-xl border border-outline-variant/35 bg-surface-container-low p-3">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Field label="Pack name"><input className={input} required maxLength={60} placeholder="250g" value={pack.size} onChange={event => updatePack(pack.key, { size: event.target.value })} /></Field>
            <Field label="Selling price (₹)"><input className={input} type="number" min="0.01" max="99999999" step="0.01" required value={pack.price} onChange={event => updatePack(pack.key, { price: event.target.value })} /></Field>
            <Field label="Original price (₹)"><input className={input} type="number" min={pack.price || '0.01'} max="99999999" step="0.01" value={pack.originalPrice} onChange={event => updatePack(pack.key, { originalPrice: event.target.value })} /></Field>
            <Field label={`Stock per pack (${stockUnit(unit)})`}><input className={input} type="number" min={unit === 'weight' ? '0.001' : '1'} max="999999" step={unit === 'weight' ? '0.001' : '1'} required placeholder={unit === 'weight' ? '0.25' : '1'} value={pack.stockPerPack} onChange={event => updatePack(pack.key, { stockPerPack: event.target.value })} /></Field>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <label className="flex items-center gap-2"><input type="radio" name="defaultPack" checked={defaultKey === pack.key} onChange={() => chooseDefault(pack.key)} /> Default pack</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={pack.popular} onChange={event => updatePack(pack.key, { popular: event.target.checked })} /> Popular pack</label>
            {packs.length > 1 && <button type="button" className="ml-auto text-error" aria-label={`Remove pack ${index + 1}`} onClick={() => removePack(pack.key)}>Remove</button>}
          </div>
        </div>
      ))}
      {packs.length < 20 && <button type="button" className={secondary} onClick={addPack}>Add pack size</button>}
    </div>
  );
}
