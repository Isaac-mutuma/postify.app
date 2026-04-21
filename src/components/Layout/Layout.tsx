import { useState, ReactNode } from 'react';
import Sidebar, { Page } from './Sidebar';
import Header from './Header';

interface LayoutProps {
  current: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
}

export default function Layout({ current, onNavigate, children }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-gray-50'}`}>
      <Sidebar
        current={current}
        onNavigate={onNavigate}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          current={current}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
          onNavigate={onNavigate}
        />
        <main className="flex-1 overflow-y-auto bg-slate-950 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export type { Page };
