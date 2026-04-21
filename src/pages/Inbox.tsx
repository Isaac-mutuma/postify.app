import { useState } from 'react';
import {
  Inbox as InboxIcon, Instagram, Linkedin, Search, Heart,
  MessageCircle, AtSign, Send, Reply, MoreHorizontal, Filter
} from 'lucide-react';

type MessageType = 'comment' | 'dm' | 'mention';

interface Message {
  id: string;
  platform: 'instagram' | 'linkedin';
  type: MessageType;
  author: string;
  authorHandle: string;
  avatar: string;
  content: string;
  postPreview?: string;
  timestamp: string;
  isRead: boolean;
  likes?: number;
  replied?: boolean;
}

const mockMessages: Message[] = [
  { id: '1', platform: 'instagram', type: 'comment', author: 'Emma Wilson', authorHandle: '@emma.designs', avatar: 'EW', content: 'This is absolutely incredible! How long did this take to create? Would love to know your process!', postPreview: 'Product Launch Teaser', timestamp: '10 min ago', isRead: false, likes: 24, replied: false },
  { id: '2', platform: 'linkedin', type: 'comment', author: 'David Park', authorHandle: 'david-park-marketing', avatar: 'DP', content: 'Great insights on AI marketing! I\'ve been implementing similar strategies and seeing 40% higher engagement rates. Would love to connect.', postPreview: 'Future of AI in Marketing', timestamp: '25 min ago', isRead: false, likes: 8, replied: false },
  { id: '3', platform: 'instagram', type: 'dm', author: 'Sophie Laurent', authorHandle: '@sophie.creates', avatar: 'SL', content: 'Hey! I saw your recent posts about social media automation. Do you offer consulting services? We\'re looking for someone to help scale our brand.', timestamp: '1 hour ago', isRead: false, replied: false },
  { id: '4', platform: 'instagram', type: 'mention', author: 'Marco Rossi', authorHandle: '@marco.r', avatar: 'MR', content: 'Just tried the strategy from @studio_creative\'s last post and it worked! Got 500 followers in 3 days!', timestamp: '2 hours ago', isRead: true, replied: false },
  { id: '5', platform: 'linkedin', type: 'comment', author: 'Jennifer Smith', authorHandle: 'jennifer-smith-hr', avatar: 'JS', content: 'Such a thoughtful perspective. I\'ve been sharing this with my entire network. Please keep the valuable content coming!', postPreview: 'Team Building in Remote Work', timestamp: '3 hours ago', isRead: true, likes: 15, replied: true },
  { id: '6', platform: 'instagram', type: 'comment', author: 'Aria Zhang', authorHandle: '@aria.z', avatar: 'AZ', content: 'Fire content as always! The carousel format is so much better for storytelling. Question: what app do you use for editing?', postPreview: 'Behind the Scenes', timestamp: '5 hours ago', isRead: true, likes: 6, replied: true },
];

const typeLabels = {
  comment: { label: 'Comment', icon: MessageCircle, color: 'text-teal-400' },
  dm: { label: 'Direct Message', icon: Send, color: 'text-sky-400' },
  mention: { label: 'Mention', icon: AtSign, color: 'text-amber-400' },
};

