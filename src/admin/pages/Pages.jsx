import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Type, Image as ImageIcon, GalleryHorizontal } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { useResourceList, useResourceMutations } from '../lib/useResource';
import { Button, PageLoader, EmptyState, Field, Input, Select, StatusBadge } from '../components/ui';
import { Modal, ConfirmDialog } from '../components/Modal';
import { RichTextEditor } from '../components/RichTextEditor';
import { ImageField, MediaPicker } from '../components/MediaPicker';
import { IMG } from '../imageSizes';

const emptyPage = { slug: '', title: '', heroId: null, status: 'DRAFT', seoTitle: '', seoDescription: '' };

function newSection(type) {
  if (type === 'richtext') return { type, data: { heading: '', html: '' } };
  if (type === 'image') return { type, data: { imageId: null, url: '', caption: '' } };
  if (type === 'gallery') return { type, data: { images: [] } };
  return { type, data: {} };
}

function SectionEditor({ section, onChange }) {
  const setData = (patch) => onChange({ ...section, data: { ...section.data, ...patch } });
  const [picking, setPicking] = useState(false);

  if (section.type === 'richtext') {
    return (
      <div className="space-y-2">
        <Input placeholder="Heading (optional)" value={section.data.heading || ''} onChange={(e) => setData({ heading: e.target.value })} />
        <RichTextEditor value={section.data.html} onChange={(html) => setData({ html })} />
      </div>
    );
  }
  if (section.type === 'image') {
    return (
      <div className="space-y-2">
        <ImageField recommended={IMG.CONTENT} value={section.data.imageId} valueUrl={section.data.url}
          onChange={(id, url) => setData({ imageId: id, url })} />
        <Input placeholder="Caption" value={section.data.caption || ''} onChange={(e) => setData({ caption: e.target.value })} />
      </div>
    );
  }
  if (section.type === 'gallery') {
    const imgs = section.data.images || [];
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          {imgs.map((im, i) => (
            <div key={i} className="relative w-20 h-20 rounded overflow-hidden border">
              <img src={im.url} alt="" className="w-full h-full object-cover" />
              <button onClick={() => setData({ images: imgs.filter((_, idx) => idx !== i) })}
                className="absolute top-0 right-0 bg-red-600 text-white p-0.5"><Trash2 size={11} /></button>
            </div>
          ))}
        </div>
        <Button size="sm" variant="secondary" onClick={() => setPicking(true)}><Plus size={13} /> Add image</Button>
        <MediaPicker open={picking} onClose={() => setPicking(false)} target={IMG.GALLERY}
          onSelect={(m) => setData({ images: [...imgs, { id: m.id, url: m.url }] })} />
      </div>
    );
  }
  return <p className="text-xs text-gray-400">Unsupported section type.</p>;
}

