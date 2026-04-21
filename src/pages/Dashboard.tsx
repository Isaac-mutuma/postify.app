import { useState, useEffect } from 'react';
import {
  Calendar, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle,
  Instagram, Linkedin, ArrowUpRight, Zap, Flame, Eye, Heart, MessageCircle, Share2
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuthContext } from '../context/AuthContext';
import { Post } from '../types';
import { Page } from '../components/Layout/Sidebar';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

const mockUpcoming: Post[] = [
  {
    id: '1', user_id: '', category_id: null, title: 'Product Launch Teaser',
    caption: 'Something big is coming... Stay tuned for our biggest launch yet!',
    hashtags: ['#launch', '#excited', '#innovation'],
    platform: 'instagram', status: 'scheduled', scheduled_at: new Date(Date.now() + 2 * 3600000).toISOString(),
    published_at: null, post_type: 'image', link_url: '', is_recurring: false,
    recurrence_pattern: '', ai_generated: true, approval_status: 'not_required',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(), notes: '',
    link_title: '',
  },
  {
    id: '2', user_id: '', category_id: null, title: 'Weekly Thought Leadership',
    caption: 'The future of AI in marketing is not about replacing humans — it\'s about amplifying our creativity.',
    hashtags: ['#AI', '#marketing', '#leadership'],
    platform: 'linkedin', status: 'scheduled', scheduled_at: new Date(Date.now() + 5 * 3600000).toISOString(),
    published_at: null, post_type: 'text', link_url: '', is_recurring: true,
    recurrence_pattern: 'weekly', ai_generated: false, approval_status: 'not_required',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(), notes: '',
    link_title: '',
  },
  {
    id: '3', user_id: '', category_id: null, title: 'Behind the Scenes',
    caption: 'A peek into our creative process. What goes into crafting the perfect campaign.',
    hashtags: ['#bts', '#creative', '#team'],
    platform: 'instagram', status: 'scheduled', scheduled_at: new Date(Date.now() + 26 * 3600000).toISOString(),
    published_at: null, post_type: 'carousel', link_url: '', is_recurring: false,
    recurrence_pattern: '', ai_generated: false, approval_status: 'pending',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(), notes: '',
    link_title: '',
  },
];

const mockRecentPublished = [
  { id: '4', caption: 'Just hit 10K followers! Thank you for the support.', platform: 'instagram', likes: 842, comments: 64, reach: 12400, scheduled_at: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: '5', caption: '5 strategies that grew our LinkedIn presence by 300%.', platform: 'linkedin', likes: 1203, comments: 87, reach: 24800, scheduled_at: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: '6', caption: 'New product drop — swipe to see all colorways.', platform: 'instagram', likes: 573, comments: 32, reach: 8900, scheduled_at: new Date(Date.now() - 4 * 86400000).toISOString() },
];

function StatCard({ label, value, change, icon: Icon, color }: {
  label: string; value: string | number; change: string; icon: typeof Calendar; color: string;
}) {
  const positive = change.startsWith('+');
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center`}>
          <Icon size={18} className="text-white" />
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1 ${
          positive ? 'bg-teal-500/10 text-teal-400' : 'bg-red-500/10 text-red-400'
        }`}>
          <ArrowUpRight size={10} className={positive ? '' : 'rotate-90'} />
          {change}
        </span>
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-slate-400 text-sm">{label}</p>
    </div>
  );
}

function platformIcon(platform: string) {
  if (platform === 'instagram') return <Instagram size={14} className="text-pink-400" />;
  return <Linkedin size={14} className="text-sky-400" />;
}