export default function Inbox() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [selected, setSelected] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState<'all' | MessageType>('all');
  const [search, setSearch] = useState('');

  const filtered = messages.filter(m => {
    const matchFilter = filter === 'all' || m.type === filter;
    const matchSearch = m.author.toLowerCase().includes(search.toLowerCase()) ||
      m.content.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const unreadCount = messages.filter(m => !m.isRead).length;

  function selectMessage(msg: Message) {
    setSelected(msg);
    setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, isRead: true } : m));
  }

  function handleReply() {
    if (!replyText.trim() || !selected) return;
    setMessages(prev => prev.map(m => m.id === selected.id ? { ...m, replied: true } : m));
    setSelected(prev => prev ? { ...prev, replied: true } : null);
    setReplyText('');
  }

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Stats */}
      <div className="flex items-center gap-6 mb-5 flex-shrink-0">
        {[
          { label: 'Unread', value: unreadCount, color: 'text-teal-400' },
          { label: 'Comments', value: messages.filter(m => m.type === 'comment').length, color: 'text-slate-300' },
          { label: 'DMs', value: messages.filter(m => m.type === 'dm').length, color: 'text-slate-300' },
          { label: 'Mentions', value: messages.filter(m => m.type === 'mention').length, color: 'text-slate-300' },
        ].map(s => (
          <div key={s.label} className="flex items-center gap-2">
            <span className={`text-xl font-bold ${s.color}`}>{s.value}</span>
            <span className="text-slate-500 text-sm">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-5 flex-1 overflow-hidden">
        {/* Message list */}
        <div className="w-80 flex-shrink-0 flex flex-col">
          {/* Search & filter */}
          <div className="space-y-3 mb-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full bg-slate-900 border border-slate-800 text-slate-300 pl-9 pr-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500"
              />
            </div>
            <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
              {(['all', 'comment', 'dm', 'mention'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`flex-1 py-1.5 rounded-md text-xs font-medium capitalize transition ${
                    filter === f ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto space-y-1.5">
            {filtered.map(msg => {
              const TypeIcon = typeLabels[msg.type].icon;
              return (
                <button
                  key={msg.id}
                  onClick={() => selectMessage(msg)}
                  className={`w-full text-left p-3 rounded-xl border transition ${
                    selected?.id === msg.id
                      ? 'bg-teal-900/20 border-teal-500/30'
                      : msg.isRead
                      ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      : 'bg-slate-900 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 bg-teal-700 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {msg.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 mb-0.5">
                        {msg.platform === 'instagram' ? (
                          <Instagram size={10} className="text-pink-400 flex-shrink-0" />
                        ) : (
                          <Linkedin size={10} className="text-sky-400 flex-shrink-0" />
                        )}
                        <span className={`text-xs font-medium truncate ${msg.isRead ? 'text-slate-300' : 'text-white'}`}>
                          {msg.author}
                        </span>
                        {!msg.isRead && <span className="w-1.5 h-1.5 bg-teal-400 rounded-full flex-shrink-0" />}
                      </div>
                      <p className="text-slate-500 text-xs truncate">{msg.content}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <TypeIcon size={9} className={typeLabels[msg.type].color} />
                        <span className="text-slate-600 text-xs">{msg.timestamp}</span>
                        {msg.replied && <span className="text-teal-500 text-xs">Replied</span>}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden">
          {selected ? (
            <>
              {/* Header */}
              <div className="flex items-center gap-3 p-5 border-b border-slate-800 flex-shrink-0">
                <div className="w-10 h-10 bg-teal-700 rounded-full flex items-center justify-center text-white font-bold">
                  {selected.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold">{selected.author}</span>
                    <span className="text-slate-500 text-sm">{selected.authorHandle}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    {selected.platform === 'instagram' ? (
                      <Instagram size={12} className="text-pink-400" />
                    ) : (
                      <Linkedin size={12} className="text-sky-400" />
                    )}
                    <span className="text-slate-500 text-xs capitalize">{selected.type} · {selected.timestamp}</span>
                  </div>
                </div>
                <button className="text-slate-500 hover:text-slate-300 transition">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-5">
                {selected.postPreview && (
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 mb-4">
                    <p className="text-slate-500 text-xs mb-1">On post:</p>
                    <p className="text-slate-300 text-sm">{selected.postPreview}</p>
                  </div>
                )}

                <div className="bg-slate-800 rounded-xl p-4">
                  <p className="text-slate-200 text-sm leading-relaxed">{selected.content}</p>
                  {selected.likes !== undefined && (
                    <div className="flex items-center gap-2 mt-3 text-slate-500 text-xs">
                      <Heart size={12} />
                      {selected.likes} likes
                    </div>
                  )}
                </div>

                {selected.replied && (
                  <div className="mt-4 ml-6 bg-teal-900/20 border border-teal-500/20 rounded-xl p-4">
                    <p className="text-teal-400 text-xs font-medium mb-1">You replied</p>
                    <p className="text-slate-300 text-sm">Thank you for your support! We appreciate your kind words. Stay tuned for more great content!</p>
                  </div>
                )}
              </div>

              {/* Reply box */}
              {!selected.replied && (
                <div className="border-t border-slate-800 p-4 flex-shrink-0">
                  <div className="flex gap-3">
                    <textarea
                      value={replyText}
                      onChange={e => setReplyText(e.target.value)}
                      rows={2}
                      placeholder={`Reply to ${selected.author}...`}
                      className="flex-1 bg-slate-800 border border-slate-700 text-white px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:border-teal-500 resize-none placeholder-slate-500"
                    />
                    <button
                      onClick={handleReply}
                      disabled={!replyText.trim()}
                      className="bg-teal-500 hover:bg-teal-400 disabled:bg-slate-700 disabled:text-slate-500 text-white px-4 py-2.5 rounded-lg transition self-end"
                    >
                      <Reply size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <InboxIcon size={40} className="text-slate-700 mx-auto mb-3" />
                <p className="text-slate-400 font-medium">Select a message</p>
                <p className="text-slate-600 text-sm mt-1">Choose a conversation to view and reply</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
