import { useState } from 'react';
import { AuthProvider, useAuthContext } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import { Page } from './components/Layout/Sidebar';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import CreatePost from './pages/CreatePost';
import Calendar from './pages/Calendar';
import MediaLibrary from './pages/MediaLibrary';
import Analytics from './pages/Analytics';
import Accounts from './pages/Accounts';
import Team from './pages/Team';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import Inbox from './pages/Inbox';

function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  return mode === 'login'
    ? <Login onSwitch={() => setMode('register')} />
    : <Register onSwitch={() => setMode('login')} />;
}

function AppContent() {
  const { user, loading } = useAuthContext();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
          <p className="text-slate-500 text-sm">Loading Postify...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  function renderPage() {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'compose':
        return <CreatePost />;
      case 'calendar':
        return <Calendar onNavigate={setCurrentPage} />;
      case 'media':
        return <MediaLibrary />;
      case 'analytics':
        return <Analytics />;
      case 'accounts':
        return <Accounts />;
      case 'team':
        return <Team />;
      case 'settings':
        return <Settings />;
      case 'notifications':
        return <Notifications />;
      case 'inbox':
        return <Inbox />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  }

  return (
    <Layout current={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
