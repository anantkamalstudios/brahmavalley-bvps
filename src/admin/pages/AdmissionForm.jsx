import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Card, Field, Input, Button, PageLoader } from '../components/ui';
import { HeroBannerCard } from '../components/HeroBannerCard';

function OptionList({ items, onChange }) {
  const set = (i, label) => onChange(items.map((it, idx) => (idx === i ? { ...it, label } : it)));
  const setVal = (i, value) => onChange(items.map((it, idx) => (idx === i ? { ...it, value } : it)));
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  const add = () => onChange([...items, { value: '', label: '' }]);
  const move = (i, dir) => {
    const j = i + dir; if (j < 0 || j >= items.length) return;
    const arr = [...items]; [arr[i], arr[j]] = [arr[j], arr[i]]; onChange(arr);
  };
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input className="flex-1" placeholder="Label (shown to students)" value={it.label} onChange={(e) => set(i, e.target.value)} />
          <Input className="w-32" placeholder="Value" value={it.value} onChange={(e) => setVal(i, e.target.value)} />
          <button onClick={() => move(i, -1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowUp size={14} /></button>
          <button onClick={() => move(i, 1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowDown size={14} /></button>
          <button onClick={() => remove(i)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
        </div>
      ))}
      {!items.length && <p className="text-sm text-gray-400">No options.</p>}
      <Button size="sm" variant="secondary" onClick={add}><Plus size={14} /> Add option</Button>
    </div>
  );
}

const LISTS = [
  ['admissionType', 'Admission Type options'],
  ['admissionBaseMode', 'Admission Base Mode options'],
  ['courseCode', 'Course Code options'],
  ['gender', 'Gender options'],
  ['religion', 'Religion options'],
  ['category', 'Category options'],
];

function AdmissionFormEditor({ initial }) {
  const qc = useQueryClient();
  const [heading, setHeading] = useState(initial.heading || 'Student Admission Form');
  const [footerNote, setFooterNote] = useState(initial.footerNote || '');
  const [defaults, setDefaults] = useState(initial.defaults || { nationality: 'Indian', district: 'Nashik', state: 'Maharashtra', country: 'India' });
  const norm = (arr) => (arr || []).map((o) => (typeof o === 'string' ? { value: o, label: o } : { value: o.value ?? o.label ?? '', label: o.label ?? o.value ?? '' }));
  const [lists, setLists] = useState(() => Object.fromEntries(LISTS.map(([k]) => [k, norm(initial[k])])));
  const setList = (k, v) => setLists((l) => ({ ...l, [k]: v }));
  const setDef = (k, v) => setDefaults((d) => ({ ...d, [k]: v }));
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      const cleaned = Object.fromEntries(
        Object.entries(lists).map(([k, arr]) => [k, arr.filter((o) => (o.value || o.label).trim())])
      );
      await api.put('/admin/settings/admissionForm', { value: { ...initial, heading, footerNote, defaults, ...cleaned } });
      qc.invalidateQueries({ queryKey: ['admin', 'settings'] });
      qc.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Admission form saved — changes are live.');
    } catch (e) {
      toast.error(errMessage(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 z-10 -mx-6 -mt-6 px-6 py-3 bg-gray-100/95 backdrop-blur border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Admission Form</h1>
          <p className="text-sm text-gray-500">Heading, note, defaults and dropdown options for the public Admission form.</p>
        </div>
        <Button onClick={save} loading={saving}>Save</Button>
      </div>

      <HeroBannerCard heroKey="admissionFormHero" />

      <Card title="Form text">
        <div className="space-y-4">
          <Field label="Form heading"><Input value={heading} onChange={(e) => setHeading(e.target.value)} /></Field>
          <Field label="Footer note"><Input value={footerNote} onChange={(e) => setFooterNote(e.target.value)} /></Field>
        </div>
      </Card>

      <Card title="Default values">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Nationality"><Input value={defaults.nationality || ''} onChange={(e) => setDef('nationality', e.target.value)} /></Field>
          <Field label="District"><Input value={defaults.district || ''} onChange={(e) => setDef('district', e.target.value)} /></Field>
          <Field label="State"><Input value={defaults.state || ''} onChange={(e) => setDef('state', e.target.value)} /></Field>
          <Field label="Country"><Input value={defaults.country || ''} onChange={(e) => setDef('country', e.target.value)} /></Field>
        </div>
      </Card>

      {LISTS.map(([key, title]) => (
        <Card key={key} title={title}><OptionList items={lists[key]} onChange={(v) => setList(key, v)} /></Card>
      ))}
    </div>
  );
}

export function AdmissionForm() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: () => api.get('/admin/settings').then((r) => r.data.data),
  });
  if (isLoading) return <PageLoader />;
  return <AdmissionFormEditor initial={data?.admissionForm || {}} />;
}