function PageEditor({ page, heroes, onClose }) {
  const qc = useQueryClient();
  const { create, update } = useResourceMutations('pages', 'Page');
  const isNew = page === 'new';
  const [form, setForm] = useState(isNew ? emptyPage : {
    slug: page.slug, title: page.title, heroId: page.heroId ?? null, status: page.status,
    seoTitle: page.seoTitle || '', seoDescription: page.seoDescription || '',
  });
  const [sections, setSections] = useState(isNew ? [] : (page.sections || []));
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const move = (i, dir) => setSections((s) => {
    const j = i + dir;
    if (j < 0 || j >= s.length) return s;
    const copy = [...s]; [copy[i], copy[j]] = [copy[j], copy[i]]; return copy;
  });

  async function save() {
    setSaving(true);
    try {
      const body = { ...form, heroId: form.heroId || null };
      const saved = isNew ? await create.mutateAsync(body) : await update.mutateAsync({ id: page.id, body });
      const id = saved.id;
      await api.put(`/admin/pages/${id}/sections`, {
        sections: sections.map((s, i) => ({ type: s.type, data: s.data, sortOrder: i })),
      });
      qc.invalidateQueries({ queryKey: ['admin', 'pages'] });
      toast.success('Page saved');
      onClose();
    } catch (e) { toast.error(errMessage(e)); }
    finally { setSaving(false); }
  }

  return (
    <Modal open onClose={onClose} size="xl" title={isNew ? 'New Page' : `Edit — ${page.title}`}
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button onClick={save} loading={saving}>Save page</Button></>}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Title" required><Input value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
          <Field label="Slug" required hint="URL id, e.g. hostel"><Input value={form.slug} onChange={(e) => set('slug', e.target.value)} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Status">
            <Select value={form.status} onChange={(e) => set('status', e.target.value)}>
              <option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option>
            </Select>
          </Field>
          <Field label="Hero section">
            <Select value={form.heroId || ''} onChange={(e) => set('heroId', e.target.value || null)}>
              <option value="">— None —</option>
              {(heroes || []).map((h) => <option key={h.id} value={h.id}>{h.key} — {h.title}</option>)}
            </Select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="SEO title"><Input value={form.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} /></Field>
          <Field label="SEO description"><Input value={form.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} /></Field>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between mb-3">
            <p className="font-semibold text-gray-700">Content sections</p>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setSections((s) => [...s, newSection('richtext')])}><Type size={13} /> Text</Button>
              <Button size="sm" variant="secondary" onClick={() => setSections((s) => [...s, newSection('image')])}><ImageIcon size={13} /> Image</Button>
              <Button size="sm" variant="secondary" onClick={() => setSections((s) => [...s, newSection('gallery')])}><GalleryHorizontal size={13} /> Gallery</Button>
            </div>
          </div>
          <div className="space-y-3">
            {sections.map((s, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase text-gray-500">{s.type}</span>
                  <div className="flex gap-1">
                    <button onClick={() => move(i, -1)} className="p-1 text-gray-400 hover:bg-gray-100 rounded"><ArrowUp size={14} /></button>
                    <button onClick={() => move(i, 1)} className="p-1 text-gray-400 hover:bg-gray-100 rounded"><ArrowDown size={14} /></button>
                    <button onClick={() => setSections((arr) => arr.filter((_, idx) => idx !== i))} className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                  </div>
                </div>
                <SectionEditor section={s} onChange={(ns) => setSections((arr) => arr.map((x, idx) => idx === i ? ns : x))} />
              </div>
            ))}
            {!sections.length && <p className="text-sm text-gray-400">No sections yet — add text, image or gallery blocks above.</p>}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function Pages() {
  const { data, isLoading } = useResourceList('pages');
  const { data: heroes } = useResourceList('heroes');
  const { remove } = useResourceMutations('pages', 'Page');
  const [editing, setEditing] = useState(null); // 'new' | full page
  const [deleting, setDeleting] = useState(null);

  async function openEdit(row) {
    const full = await api.get(`/admin/pages/${row.id}`).then((r) => r.data.data);
    setEditing(full);
  }

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Pages</h1>
          <p className="text-sm text-gray-500">Flexible content pages (Mission/Vision, facilities, admissions info, etc.).</p>
        </div>
        <Button onClick={() => setEditing('new')}><Plus size={16} /> New</Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {!data?.length ? <EmptyState title="No pages" /> : (
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 text-xs text-gray-500 uppercase"><th className="text-left px-4 py-3">Title</th><th className="text-left px-4 py-3">Slug</th><th className="text-left px-4 py-3">Status</th><th className="text-right px-4 py-3">Actions</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800">{row.title}</td>
                  <td className="px-4 py-3 text-gray-500">/{row.slug}</td>
                  <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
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

      {editing && <PageEditor page={editing} heroes={heroes} onClose={() => setEditing(null)} />}

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={async () => { await remove.mutateAsync(deleting.id); setDeleting(null); }} loading={remove.isPending}
        message="Delete this page and its sections?" />
    </div>
  );
}
