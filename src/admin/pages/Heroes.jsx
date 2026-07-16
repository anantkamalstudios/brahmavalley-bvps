import { EntityManager } from '../components/EntityManager';
import { Field, Input } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';

const empty = { key: '', title: '', subtitle: '', overlay: true, imageId: null, imageUrl: null };

export function Heroes() {
  return (
    <EntityManager
      resource="heroes"
      label="Hero Section"
      title="Hero Sections"
      description="Page banner images and titles used across the site."
      columns={[
        { key: 'imageUrl', label: 'Image', render: (r) => r.imageUrl ? <img src={r.imageThumbUrl || r.imageUrl} alt="" className="w-16 h-9 rounded object-cover" /> : '—' },
        { key: 'key', label: 'Key' },
        { key: 'title', label: 'Title' },
      ]}
      emptyForm={empty}
      toPayload={(f) => ({ key: f.key, title: f.title, subtitle: f.subtitle, overlay: !!f.overlay, imageId: f.imageId })}
      renderForm={(form, set) => (
        <>
          <Field label="Key" required hint="Stable id, e.g. presidentDeskHero"><Input value={form.key} onChange={(e) => set('key', e.target.value)} /></Field>
          <Field label="Title"><Input value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
          <Field label="Subtitle"><Input value={form.subtitle} onChange={(e) => set('subtitle', e.target.value)} /></Field>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={!!form.overlay} onChange={(e) => set('overlay', e.target.checked)} />
            Dark overlay on image
          </label>
          <ImageField label="Background image" recommended={IMG.BANNER} value={form.imageId} valueUrl={form.imageUrl}
            onChange={(id, url) => { set('imageId', id); set('imageUrl', url); }} />
        </>
      )}
    />
  );
}
