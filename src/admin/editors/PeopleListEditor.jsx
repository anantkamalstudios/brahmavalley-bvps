import { useRef, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../../lib/api';
import { useRecordByKey, useResourceList } from '../lib/useResource';
import { Card, Field, Input, Button, PageLoader } from '../components/ui';
import { ImageField } from '../components/MediaPicker';
import { IMG } from '../imageSizes';
import { PageEditorShell } from '../components/PageEditorShell';
import { BannerCard } from '../components/BannerCard';
import { bannerFromHero, saveBanner, useSavePage } from './common';

/** Board Members and Faculty/Staff pages: banner + list(s) of people. */
export function PeopleListEditor({ page }) {
  const heroQ = useRecordByKey('heroes', 'key', page.heroKey);
  const listQ = useResourceList(page.resource);
  if (heroQ.isLoading || listQ.isLoading) return <PageLoader />;
  return <PeopleInner key={page.id} page={page} hero={heroQ.record} list={listQ.data || []} />;
}

function PeopleInner({ page, hero, list }) {
  const isStaff = page.resource === 'staff';
  const { saving, run } = useSavePage();
  const [banner, setBanner] = useState(bannerFromHero(hero));
  const rowSeq = useRef(0);
  const [people, setPeople] = useState(() => list.map((p) => ({ ...p, _row: `r${rowSeq.current++}` })));

  const patchBanner = (p) => setBanner((b) => ({ ...b, ...p }));
  const setPerson = (id, k, v) => setPeople((arr) => arr.map((p) => (p._row === id ? { ...p, [k]: v } : p)));
  const removePerson = (id) => setPeople((arr) => arr.filter((p) => p._row !== id));
  const addPerson = (type) => setPeople((arr) => [...arr, { _row: `new-${rowSeq.current++}`, name: '', designation: '', department: '', type, photoId: null, photoUrl: null }]);

  const onSave = () => run(async () => {
    await saveBanner(banner);
    const keepIds = people.filter((p) => p.id).map((p) => p.id);
    for (const orig of list) {
      if (!keepIds.includes(orig.id)) await api.delete(`/admin/${page.resource}/${orig.id}`);
    }
    for (let i = 0; i < people.length; i += 1) {
      const p = people[i];
      const body = isStaff
        ? { name: p.name, designation: p.designation || '', department: p.department || '', type: p.type || 'TEACHING', photoId: p.photoId || null, sortOrder: i }
        : { name: p.name, designation: p.designation || '', photoId: p.photoId || null, sortOrder: i };
      if (p.id) await api.put(`/admin/${page.resource}/${p.id}`, body);
      else await api.post(`/admin/${page.resource}`, body);
    }
  });

  const Row = (p) => (
    <div key={p._row} className="border border-gray-200 rounded-lg p-3 flex flex-col sm:flex-row gap-4">
      <ImageField label="Photo" recommended={IMG.PERSON} value={p.photoId} valueUrl={p.photoUrl}
        onChange={(id, url) => setPeople((arr) => arr.map((x) => (x._row === p._row ? { ...x, photoId: id, photoUrl: url } : x)))} />
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field label="Name"><Input value={p.name || ''} onChange={(e) => setPerson(p._row, 'name', e.target.value)} /></Field>
        <Field label="Designation"><Input value={p.designation || ''} onChange={(e) => setPerson(p._row, 'designation', e.target.value)} /></Field>
        {isStaff && <Field label="Department"><Input value={p.department || ''} onChange={(e) => setPerson(p._row, 'department', e.target.value)} /></Field>}
      </div>
      <button onClick={() => removePerson(p._row)} className="p-2 text-red-500 hover:bg-red-50 rounded self-start"><Trash2 size={15} /></button>
    </div>
  );

  return (
    <PageEditorShell title={page.label} description="Edit this page's banner and people." publicPath={page.publicPath} onSave={onSave} saving={saving}>
      <BannerCard banner={banner} onChange={patchBanner} />

      {isStaff ? (
        <>
          <Card title="Teaching staff" actions={<Button size="sm" variant="secondary" onClick={() => addPerson('TEACHING')}><Plus size={14} /> Add</Button>}>
            <div className="space-y-3">
              {people.filter((p) => p.type === 'TEACHING').map(Row)}
              {!people.some((p) => p.type === 'TEACHING') && <p className="text-sm text-gray-400">No teaching staff yet.</p>}
            </div>
          </Card>
          <Card title="Non-teaching staff" actions={<Button size="sm" variant="secondary" onClick={() => addPerson('NON_TEACHING')}><Plus size={14} /> Add</Button>}>
            <div className="space-y-3">
              {people.filter((p) => p.type === 'NON_TEACHING').map(Row)}
              {!people.some((p) => p.type === 'NON_TEACHING') && <p className="text-sm text-gray-400">No non-teaching staff yet.</p>}
            </div>
          </Card>
        </>
      ) : (
        <Card title="Members" actions={<Button size="sm" variant="secondary" onClick={() => addPerson(undefined)}><Plus size={14} /> Add member</Button>}>
          <div className="space-y-3">
            {people.map(Row)}
            {!people.length && <p className="text-sm text-gray-400">No members yet.</p>}
          </div>
        </Card>
      )}
    </PageEditorShell>
  );
}
