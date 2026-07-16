import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Card, Field, Input, Textarea, Button, PageLoader } from '../components/ui';
import { HeroBannerCard } from '../components/HeroBannerCard';

const EMPTY = {
  mapEmbed: '',
  centralOffice: { heading: 'Central Office Address', address: '', tel: '', mob: '', telefax: '' },
  campusOffice: { heading: 'Campus Address', address: '', tel: '', mob: '', email: '' },
  accessibility: [],
};

function OfficeFields({ office, onChange, withEmail, withTelefax }) {
  const set = (k, v) => onChange({ ...office, [k]: v });
  return (
    <div className="space-y-3">
      <Field label="Heading"><Input value={office.heading || ''} onChange={(e) => set('heading', e.target.value)} /></Field>
      <Field label="Address" hint="Use new lines to break the address across rows.">
        <Textarea rows={3} value={office.address || ''} onChange={(e) => set('address', e.target.value)} />
      </Field>
      <Field label="Tel"><Input value={office.tel || ''} onChange={(e) => set('tel', e.target.value)} /></Field>
      <Field label="Mobile"><Input value={office.mob || ''} onChange={(e) => set('mob', e.target.value)} /></Field>
      {withTelefax && <Field label="Telefax"><Input value={office.telefax || ''} onChange={(e) => set('telefax', e.target.value)} /></Field>}
      {withEmail && <Field label="E-mail"><Input value={office.email || ''} onChange={(e) => set('email', e.target.value)} /></Field>}
    </div>
  );
}

function ContactEditor({ initial, contact }) {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    ...EMPTY, ...initial,
    centralOffice: { ...EMPTY.centralOffice, ...(initial.centralOffice || {}) },
    campusOffice: { ...EMPTY.campusOffice, ...(initial.campusOffice || {}) },
    accessibility: initial.accessibility || [],
  });
  const [saving, setSaving] = useState(false);

  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setAcc = (i, v) => setForm((f) => ({ ...f, accessibility: f.accessibility.map((p, idx) => (idx === i ? v : p)) }));
  const addAcc = () => setForm((f) => ({ ...f, accessibility: [...f.accessibility, ''] }));
  const removeAcc = (i) => setForm((f) => ({ ...f, accessibility: f.accessibility.filter((_, idx) => idx !== i) }));

  async function save() {
    setSaving(true);
    try {
      const accessibility = form.accessibility.filter((p) => p.trim());
      await api.put('/admin/settings/contactPage', { value: { ...form, accessibility } });
      // Keep the footer contact block in sync with the campus office details.
      await api.put('/admin/settings/contact', {
        value: { ...contact, email: form.campusOffice.email || contact.email, phonePrimary: form.campusOffice.mob || contact.phonePrimary },
      });
      qc.invalidateQueries({ queryKey: ['admin', 'settings'] });
      qc.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Contact page saved — changes are live.');
    } catch (e) {
      toast.error(errMessage(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 z-10 -mx-6 -mt-6 px-6 py-3 bg-gray-100/95 backdrop-blur border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">Contact Page</h1>
        <Button onClick={save} loading={saving}>Save Contact Page</Button>
      </div>

      <HeroBannerCard heroKey="contactHero" />

      <Card title="Google Map">
        <Field label="Map embed URL" hint="From Google Maps → Share → Embed a map → copy the src URL inside the iframe.">
          <Textarea rows={3} value={form.mapEmbed} onChange={(e) => setField('mapEmbed', e.target.value)} />
        </Field>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Central Office"><OfficeFields office={form.centralOffice} withTelefax onChange={(o) => setField('centralOffice', o)} /></Card>
        <Card title="Campus Office"><OfficeFields office={form.campusOffice} withEmail onChange={(o) => setField('campusOffice', o)} /></Card>
      </div>

      <Card title="Campus Accessibility" actions={<Button size="sm" variant="secondary" onClick={addAcc}><Plus size={14} /> Add line</Button>}>
        <div className="space-y-2">
          {form.accessibility.map((p, i) => (
            <div key={i} className="flex gap-2">
              <Input value={p} onChange={(e) => setAcc(i, e.target.value)} placeholder="e.g. 20 KM from Nashik City (by road)" />
              <button onClick={() => removeAcc(i)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={15} /></button>
            </div>
          ))}
          {!form.accessibility.length && <p className="text-sm text-gray-400">No accessibility lines.</p>}
        </div>
      </Card>
    </div>
  );
}

export function ContactPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: () => api.get('/admin/settings').then((r) => r.data.data),
  });
  if (isLoading) return <PageLoader />;
  return <ContactEditor initial={data?.contactPage || {}} contact={data?.contact || {}} />;
}
