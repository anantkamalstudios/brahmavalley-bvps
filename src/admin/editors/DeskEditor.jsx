import { useState } from 'react';
import { api } from '../../lib/api';
import { useRecordByKey } from '../lib/useResource';
import { Card, Field, Input, PageLoader } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';
import { RichTextEditor } from '../components/RichTextEditor';
import { PageEditorShell } from '../components/PageEditorShell';
import { BannerCard } from '../components/BannerCard';
import { bannerFromHero, saveBanner, useSavePage } from './common';

/** Leadership desk pages (President, Principal, etc.): banner + person + message. */
export function DeskEditor({ page }) {
  const heroQ = useRecordByKey('heroes', 'key', page.heroKey);
  const recQ = useRecordByKey('leadership', 'key', page.dataKey);
  if (heroQ.isLoading || recQ.isLoading) return <PageLoader />;
  return <DeskInner key={(heroQ.record?.id || '') + (recQ.record?.id || '')} page={page} hero={heroQ.record} rec={recQ.record} />;
}

function DeskInner({ page, hero, rec }) {
  const { saving, run } = useSavePage();
  const [banner, setBanner] = useState(bannerFromHero(hero));
  const [form, setForm] = useState({
    name: rec?.name || '',
    designation: rec?.designation || '',
    organization: rec?.organization || '',
    message: rec?.message || '',
    photoId: rec?.photoId || null,
    photoUrl: rec?.photoUrl || null,
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const patchBanner = (p) => setBanner((b) => ({ ...b, ...p }));

  const onSave = () => run(async () => {
    await saveBanner(banner);
    if (rec) {
      await api.put(`/admin/leadership/${rec.id}`, {
        key: rec.key,
        name: form.name,
        designation: form.designation,
        organization: form.organization,
        message: form.message,
        photoId: form.photoId || null,
        sortOrder: rec.sortOrder || 0,
      });
    }
  });

  return (
    <PageEditorShell title={page.label} description="Edit this page's banner, photo, name and message." publicPath={page.publicPath} onSave={onSave} saving={saving}>
      <BannerCard banner={banner} onChange={patchBanner} />

      <Card title="Photo & name">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ImageField label="Photo" recommended={IMG.PORTRAIT} value={form.photoId} valueUrl={form.photoUrl}
            onChange={(id, url) => { set('photoId', id); set('photoUrl', url); }} />
          <div className="space-y-4">
            <Field label="Full name"><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
            <Field label="Designation" hint="e.g. President, Principal"><Input value={form.designation} onChange={(e) => set('designation', e.target.value)} /></Field>
            <Field label="Organization"><Input value={form.organization} onChange={(e) => set('organization', e.target.value)} /></Field>
          </div>
        </div>
      </Card>

      <Card title="Message">
        <RichTextEditor value={form.message} onChange={(html) => set('message', html)} />
      </Card>
    </PageEditorShell>
  );
}
