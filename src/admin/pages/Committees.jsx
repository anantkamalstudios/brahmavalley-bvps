import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Users } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { useResourceList, useResourceMutations } from '../lib/useResource';
import { Button, PageLoader, EmptyState, Field, Input, Select } from '../components/ui';
import { Modal, ConfirmDialog } from '../components/Modal';
import { RichTextEditor } from '../components/RichTextEditor';

const emptyCommittee = { slug: '', name: '', description: '', heroId: null, sortOrder: 0 };
const emptyMember = { name: '', role: 'Member', designation: '', contact: '', sortOrder: 0 };

function MembersModal({ committee, onClose }) {
  const qc = useQueryClient();
  const [members, setMembers] = useState(committee.members || []);
  const [form, setForm] = useState(emptyMember);
  const [editingId, setEditingId] = useState(null);
  const refresh = () => qc.invalidateQueries({ queryKey: ['admin', 'committees'] });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function reload() {
    const data = await api.get(`/admin/committees/${committee.id}`).then((r) => r.data.data);
    setMembers(data.members || []);
    refresh();
  }

  async function save() {
    try {
      const body = { name: form.name, role: form.role, designation: form.designation, contact: form.contact, sortOrder: Number(form.sortOrder) || 0 };
      if (editingId) await api.put(`/admin/committees/${committee.id}/members/${editingId}`, body);
      else await api.post(`/admin/committees/${committee.id}/members`, body);
      setForm(emptyMember); setEditingId(null);
      await reload();
      toast.success('Saved');
    } catch (e) { toast.error(errMessage(e)); }
  }

  async function del(id) {
    try { await api.delete(`/admin/committees/${committee.id}/members/${id}`); await reload(); toast.success('Removed'); }
    catch (e) { toast.error(errMessage(e)); }
  }

  return (
    <Modal open onClose={onClose} size="lg" title={`Members — ${committee.name}`}>
      <div className="space-y-4">
        {members.length ? (
          <table className="w-full text-sm">
            <thead><tr className="text-xs text-gray-500 uppercase"><th className="text-left py-1">Name</th><th className="text-left">Role</th><th className="text-left">Designation</th><th className="text-left">Contact</th><th></th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="py-2">{m.name}</td><td>{m.role}</td><td>{m.designation}</td><td>{m.contact}</td>
                  <td className="text-right">
                    <button onClick={() => { setForm(m); setEditingId(m.id); }} className="p-1 text-gray-500 hover:bg-gray-100 rounded"><Pencil size={14} /></button>
                    <button onClick={() => del(m.id)} className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="text-sm text-gray-400">No members yet.</p>}

        <div className="border-t border-gray-100 pt-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">{editingId ? 'Edit member' : 'Add member'}</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Name" required><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
            <Field label="Role"><Input value={form.role} onChange={(e) => set('role', e.target.value)} /></Field>
            <Field label="Designation"><Input value={form.designation} onChange={(e) => set('designation', e.target.value)} /></Field>
            <Field label="Contact / Email"><Input value={form.contact} onChange={(e) => set('contact', e.target.value)} /></Field>
          </div>
          <div className="flex gap-2 mt-3">
            <Button size="sm" onClick={save}>{editingId ? 'Update' : 'Add'}</Button>
            {editingId && <Button size="sm" variant="secondary" onClick={() => { setForm(emptyMember); setEditingId(null); }}>Cancel</Button>}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function Committees() {
  const { data, isLoading } = useResourceList('committees');
  const { data: heroes } = useResourceList('heroes');
  const { create, update, remove } = useResourceMutations('committees', 'Committee');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCommittee);
  const [deleting, setDeleting] = useState(null);
  const [membersOf, setMembersOf] = useState(null);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function openNew() { setForm(emptyCommittee); setEditing('new'); }
  function openEdit(row) { setForm({ slug: row.slug, name: row.name, description: row.description || '', heroId: row.heroId ?? null, sortOrder: row.sortOrder }); setEditing(row); }

  async function save() {
    const body = { slug: form.slug, name: form.name, description: form.description, heroId: form.heroId || null, sortOrder: Number(form.sortOrder) || 0 };
    if (editing === 'new') await create.mutateAsync(body);
    else await update.mutateAsync({ id: editing.id, body });
    setEditing(null);
  }

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Committees</h1>
        <Button onClick={openNew}><Plus size={16} /> New</Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {!data?.length ? <EmptyState title="No committees" /> : (
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 text-xs text-gray-500 uppercase"><th className="text-left px-4 py-3">Name</th><th className="text-left px-4 py-3">Slug</th><th className="text-left px-4 py-3">Members</th><th className="text-right px-4 py-3">Actions</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800">{row.name}</td>
                  <td className="px-4 py-3 text-gray-500">{row.slug}</td>
                  <td className="px-4 py-3 text-gray-500">{row.members?.length ?? 0}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setMembersOf(row)} className="p-1.5 rounded text-blue-600 hover:bg-blue-50" title="Members"><Users size={15} /></button>
                      <button onClick={() => openEdit(row)} className="p-1.5 rounded text-gray-500 hover:bg-gray-200"><Pencil size={15} /></button>
                      <button onClick={() => setDeleting(row)} className="p-1.5 rounded text-red-500 hover:bg-red-50"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} size="lg"
        title={editing === 'new' ? 'New Committee' : 'Edit Committee'}
        footer={<><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save} loading={create.isPending || update.isPending}>Save</Button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Name" required><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
            <Field label="Slug" required hint="URL id, e.g. anti-ragging-committee"><Input value={form.slug} onChange={(e) => set('slug', e.target.value)} /></Field>
          </div>
          <Field label="Hero section">
            <Select value={form.heroId || ''} onChange={(e) => set('heroId', e.target.value || null)}>
              <option value="">— None —</option>
              {(heroes || []).map((h) => <option key={h.id} value={h.id}>{h.key} — {h.title}</option>)}
            </Select>
          </Field>
          <Field label="Description"><RichTextEditor value={form.description} onChange={(html) => set('description', html)} /></Field>
          <Field label="Sort order"><Input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></Field>
        </div>
      </Modal>

      {membersOf && <MembersModal committee={membersOf} onClose={() => setMembersOf(null)} />}

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={async () => { await remove.mutateAsync(deleting.id); setDeleting(null); }} loading={remove.isPending}
        message="Delete this committee and all its members?" />
    </div>
  );
}
