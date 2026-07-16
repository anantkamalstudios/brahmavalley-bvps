import { useState } from 'react';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../../lib/api';
import { useRecordByKey, useResourceItem } from '../lib/useResource';
import { Card, Input, Button, PageLoader } from '../components/ui';
import { MediaPicker } from '../components/MediaPicker';
import { IMG } from '../imageSizes';
import { PageEditorShell } from '../components/PageEditorShell';
import { BannerCard } from '../components/BannerCard';
import { bannerFromHero, saveBanner, useSavePage } from './common';

const MAX_IMAGES = 20;

/** Campus Life pages: banner + a photo gallery. */
export function GalleryEditor({ page }) {
  const heroQ = useRecordByKey('heroes', 'key', page.heroKey);
  const rowQ = useRecordByKey('events', 'slug', page.dataKey);
  const fullQ = useResourceItem('events', rowQ.record?.id); // full record includes images
  if (heroQ.isLoading || rowQ.isLoading || (rowQ.record && fullQ.isLoading)) return <PageLoader />;
  return <GalleryInner key={fullQ.data?.id || 'none'} page={page} hero={heroQ.record} rec={fullQ.data} />;
}

function GalleryInner({ page, hero, rec }) {
  const { saving, run } = useSavePage();
  const [banner, setBanner] = useState(bannerFromHero(hero));
  const [images, setImages] = useState((rec?.images || []).map((im) => ({ ...im })));
  const [picking, setPicking] = useState(false);

  const patchBanner = (p) => setBanner((b) => ({ ...b, ...p }));
  const setCaption = (i, v) => setImages((arr) => arr.map((im, idx) => (idx === i ? { ...im, caption: v } : im)));
  const removeImage = (i) => setImages((arr) => arr.filter((_, idx) => idx !== i));
  const addImage = (m) => setImages((arr) => {
    if (arr.length >= MAX_IMAGES) {
      toast.error(`A gallery can have at most ${MAX_IMAGES} photos.`);
      return arr;
    }
    return [...arr, { mediaId: m.id, url: m.url, thumbUrl: m.thumbUrl, caption: '' }];
  });

  const atMax = images.length >= MAX_IMAGES;

  const onSave = () => run(async () => {
    await saveBanner(banner);
    if (!rec) return;
    const keepIds = images.filter((im) => im.id).map((im) => im.id);
    for (const orig of rec.images || []) {
      if (!keepIds.includes(orig.id)) await api.delete(`/admin/events/${rec.id}/images/${orig.id}`);
    }
    for (let i = 0; i < images.length; i += 1) {
      const im = images[i];
      if (im.id) await api.put(`/admin/events/${rec.id}/images/${im.id}`, { caption: im.caption || '' });
      else await api.post(`/admin/events/${rec.id}/images`, { mediaId: im.mediaId, caption: im.caption || '', sortOrder: i });
    }
  });

  return (
    <PageEditorShell title={page.label} description="Edit this page's banner and photo gallery." publicPath={page.publicPath} onSave={onSave} saving={saving}>
      <BannerCard banner={banner} onChange={patchBanner} />

      <Card
        title={`Photos (${images.length}/${MAX_IMAGES})`}
        actions={<Button size="sm" variant="secondary" disabled={atMax} onClick={() => setPicking(true)}><Plus size={14} /> Add photo</Button>}
      >
        <p className="text-xs text-gray-400 mb-3">You can upload up to {MAX_IMAGES} photos.{atMax && ' Limit reached — remove a photo to add another.'}</p>
        {!images.length ? (
          <p className="text-sm text-gray-400">No photos yet — click “Add photo” to upload or pick from the library.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((im, i) => (
              <div key={im.id || im.mediaId || i} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="aspect-video bg-gray-50"><img src={im.thumbUrl || im.url} alt={im.caption || ''} className="w-full h-full object-cover" /></div>
                <div className="p-2 flex gap-1">
                  <Input className="text-xs" placeholder="Caption (optional)" value={im.caption || ''} onChange={(e) => setCaption(i, e.target.value)} />
                  <button onClick={() => removeImage(i)} className="p-1.5 text-red-500 hover:bg-red-50 rounded shrink-0"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
        <MediaPicker open={picking} onClose={() => setPicking(false)} target={IMG.GALLERY} onSelect={addImage} />
      </Card>
    </PageEditorShell>
  );
}
