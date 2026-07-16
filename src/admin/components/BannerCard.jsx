import { Card, Field, Input } from './ui';
import { ImageField } from './MediaPicker';
import { IMG } from '../imageSizes';

/**
 * The top card on every page editor: the page's banner (hero) — the big image
 * plus the title/subtitle text shown over it. `banner` is held by the parent;
 * `onChange(patch)` merges changes back.
 */
export function BannerCard({ banner, onChange }) {
  return (
    <Card title="Page banner (top of the page)">
      <p className="text-sm text-gray-500 mb-5">The large image and the text shown on top of it.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ImageField
          label="Banner image"
          recommended={IMG.BANNER}
          value={banner.imageId}
          valueUrl={banner.imageUrl}
          onChange={(id, url) => onChange({ imageId: id, imageUrl: url })}
        />
        <div className="space-y-4">
          <Field label="Title" hint="The big heading shown on the image.">
            <Input value={banner.title} onChange={(e) => onChange({ title: e.target.value })} />
          </Field>
          <Field label="Subtitle" hint="Smaller line under the title (optional).">
            <Input value={banner.subtitle} onChange={(e) => onChange({ subtitle: e.target.value })} />
          </Field>
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" checked={!!banner.overlay} onChange={(e) => onChange({ overlay: e.target.checked })} />
            Darken image so the text is easier to read
          </label>
        </div>
      </div>
    </Card>
  );
}
