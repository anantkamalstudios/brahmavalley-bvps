import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Card, Field, Input, Button, PageLoader } from '../components/ui';

function useSaveSetting() {
  const qc = useQueryClient();
  return async (key, value) => {
    try {
      await api.put(`/admin/settings/${key}`, { value });
      await qc.invalidateQueries({ queryKey: ['admin', 'settings'] });
      qc.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Saved');
    } catch (e) {
      toast.error(errMessage(e));
    }
  };
}

/** Editable form for a flat object of string fields. */
// Each section is keyed on its loaded data in the parent, so it mounts fresh
// once settings arrive — no prop→state syncing effect needed.
function ObjectSection({ title, settingKey, fields, initial, onSave }) {
  const [form, setForm] = useState(initial || {});
  const [saving, setSaving] = useState(false);

  return (
    <Card title={title} actions={
      <Button size="sm" loading={saving} onClick={async () => { setSaving(true); await onSave(settingKey, form); setSaving(false); }}>Save</Button>
    }>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <Field key={f.key} label={f.label}>
            <Input value={form[f.key] || ''} onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))} />
          </Field>
        ))}
      </div>
    </Card>
  );
}

/** Editable list of { label, to } link rows. */
function LinkListSection({ title, settingKey, initial, onSave }) {
  const [rows, setRows] = useState(initial || []);
  const [saving, setSaving] = useState(false);

  const setRow = (i, key, val) => setRows((r) => r.map((row, idx) => idx === i ? { ...row, [key]: val } : row));

  return (
    <Card title={title} actions={
      <Button size="sm" loading={saving} onClick={async () => { setSaving(true); await onSave(settingKey, rows); setSaving(false); }}>Save</Button>
    }>
      <div className="space-y-2">
        {rows.map((row, i) => (
          <div key={i} className="flex gap-2 items-center">
            <Input placeholder="Label" value={row.label || ''} onChange={(e) => setRow(i, 'label', e.target.value)} />
            <Input placeholder="/path" value={row.to || ''} onChange={(e) => setRow(i, 'to', e.target.value)} />
            <button onClick={() => setRows((r) => r.filter((_, idx) => idx !== i))} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={15} /></button>
          </div>
        ))}
        <Button size="sm" variant="secondary" onClick={() => setRows((r) => [...r, { label: '', to: '' }])}><Plus size={14} /> Add link</Button>
      </div>
    </Card>
  );
}

export function Settings() {
  const save = useSaveSetting();
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: () => api.get('/admin/settings').then((r) => r.data.data),
  });

  if (isLoading) return <PageLoader />;
  const s = data || {};

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Site Settings</h1>
      <ObjectSection title="General" settingKey="general" initial={s.general} onSave={save}
        fields={[{ key: 'siteName', label: 'Site name' }, { key: 'tagline', label: 'Tagline' }, { key: 'copyright', label: 'Copyright text' }]} />
      <ObjectSection title="Contact Info" settingKey="contact" initial={s.contact} onSave={save}
        fields={[{ key: 'email', label: 'Email' }, { key: 'phonePrimary', label: 'Primary phone' }, { key: 'phoneSecondary', label: 'Secondary phone' }, { key: 'website', label: 'Website' }, { key: 'address', label: 'Address' }]} />
      <ObjectSection title="Social Links" settingKey="social" initial={s.social} onSave={save}
        fields={[{ key: 'facebook', label: 'Facebook' }, { key: 'twitter', label: 'Twitter / X' }, { key: 'instagram', label: 'Instagram' }, { key: 'linkedin', label: 'LinkedIn' }]} />
    </div>
  );
}
