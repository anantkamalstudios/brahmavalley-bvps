import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Inbox, GraduationCap, CalendarDays, Image, ShieldCheck, Mail } from 'lucide-react';
import { api } from '../../lib/api';
import { PageLoader, Card } from '../components/ui';

function Stat({ icon, label, value, to, accent }) {
  const Icon = icon;
  return (
    <Link to={to} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${accent}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        <p className="text-xs text-gray-500">{label}</p>
      </div>
    </Link>
  );
}

export function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => api.get('/admin/dashboard').then((r) => r.data.data),
  });

  if (isLoading) return <PageLoader />;
  const s = data || {};

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Inbox} label="New Admission Enquiries" value={s.newAdmissions ?? 0} to="/admin/admissions" accent="bg-blue-100 text-blue-700" />
        <Stat icon={Mail} label="New Contact Messages" value={s.newContacts ?? 0} to="/admin/messages" accent="bg-purple-100 text-purple-700" />
        <Stat icon={GraduationCap} label="Faculty / Staff" value={s.totalStaff ?? 0} to="/admin/staff" accent="bg-green-100 text-green-700" />
        <Stat icon={CalendarDays} label="Campus Events" value={s.totalEvents ?? 0} to="/admin/events" accent="bg-amber-100 text-amber-700" />
        <Stat icon={ShieldCheck} label="Committees" value={s.totalCommittees ?? 0} to="/admin/committees" accent="bg-rose-100 text-rose-700" />
        <Stat icon={Image} label="Media Assets" value={s.totalMedia ?? 0} to="/admin/media" accent="bg-cyan-100 text-cyan-700" />
        <Stat icon={Inbox} label="Total Admissions" value={s.totalAdmissions ?? 0} to="/admin/admissions" accent="bg-gray-100 text-gray-600" />
        <Stat icon={Mail} label="Total Messages" value={s.totalContacts ?? 0} to="/admin/messages" accent="bg-gray-100 text-gray-600" />
      </div>

      <Card title="Welcome">
        <p className="text-sm text-gray-600 leading-6">
          Use the sidebar to manage every part of the public website — page content, leadership desks,
          faculty, committees, campus-life galleries, navigation, hero banners and site settings.
          Form submissions from visitors arrive in the <strong>Admissions</strong> and{' '}
          <strong>Contact Messages</strong> inboxes.
        </p>
      </Card>
    </div>
  );
}
