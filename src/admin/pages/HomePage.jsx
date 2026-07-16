import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Card, Field, Input, Textarea, Button, PageLoader } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';

const EMPTY = {
  banner: { image: '' },
  about: { heading: 'About BVPS', image: '', text: '' },
  facilities: { heading: 'Our World-Class Facilities', items: [] },
  activities: { heading: 'Student Activities', images: [] },
};

function HomeEditor({ initial, logos, general }) {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    banner: { ...EMPTY.banner, ...(initial.banner || {}) },
    about: { ...EMPTY.about, ...(initial.about || {}) },
    facilities: { ...EMPTY.facilities, ...(initial.facilities || {}), items: initial.facilities?.items || [] },
    activities: { ...EMPTY.activities, ...(initial.activities || {}), images: initial.activities?.images || [] },
  });
  const [logo, setLogo] = useState({ leftLogo: logos.leftLogo || '', rightLogo: logos.rightLogo || '' });
  const [hdr, setHdr] = useState({
    orgName: general.orgName || '',
    collegeName: general.collegeName || '',
    collegeNameSub: general.collegeNameSub || '',
    approvalLine: general.approvalLine || '',
    udiseNo: general.udiseNo || '',
    indexNo: general.indexNo || '',
  });
  const setHeader = (k, v) => setHdr((h) => ({ ...h, [k]: v }));
  const [saving, setSaving] = useState(false);

  const setSub = (key, k, v) => setForm((f) => ({ ...f, [key]: { ...f[key], [k]: v } }));
  const setNestedItem = (key, i, patch) => setForm((f) => ({ ...f, [key]: { ...f[key], items: f[key].items.map((it, idx) => (idx === i ? { ...it, ...patch } : it)) } }));
  const addNestedItem = (key, item) => setForm((f) => ({ ...f, [key]: { ...f[key], items: [...(f[key].items || []), item] } }));
  const removeNestedItem = (key, i) => setForm((f) => ({ ...f, [key]: { ...f[key], items: f[key].items.filter((_, idx) => idx !== i) } }));

  const addImage = (key, url) => setForm((f) => ({ ...f, [key]: { ...f[key], images: [...(f[key].images || []), url] } }));
  const setImage = (key, i, url) => setForm((f) => ({ ...f, [key]: { ...f[key], images: f[key].images.map((x, idx) => (idx === i ? url : x)) } }));
  const removeImage = (key, i) => setForm((f) => ({ ...f, [key]: { ...f[key], images: f[key].images.filter((_, idx) => idx !== i) } }));

  async function save() {
    setSaving(true);
    try {
      await api.put('/admin/settings/home', { value: form });
      await api.put('/admin/settings/logos', { value: logo });
      await api.put('/admin/settings/general', { value: { ...general, ...hdr } });
      qc.invalidateQueries({ queryKey: ['admin', 'settings'] });
      qc.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Home page saved — changes are live.');
    } catch (e) {
      toast.error(errMessage(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 z-10 -mx-6 -mt-6 px-6 py-3 bg-gray-100/95 backdrop-blur border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">Home Page</h1>
        <Button onClick={save} loading={saving}>Save Home Page</Button>
      </div>

      <Card title="Site Logos">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ImageField label="Left logo" recommended={IMG.LOGO} valueUrl={logo.leftLogo} onChange={(_id, url) => setLogo((l) => ({ ...l, leftLogo: url || '' }))} />
          <ImageField label="Right logo" recommended={IMG.LOGO} valueUrl={logo.rightLogo} onChange={(_id, url) => setLogo((l) => ({ ...l, rightLogo: url || '' }))} />
        </div>
      </Card>

      <Card title="Top bar (organisation & college name)">
        <p className="text-sm text-gray-500 mb-4">The strip shown under the top bar on every page.</p>
        <div className="space-y-3">
          <Field label="Organisation name (small line)"><Input value={hdr.orgName} onChange={(e) => setHeader('orgName', e.target.value)} /></Field>
          <Field label="College name (large green line)"><Input value={hdr.collegeName} onChange={(e) => setHeader('collegeName', e.target.value)} /></Field>
          <Field label="College name — subtitle (red line)"><Input value={hdr.collegeNameSub} onChange={(e) => setHeader('collegeNameSub', e.target.value)} /></Field>
          <Field label="Approval line"><Input value={hdr.approvalLine} onChange={(e) => setHeader('approvalLine', e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="UDISE No"><Input value={hdr.udiseNo} onChange={(e) => setHeader('udiseNo', e.target.value)} /></Field>
            <Field label="Index No"><Input value={hdr.indexNo} onChange={(e) => setHeader('indexNo', e.target.value)} /></Field>
          </div>
        </div>
      </Card>

      <Card title="Banner">
        <ImageField label="Banner image" recommended={IMG.BANNER} valueUrl={form.banner.image} onChange={(_id, url) => setSub('banner', 'image', url || '')} />
      </Card>

      <Card title="About BVPS section">
        <div className="space-y-3">
          <Field label="Heading"><Input value={form.about.heading} onChange={(e) => setSub('about', 'heading', e.target.value)} /></Field>
          <ImageField label="Image" recommended={IMG.ABOUT} valueUrl={form.about.image} onChange={(_id, url) => setSub('about', 'image', url || '')} />
          <Field label="Text"><Textarea rows={5} value={form.about.text} onChange={(e) => setSub('about', 'text', e.target.value)} /></Field>
        </div>
      </Card>

      <Card title="World-Class Facilities" actions={<Button size="sm" variant="secondary" onClick={() => addNestedItem('facilities', { title: '', description: '', image: '' })}><Plus size={14} /> Add facility</Button>}>
        <Field label="Heading"><Input value={form.facilities.heading} onChange={(e) => setSub('facilities', 'heading', e.target.value)} /></Field>
        <div className="space-y-4 mt-3">
          {form.facilities.items.map((c, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-4 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4">
              <ImageField label="Image" recommended={IMG.CARD} valueUrl={c.image} onChange={(_id, url) => setNestedItem('facilities', i, { image: url || '' })} />
              <div className="space-y-2">
                <div className="flex justify-end"><Button size="sm" variant="ghost" onClick={() => removeNestedItem('facilities', i)}><Trash2 size={13} /> Remove</Button></div>
                <Input placeholder="Title" value={c.title || ''} onChange={(e) => setNestedItem('facilities', i, { title: e.target.value })} />
                <Textarea rows={2} placeholder="Description" value={c.description || ''} onChange={(e) => setNestedItem('facilities', i, { description: e.target.value })} />
              </div>
            </div>
          ))}
          {!form.facilities.items.length && <p className="text-sm text-gray-400">No facility cards yet.</p>}
        </div>
      </Card>

      <Card title="Student Activities">
        <Field label="Heading"><Input value={form.activities.heading} onChange={(e) => setSub('activities', 'heading', e.target.value)} /></Field>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
          {form.activities.images.map((img, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-2 space-y-2">
              <ImageField label={`Photo ${i + 1}`} recommended={IMG.ACTIVITY} valueUrl={img} onChange={(_id, url) => setImage('activities', i, url || '')} />
              <Button size="sm" variant="ghost" onClick={() => removeImage('activities', i)}><Trash2 size={13} /> Remove</Button>
            </div>
          ))}
          <div className="border border-dashed border-gray-300 rounded-lg p-2 flex items-center justify-center">
            <ImageField label="Add photo" recommended={IMG.ACTIVITY} valueUrl="" onChange={(_id, url) => url && addImage('activities', url)} />
          </div>
        </div>
        {!form.activities.images.length && <p className="text-sm text-gray-400 mt-3">No activity photos yet.</p>}
      </Card>
    </div>
  );
}

export function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: () => api.get('/admin/settings').then((r) => r.data.data),
  });
  if (isLoading) return <PageLoader />;
  return <HomeEditor initial={data?.home || {}} logos={data?.logos || {}} general={data?.general || {}} />;
}
