import { EntityManager } from '../components/EntityManager';
import { Field, Input, Select, StatusBadge } from '../components/ui';

const empty = { name: '', email: '', password: '', role: 'EDITOR' };

export function Users() {
  return (
    <EntityManager
      resource="users"
      label="User"
      title="Admin Users"
      description="People who can log into this admin panel."
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role', render: (r) => <StatusBadge status={r.role === 'SUPER_ADMIN' ? 'PUBLISHED' : 'DRAFT'} /> },
      ]}
      emptyForm={empty}
      toPayload={(f) => {
        const body = { name: f.name, role: f.role };
        if (f.email) body.email = f.email;
        if (f.password) body.password = f.password;
        return body;
      }}
      renderForm={(form, set) => {
        const isEdit = !!form.id;
        return (
          <>
            <Field label="Name" required><Input value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
            <Field label="Email" required>
              <Input type="email" value={form.email} disabled={isEdit} onChange={(e) => set('email', e.target.value)} />
            </Field>
            <Field label={isEdit ? 'New password (leave blank to keep)' : 'Password'} required={!isEdit}>
              <Input type="password" value={form.password || ''} onChange={(e) => set('password', e.target.value)} placeholder={isEdit ? '••••••••' : ''} />
            </Field>
            <Field label="Role">
              <Select value={form.role} onChange={(e) => set('role', e.target.value)}>
                <option value="EDITOR">Editor</option>
                <option value="SUPER_ADMIN">Super Admin</option>
              </Select>
            </Field>
          </>
        );
      }}
    />
  );
}
