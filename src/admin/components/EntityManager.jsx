import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useResourceList, useResourceMutations } from '../lib/useResource';
import { Button, PageLoader, EmptyState } from './ui';
import { Modal, ConfirmDialog } from './Modal';

/**
 * Generic list + create/edit/delete manager for a resource.
 *
 *   columns   — [{ key, label, render?(row) }]
 *   emptyForm — initial form object for "new"
 *   toPayload — optional (form) => body sent to the API (defaults to form)
 *   renderForm — (form, setField, setForm) => form JSX
 */
export function EntityManager({
  resource, label, title, description, columns, emptyForm, renderForm, toPayload,
  modalSize = 'md',
}) {
  const { data, isLoading } = useResourceList(resource);
  const { create, update, remove } = useResourceMutations(resource, label);
  const [editing, setEditing] = useState(null); // null | 'new' | row
  const [form, setForm] = useState(emptyForm);
  const [deleting, setDeleting] = useState(null);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  function openNew() { setForm(emptyForm); setEditing('new'); }
  function openEdit(row) { setForm({ ...emptyForm, ...row }); setEditing(row); }
  function close() { setEditing(null); }

  async function save() {
    const body = toPayload ? toPayload(form) : form;
    if (editing === 'new') await create.mutateAsync(body);
    else await update.mutateAsync({ id: editing.id, body });
    close();
  }

  async function confirmDelete() {
    await remove.mutateAsync(deleting.id);
    setDeleting(null);
  }

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          {description && <p className="text-sm text-gray-500">{description}</p>}
        </div>
        <Button onClick={openNew}><Plus size={16} /> New</Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {!data?.length ? (
          <EmptyState title={`No ${label.toLowerCase()} yet`}>Click “New” to add one.</EmptyState>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  {columns.map((c) => <th key={c.key} className="px-4 py-3 text-left font-semibold">{c.label}</th>)}
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50">
                    {columns.map((c) => (
                      <td key={c.key} className="px-4 py-3 text-gray-700">
                        {c.render ? c.render(row) : String(row[c.key] ?? '')}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => openEdit(row)} className="p-1.5 rounded text-gray-500 hover:bg-gray-200" title="Edit"><Pencil size={15} /></button>
                        <button onClick={() => setDeleting(row)} className="p-1.5 rounded text-red-500 hover:bg-red-50" title="Delete"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={!!editing}
        onClose={close}
        size={modalSize}
        title={editing === 'new' ? `New ${label}` : `Edit ${label}`}
        footer={
          <>
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button onClick={save} loading={create.isPending || update.isPending}>Save</Button>
          </>
        }
      >
        <div className="space-y-4">{editing && renderForm(form, setField, setForm)}</div>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        loading={remove.isPending}
        message={`Delete this ${label.toLowerCase()}? This cannot be undone.`}
      />
    </div>
  );
}
