import { EntityManager } from '../components/EntityManager';
import { Field, Input } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';

const empty = { name: '', designation: '', photoId: null, photoUrl: null, sortOrder: 0 };

export function Board() {
  return (
    <EntityManager
      resource="board"
      label="Board Member"
      title="Board Members"
      columns={[
        { key: 'photoUrl', label: 'Photo', render: (r) => r.photoUrl ? <img src={r.photoThumbUrl || r.photoUrl} alt="" className="w-10 h-10 rounded object-cover" /> : '—' },
        { key: 'name', label: 'Name' },
        { key: 'designation', label: 'Designation' },
      ]}
      emptyForm={empty}
      toPayload={(f) => ({ name: f.name, designation: f.designation, photoId: f.photoId, sortOrder: Number(f.sortOrder) || 0 })}
      renderForm={(form, set) => (
        <>
          <Field label="Name" required><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
          <Field label="Designation"><Input value={form.designation} onChange={(e) => set('designation', e.target.value)} /></Field>
          <Field label="Sort order"><Input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></Field>
          <ImageField label="Photo" recommended={IMG.PERSON} value={form.photoId} valueUrl={form.photoUrl}
            onChange={(id, url) => { set('photoId', id); set('photoUrl', url); }} />
        </>
      )}
    />
  );
}
