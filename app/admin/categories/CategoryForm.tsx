import type { Category } from '../../types';
import { Field, input, Editor, formGrid, type EditorProps } from '../shared/forms';

export function CategoryForm({ record, busy, onCancel, onSave }: EditorProps<Category>) {
  return (
    <Editor title={record ? 'Edit category' : 'Add category'} busy={busy} onCancel={onCancel} submit={data => {
      void onSave(Object.fromEntries(data));
    }}>
      <div className={formGrid}>
        <Field label="Category name"><input className={input} name="name" required maxLength={120} defaultValue={record?.name} /></Field>
        <Field label="Store section">
          <select className={input} name="productType" defaultValue={record?.productType || 'masala'}>
            <option value="masala">Masala</option><option value="grocery">Grocery</option>
          </select>
        </Field>
      </div>
      <Field label="Category image URL or catalog path"><input className={input} name="image" maxLength={2048} defaultValue={record?.image} /></Field>
      <Field label="Description"><textarea className={input} name="description" rows={2} maxLength={500} defaultValue={record?.description} /></Field>
    </Editor>
  );
}
