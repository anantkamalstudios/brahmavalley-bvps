import { useState, useRef } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Upload, ImagePlus, X } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Modal } from './Modal';
import { Button, Spinner, EmptyState } from './ui';

function useMedia() {
  return useQuery({
    queryKey: ['admin', 'media'],
    queryFn: () => api.get('/admin/media').then((r) => r.data.data),
  });
}

/** Modal grid of media assets with upload + pick. `target` sizes new uploads. */
export function MediaPicker({ open, onClose, onSelect, target }) {
  const { data: media, isLoading } = useMedia();
  const qc = useQueryClient();
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const maxKB = target?.maxKB;

  async function handleUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // Reject anything over the slot's max file size before uploading.
    if (maxKB) {
      const tooBig = files.find((f) => f.size > maxKB * 1024);
      if (tooBig) {
        toast.error(`"${tooBig.name}" is ${Math.round(tooBig.size / 1024)} KB. Please upload an image under ${maxKB} KB.`);
        if (fileRef.current) fileRef.current.value = '';
        return;
      }
    }

    setUploading(true);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append('file', file);
        if (maxKB) fd.append('maxKB', String(maxKB));
        await api.post('/admin/media', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      await qc.invalidateQueries({ queryKey: ['admin', 'media'] });
      toast.success('Uploaded');
    } catch (err) {
      toast.error(errMessage(err, 'Upload failed'));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Media Library" size="lg">
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm">
          <p className="text-gray-500">Click an image to select it.</p>
          {target?.label && <p className="text-gray-400 text-xs mt-0.5">Recommended: <span className="font-medium text-gray-600">{target.label}</span></p>}
          {maxKB && <p className="text-gray-400 text-xs">Max file size: <span className="font-medium text-gray-600">{maxKB} KB</span> — larger images are rejected.</p>}
        </div>
        <Button size="sm" onClick={() => fileRef.current?.click()} loading={uploading}>
          <Upload size={14} /> Upload
        </Button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={handleUpload} />
      </div>
      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : !media?.length ? (
        <EmptyState title="No media yet">Upload your first image.</EmptyState>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-[55vh] overflow-y-auto">
          {media.map((m) => (
            <button
              key={m.id}
              onClick={() => { onSelect(m); onClose(); }}
              className="group relative aspect-square rounded-lg overflow-hidden border border-gray-200 hover:ring-2 hover:ring-blue-500"
              title={m.filename}
            >
              <img src={m.thumbUrl || m.url} alt={m.alt || m.filename} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}

/**
 * Image field: shows current image thumbnail with Choose / Remove. Stores the
 * media id via onChange(id) and surfaces the url for preview.
 */
export function ImageField({ label = 'Image', value, valueUrl, onChange, recommended }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      {recommended?.label && (
        <p className="text-xs text-gray-400">
          Recommended: <span className="font-medium text-gray-500">{recommended.label}</span>
          {recommended.maxKB && <> · Max <span className="font-medium text-gray-500">{recommended.maxKB} KB</span></>}
        </p>
      )}
      <div className="flex items-center gap-3">
        <div className="w-24 h-24 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center">
          {valueUrl ? (
            <img src={valueUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <ImagePlus className="text-gray-300" size={28} />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Button type="button" size="sm" variant="secondary" onClick={() => setOpen(true)}>
            {valueUrl ? 'Change' : 'Choose'}
          </Button>
          {value && (
            <Button type="button" size="sm" variant="ghost" onClick={() => onChange(null, null)}>
              <X size={14} /> Remove
            </Button>
          )}
        </div>
      </div>
      <MediaPicker open={open} onClose={() => setOpen(false)} target={recommended} onSelect={(m) => onChange(m.id, m.url)} />
    </div>
  );
}
