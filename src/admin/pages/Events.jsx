import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Images } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { useResourceList, useResourceMutations } from '../lib/useResource';
import { Button, PageLoader, EmptyState, Field, Input, Select } from '../components/ui';
import { Modal, ConfirmDialog } from '../components/Modal';
import { RichTextEditor } from '../components/RichTextEditor';
import { MediaPicker } from '../components/MediaPicker';
import { IMG } from '../imageSizes';

const CATEGORIES = ['ACTIVITY', 'CELEBRATION', 'ACHIEVEMENT'];
const emptyEvent = { slug: '', title: '', description: '', category: 'CELEBRATION', eventDate: '', heroId: null, sortOrder: 0 };

function GalleryModal({ event, onClose }) {
  const qc = useQueryClient();
  const [images, setImages] = useState(event.images || []);
  const [picking, setPicking] = useState(false);

  async function reload() {
    const data = await api.get(`/admin/events/${event.id}`).then((r) => r.data.data);
    setImages(data.images || []);
    qc.invalidateQueries({ queryKey: ['admin', 'events'] });
  }

  async function addImage(media) {
    try {
      await api.post(`/admin/events/${event.id}/images`, { mediaId: media.id, caption: '', sortOrder: images.length });
      await reload();
      toast.success('Image added');
    } catch (e) { toast.error(errMessage(e)); }
  }

  async function saveCaption(img, caption) {
    try { await api.put(`/admin/events/${event.id}/images/${img.id}`, { caption }); await reload(); }
    catch (e) { toast.error(errMessage(e)); }
  }

  async function del(img) {
    try { await api.delete(`/admin/events/${event.id}/images/${img.id}`); await reload(); toast.success('Removed'); }
    catch (e) { toast.error(errMessage(e)); }
  }

  return (
    <Modal open onClose={onClose} size="lg" title={`Gallery — ${event.title}`}>
      <div className="flex justify-end mb-3">
        <Button size="sm" onClick={() => setPicking(true)}><Plus size={14} /> Add image</Button>
      </div>
      {!images.length ? <EmptyState title="No images yet" /> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[55vh] overflow-y-auto">
          {images.map((img) => (
            <div key={img.id} className="border border-gray-100 rounded-lg overflow-hidden">
              <div className="aspect-video bg-gray-50"><img src={img.thumbUrl || img.url} alt={img.caption} className="w-full h-full object-cover" /></div>
              <div className="p-2 flex gap-1">
                <Input className="text-xs" placeholder="Caption" defaultValue={img.caption}
                  onBlur={(e) => e.target.value !== img.caption && saveCaption(img, e.target.value)} />
                <button onClick={() => del(img)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <MediaPicker open={picking} onClose={() => setPicking(false)} target={IMG.GALLERY} onSelect={addImage} />
    </Modal>
  );
}

export function Events() {
  const { data, isLoading } = useResourceList('events');
  const { data: heroes } = useResourceList('heroes');
  const { create, update, remove } = useResourceMutations('events', 'Event');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyEvent);
  const [deleting, setDeleting] = useState(null);
  const [galleryOf, setGalleryOf] = useState(null);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function openNew() { setForm(emptyEvent); setEditing('new'); }
  function openEdit(row) {
    setForm({ slug: row.slug, title: row.title, description: row.description || '', category: row.category,
      eventDate: row.eventDate ? row.eventDate.slice(0, 10) : '', heroId: row.heroId ?? null, sortOrder: row.sortOrder });
    setEditing(row);
  }

  async function save() {
    const body = { slug: form.slug, title: form.title, description: form.description, category: form.category,
      eventDate: form.eventDate || null, heroId: form.heroId || null, sortOrder: Number(form.sortOrder) || 0 };
    if (editing === 'new') await create.mutateAsync(body);
    else await update.mutateAsync({ id: editing.id, body });
    setEditing(null);
  }

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Campus Life</h1>
          <p className="text-sm text-gray-500">Events with photo galleries (Brahmutsav, Theme Days, Achievements, Activities).</p>
        </div>
        <Button onClick={openNew}><Plus size={16} /> New</Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {!data?.length ? <EmptyState title="No events" /> : (
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 text-xs text-gray-500 uppercase"><th className="text-left px-4 py-3">Title</th><th className="text-left px-4 py-3">Category</th><th className="text-left px-4 py-3">Images</th><th className="text-right px-4 py-3">Actions</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800">{row.title}</td>
                  <td className="px-4 py-3 text-gray-500">{row.category}</td>
                  <td className="px-4 py-3 text-gray-500">{row.images?.length ?? 0}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setGalleryOf(row)} className="p-1.5 rounded text-blue-600 hover:bg-blue-50" title="Gallery"><Images size={15} /></button>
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
        title={editing === 'new' ? 'New Event' : 'Edit Event'}
        footer={<><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save} loading={create.isPending || update.isPending}>Save</Button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Title" required><Input value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
            <Field label="Slug" required><Input value={form.slug} onChange={(e) => set('slug', e.target.value)} /></Field>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Field label="Category">
              <Select value={form.category} onChange={(e) => set('category', e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="Date"><Input type="date" value={form.eventDate} onChange={(e) => set('eventDate', e.target.value)} /></Field>
            <Field label="Sort order"><Input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></Field>
          </div>
          <Field label="Hero section">
            <Select value={form.heroId || ''} onChange={(e) => set('heroId', e.target.value || null)}>
              <option value="">— None —</option>
              {(heroes || []).map((h) => <option key={h.id} value={h.id}>{h.key} — {h.title}</option>)}
            </Select>
          </Field>
          <Field label="Description"><RichTextEditor value={form.description} onChange={(html) => set('description', html)} /></Field>
        </div>
      </Modal>

      {galleryOf && <GalleryModal event={galleryOf} onClose={() => setGalleryOf(null)} />}

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={async () => { await remove.mutateAsync(deleting.id); setDeleting(null); }} loading={remove.isPending}
        message="Delete this event and its gallery?" />
    </div>
  );
}
