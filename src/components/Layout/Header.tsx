import { Bell, Search, Sun, Moon, Plus } from 'lucide-react';
import { Page } from './Sidebar';

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  calendar: 'Content Calendar',
  compose: 'Create Post',
  media: 'Media Library',
  analytics: 'Analytics',
  inbox: 'Social Inbox',
  accounts: 'Connected Accounts',
  team: 'Team',
  notifications: 'Notifications',
  settings: 'Settings',
};

interface HeaderProps {
  current: Page;
  darkMode: boolean;
  onToggleDark: () => void;
  onNavigate: (page: Page) => void;
}

export default function Header({ current, darkMode, onToggleDark, onNavigate }: HeaderProps) {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center px-6 gap-4 flex-shrink-0">
      <h1 className="text-white font-semibold text-lg flex-1">{pageTitles[current]}</h1>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search posts..."
            className="bg-slate-800 border border-slate-700 text-slate-300 pl-9 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500 w-52"
          />
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={onToggleDark}
          className="w-9 h-9 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition"
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => onNavigate('notifications')}
          className="relative w-9 h-9 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Create post CTA */}
        <button
          onClick={() => onNavigate('compose')}
          className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">New Post</span>
        </button>
      </div>
    </header>
  );
}
