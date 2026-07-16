import { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Type, Image as ImageIcon, GalleryHorizontal, Table as TableIcon, FileText } from 'lucide-react';
import { api } from '../../lib/api';
import { useRecordByKey, useResourceItem } from '../lib/useResource';
import { Card, Input, Button, PageLoader } from '../components/ui';
import { RichTextEditor } from '../components/RichTextEditor';
import { ImageField, MediaPicker } from '../components/MediaPicker';
import { FileUploadField } from '../components/FileUploadField';
import { IMG } from '../imageSizes';
import { PageEditorShell } from '../components/PageEditorShell';
import { BannerCard } from '../components/BannerCard';
import { bannerFromHero, saveBanner, useSavePage } from './common';

function newBlock(type) {
  if (type === 'richtext') return { type, data: { heading: '', html: '' } };
  if (type === 'image') return { type, data: { imageId: null, url: '', caption: '' } };
  if (type === 'gallery') return { type, data: { images: [] } };
  if (type === 'table') return { type, data: { heading: '', columns: ['Column 1', 'Column 2'], rows: [] } };
  if (type === 'docs') return { type, data: { heading: '', items: [] } };
  return { type, data: {} };
}

// ── Table block: editable column headers + a grid of cells ──────────────────
function TableEditor({ data, setData }) {
  const columns = data.columns || [];
  const rows = data.rows || [];
  const setCol = (i, v) => setData({ columns: columns.map((c, idx) => (idx === i ? v : c)) });
  const addCol = () => setData({ columns: [...columns, `Column ${columns.length + 1}`], rows: rows.map((r) => [...r, '']) });
  const removeCol = (i) => setData({ columns: columns.filter((_, idx) => idx !== i), rows: rows.map((r) => r.filter((_, idx) => idx !== i)) });
  const addRow = () => setData({ rows: [...rows, columns.map(() => '')] });
  const removeRow = (i) => setData({ rows: rows.filter((_, idx) => idx !== i) });
  const moveRow = (i, dir) => {
    const j = i + dir; if (j < 0 || j >= rows.length) return;
    const c = [...rows]; [c[i], c[j]] = [c[j], c[i]]; setData({ rows: c });
  };
  const setCell = (ri, ci, v) => setData({ rows: rows.map((r, idx) => (idx === ri ? r.map((cell, cidx) => (cidx === ci ? v : cell)) : r)) });

  return (
    <div className="space-y-3">
      <Input placeholder="Table heading (optional)" value={data.heading || ''} onChange={(e) => setData({ heading: e.target.value })} />

      {/* Column headers */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase text-gray-500">Columns</p>
        <div className="flex flex-wrap gap-2">
          {columns.map((c, i) => (
            <div key={i} className="flex items-center gap-1">
              <Input className="w-44" value={c} onChange={(e) => setCol(i, e.target.value)} />
              <button onClick={() => removeCol(i)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={13} /></button>
            </div>
          ))}
          <Button size="sm" variant="secondary" onClick={addCol}><Plus size={13} /> Column</Button>
        </div>
      </div>

      {/* Rows */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase text-gray-500">Rows</p>
        {rows.map((row, ri) => (
          <div key={ri} className="flex items-start gap-2 border border-gray-200 rounded-lg p-2">
            <div className="flex-1 grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(columns.length, 1)}, minmax(0, 1fr))` }}>
              {columns.map((_, ci) => (
                <Input key={ci} placeholder={columns[ci]} value={row[ci] || ''} onChange={(e) => setCell(ri, ci, e.target.value)} />
              ))}
            </div>
            <div className="flex gap-1 pt-1">
              <button onClick={() => moveRow(ri, -1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowUp size={13} /></button>
              <button onClick={() => moveRow(ri, 1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowDown size={13} /></button>
              <button onClick={() => removeRow(ri)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
        <Button size="sm" variant="secondary" onClick={addRow}><Plus size={13} /> Add row</Button>
        {!rows.length && <p className="text-sm text-gray-400">No rows yet.</p>}
      </div>
    </div>
  );
}

// ── Docs block: heading + list of { title, url } PDF/document links ──────────
function DocsEditor({ data, setData }) {
  const items = data.items || [];
  const setItem = (i, patch) => setData({ items: items.map((it, idx) => (idx === i ? { ...it, ...patch } : it)) });
  const addItem = () => setData({ items: [...items, { title: '', url: '' }] });
  const removeItem = (i) => setData({ items: items.filter((_, idx) => idx !== i) });
  const move = (i, dir) => {
    const j = i + dir; if (j < 0 || j >= items.length) return;
    const c = [...items]; [c[i], c[j]] = [c[j], c[i]]; setData({ items: c });
  };
  return (
    <div className="space-y-3">
      <Input placeholder="List heading (optional)" value={data.heading || ''} onChange={(e) => setData({ heading: e.target.value })} />
      <div className="space-y-2">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-2 border border-gray-200 rounded-lg p-2">
            <Input className="w-56" placeholder="Document title" value={it.title || ''} onChange={(e) => setItem(i, { title: e.target.value })} />
            <FileUploadField value={it.url} onChange={(url) => setItem(i, { url })} placeholder="Upload a PDF or paste a URL" />
            <button onClick={() => move(i, -1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowUp size={13} /></button>
            <button onClick={() => move(i, 1)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><ArrowDown size={13} /></button>
            <button onClick={() => removeItem(i)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={13} /></button>
          </div>
        ))}
        <Button size="sm" variant="secondary" onClick={addItem}><Plus size={13} /> Add document</Button>
        {!items.length && <p className="text-sm text-gray-400">No documents yet.</p>}
      </div>
    </div>
  );
}

function BlockEditor({ block, onChange }) {
  const setData = (patch) => onChange({ ...block, data: { ...block.data, ...patch } });
  const [picking, setPicking] = useState(false);

  if (block.type === 'richtext') {
    return (
      <div className="space-y-2">
        <Input placeholder="Heading (optional)" value={block.data.heading || ''} onChange={(e) => setData({ heading: e.target.value })} />
        <RichTextEditor value={block.data.html} onChange={(html) => setData({ html })} />
      </div>
    );
  }
  if (block.type === 'image') {
    return (
      <div className="space-y-2">
        <ImageField recommended={IMG.CONTENT} value={block.data.imageId} valueUrl={block.data.url} onChange={(id, url) => setData({ imageId: id, url })} />
        <Input placeholder="Caption (optional)" value={block.data.caption || ''} onChange={(e) => setData({ caption: e.target.value })} />
      </div>
    );
  }
  if (block.type === 'gallery') {
    const imgs = block.data.images || [];
    return (
      <div className="space-y-2">
        <Input placeholder="Gallery heading (e.g. Campus Life)" value={block.data.heading || ''} onChange={(e) => setData({ heading: e.target.value })} />
        <div className="flex flex-wrap gap-2">
          {imgs.map((im, i) => (
            <div key={i} className="relative w-20 h-20 rounded overflow-hidden border">
              <img src={im.url} alt="" className="w-full h-full object-cover" />
              <button onClick={() => setData({ images: imgs.filter((_, idx) => idx !== i) })} className="absolute top-0 right-0 bg-red-600 text-white p-0.5"><Trash2 size={11} /></button>
            </div>
          ))}
          {!imgs.length && <p className="text-sm text-gray-400">No photos yet.</p>}
        </div>
        <Button size="sm" variant="secondary" onClick={() => setPicking(true)}><Plus size={13} /> Add image</Button>
        <MediaPicker open={picking} onClose={() => setPicking(false)} target={IMG.GALLERY} onSelect={(m) => setData({ images: [...imgs, { id: m.id, url: m.url }] })} />
      </div>
    );
  }
  if (block.type === 'table') return <TableEditor data={block.data} setData={setData} />;
  if (block.type === 'docs') return <DocsEditor data={block.data} setData={setData} />;
  return null;
}

const BLOCK_LABEL = { richtext: 'Text', image: 'Image', gallery: 'Photo gallery', table: 'Table', docs: 'Documents' };

/** Flexible content pages (facilities, admissions info, vision/mission, tables). */
export function ContentPageEditor({ page }) {
  const heroQ = useRecordByKey('heroes', 'key', page.heroKey);
  const rowQ = useRecordByKey('pages', 'slug', page.dataKey);
  const fullQ = useResourceItem('pages', rowQ.record?.id);
  if (heroQ.isLoading || rowQ.isLoading || (rowQ.record && fullQ.isLoading)) return <PageLoader />;
  return <ContentInner key={fullQ.data?.id || 'none'} page={page} hero={heroQ.record} full={fullQ.data} />;
}

function ContentInner({ page, hero, full }) {
  const { saving, run } = useSavePage();
  const [banner, setBanner] = useState(bannerFromHero(hero));
  const [blocks, setBlocks] = useState((full?.sections || []).map((s) => ({ type: s.type, data: { ...s.data } })));
  const [visible, setVisible] = useState(full?.status === 'PUBLISHED');

  const patchBanner = (p) => setBanner((b) => ({ ...b, ...p }));
  const addBlock = (type) => setBlocks((s) => [...s, newBlock(type)]);
  const setBlock = (i, b) => setBlocks((s) => s.map((x, idx) => (idx === i ? b : x)));
  const removeBlock = (i) => setBlocks((s) => s.filter((_, idx) => idx !== i));
  const move = (i, dir) => setBlocks((s) => {
    const j = i + dir; if (j < 0 || j >= s.length) return s;
    const c = [...s]; [c[i], c[j]] = [c[j], c[i]]; return c;
  });

  const onSave = () => run(async () => {
    await saveBanner(banner);
    if (!full) return;
    await api.put(`/admin/pages/${full.id}`, {
      slug: full.slug, title: full.title, heroId: full.heroId || null,
      status: visible ? 'PUBLISHED' : 'DRAFT',
      seoTitle: full.seoTitle || '', seoDescription: full.seoDescription || '',
    });
    await api.put(`/admin/pages/${full.id}/sections`, {
      sections: blocks.map((b, i) => ({ type: b.type, data: b.data, sortOrder: i })),
    });
  });

  return (
    <PageEditorShell title={page.label} description="Edit this page's banner and content." publicPath={page.publicPath} onSave={onSave} saving={saving}>
      <BannerCard banner={banner} onChange={patchBanner} />

      <Card title="Page content" actions={
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={() => addBlock('richtext')}><Type size={13} /> Text</Button>
          <Button size="sm" variant="secondary" onClick={() => addBlock('table')}><TableIcon size={13} /> Table</Button>
          <Button size="sm" variant="secondary" onClick={() => addBlock('docs')}><FileText size={13} /> Documents</Button>
          <Button size="sm" variant="secondary" onClick={() => addBlock('image')}><ImageIcon size={13} /> Image</Button>
          <Button size="sm" variant="secondary" onClick={() => addBlock('gallery')}><GalleryHorizontal size={13} /> Gallery</Button>
        </div>
      }>
        <label className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} />
          Show this content on the website
          <span className="text-xs text-gray-400">(off = keep the page's built-in default layout)</span>
        </label>

        <div className="space-y-3">
          {blocks.map((b, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase text-gray-500">{BLOCK_LABEL[b.type] || b.type}</span>
                <div className="flex gap-1">
                  <button onClick={() => move(i, -1)} className="p-1 text-gray-400 hover:bg-gray-100 rounded"><ArrowUp size={14} /></button>
                  <button onClick={() => move(i, 1)} className="p-1 text-gray-400 hover:bg-gray-100 rounded"><ArrowDown size={14} /></button>
                  <button onClick={() => removeBlock(i)} className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                </div>
              </div>
              <BlockEditor block={b} onChange={(nb) => setBlock(i, nb)} />
            </div>
          ))}
          {!blocks.length && <p className="text-sm text-gray-400">No content blocks yet — add a Text, Table, Documents, Image or Gallery block above.</p>}
        </div>
      </Card>
    </PageEditorShell>
  );
}
