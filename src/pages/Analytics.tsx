import { useState } from 'react';
import {
  TrendingUp, Heart, MessageCircle, Share2, Eye, Users,
  Instagram, Linkedin, Download, ArrowUpRight, ArrowDownRight
} from 'lucide-react';

type Metric = 'reach' | 'engagement' | 'likes' | 'comments';
type Period = '7d' | '30d' | '90d';

const periods = ['7d', '30d', '90d'] as Period[];

function generateChartData(days: number, base: number, variance: number) {
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    instagram: Math.floor(base + Math.sin(i * 0.4) * variance + Math.random() * variance * 0.5),
    linkedin: Math.floor(base * 0.6 + Math.cos(i * 0.3) * variance * 0.7 + Math.random() * variance * 0.3),
  }));
}

const chartData: Record<Period, ReturnType<typeof generateChartData>> = {
  '7d': generateChartData(7, 800, 300),
  '30d': generateChartData(30, 1200, 500),
  '90d': generateChartData(90, 1500, 700),
};

const topPosts = [
  { id: '1', caption: 'Just hit 10K followers! Thank you for the incredible support.', platform: 'instagram', likes: 1842, comments: 164, reach: 24400, engagement: 8.4, img: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?w=80&h=80&fit=crop' },
  { id: '2', caption: '5 strategies that grew our LinkedIn presence by 300% in 6 months.', platform: 'linkedin', likes: 2103, comments: 187, reach: 48800, engagement: 7.9, img: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?w=80&h=80&fit=crop' },
  { id: '3', caption: 'Behind every great brand is a team that dares to be different.', platform: 'instagram', likes: 973, comments: 82, reach: 18900, engagement: 6.1, img: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?w=80&h=80&fit=crop' },
  { id: '4', caption: 'The future of AI in marketing is about amplifying human creativity.', platform: 'linkedin', likes: 1456, comments: 120, reach: 32100, engagement: 5.8, img: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?w=80&h=80&fit=crop' },
];

const audienceData = {
  instagram: { age: [{ range: '18-24', pct: 28 }, { range: '25-34', pct: 42 }, { range: '35-44', pct: 18 }, { range: '45+', pct: 12 }] },
  linkedin: { age: [{ range: '18-24', pct: 12 }, { range: '25-34', pct: 38 }, { range: '35-44', pct: 32 }, { range: '45+', pct: 18 }] },
};

function MiniChart({ data, period, metric }: { data: ReturnType<typeof generateChartData>; period: Period; metric: 'instagram' | 'linkedin' }) {
  const pts = data.slice(0, periods.indexOf(period) === 0 ? 7 : periods.indexOf(period) === 1 ? 30 : 90);
  const max = Math.max(...pts.map(p => p[metric]));
  const min = Math.min(...pts.map(p => p[metric]));
  const range = max - min || 1;
  const w = 100 / (pts.length - 1);

  const points = pts.map((p, i) => {
    const x = i * w;
    const y = 100 - ((p[metric] - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  const fillPoints = `0,100 ${points} 100,100`;

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
      <defs>
        <linearGradient id={`grad-${metric}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={metric === 'instagram' ? '#ec4899' : '#38bdf8'} stopOpacity="0.3" />
          <stop offset="100%" stopColor={metric === 'instagram' ? '#ec4899' : '#38bdf8'} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill={`url(#grad-${metric})`} />
      <polyline points={points} fill="none" stroke={metric === 'instagram' ? '#ec4899' : '#38bdf8'} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function BigChart({ data, period }: { data: ReturnType<typeof generateChartData>; period: Period }) {
  const pts = data;
  const igMax = Math.max(...pts.map(p => p.instagram));
  const liMax = Math.max(...pts.map(p => p.linkedin));
  const max = Math.max(igMax, liMax);
  const w = 100 / (pts.length - 1);

  function makePath(key: 'instagram' | 'linkedin') {
    return pts.map((p, i) => {
      const x = i * w;
      const y = 100 - (p[key] / max) * 90;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  }

  const labels = pts.length <= 7
    ? pts.map((_, i) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i % 7])
    : pts.filter((_, i) => i % Math.ceil(pts.length / 6) === 0).map((p) => `Day ${p.day}`);

  return (
    <div className="relative h-56 w-full">
      <svg viewBox={`0 0 100 100`} preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="ig-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="li-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 50, 75].map(y => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#334155" strokeWidth="0.3" />
        ))}
        <path d={`${makePath('instagram')} L 100 100 L 0 100 Z`} fill="url(#ig-grad)" />
        <path d={`${makePath('linkedin')} L 100 100 L 0 100 Z`} fill="url(#li-grad)" />
        <path d={makePath('instagram')} fill="none" stroke="#ec4899" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
        <path d={makePath('linkedin')} fill="none" stroke="#38bdf8" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1">
        {labels.map((label, i) => (
          <span key={i} className="text-slate-600 text-xs">{label}</span>
        ))}
      </div>
    </div>
  );
}

export default function Analytics() {
  const [period, setPeriod] = useState<Period>('30d');

  const stats = {
    '7d': { reach: '42.1K', engagement: '6.8%', likes: 3240, comments: 284, igGrowth: '+12%', liGrowth: '+8%' },
    '30d': { reach: '168.4K', engagement: '5.9%', likes: 12840, comments: 1124, igGrowth: '+18%', liGrowth: '+24%' },
    '90d': { reach: '512K', engagement: '5.2%', likes: 38420, comments: 3368, igGrowth: '+31%', liGrowth: '+42%' },
  };

  const current = stats[period];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
          {periods.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                period === p ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-sm px-4 py-2 rounded-lg transition">
          <Download size={14} />
          Export Report
        </button>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reach', value: current.reach, change: '+22%', icon: Eye, positive: true },
          { label: 'Avg. Engagement', value: current.engagement, change: '+0.4%', icon: TrendingUp, positive: true },
          { label: 'Total Likes', value: current.likes.toLocaleString(), change: '+15%', icon: Heart, positive: true },
          { label: 'Total Comments', value: current.comments.toLocaleString(), change: '-3%', icon: MessageCircle, positive: false },
        ].map(stat => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 bg-teal-500/10 rounded-lg flex items-center justify-center">
                <stat.icon size={16} className="text-teal-400" />
              </div>
              <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.positive ? 'text-teal-400' : 'text-red-400'}`}>
                {stat.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-slate-400 text-xs mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main reach chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Reach Over Time</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 bg-pink-400 rounded" /> Instagram
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 bg-sky-400 rounded" /> LinkedIn
              </span>
            </div>
          </div>
          <BigChart data={chartData[period]} period={period} />
        </div>

        {/* Platform breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Platform Breakdown</h3>

          <div className="space-y-5">
            {[
              { platform: 'instagram', icon: Instagram, color: 'text-pink-400', bg: 'bg-pink-500', growth: current.igGrowth, followers: '12.4K', posts: 42, engagement: '7.2%' },
              { platform: 'linkedin', icon: Linkedin, color: 'text-sky-400', bg: 'bg-sky-500', growth: current.liGrowth, followers: '3.2K', posts: 28, engagement: '4.8%' },
            ].map(acc => (
              <div key={acc.platform} className="space-y-3">
                <div className="flex items-center gap-2">
                  <acc.icon size={16} className={acc.color} />
                  <span className="text-white text-sm font-medium capitalize">{acc.platform}</span>
                  <span className="ml-auto text-teal-400 text-xs font-medium">{acc.growth}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Followers', value: acc.followers },
                    { label: 'Posts', value: acc.posts },
                    { label: 'Engage.', value: acc.engagement },
                  ].map(m => (
                    <div key={m.label} className="bg-slate-800 rounded-lg p-2 text-center">
                      <p className="text-white text-sm font-bold">{m.value}</p>
                      <p className="text-slate-500 text-xs">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="h-12 rounded overflow-hidden">
                  <MiniChart data={chartData[period]} period={period} metric={acc.platform as 'instagram' | 'linkedin'} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top posts & audience */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top posts */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Top Performing Posts</h3>
          <div className="space-y-3">
            {topPosts.map((post, i) => (
              <div key={post.id} className="flex items-start gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition">
                <span className="text-slate-600 font-bold text-sm w-4 flex-shrink-0 mt-0.5">#{i + 1}</span>
                <img src={post.img} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-200 text-sm truncate">{post.caption}</p>
                  <div className="flex items-center gap-3 mt-1">
                    {post.platform === 'instagram' ? (
                      <Instagram size={11} className="text-pink-400" />
                    ) : (
                      <Linkedin size={11} className="text-sky-400" />
                    )}
                    <span className="text-slate-500 text-xs flex items-center gap-1"><Heart size={10} />{post.likes.toLocaleString()}</span>
                    <span className="text-slate-500 text-xs flex items-center gap-1"><MessageCircle size={10} />{post.comments}</span>
                    <span className="text-slate-500 text-xs flex items-center gap-1"><Eye size={10} />{post.reach.toLocaleString()}</span>
                  </div>
                </div>
                <span className="text-teal-400 text-sm font-bold flex-shrink-0">{post.engagement}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audience demographics */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Audience Demographics</h3>

          {(['instagram', 'linkedin'] as const).map(platform => (
            <div key={platform} className="mb-5 last:mb-0">
              <div className="flex items-center gap-2 mb-3">
                {platform === 'instagram' ? (
                  <Instagram size={14} className="text-pink-400" />
                ) : (
                  <Linkedin size={14} className="text-sky-400" />
                )}
                <span className="text-slate-300 text-sm font-medium capitalize">{platform} Age Groups</span>
              </div>
              <div className="space-y-2">
                {audienceData[platform].age.map(group => (
                  <div key={group.range} className="flex items-center gap-3">
                    <span className="text-slate-400 text-xs w-12">{group.range}</span>
                    <div className="flex-1 bg-slate-800 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${platform === 'instagram' ? 'bg-pink-500' : 'bg-sky-500'}`}
                        style={{ width: `${group.pct}%` }}
                      />
                    </div>
                    <span className="text-slate-400 text-xs w-8 text-right">{group.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Best days */}
          <div className="mt-5 pt-5 border-t border-slate-800">
            <h4 className="text-slate-300 text-sm font-medium mb-3 flex items-center gap-2">
              <TrendingUp size={14} className="text-teal-400" />
              Best Days to Post
            </h4>
            <div className="flex gap-1">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
                const scores = [72, 88, 91, 85, 94, 78, 65];
                const score = scores[i];
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-sm"
                      style={{
                        height: `${score * 0.4}px`,
                        background: score > 85 ? '#0d9488' : score > 70 ? '#0891b2' : '#334155',
                      }}
                    />
                    <span className="text-slate-500 text-xs">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
