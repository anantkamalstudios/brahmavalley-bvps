import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Home, UserSquare2, ClipboardList, Building2, Sparkles, PartyPopper,
  Trophy, Inbox, Image, SlidersHorizontal,
  ChevronDown, ChevronRight, LogOut, FileText,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { PAGES, GROUP_ORDER, linkFor } from '../pageRegistry';

const GROUP_ICON = {
  Home, 'About Us': UserSquare2, 'Our Achievement': Trophy, Admissions: ClipboardList,
  Celebration: PartyPopper, Activities: Sparkles, Facilities: Building2,
};

// Website-mirroring groups, built from the page registry.
const SITE_GROUPS = GROUP_ORDER.map((group) => ({
  group,
  icon: GROUP_ICON[group] || FileText,
  items: PAGES.filter((p) => p.group === group).map((p) => ({ label: p.label, to: linkFor(p) })),
}));

// Inbox / global / advanced groups.
const SUBMISSIONS = {
  group: 'Submissions', icon: Inbox,
  items: [
    { label: 'Admission Enquiries', to: '/admin/admissions' },
    { label: 'Contact Messages', to: '/admin/messages' },
  ],
};
const GLOBAL_LINKS = [
  { label: 'Header & Footer', to: '/admin/settings', icon: SlidersHorizontal },
  { label: 'Media Library', to: '/admin/media', icon: Image },
];
const linkClass = ({ isActive }) =>
  `flex items-center gap-3 pl-11 pr-4 py-2 text-sm transition-colors ${
    isActive ? 'bg-white/10 text-white border-l-2 border-blue-400' : 'text-gray-300 hover:bg-white/5 hover:text-white'
  }`;

function CollapsibleGroup({ group, icon: Icon, items, defaultOpen, role }) {
  const location = useLocation();
  const visible = items.filter((it) => !it.superAdmin || role === 'SUPER_ADMIN');
  const hasActive = visible.some((it) => location.pathname === it.to);
  const [open, setOpen] = useState(defaultOpen ?? hasActive);

  return (
    <div>
      <button onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-200 hover:bg-white/5">
        <Icon size={17} />
        <span className="flex-1 text-left">{group}</span>
        {open ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
      </button>
      {open && visible.map((it) => (
        <NavLink key={it.to + it.label} to={it.to} className={linkClass}>{it.label}</NavLink>
      ))}
    </div>
  );
}

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-[#0b1d36] text-gray-300 flex flex-col fixed inset-y-0 left-0">
        <div className="px-5 py-4 border-b border-white/10">
          <p className="text-white font-bold leading-tight">Brahma Valley</p>
          <p className="text-[11px] text-gray-400 uppercase tracking-wide">Public School Admin Panel</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          <p className="px-4 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">Website Pages</p>
          {SITE_GROUPS.map((g) => (
            g.items.length === 1
              ? (
                <NavLink key={g.group} to={g.items[0].to}
                  className={({ isActive }) => `flex items-center gap-3 px-4 py-2 text-sm transition-colors ${isActive ? 'bg-white/10 text-white border-l-2 border-blue-400' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}>
                  <g.icon size={17} /> {g.group}
                </NavLink>
              )
              : <CollapsibleGroup key={g.group} {...g} defaultOpen role={user?.role} />
          ))}

          <p className="px-4 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">Inbox & Setup</p>
          <CollapsibleGroup {...SUBMISSIONS} role={user?.role} />
          {GLOBAL_LINKS.map((l) => (
            <NavLink key={l.to + l.label} to={l.to}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-2 text-sm transition-colors ${isActive ? 'bg-white/10 text-white border-l-2 border-blue-400' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}>
              <l.icon size={17} /> {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-5 py-3 border-t border-white/10">
          <p className="text-xs text-gray-400 truncate">{user?.name}</p>
          <p className="text-[10px] text-gray-500 mb-2">{user?.role}</p>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 ml-64">
        <main className="p-6 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
