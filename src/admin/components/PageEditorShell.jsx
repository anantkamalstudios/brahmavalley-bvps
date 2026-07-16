import { ExternalLink } from 'lucide-react';
import { Button } from './ui';

/**
 * Standard wrapper for a page-centric editor: a sticky header with the page
 * name, a "View live page" link, and one Save button — then the editor cards.
 */
export function PageEditorShell({ title, description, publicPath, onSave, saving, children }) {
  return (
    <div>
      <div className="sticky top-0 z-10 -mx-6 -mt-6 px-6 py-3 bg-gray-100/95 backdrop-blur border-b border-gray-200 flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          {description && <p className="text-sm text-gray-500">{description}</p>}
        </div>
        <div className="flex items-center gap-4">
          {publicPath && (
            <a href={publicPath} target="_blank" rel="noreferrer"
              className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1">
              <ExternalLink size={14} /> View live page
            </a>
          )}
          <Button onClick={onSave} loading={saving}>Save changes</Button>
        </div>
      </div>
      <div className="space-y-6 max-w-4xl">{children}</div>
    </div>
  );
}
