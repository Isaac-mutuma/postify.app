import { useState } from 'react';
import {
  ChevronLeft, ChevronRight, Instagram, Linkedin, Layers,
  Plus, Clock, Calendar as CalendarIcon
} from 'lucide-react';
import { Page } from '../components/Layout/Sidebar';

interface CalendarProps {
  onNavigate: (page: Page) => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

interface CalendarPost {
  id: string;
  title: string;
  platform: 'instagram' | 'linkedin' | 'both';
  status: 'scheduled' | 'published' | 'draft' | 'failed';
  time: string;
  type: string;
}

function generateMockPosts(year: number, month: number): Record<number, CalendarPost[]> {
  const posts: Record<number, CalendarPost[]> = {};
  const platforms: ('instagram' | 'linkedin' | 'both')[] = ['instagram', 'linkedin', 'both'];
  const statuses: ('scheduled' | 'published' | 'draft')[] = ['scheduled', 'published', 'draft'];
  const titles = [
    'Product spotlight', 'Behind the scenes', 'Thought leadership',
    'Customer story', 'Weekly tip', 'Team highlight',
    'Milestone celebration', 'Industry insight', 'Q&A roundup',
  ];

  const today = new Date();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const numPosts = Math.random() > 0.5 ? Math.floor(Math.random() * 3) + 1 : 0;
    if (numPosts > 0) {
      posts[day] = [];
      for (let i = 0; i < numPosts; i++) {
        const isPast = new Date(year, month, day) < today;
        posts[day].push({
          id: `${day}-${i}`,
          title: titles[Math.floor(Math.random() * titles.length)],
          platform: platforms[Math.floor(Math.random() * platforms.length)],
          status: isPast ? (Math.random() > 0.1 ? 'published' : 'failed') : statuses[Math.floor(Math.random() * statuses.length)],
          time: `${Math.floor(Math.random() * 12) + 8}:${Math.random() > 0.5 ? '00' : '30'} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
          type: ['image', 'video', 'text', 'carousel'][Math.floor(Math.random() * 4)],
        });
      }
    }
  }
  return posts;
}

const statusColors: Record<string, string> = {
  scheduled: 'bg-teal-500/20 border-teal-500/30 text-teal-400',
  published: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400',
  draft: 'bg-slate-600/30 border-slate-600/50 text-slate-400',
  failed: 'bg-red-500/20 border-red-500/30 text-red-400',
};

function PlatformBadge({ platform }: { platform: string }) {
  if (platform === 'instagram') return <Instagram size={10} className="text-pink-400 flex-shrink-0" />;
  if (platform === 'linkedin') return <Linkedin size={10} className="text-sky-400 flex-shrink-0" />;
  return <Layers size={10} className="text-teal-400 flex-shrink-0" />;
}

export default function Calendar({ onNavigate }: CalendarProps) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [view, setView] = useState<'month' | 'week'>('month');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const posts = generateMockPosts(year, month);

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  function prevMonth() {
    setViewDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
  }
  function nextMonth() {
    setViewDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  }

  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const selectedPosts = selectedDay ? posts[selectedDay] || [] : [];

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button onClick={prevMonth} className="w-8 h-8 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition">
              <ChevronLeft size={16} />
            </button>
            <h2 className="text-white font-semibold text-lg min-w-[180px] text-center">
              {MONTHS[month]} {year}
            </h2>
            <button onClick={nextMonth} className="w-8 h-8 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition">
              <ChevronRight size={16} />
            </button>
          </div>
          <button
            onClick={() => setViewDate(new Date(today.getFullYear(), today.getMonth(), 1))}
            className="text-teal-400 text-sm hover:text-teal-300 transition"
          >
            Today
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-800 border border-slate-700 rounded-lg p-0.5">
            {(['month', 'week'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition capitalize ${
                  view === v ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button
            onClick={() => onNavigate('compose')}
            className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={14} /> Schedule Post
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs">
        {Object.entries(statusColors).map(([status, cls]) => (
          <span key={status} className={`px-2 py-0.5 rounded border ${cls} capitalize`}>{status}</span>
        ))}
      </div>

      <div className="flex gap-5">
        {/* Calendar grid */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-slate-800">
            {DAYS.map(day => (
              <div key={day} className="py-3 text-center text-slate-500 text-xs font-semibold uppercase tracking-wide">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar cells */}
          <div className="grid grid-cols-7">
            {cells.map((day, i) => {
              const dayPosts = day ? posts[day] || [] : [];
              const selected = day === selectedDay;
              const todayCell = day ? isToday(day) : false;

              return (
                <div
                  key={i}
                  onClick={() => day && setSelectedDay(selected ? null : day)}
                  className={`min-h-[100px] p-2 border-r border-b border-slate-800 last:border-r-0 transition-colors ${
                    day ? 'cursor-pointer hover:bg-slate-800/50' : 'bg-slate-900/30'
                  } ${selected ? 'bg-teal-900/20' : ''}`}
                >
                  {day && (
                    <>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mb-1.5 ${
                        todayCell ? 'bg-teal-500 text-white' : 'text-slate-400'
                      }`}>
                        {day}
                      </div>
                      <div className="space-y-1">
                        {dayPosts.slice(0, 2).map(post => (
                          <div key={post.id} className={`px-1.5 py-0.5 rounded text-xs border flex items-center gap-1 ${statusColors[post.status]}`}>
                            <PlatformBadge platform={post.platform} />
                            <span className="truncate">{post.title}</span>
                          </div>
                        ))}
                        {dayPosts.length > 2 && (
                          <div className="text-slate-500 text-xs px-1">+{dayPosts.length - 2} more</div>
                        )}
                        {dayPosts.length === 0 && (
                          <button className="w-full text-slate-700 hover:text-slate-500 transition text-xs py-1 opacity-0 hover:opacity-100 group-hover:opacity-100">
                            <Plus size={12} className="mx-auto" />
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Day detail panel */}
        {selectedDay && (
          <div className="w-72 flex-shrink-0 bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">
                {MONTHS[month]} {selectedDay}
              </h3>
              <button onClick={() => onNavigate('compose')} className="text-teal-400 hover:text-teal-300 transition">
                <Plus size={16} />
              </button>
            </div>

            {selectedPosts.length === 0 ? (
              <div className="text-center py-8">
                <CalendarIcon size={32} className="text-slate-700 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">No posts scheduled</p>
                <button
                  onClick={() => onNavigate('compose')}
                  className="mt-3 text-teal-400 text-sm hover:text-teal-300 transition"
                >
                  + Schedule a post
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedPosts.map(post => (
                  <div key={post.id} className="bg-slate-800 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <PlatformBadge platform={post.platform} />
                      <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${statusColors[post.status]}`}>
                        {post.status}
                      </span>
                    </div>
                    <p className="text-slate-200 text-sm font-medium">{post.title}</p>
                    <div className="flex items-center gap-1 mt-2 text-slate-500 text-xs">
                      <Clock size={10} />
                      {post.time} · {post.type}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
