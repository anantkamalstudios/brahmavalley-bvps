import { useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Upload, Trash2, Copy } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Button, PageLoader, EmptyState } from '../components/ui';
import { ConfirmDialog } from '../components/Modal';

export function Media() {
  const qc = useQueryClient();
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'media'],
    queryFn: () => api.get('/admin/media').then((r) => r.data.data),
  });

  async function handleUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append('file', file);
        await api.post('/admin/media', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      await qc.invalidateQueries({ queryKey: ['admin', 'media'] });
      toast.success(`Uploaded ${files.length} file(s)`);
    } catch (err) {
      toast.error(errMessage(err, 'Upload failed'));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function confirmDelete() {
    try {
      await api.delete(`/admin/media/${deleting.id}`);
      await qc.invalidateQueries({ queryKey: ['admin', 'media'] });
      toast.success('Deleted');
    } catch (err) {
      toast.error(errMessage(err));
    } finally {
      setDeleting(null);
    }
  }

  function copyUrl(url) {
    navigator.clipboard?.writeText(url);
    toast.success('URL copied');
  }

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Media Library</h1>
        <Button onClick={() => fileRef.current?.click()} loading={uploading}><Upload size={16} /> Upload</Button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={handleUpload} />
      </div>

      {!data?.length ? (
        <EmptyState title="No media yet">Upload images to use across the site.</EmptyState>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {data.map((m) => (
            <div key={m.id} className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden group">
              <div className="aspect-square bg-gray-50 overflow-hidden">
                <img src={m.thumbUrl || m.url} alt={m.alt || m.filename} className="w-full h-full object-cover" />
              </div>
              <div className="p-2">
                <p className="text-[11px] text-gray-500 truncate" title={m.filename}>{m.filename}</p>
                <div className="flex justify-between mt-1">
                  <button onClick={() => copyUrl(m.url)} className="p-1 text-gray-400 hover:text-gray-700" title="Copy URL"><Copy size={13} /></button>
                  <button onClick={() => setDeleting(m)} className="p-1 text-red-400 hover:text-red-600" title="Delete"><Trash2 size={13} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={confirmDelete}
        message="Delete this media asset? Anything using it will lose the image." />
    </div>
  );
}
