import { useState } from 'react';
import {
  Bell, CheckCircle, XCircle, AlertCircle, Clock,
  Link2, Users, Check, Trash2, Filter
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'post_published' | 'post_failed' | 'post_scheduled' | 'account_disconnected' | 'approval_needed' | 'team_invite';
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

const mockNotifications: Notification[] = [
  { id: '1', type: 'post_published', title: 'Post Published Successfully', message: 'Your post "Product Launch Teaser" was published to Instagram.', is_read: false, created_at: '5 minutes ago' },
  { id: '2', type: 'post_failed', title: 'Post Failed to Publish', message: 'LinkedIn post "Weekly Thought Leadership" failed. Token expired.', is_read: false, created_at: '1 hour ago' },
  { id: '3', type: 'approval_needed', title: 'Content Needs Approval', message: '"Behind the Scenes" post is pending your approval before scheduling.', is_read: false, created_at: '2 hours ago' },
  { id: '4', type: 'account_disconnected', title: 'Account Needs Reconnection', message: 'Your LinkedIn account token expired. Reconnect to continue posting.', is_read: true, created_at: '3 hours ago' },
  { id: '5', type: 'post_scheduled', title: 'Post Scheduled', message: '"Q4 Campaign Kickoff" has been scheduled for tomorrow at 9:00 AM.', is_read: true, created_at: '5 hours ago' },
  { id: '6', type: 'team_invite', title: 'Team Invitation Accepted', message: 'Sarah Chen has accepted your invitation and joined your team.', is_read: true, created_at: '1 day ago' },
  { id: '7', type: 'post_published', title: 'Post Published Successfully', message: '"Customer Story #12" was published to both Instagram and LinkedIn.', is_read: true, created_at: '2 days ago' },
  { id: '8', type: 'post_scheduled', title: 'Recurring Post Queued', message: 'Weekly digest post has been added to the queue for Friday at 2 PM.', is_read: true, created_at: '3 days ago' },
];

const typeConfig = {
  post_published: { icon: CheckCircle, color: 'text-teal-400 bg-teal-500/10', border: 'border-l-teal-500' },
  post_failed: { icon: XCircle, color: 'text-red-400 bg-red-500/10', border: 'border-l-red-500' },
  post_scheduled: { icon: Clock, color: 'text-sky-400 bg-sky-500/10', border: 'border-l-sky-500' },
  account_disconnected: { icon: Link2, color: 'text-amber-400 bg-amber-500/10', border: 'border-l-amber-500' },
  approval_needed: { icon: AlertCircle, color: 'text-orange-400 bg-orange-500/10', border: 'border-l-orange-500' },
  team_invite: { icon: Users, color: 'text-teal-400 bg-teal-500/10', border: 'border-l-teal-500' },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  }

  function markRead(id: string) {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
  }

  function deleteNotification(id: string) {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }

  const filtered = filter === 'unread' ? notifications.filter(n => !n.is_read) : notifications;
  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            {(['all', 'unread'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition ${
                  filter === f ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {f}
                {f === 'unread' && unreadCount > 0 && (
                  <span className="ml-2 bg-teal-500 text-white text-xs w-4 h-4 rounded-full inline-flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 text-sm transition"
            >
              <Check size={14} /> Mark all read
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl py-16 text-center">
          <Bell size={40} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">No notifications</p>
          <p className="text-slate-600 text-sm mt-1">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(notif => {
            const cfg = typeConfig[notif.type];
            const Icon = cfg.icon;
            return (
              <div
                key={notif.id}
                className={`bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-start gap-4 border-l-2 ${cfg.border} transition hover:border-slate-700 ${
                  !notif.is_read ? 'bg-slate-900' : 'opacity-70'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.color}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${notif.is_read ? 'text-slate-300' : 'text-white'}`}>
                        {notif.title}
                        {!notif.is_read && (
                          <span className="ml-2 w-2 h-2 bg-teal-400 rounded-full inline-block" />
                        )}
                      </p>
                      <p className="text-slate-400 text-sm mt-0.5">{notif.message}</p>
                      <p className="text-slate-600 text-xs mt-1">{notif.created_at}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!notif.is_read && (
                        <button
                          onClick={() => markRead(notif.id)}
                          className="text-slate-500 hover:text-teal-400 transition p-1"
                          title="Mark as read"
                        >
                          <Check size={14} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notif.id)}
                        className="text-slate-500 hover:text-red-400 transition p-1"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  {notif.type === 'post_failed' && (
                    <button className="mt-2 text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-1 rounded-lg transition">
                      View Error Details
                    </button>
                  )}
                  {notif.type === 'approval_needed' && (
                    <div className="mt-2 flex gap-2">
                      <button className="text-xs bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/20 px-3 py-1 rounded-lg transition">
                        Review & Approve
                      </button>
                    </div>
                  )}
                  {notif.type === 'account_disconnected' && (
                    <button className="mt-2 text-xs bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-lg transition">
                      Reconnect Account
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
