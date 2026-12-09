import { useState } from 'react';
import { api } from '../../api/client';
import { useApp } from '../../context/AppContext';
import { useAdminData } from './useAdminData';

type RecordId = string | number;

export function useRecords<T>(section: 'categories' | 'products' | 'shopkeepers', load: () => Promise<T>, onSessionExpired: () => void) {
  const page = useAdminData(load, onSessionExpired);
  const { refreshCatalog, showToast } = useApp();
  const [editor, setEditor] = useState<RecordId | null>(null);
  const [deleting, setDeleting] = useState<{ id: RecordId; name: string } | null>(null);
  const path = '/admin/' + section;

  function openEditor(id: RecordId) {
    page.clearError();
    setDeleting(null);
    setEditor(id);
  }

  function closeEditor() {
    page.clearError();
    setEditor(null);
  }

  function confirmDelete(id: RecordId, name: string) {
    closeEditor();
    setDeleting({ id, name });
  }

  function cancelDelete() {
    page.clearError();
    setDeleting(null);
  }

  async function reload() {
    await page.refresh();
    if (section !== 'shopkeepers') await refreshCatalog();
  }

  function save(value: unknown) {
    if (editor === null) return Promise.resolve();
    return page.run(async () => {
      if (editor === 'new') await api(path, 'POST', value);
      else await api(path + '/' + encodeURIComponent(editor), 'PUT', value);
      closeEditor();
      showToast(editor === 'new' ? 'Record added.' : 'Changes saved.');
      await reload();
    });
  }

  function remove() {
    if (!deleting) return;
    void page.run(async () => {
      await api(path + '/' + encodeURIComponent(deleting.id), 'DELETE');
      cancelDelete();
      showToast('Record deleted.', 'info');
      await reload();
    });
  }

  return { ...page, editor, deleting, openEditor, closeEditor, confirmDelete, cancelDelete, save, remove };
}
