import { EntityManager } from '../components/EntityManager';
import { Field, Input, Select, StatusBadge } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';

const empty = { name: '', designation: '', department: '', type: 'TEACHING', photoId: null, photoUrl: null, sortOrder: 0 };

export function Staff() {
  return (
    <EntityManager
      resource="staff"
      label="Staff Member"
      title="Faculty / Staff"
      description="Teaching and non-teaching staff shown on the Faculty page."
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'designation', label: 'Designation' },
        { key: 'department', label: 'Department' },
        { key: 'type', label: 'Type', render: (r) => <StatusBadge status={r.type === 'TEACHING' ? 'PUBLISHED' : 'DRAFT'} /> },
      ]}
      emptyForm={empty}
      toPayload={(f) => ({
        name: f.name, designation: f.designation, department: f.department,
        type: f.type, photoId: f.photoId, sortOrder: Number(f.sortOrder) || 0,
      })}
      renderForm={(form, set) => (
        <>
          <Field label="Name" required><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Designation"><Input value={form.designation} onChange={(e) => set('designation', e.target.value)} /></Field>
            <Field label="Department"><Input value={form.department} onChange={(e) => set('department', e.target.value)} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Type">
              <Select value={form.type} onChange={(e) => set('type', e.target.value)}>
                <option value="TEACHING">Teaching</option>
                <option value="NON_TEACHING">Non-Teaching</option>
              </Select>
            </Field>
            <Field label="Sort order"><Input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></Field>
          </div>
          <ImageField label="Photo" recommended={IMG.PERSON} value={form.photoId} valueUrl={form.photoUrl}
            onChange={(id, url) => { set('photoId', id); set('photoUrl', url); }} />
        </>
      )}
    />
  );
}
