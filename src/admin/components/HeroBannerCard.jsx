import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { errMessage } from '../../lib/api';
import { useRecordByKey } from '../lib/useResource';
import { Card, Field, Input, Button } from './ui';
import { ImageField } from './MediaPicker';
import { IMG } from '../imageSizes';
import { bannerFromHero, saveBanner } from '../editors/common';

/**
 * Self-contained "Page banner" card with its own Save button. Drop into screens
 * that don't use the page-editor shell (Contact, Admission Form). Edits the
 * hero identified by `heroKey`.
 */
export function HeroBannerCard({ heroKey }) {
  const { record, isLoading } = useRecordByKey('heroes', 'key', heroKey);
  if (isLoading || !record) return null;
  return <Inner key={record.id} hero={record} />;
}

function Inner({ hero }) {
  const qc = useQueryClient();
  const [banner, setBanner] = useState(bannerFromHero(hero));
  const [saving, setSaving] = useState(false);
  const patch = (p) => setBanner((b) => ({ ...b, ...p }));

  async function save() {
    setSaving(true);
    try {
      await saveBanner(banner);
      qc.invalidateQueries({ queryKey: ['admin', 'heroes'] });
      qc.invalidateQueries({ queryKey: ['public'] });
      toast.success('Banner saved');
    } catch (e) {
      toast.error(errMessage(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card title="Page banner (top of the page)" actions={<Button size="sm" loading={saving} onClick={save}>Save banner</Button>}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ImageField label="Banner image" recommended={IMG.BANNER} value={banner.imageId} valueUrl={banner.imageUrl}
          onChange={(id, url) => patch({ imageId: id, imageUrl: url })} />
        <div className="space-y-4">
          <Field label="Title" hint="The big heading shown on the image.">
            <Input value={banner.title} onChange={(e) => patch({ title: e.target.value })} />
          </Field>
          <Field label="Subtitle" hint="Smaller line under the title (optional).">
            <Input value={banner.subtitle} onChange={(e) => patch({ subtitle: e.target.value })} />
          </Field>
        </div>
      </div>
    </Card>
  );
}
