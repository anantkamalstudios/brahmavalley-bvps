import { useState } from 'react';
import { Plus, Pencil, Trash2, ChevronRight } from 'lucide-react';
import { useResourceList, useResourceMutations } from '../lib/useResource';
import { Button, PageLoader, Field, Input, Card } from '../components/ui';
import { Modal, ConfirmDialog } from '../components/Modal';

const emptyItem = { label: '', link: '', external: false, sortOrder: 0, parentId: null };

export function Navigation() {
  const { data: tree, isLoading } = useResourceList('nav');
  const { create, update, remove } = useResourceMutations('nav', 'Menu item');
  const [editing, setEditing] = useState(null); // 'new' | item
  const [form, setForm] = useState(emptyItem);
  const [deleting, setDeleting] = useState(null);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function openNewGroup() { setForm({ ...emptyItem }); setEditing('new'); }
  function openNewChild(parentId) { setForm({ ...emptyItem, parentId }); setEditing('new'); }
  function openEdit(item) { setForm({ label: item.label, link: item.link || '', external: !!item.external, sortOrder: item.sortOrder, parentId: item.parentId ?? null, id: item.id }); setEditing(item); }

  async function save() {
    const body = { label: form.label, link: form.link || null, external: !!form.external, sortOrder: Number(form.sortOrder) || 0, parentId: form.parentId };
    if (editing === 'new') await create.mutateAsync(body);
    else await update.mutateAsync({ id: editing.id, body });
    setEditing(null);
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
          <h1 className="text-2xl font-bold text-gray-800">Navigation</h1>
          <p className="text-sm text-gray-500">Top-level groups and their dropdown links. Use “Sort order” to arrange.</p>
        </div>
        <Button onClick={openNewGroup}><Plus size={16} /> New group</Button>
      </div>

      <div className="space-y-4">
        {(tree || []).map((group) => (
          <Card key={group.id} title={group.label} actions={
            <div className="flex gap-1">
              <Button size="sm" variant="secondary" onClick={() => openNewChild(group.id)}><Plus size={13} /> Add link</Button>
              <button onClick={() => openEdit(group)} className="p-1.5 rounded text-gray-500 hover:bg-gray-200"><Pencil size={15} /></button>
              <button onClick={() => setDeleting(group)} className="p-1.5 rounded text-red-500 hover:bg-red-50"><Trash2 size={15} /></button>
            </div>
          }>
            {group.children?.length ? (
              <ul className="divide-y divide-gray-100">
                {group.children.map((child) => (
                  <li key={child.id} className="flex items-center justify-between py-2">
                    <span className="flex items-center gap-2 text-sm text-gray-700">
                      <ChevronRight size={14} className="text-gray-300" />
                      {child.label}
                      <span className="text-xs text-gray-400">{child.link}</span>
                    </span>
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(child)} className="p-1.5 rounded text-gray-500 hover:bg-gray-200"><Pencil size={14} /></button>
                      <button onClick={() => setDeleting(child)} className="p-1.5 rounded text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-gray-400">No links yet.</p>}
          </Card>
        ))}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)}
        title={editing === 'new' ? (form.parentId ? 'New link' : 'New group') : 'Edit item'}
        footer={<><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save} loading={create.isPending || update.isPending}>Save</Button></>}>
        <div className="space-y-4">
          <Field label="Label" required><Input value={form.label} onChange={(e) => set('label', e.target.value)} /></Field>
          {form.parentId !== null || editing?.parentId ? (
            <>
              <Field label="Link" hint="e.g. /president-desk or https://..."><Input value={form.link} onChange={(e) => set('link', e.target.value)} /></Field>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={!!form.external} onChange={(e) => set('external', e.target.checked)} /> External link (opens in new tab)
              </label>
            </>
          ) : (
            <p className="text-xs text-gray-400">Groups are dropdown headers and have no link of their own.</p>
          )}
          <Field label="Sort order"><Input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></Field>
        </div>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={confirmDelete} loading={remove.isPending}
        message={deleting?.children?.length ? 'Deleting this group also removes its links.' : 'Delete this menu item?'} />
    </div>
  );
}
