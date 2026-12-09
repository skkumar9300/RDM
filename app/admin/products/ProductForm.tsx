import { useState } from 'react';
import type { Category, SpiceProduct } from '../../types';
import { Field, input, Editor, formGrid, read, type EditorProps } from '../shared/forms';
import { ProductDetailsFields, sensoryFields } from './ProductDetailsFields';
import { draftPack, ProductPackFields, stockUnit, type DraftPack } from './ProductPackFields';

export function ProductForm({ record, categories, busy, onCancel, onSave }: EditorProps<SpiceProduct> & { categories: Category[] }) {
  const [unit, setUnit] = useState<NonNullable<SpiceProduct['unitType']>>(record?.unitType || 'weight');
  const [packs, setPacks] = useState(() => record ? record.packSizes.map(draftPack) : [draftPack(undefined, 0)]);
  const [defaultKey, setDefaultKey] = useState(() => Math.max(0, record?.packSizes.findIndex(pack => pack.size === record.defaultPackSize) ?? 0));
  const updatePack = (key: number, patch: Partial<DraftPack>) =>
    setPacks(current => current.map(pack => pack.key === key ? { ...pack, ...patch } : pack));

  const addPack = () => setPacks(current => [...current, draftPack(undefined, Math.max(...current.map(pack => pack.key)) + 1)]);
  const removePack = (key: number) => {
    const remaining = packs.filter(pack => pack.key !== key);
    setPacks(remaining);
    if (defaultKey === key) setDefaultKey(remaining[0].key);
  };

  return (
    <Editor title={record ? 'Edit product' : 'Add product'} busy={busy} onCancel={onCancel} submit={data => {
      void onSave({
        ...Object.fromEntries(data), categoryId: Number(data.get('categoryId')), stockKg: Number(data.get('stockKg')), expectedStock: record?.stockKg,
        unitType: unit, featured: data.has('featured'), badges: read(data, 'badges').split(',').map(badge => badge.trim()).filter(Boolean),
        defaultPackSize: packs.find(pack => pack.key === defaultKey)?.size.trim(),
        packSizes: packs.map(pack => ({
          size: pack.size.trim(), price: Number(pack.price), stockPerPack: Number(pack.stockPerPack),
          originalPrice: pack.originalPrice ? Number(pack.originalPrice) : undefined, popular: pack.popular,
        })),
        sensoryProfile: Object.fromEntries(sensoryFields.map(([key]) => [key, read(data, key)])),
      });
    }}>
      <div className={formGrid}>
        <Field label="Product name"><input className={input} name="name" required maxLength={160} defaultValue={record?.name} /></Field>
        <Field label="SKU"><input className={input} name="sku" required maxLength={80} defaultValue={record?.sku} /></Field>
        <Field label="Category">
          <select className={input} name="categoryId" required defaultValue={record?.categoryId || ''}>
            <option value="" disabled>Select a category</option>
            {categories.map(category => <option key={category.id} value={category.id}>{category.name} · {category.productType}</option>)}
          </select>
        </Field>
        <Field label="Product image URL or catalog path"><input className={input} name="image" required maxLength={2048} defaultValue={record?.image} /></Field>
        <Field label="Stock unit">
          <select className={input} value={unit} onChange={event => setUnit(event.target.value as typeof unit)}>
            <option value="weight">Kilograms</option><option value="pieces">Pieces</option><option value="packets">Packets</option>
          </select>
        </Field>
        <Field label={`Available stock (${stockUnit(unit)})`}>
          <input className={input} name="stockKg" type="number" min="0" max="999999999" step={unit === 'weight' ? '0.001' : '1'} required defaultValue={record?.stockKg ?? ''} />
        </Field>
      </div>
      <Field label="Description"><textarea className={input} name="description" rows={3} maxLength={5000} defaultValue={record?.description} /></Field>
      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="featured" defaultChecked={record?.featured ?? true} /> Feature on the storefront homepage</label>

      <ProductPackFields unit={unit} packs={packs} defaultKey={defaultKey} chooseDefault={setDefaultKey}
        updatePack={updatePack} addPack={addPack} removePack={removePack} />
      <ProductDetailsFields product={record} />
    </Editor>
  );
}
