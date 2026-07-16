import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Download, Eye, Trash2 } from 'lucide-react';
import { api, errMessage } from '../../lib/api';
import { Button, PageLoader, EmptyState, Select, Input, StatusBadge } from '../components/ui';
import { Modal, ConfirmDialog } from '../components/Modal';

const STATUSES = ['NEW', 'REVIEWED', 'CONTACTED', 'ARCHIVED'];

function fmtDate(d) {
  try { return new Date(d).toLocaleString(); } catch { return d; }
}

function SubmissionsInbox({ type, title, columns, detailFields }) {
  const qc = useQueryClient();
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'submissions', type, status, q],
    queryFn: () => {
      const params = new URLSearchParams();
      if (status) params.set('status', status);
      if (q) params.set('q', q);
      return api.get(`/admin/submissions/${type}?${params}`).then((r) => r.data.data);
    },
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin', 'submissions', type] });

  async function changeStatus(row, newStatus) {
    try {
      await api.patch(`/admin/submissions/${type}/${row.id}`, { status: newStatus });
      invalidate();
      setViewing((v) => v && v.id === row.id ? { ...v, status: newStatus } : v);
    } catch (e) { toast.error(errMessage(e)); }
  }

  async function confirmDelete() {
    try { await api.delete(`/admin/submissions/${type}/${deleting.id}`); invalidate(); toast.success('Deleted'); }
    catch (e) { toast.error(errMessage(e)); }
    finally { setDeleting(null); }
  }

  async function exportCsv() {
    try {
      const res = await api.get(`/admin/submissions/${type}/export.csv`, { responseType: 'blob' });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url; a.download = `${type}.csv`; a.click();
      URL.revokeObjectURL(url);
    } catch (e) { toast.error(errMessage(e)); }
  }

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
        <Button variant="secondary" onClick={exportCsv}><Download size={15} /> Export CSV</Button>
      </div>

      <div className="flex gap-3">
        <Input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} className="max-w-[180px]">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {!data?.length ? <EmptyState title="No submissions" /> : (
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 text-xs text-gray-500 uppercase">
              {columns.map((c) => <th key={c.key} className="text-left px-4 py-3">{c.label}</th>)}
              <th className="text-left px-4 py-3">Status</th><th className="text-left px-4 py-3">Received</th><th className="text-right px-4 py-3">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {columns.map((c) => <td key={c.key} className="px-4 py-3 text-gray-700">{row[c.key] || '—'}</td>)}
                  <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{fmtDate(row.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setViewing(row)} className="p-1.5 rounded text-blue-600 hover:bg-blue-50"><Eye size={15} /></button>
                      <button onClick={() => setDeleting(row)} className="p-1.5 rounded text-red-500 hover:bg-red-50"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Submission details" size="md">
        {viewing && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Status:</span>
              <Select value={viewing.status} onChange={(e) => changeStatus(viewing, e.target.value)} className="max-w-[180px]">
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {detailFields.map((f) => (
                <div key={f.key} className={f.full ? 'col-span-2' : ''}>
                  <dt className="text-xs text-gray-400 uppercase">{f.label}</dt>
                  <dd className="text-gray-800 whitespace-pre-wrap break-words">{viewing[f.key] || '—'}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={confirmDelete} message="Delete this submission?" />
    </div>
  );
}

export function Admissions() {
  return (
    <SubmissionsInbox
      type="admissions"
      title="Admission Enquiries"
      columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'email', label: 'Email' },
        { key: 'studentContact', label: 'Contact' },
        { key: 'courseCode', label: 'Course' },
      ]}
      detailFields={[
        { key: 'studentName', label: 'Student name' }, { key: 'email', label: 'Email' },
        { key: 'studentContact', label: 'Contact' }, { key: 'gender', label: 'Gender' },
        { key: 'dob', label: 'Date of birth' }, { key: 'admissionType', label: 'Admission type' },
        { key: 'admissionBaseMode', label: 'Base mode' }, { key: 'courseCode', label: 'Course code' },
        { key: 'category', label: 'Category' }, { key: 'religion', label: 'Religion' },
        { key: 'fatherName', label: 'Father name' }, { key: 'fatherContact', label: 'Father contact' },
        { key: 'streetAddress', label: 'Address', full: true },
        { key: 'district', label: 'District' }, { key: 'state', label: 'State' },
      ]}
    />
  );
}

export function Messages() {
  return (
    <SubmissionsInbox
      type="contact"
      title="Contact Messages"
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'subject', label: 'Subject' },
      ]}
      detailFields={[
        { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' }, { key: 'subject', label: 'Subject' },
        { key: 'message', label: 'Message', full: true },
      ]}
    />
  );
}
