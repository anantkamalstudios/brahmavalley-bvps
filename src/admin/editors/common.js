import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api, errMessage } from '../../lib/api';

/** Build editable banner state from a hero record. */
export function bannerFromHero(h) {
  return {
    id: h?.id || null,
    key: h?.key || null,
    title: h?.title || '',
    subtitle: h?.subtitle || '',
    overlay: h?.overlay ?? true,
    imageId: h?.imageId || null,
    imageUrl: h?.imageUrl || null,
  };
}

/** Persist banner changes back to the hero it came from. */
export async function saveBanner(banner) {
  if (!banner?.id) return;
  await api.put(`/admin/heroes/${banner.id}`, {
    key: banner.key,
    title: banner.title,
    subtitle: banner.subtitle,
    overlay: !!banner.overlay,
    imageId: banner.imageId || null,
  });
}

/**
 * One "Save changes" handler for a whole page editor: runs the async save work,
 * shows a single success/error toast, and refreshes both admin and public
 * caches so the live site reflects the change immediately.
 */
export function useSavePage() {
  const qc = useQueryClient();
  const [saving, setSaving] = useState(false);
  const run = async (work) => {
    setSaving(true);
    try {
      await work();
      await qc.invalidateQueries({ queryKey: ['admin'] });
      qc.invalidateQueries({ queryKey: ['public'] });
      toast.success('Saved — changes are live on the website.');
    } catch (e) {
      toast.error(errMessage(e));
    } finally {
      setSaving(false);
    }
  };
  return { saving, run };
}
