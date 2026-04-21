import { Zap, LayoutDashboard, Calendar, SquarePen as PenSquare, Image, BarChart2, Link2, Users, Settings, LogOut, Bell, ChevronLeft, ChevronRight, MessageSquare, Inbox } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';

type Page = 'dashboard' | 'calendar' | 'compose' | 'media' | 'analytics' | 'accounts' | 'team' | 'settings' | 'notifications' | 'inbox';

interface SidebarProps {
  current: Page;
  onNavigate: (page: Page) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'compose', label: 'Create Post', icon: PenSquare },
  { id: 'media', label: 'Media Library', icon: Image },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'inbox', label: 'Social Inbox', icon: Inbox },
  { id: 'accounts', label: 'Accounts', icon: Link2 },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ current, onNavigate, collapsed, onToggle }: SidebarProps) {
  const { profile, signOut } = useAuthContext();

  return (
    <aside
      className={`relative flex flex-col bg-slate-900 border-r border-slate-800 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-60'
      } flex-shrink-0`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 h-16 border-b border-slate-800 flex-shrink-0 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && <span className="text-white font-bold text-lg tracking-tight">Postify</span>}
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = current === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              title={collapsed ? label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? 'bg-teal-500/15 text-teal-400 border border-teal-500/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
              {!collapsed && id === 'notifications' && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">3</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div className={`border-t border-slate-800 p-3 flex items-center gap-3 ${collapsed ? 'justify-center flex-col' : ''}`}>
        <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
          {profile?.full_name?.[0]?.toUpperCase() || 'U'}
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{profile?.full_name || 'User'}</p>
            <p className="text-slate-500 text-xs capitalize">{profile?.plan || 'Free'} Plan</p>
          </div>
        )}
        <button
          onClick={signOut}
          title="Sign out"
          className="text-slate-500 hover:text-red-400 transition flex-shrink-0"
        >
          <LogOut size={16} />
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}

export type { Page };