function formatScheduled(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'in < 1 hour';
  if (hours < 24) return `in ${hours}h`;
  const days = Math.floor(hours / 24);
  return `in ${days}d`;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { profile } = useAuthContext();
  const [scheduledCount, setScheduledCount] = useState(0);
  const [publishedCount, setPublishedCount] = useState(0);
  const [failedCount, setFailedCount] = useState(0);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('posts').select('status');
      if (data) {
        setScheduledCount(data.filter(p => p.status === 'scheduled').length);
        setPublishedCount(data.filter(p => p.status === 'published').length);
        setFailedCount(data.filter(p => p.status === 'failed').length);
      }
    }
    load();
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Greeting */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {greeting()}, {profile?.full_name?.split(' ')[0] || 'there'} 👋
          </h2>
          <p className="text-slate-400 mt-1">Here's what's happening with your social media today.</p>
        </div>
        <button
          onClick={() => onNavigate('compose')}
          className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 transition"
        >
          <Zap size={14} />
          Quick Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Scheduled Posts" value={scheduledCount + 12} change="+3 today" icon={Clock} color="bg-teal-600" />
        <StatCard label="Published This Month" value={publishedCount + 47} change="+12%" icon={CheckCircle} color="bg-emerald-600" />
        <StatCard label="Total Reach" value="84.2K" change="+18%" icon={TrendingUp} color="bg-sky-600" />
        <StatCard label="Failed Posts" value={failedCount} change={failedCount > 0 ? '+1' : '+0'} icon={XCircle} color="bg-red-600" />
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming posts */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Upcoming Posts</h3>
            <button onClick={() => onNavigate('calendar')} className="text-teal-400 text-sm hover:text-teal-300 transition flex items-center gap-1">
              View Calendar <ArrowUpRight size={12} />
            </button>
          </div>
          <div className="space-y-3">
            {mockUpcoming.map(post => (
              <div key={post.id} className="flex items-start gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition group">
                <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  {platformIcon(post.platform)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white text-sm font-medium truncate">{post.title}</span>
                    {post.ai_generated && (
                      <span className="bg-teal-500/10 text-teal-400 text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0">AI</span>
                    )}
                    {post.approval_status === 'pending' && (
                      <span className="bg-amber-500/10 text-amber-400 text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0 flex items-center gap-1">
                        <AlertCircle size={10} /> Review
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs truncate">{post.caption}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-teal-400 text-xs font-medium">{formatScheduled(post.scheduled_at!)}</span>
                  <p className="text-slate-500 text-xs capitalize">{post.post_type}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => onNavigate('compose')}
            className="mt-4 w-full border border-dashed border-slate-700 hover:border-teal-500/50 text-slate-400 hover:text-teal-400 py-2.5 rounded-lg text-sm font-medium transition"
          >
            + Schedule New Post
          </button>
        </div>

        {/* Quick stats panel */}
        <div className="space-y-4">
          {/* Best time to post */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame size={16} className="text-amber-400" />
              <h3 className="text-white font-semibold text-sm">Best Times to Post</h3>
            </div>
            <div className="space-y-2">
              {[
                { day: 'Today', time: '6:00 PM', platform: 'instagram', score: 94 },
                { day: 'Tomorrow', time: '9:00 AM', platform: 'linkedin', score: 87 },
                { day: 'Thu', time: '12:00 PM', platform: 'instagram', score: 82 },
              ].map(item => (
                <div key={item.day + item.time} className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 flex-1">
                    {platformIcon(item.platform)}
                    <span className="text-slate-300 text-xs">{item.day} · {item.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-700 rounded-full h-1.5">
                      <div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${item.score}%` }} />
                    </div>
                    <span className="text-teal-400 text-xs font-medium">{item.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connected accounts */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Connected Accounts</h3>
            <div className="space-y-3">
              {[
                { name: '@studio_creative', platform: 'instagram', followers: '12.4K', status: true },
                { name: 'Studio Creative Co.', platform: 'linkedin', followers: '3.2K', status: true },
              ].map(acc => (
                <div key={acc.name} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                    {platformIcon(acc.platform)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{acc.name}</p>
                    <p className="text-slate-500 text-xs">{acc.followers} followers</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${acc.status ? 'bg-teal-400' : 'bg-red-400'}`} />
                </div>
              ))}
              <button onClick={() => onNavigate('accounts')} className="text-teal-400 text-xs hover:text-teal-300 transition">
                + Add Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent performance */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Recent Post Performance</h3>
          <button onClick={() => onNavigate('analytics')} className="text-teal-400 text-sm hover:text-teal-300 transition flex items-center gap-1">
            Full Analytics <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-500 border-b border-slate-800">
                <th className="text-left pb-3 font-medium">Post</th>
                <th className="text-left pb-3 font-medium">Platform</th>
                <th className="text-right pb-3 font-medium">
                  <span className="flex items-center justify-end gap-1"><Heart size={12} /> Likes</span>
                </th>
                <th className="text-right pb-3 font-medium">
                  <span className="flex items-center justify-end gap-1"><MessageCircle size={12} /> Comments</span>
                </th>
                <th className="text-right pb-3 font-medium">
                  <span className="flex items-center justify-end gap-1"><Eye size={12} /> Reach</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mockRecentPublished.map(post => (
                <tr key={post.id} className="hover:bg-slate-800/30 transition">
                  <td className="py-3 pr-4">
                    <p className="text-slate-200 truncate max-w-xs">{post.caption}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{new Date(post.scheduled_at).toLocaleDateString()}</p>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-1.5">
                      {platformIcon(post.platform)}
                      <span className="text-slate-400 capitalize">{post.platform}</span>
                    </div>
                  </td>
                  <td className="py-3 text-right text-slate-300 font-medium">{post.likes.toLocaleString()}</td>
                  <td className="py-3 text-right text-slate-300 font-medium">{post.comments.toLocaleString()}</td>
                  <td className="py-3 text-right text-slate-300 font-medium">{post.reach.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
