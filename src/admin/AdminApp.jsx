import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { RequireAuth } from './components/RequireAuth';
import { AdminLayout } from './components/AdminLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { HomePage } from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';
import { AdmissionForm } from './pages/AdmissionForm';
import { EditPage } from './pages/EditPage';
import { Pages } from './pages/Pages';
import { Leadership } from './pages/Leadership';
import { Staff } from './pages/Staff';
import { Board } from './pages/Board';
import { Committees } from './pages/Committees';
import { Events } from './pages/Events';
import { Heroes } from './pages/Heroes';
import { Navigation } from './pages/Navigation';
import { Settings } from './pages/Settings';
import { Media } from './pages/Media';
import { Admissions, Messages } from './pages/Submissions';
import { Users } from './pages/Users';

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/admin/home" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="edit/:id" element={<EditPage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="contact-page" element={<ContactPage />} />
          <Route path="admission-form" element={<AdmissionForm />} />
          <Route path="pages" element={<Pages />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="staff" element={<Staff />} />
          <Route path="board" element={<Board />} />
          <Route path="committees" element={<Committees />} />
          <Route path="events" element={<Events />} />
          <Route path="heroes" element={<Heroes />} />
          <Route path="navigation" element={<Navigation />} />
          <Route path="settings" element={<Settings />} />
          <Route path="media" element={<Media />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="messages" element={<Messages />} />
          <Route path="users" element={<Users />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}
