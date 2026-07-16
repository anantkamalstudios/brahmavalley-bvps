import { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { api } from '../../lib/api';
import { useRecordByKey, useResourceItem } from '../lib/useResource';
import { Card, Field, Input, Button, PageLoader } from '../components/ui';
import { RichTextEditor } from '../components/RichTextEditor';
import { PageEditorShell } from '../components/PageEditorShell';
import { BannerCard } from '../components/BannerCard';
import { bannerFromHero, saveBanner, useSavePage } from './common';

/** Governance committee pages: banner + description + members list. */
export function CommitteeEditor({ page }) {
  const heroQ = useRecordByKey('heroes', 'key', page.heroKey);
  const rowQ = useRecordByKey('committees', 'slug', page.dataKey);
  const fullQ = useResourceItem('committees', rowQ.record?.id); // full record includes members
  if (heroQ.isLoading || rowQ.isLoading || (rowQ.record && fullQ.isLoading)) return <PageLoader />;
  return <CommitteeInner key={fullQ.data?.id || 'none'} page={page} hero={heroQ.record} rec={fullQ.data} />;
}

function CommitteeInner({ page, hero, rec }) {
  const { saving, run } = useSavePage();
  const [banner, setBanner] = useState(bannerFromHero(hero));
  const [description, setDescription] = useState(rec?.description || '');
  const [members, setMembers] = useState((rec?.members || []).map((m) => ({ ...m })));

  const patchBanner = (p) => setBanner((b) => ({ ...b, ...p }));
  const setMember = (i, k, v) => setMembers((arr) => arr.map((m, idx) => (idx === i ? { ...m, [k]: v } : m)));
  const addMember = () => setMembers((arr) => [...arr, { name: '', role: 'Member', designation: '', contact: '' }]);
  const removeMember = (i) => setMembers((arr) => arr.filter((_, idx) => idx !== i));
  const move = (i, dir) => setMembers((arr) => {
    const j = i + dir; if (j < 0 || j >= arr.length) return arr;
    const copy = [...arr]; [copy[i], copy[j]] = [copy[j], copy[i]]; return copy;
  });

  const onSave = () => run(async () => {
    await saveBanner(banner);
    if (!rec) return;
    await api.put(`/admin/committees/${rec.id}`, {
      slug: rec.slug, name: rec.name, description, heroId: rec.heroId || null, sortOrder: rec.sortOrder || 0,
    });
    // Reconcile members against the server: delete removed, update existing, create new.
    const keepIds = members.filter((m) => m.id).map((m) => m.id);
    for (const orig of rec.members || []) {
      if (!keepIds.includes(orig.id)) await api.delete(`/admin/committees/${rec.id}/members/${orig.id}`);
    }
    for (let i = 0; i < members.length; i += 1) {
      const m = members[i];
      const body = { name: m.name, role: m.role || 'Member', designation: m.designation || '', contact: m.contact || '', sortOrder: i };
      if (m.id) await api.put(`/admin/committees/${rec.id}/members/${m.id}`, body);
      else await api.post(`/admin/committees/${rec.id}/members`, body);
    }
  });

  return (
    <PageEditorShell title={page.label} description="Edit this committee's banner, description and members." publicPath={page.publicPath} onSave={onSave} saving={saving}>
      <BannerCard banner={banner} onChange={patchBanner} />

      

      <Card title="Members" actions={<Button size="sm" variant="secondary" onClick={addMember}><Plus size={14} /> Add member</Button>}>
        <div className="space-y-3">
          {members.map((m, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-3 grid grid-cols-1 md:grid-cols-12 gap-2 items-start">
              <Input className="md:col-span-3" placeholder="Name" value={m.name || ''} onChange={(e) => setMember(i, 'name', e.target.value)} />
              <Input className="md:col-span-2" placeholder="Role" value={m.role || ''} onChange={(e) => setMember(i, 'role', e.target.value)} />
              <Input className="md:col-span-3" placeholder="Designation" value={m.designation || ''} onChange={(e) => setMember(i, 'designation', e.target.value)} />
              <Input className="md:col-span-3" placeholder="Contact / email" value={m.contact || ''} onChange={(e) => setMember(i, 'contact', e.target.value)} />
              <div className="md:col-span-1 flex gap-1 justify-end">
                <button onClick={() => move(i, -1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowUp size={14} /></button>
                <button onClick={() => move(i, 1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowDown size={14} /></button>
                <button onClick={() => removeMember(i)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
          {!members.length && <p className="text-sm text-gray-400">No members yet — click “Add member”.</p>}
        </div>
      </Card>
    </PageEditorShell>
  );
}
