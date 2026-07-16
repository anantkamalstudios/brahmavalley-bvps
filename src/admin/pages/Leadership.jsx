import { EntityManager } from '../components/EntityManager';
import { Field, Input } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';
import { RichTextEditor } from '../components/RichTextEditor';

const empty = { key: '', name: '', designation: '', organization: '', message: '', photoId: null, photoUrl: null, sortOrder: 0 };

export function Leadership() {
  return (
    <EntityManager
      resource="leadership"
      label="Leadership Desk"
      title="Leadership Desks"
      description="Chairman / President, Principal and other desk messages (About Us)."
      modalSize="lg"
      columns={[
        { key: 'designation', label: 'Desk' },
        { key: 'name', label: 'Name' },
        { key: 'key', label: 'Key' },
      ]}
      emptyForm={empty}
      toPayload={(f) => ({
        key: f.key, name: f.name, designation: f.designation, organization: f.organization,
        message: f.message, photoId: f.photoId, sortOrder: Number(f.sortOrder) || 0,
      })}
      renderForm={(form, set) => (
        <>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Key" required hint="Stable id, e.g. president, principal"><Input value={form.key} onChange={(e) => set('key', e.target.value)} /></Field>
            <Field label="Designation"><Input value={form.designation} onChange={(e) => set('designation', e.target.value)} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Name"><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
            <Field label="Organization"><Input value={form.organization} onChange={(e) => set('organization', e.target.value)} /></Field>
          </div>
          <Field label="Message">
            <RichTextEditor value={form.message} onChange={(html) => set('message', html)} />
          </Field>
          <div className="grid grid-cols-2 gap-4 items-end">
            <ImageField label="Photo" recommended={IMG.PORTRAIT} value={form.photoId} valueUrl={form.photoUrl}
              onChange={(id, url) => { set('photoId', id); set('photoUrl', url); }} />
            <Field label="Sort order"><Input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></Field>
          </div>
        </>
      )}
    />
  );
}
