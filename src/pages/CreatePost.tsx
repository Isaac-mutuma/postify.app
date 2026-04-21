import { useState } from 'react';
import {
  Instagram, Linkedin, Image, Video, FileText, Layers,
  Clock, Zap, Hash, Sparkles, Calendar, ChevronDown, X,
  AlignLeft, Plus, Check, RefreshCw
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuthContext } from '../context/AuthContext';

type Platform = 'instagram' | 'linkedin' | 'both';
type PostType = 'text' | 'image' | 'carousel' | 'video' | 'story' | 'reel';
type PublishMode = 'now' | 'schedule' | 'draft' | 'queue';

const aiCaptions = [
  "Elevate your brand story with authentic moments that resonate. What's your biggest win this week? Share it below!",
  "Behind every great brand is a team that dares to be different. Here's a glimpse into how we create magic every day.",
  "The secret to standing out? Consistency, creativity, and caring deeply about your community. Let's keep building together.",
  "Your audience doesn't want perfection — they want connection. Here's our unfiltered truth about growing a brand in 2024.",
];

const hashtagSuggestions = ['#marketing', '#socialmedia', '#digitalmarketing', '#branding', '#content', '#growth', '#entrepreneur', '#business', '#creative', '#innovation'];

export default function CreatePost() {
  const { user } = useAuthContext();
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [postType, setPostType] = useState<PostType>('image');
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [hashtagInput, setHashtagInput] = useState('');
  const [publishMode, setPublishMode] = useState<PublishMode>('schedule');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurrence, setRecurrence] = useState('weekly');
  const [aiLoading, setAiLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showHashtagPanel, setShowHashtagPanel] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  const charLimit = platform === 'instagram' ? 2200 : 3000;

  function addHashtag(tag: string) {
    const cleaned = tag.startsWith('#') ? tag : `#${tag}`;
    if (!hashtags.includes(cleaned) && hashtags.length < 30) {
      setHashtags(prev => [...prev, cleaned]);
    }
    setHashtagInput('');
  }

  function removeHashtag(tag: string) {
    setHashtags(prev => prev.filter(h => h !== tag));
  }

  function handleHashtagKey(e: React.KeyboardEvent) {
    if ((e.key === 'Enter' || e.key === ' ') && hashtagInput.trim()) {
      e.preventDefault();
      addHashtag(hashtagInput.trim());
    }
  }

  async function generateAICaption() {
    setAiLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const randomCaption = aiCaptions[Math.floor(Math.random() * aiCaptions.length)];
    setCaption(randomCaption);
    setAiLoading(false);
  }

  async function handleSave() {
    if (!user || !caption.trim()) return;
    setSaving(true);

    let scheduled_at = null;
    if (publishMode === 'schedule' && scheduledDate && scheduledTime) {
      scheduled_at = new Date(`${scheduledDate}T${scheduledTime}`).toISOString();
    }

    const { error } = await supabase.from('posts').insert({
      user_id: user.id,
      caption: caption.trim(),
      hashtags,
      platform,
      post_type: postType,
      status: publishMode === 'draft' ? 'draft' : publishMode === 'now' ? 'published' : 'scheduled',
      scheduled_at,
      published_at: publishMode === 'now' ? new Date().toISOString() : null,
      is_recurring: isRecurring,
      recurrence_pattern: isRecurring ? recurrence : '',
      link_url: linkUrl,
    });

    setSaving(false);
    if (!error) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  const platformConfig = {
    instagram: {
      icon: Instagram,
      color: 'text-pink-400',
      bg: 'bg-pink-500/10 border-pink-500/30',
      active: 'bg-pink-500/20 border-pink-500',
      label: 'Instagram',
    },
    linkedin: {
      icon: Linkedin,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/30',
      active: 'bg-sky-500/20 border-sky-500',
      label: 'LinkedIn',
    },
    both: {
      icon: Layers,
      color: 'text-teal-400',
      bg: 'bg-teal-500/10 border-teal-500/30',
      active: 'bg-teal-500/20 border-teal-500',
      label: 'Both',
    },
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Composer */}
        <div className="xl:col-span-2 space-y-5">
          {/* Platform selector */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <label className="text-slate-300 text-sm font-medium block mb-3">Platform</label>
            <div className="flex gap-3">
              {(['instagram', 'linkedin', 'both'] as Platform[]).map(p => {
                const cfg = platformConfig[p];
                const Icon = cfg.icon;
                return (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition ${
                      platform === p ? cfg.active + ' ' + cfg.color : cfg.bg + ' text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon size={16} />
                    {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Post type */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <label className="text-slate-300 text-sm font-medium block mb-3">Post Type</label>
            <div className="flex flex-wrap gap-2">
              {([
                { type: 'text', icon: FileText, label: 'Text' },
                { type: 'image', icon: Image, label: 'Image' },
                { type: 'carousel', icon: Layers, label: 'Carousel' },
                { type: 'video', icon: Video, label: 'Video' },
                { type: 'story', icon: AlignLeft, label: 'Story', igOnly: true },
                { type: 'reel', icon: Video, label: 'Reel', igOnly: true },
              ] as { type: PostType; icon: typeof Image; label: string; igOnly?: boolean }[]).map(({ type, icon: Icon, label, igOnly }) => {
                if (igOnly && platform === 'linkedin') return null;
                return (
                  <button
                    key={type}
                    onClick={() => setPostType(type)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition ${
                      postType === type
                        ? 'bg-teal-500/15 border-teal-500/40 text-teal-400'
                        : 'border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Caption */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-slate-300 text-sm font-medium">Caption</label>
              <button
                onClick={generateAICaption}
                disabled={aiLoading}
                className="flex items-center gap-2 text-xs bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/20 px-3 py-1.5 rounded-lg transition"
              >
                {aiLoading ? <RefreshCw size={12} className="animate-spin" /> : <Sparkles size={12} />}
                AI Suggest
              </button>
            </div>
            <textarea
              value={caption}
              onChange={e => setCaption(e.target.value)}
              maxLength={charLimit}
              rows={8}
              placeholder={platform === 'linkedin'
                ? 'Write your LinkedIn post. Professional insights, thought leadership, and value-driven content perform best...'
                : 'Write your Instagram caption. Engaging hooks and calls-to-action drive the most interaction...'}
              className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-teal-500 resize-none placeholder-slate-500 text-sm leading-relaxed"
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-slate-500 text-xs">
                {caption.length}/{charLimit} characters
              </span>
              {caption.length > charLimit * 0.9 && (
                <span className="text-amber-400 text-xs">Approaching limit</span>
              )}
            </div>
          </div>

          {/* Hashtags */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-slate-300 text-sm font-medium flex items-center gap-2">
                <Hash size={14} />
                Hashtags
                <span className="text-slate-500 text-xs">({hashtags.length}/30)</span>
              </label>
              <button
                onClick={() => setShowHashtagPanel(!showHashtagPanel)}
                className="text-teal-400 text-xs hover:text-teal-300 transition"
              >
                Suggestions
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {hashtags.map(tag => (
                <span key={tag} className="flex items-center gap-1 bg-slate-700 text-slate-200 text-xs px-2.5 py-1 rounded-full">
                  {tag}
                  <button onClick={() => removeHashtag(tag)} className="text-slate-400 hover:text-red-400 transition ml-0.5">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={hashtagInput}
                onChange={e => setHashtagInput(e.target.value)}
                onKeyDown={handleHashtagKey}
                placeholder="Type hashtag and press Enter"
                className="flex-1 bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500"
              />
              <button
                onClick={() => hashtagInput.trim() && addHashtag(hashtagInput.trim())}
                className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-2 rounded-lg transition"
              >
                <Plus size={16} />
              </button>
            </div>

            {showHashtagPanel && (
              <div className="mt-3 flex flex-wrap gap-2">
                {hashtagSuggestions.map(tag => (
                  <button
                    key={tag}
                    onClick={() => addHashtag(tag)}
                    disabled={hashtags.includes(tag)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition ${
                      hashtags.includes(tag)
                        ? 'border-teal-500/30 text-teal-400 bg-teal-500/10'
                        : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Media upload placeholder */}
          {postType !== 'text' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <label className="text-slate-300 text-sm font-medium block mb-3">Media</label>
              <div className="border-2 border-dashed border-slate-700 rounded-xl p-10 text-center hover:border-teal-500/50 transition cursor-pointer">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Image size={20} className="text-slate-500" />
                </div>
                <p className="text-slate-300 text-sm font-medium mb-1">Drop files here or click to browse</p>
                <p className="text-slate-500 text-xs">
                  {postType === 'carousel' ? 'Upload up to 10 images' : postType === 'video' ? 'MP4, MOV up to 4GB' : 'JPG, PNG, WebP up to 30MB'}
                </p>
              </div>
            </div>
          )}

          {/* Link (LinkedIn) */}
          {(platform === 'linkedin' || platform === 'both') && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <label className="text-slate-300 text-sm font-medium block mb-3">Link URL (optional)</label>
              <input
                type="url"
                value={linkUrl}
                onChange={e => setLinkUrl(e.target.value)}
                placeholder="https://yourwebsite.com/article"
                className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500"
              />
            </div>
          )}
        </div>

        {/* Publishing panel */}
        <div className="space-y-5">
          {/* Publish mode */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <label className="text-slate-300 text-sm font-medium block mb-3">Publishing</label>
            <div className="space-y-2">
              {([
                { mode: 'schedule', icon: Clock, label: 'Schedule', desc: 'Pick a date and time' },
                { mode: 'now', icon: Zap, label: 'Publish Now', desc: 'Goes live immediately' },
                { mode: 'draft', icon: FileText, label: 'Save as Draft', desc: 'Finish later' },
                { mode: 'queue', icon: Layers, label: 'Add to Queue', desc: 'Use content queue' },
              ] as { mode: PublishMode; icon: typeof Clock; label: string; desc: string }[]).map(({ mode, icon: Icon, label, desc }) => (
                <button
                  key={mode}
                  onClick={() => setPublishMode(mode)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition ${
                    publishMode === mode
                      ? 'border-teal-500/40 bg-teal-500/10'
                      : 'border-slate-700 hover:border-slate-600 hover:bg-slate-800'
                  }`}
                >
                  <Icon size={16} className={publishMode === mode ? 'text-teal-400' : 'text-slate-500'} />
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${publishMode === mode ? 'text-teal-400' : 'text-slate-300'}`}>{label}</p>
                    <p className="text-slate-500 text-xs">{desc}</p>
                  </div>
                  {publishMode === mode && <Check size={14} className="text-teal-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Schedule picker */}
          {publishMode === 'schedule' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <label className="text-slate-300 text-sm font-medium flex items-center gap-2 mb-3">
                <Calendar size={14} />
                Schedule Date & Time
              </label>
              <div className="space-y-3">
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={e => setScheduledDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500"
                />
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={e => setScheduledTime(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Recurring */}
              <div className="mt-4 pt-4 border-t border-slate-800">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setIsRecurring(!isRecurring)}
                    className={`w-10 h-5 rounded-full relative transition-colors ${isRecurring ? 'bg-teal-500' : 'bg-slate-700'}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${isRecurring ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </div>
                  <span className="text-slate-300 text-sm">Recurring post</span>
                </label>
                {isRecurring && (
                  <div className="relative mt-3">
                    <select
                      value={recurrence}
                      onChange={e => setRecurrence(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-teal-500 appearance-none"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Every 2 Weeks</option>
                      <option value="monthly">Monthly</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-slate-300 text-sm font-medium mb-3">Preview</h3>
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                {platform === 'instagram' ? (
                  <Instagram size={16} className="text-pink-400" />
                ) : platform === 'linkedin' ? (
                  <Linkedin size={16} className="text-sky-400" />
                ) : (
                  <Layers size={16} className="text-teal-400" />
                )}
                <span className="text-slate-400 text-xs">
                  {platform === 'both' ? 'Instagram + LinkedIn' : platform.charAt(0).toUpperCase() + platform.slice(1)}
                </span>
              </div>
              {caption ? (
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-6">{caption}</p>
              ) : (
                <p className="text-slate-600 text-xs italic">Your caption will appear here...</p>
              )}
              {hashtags.length > 0 && (
                <p className="text-sky-400 text-xs mt-2">{hashtags.join(' ')}</p>
              )}
            </div>
          </div>

          {/* Action button */}
          <button
            onClick={handleSave}
            disabled={saving || !caption.trim()}
            className={`w-full py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition ${
              saved
                ? 'bg-emerald-500 text-white'
                : 'bg-teal-500 hover:bg-teal-400 disabled:bg-slate-700 disabled:text-slate-500 text-white'
            }`}
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : saved ? (
              <><Check size={16} /> Saved!</>
            ) : publishMode === 'now' ? (
              <><Zap size={16} /> Publish Now</>
            ) : publishMode === 'draft' ? (
              <><FileText size={16} /> Save Draft</>
            ) : (
              <><Clock size={16} /> Schedule Post</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
