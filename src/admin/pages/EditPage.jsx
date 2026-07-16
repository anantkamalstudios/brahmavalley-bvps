import { useParams, Navigate } from 'react-router-dom';
import { pageById } from '../pageRegistry';
import { DeskEditor } from '../editors/DeskEditor';
import { CommitteeEditor } from '../editors/CommitteeEditor';
import { GalleryEditor } from '../editors/GalleryEditor';
import { ContentPageEditor } from '../editors/ContentPageEditor';
import { PeopleListEditor } from '../editors/PeopleListEditor';

const TEMPLATES = {
  desk: DeskEditor,
  committee: CommitteeEditor,
  gallery: GalleryEditor,
  content: ContentPageEditor,
  people: PeopleListEditor,
};

/** Resolves /admin/edit/:id → the right page editor via the registry. */
export function EditPage() {
  const { id } = useParams();
  const page = pageById(id);
  if (!page || !page.template) return <Navigate to="/admin" replace />;
  const Editor = TEMPLATES[page.template];
  if (!Editor) return <Navigate to="/admin" replace />;
  return <Editor key={page.id} page={page} />;
}
