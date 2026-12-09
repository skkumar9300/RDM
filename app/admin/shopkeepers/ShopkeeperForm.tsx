import type { Shopkeeper } from '../../types';
import { Field, input, Editor, formGrid, type EditorProps } from '../shared/forms';

const shopkeeperFields = [
  ['shopName', 'Shop name', 'text', 160, true], ['ownerName', 'Owner name', 'text', 120, true],
  ['phone', 'Phone', 'tel', 20, true], ['email', 'Email', 'email', 254, false],
  ['city', 'City', 'text', 100, false], ['state', 'State', 'text', 100, false],
  ['pincode', 'Pincode', 'text', 6, false], ['gstin', 'GSTIN', 'text', 15, false],
] as const;

export function ShopkeeperForm({ record, busy, onCancel, onSave }: EditorProps<Shopkeeper>) {
  return (
    <Editor title={record ? 'Edit shopkeeper' : 'Add shopkeeper'} busy={busy} onCancel={onCancel} submit={data => {
      void onSave(Object.fromEntries(data));
    }}>
      <div className={formGrid}>
        {shopkeeperFields.map(([key, label, type, maxLength, required]) => (
          <Field key={key} label={label}><input className={input} name={key} type={type} maxLength={maxLength} required={required} defaultValue={record?.[key]} /></Field>
        ))}
      </div>
      <Field label="Address"><textarea className={input} name="address" rows={2} maxLength={500} defaultValue={record?.address} /></Field>
    </Editor>
  );
}
