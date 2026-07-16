import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { Upload } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Input, Button } from './ui';

/**
 * A URL text input plus an Upload button. Uploading a file (PDF / doc / image)
 * stores it via /admin/media and fills the field with the returned URL. The
 * field stays editable so an existing /public path can still be pasted.
 */
export function FileUploadField({ value, onChange, accept = '.pdf,.doc,.docx,.xls,.xlsx,image/*', placeholder = 'File URL or click Upload →', className = 'flex-1' }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function handle(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const r = await api.post('/admin/media', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      onChange(r.data.data.url);
      toast.success(`Uploaded ${file.name}`);
    } catch (err) {
      toast.error(errMessage(err, 'Upload failed'));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Input className="flex-1" placeholder={placeholder} value={value || ''} onChange={(e) => onChange(e.target.value)} />
      <Button type="button" size="sm" variant="secondary" loading={uploading} onClick={() => fileRef.current?.click()}>
        <Upload size={13} /> Upload
      </Button>
      <input ref={fileRef} type="file" accept={accept} hidden onChange={handle} />
    </div>
  );
}
