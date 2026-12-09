import type { SpiceProduct } from '../../types';
import { Field, formGrid, input } from '../shared/forms';

const productFields = [
  ['subtitle', 'Subtitle'], ['origin', 'Origin'], ['agmarkBatch', 'Batch code'],
  ['curcuminOrVolatile', 'Curcumin / volatile oil'], ['millingTemp', 'Milling temperature'],
  ['fssaiLic', 'FSSAI licence'], ['ingredients', 'Ingredients'], ['storage', 'Storage'], ['shelfLife', 'Shelf life'],
] as const;
export const sensoryFields = [['aroma', 'Aroma'], ['flavor', 'Flavor'], ['culinaryUse', 'Culinary use']] as const;

export function ProductDetailsFields({ product }: { product?: SpiceProduct }) {
  return (
    <details className="rounded-xl border border-outline-variant/35 p-4">
      <summary className="cursor-pointer text-sm font-bold text-primary">Additional product details</summary>
      <div className={`mt-4 ${formGrid}`}>
        {productFields.map(([key, label]) => <Field key={key} label={label}><input className={input} name={key} maxLength={500} defaultValue={product?.[key]} /></Field>)}
        {sensoryFields.map(([key, label]) => <Field key={key} label={label}><input className={input} name={key} maxLength={500} defaultValue={product?.sensoryProfile?.[key]} /></Field>)}
        <Field label="Product badges (comma-separated)"><input className={input} name="badges" maxLength={244} defaultValue={product?.badges.join(', ')} /></Field>
        <Field label="Pungency">
          <select className={input} name="pungency" defaultValue={product?.pungency || ''}>
            <option value="">Unspecified</option><option>Mild Aromatic</option><option>Medium Spicy</option><option>Extra Fiery Kashmiri Hot</option>
          </select>
        </Field>
      </div>
    </details>
  );
}
