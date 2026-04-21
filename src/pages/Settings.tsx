import { useState, FormEvent } from 'react';
import {
  User, Bell, Shield, CreditCard, Zap, Save,
  Check, Globe, Key, Palette, Mail
} from 'lucide-react';
import { useAuthContext } from '../context/AuthContext';

type Tab = 'profile' | 'notifications' | 'security' | 'billing' | 'integrations' | 'appearance';

const tabs: { id: Tab; label: string; icon: typeof User }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'integrations', label: 'Integrations', icon: Zap },
  { id: 'appearance', label: 'Appearance', icon: Palette },
];

const timezones = ['UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Asia/Tokyo', 'Asia/Singapore', 'Australia/Sydney'];

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-10 h-5 rounded-full relative transition-colors ${value ? 'bg-teal-500' : 'bg-slate-700'}`}
    >
      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  );
}

export default function Settings() {
  const { profile, updateProfile } = useAuthContext();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    full_name: profile?.full_name || '',
    bio: profile?.bio || '',
    company: profile?.company || '',
    website: profile?.website || '',
    timezone: profile?.timezone || 'UTC',
  });

  const [notifications, setNotifications] = useState({
    post_scheduled: true,
    post_published: true,
    post_failed: true,
    account_disconnected: true,
    approval_needed: true,
    team_activity: false,
    weekly_report: true,
    email_notifications: true,
  });

  const [apiKeys, setApiKeys] = useState({
    openai: '',
    cloudinary: '',
  });

  async function handleProfileSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await updateProfile(form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const plans = [
    { id: 'free', label: 'Free', price: '$0', features: ['5 scheduled posts', '2 social accounts', 'Basic analytics'] },
    { id: 'pro', label: 'Pro', price: '$19/mo', features: ['Unlimited posts', '5 social accounts', 'Advanced analytics', 'AI captions', 'Priority support'] },
    { id: 'agency', label: 'Agency', price: '$49/mo', features: ['Everything in Pro', 'Unlimited accounts', 'Team collaboration', 'Client portal', 'White-label reports'] },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  activeTab === id
                    ? 'bg-teal-500/15 text-teal-400 border border-teal-500/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-5">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-5">Profile Information</h3>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-800">
                  <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {form.full_name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <button type="button" className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm px-4 py-2 rounded-lg transition">
                      Upload Photo
                    </button>
                    <p className="text-slate-500 text-xs mt-1">JPG, PNG up to 5MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { field: 'full_name', label: 'Full Name', placeholder: 'Jane Doe' },
                    { field: 'company', label: 'Company', placeholder: 'Acme Inc.' },
                    { field: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
                  ].map(({ field, label, placeholder }) => (
                    <div key={field}>
                      <label className="text-slate-300 text-sm font-medium block mb-2">{label}</label>
                      <input
                        type="text"
                        value={form[field as keyof typeof form]}
                        onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                        placeholder={placeholder}
                        className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-slate-300 text-sm font-medium flex items-center gap-2 mb-2">
                      <Globe size={12} /> Timezone
                    </label>
                    <select
                      value={form.timezone}
                      onChange={e => setForm(prev => ({ ...prev, timezone: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500 appearance-none"
                    >
                      {timezones.map(tz => (
                        <option key={tz} value={tz}>{tz}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="text-slate-300 text-sm font-medium block mb-2">Bio</label>
                  <textarea
                    value={form.bio}
                    onChange={e => setForm(prev => ({ ...prev, bio: e.target.value }))}
                    rows={3}
                    placeholder="Tell us about yourself..."
                    className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500 resize-none placeholder-slate-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition ${
                  saved ? 'bg-emerald-500 text-white' : 'bg-teal-500 hover:bg-teal-400 text-white'
                }`}
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : saved ? (
                  <><Check size={14} /> Saved!</>
                ) : (
                  <><Save size={14} /> Save Changes</>
                )}
              </button>
            </form>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-5">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { key: 'post_scheduled', label: 'Post Scheduled', desc: 'When a post is added to the queue' },
                  { key: 'post_published', label: 'Post Published', desc: 'When a post goes live successfully' },
                  { key: 'post_failed', label: 'Post Failed', desc: 'When a scheduled post fails to publish' },
                  { key: 'account_disconnected', label: 'Account Disconnected', desc: 'When a social account needs reconnection' },
                  { key: 'approval_needed', label: 'Approval Required', desc: 'When content needs team approval' },
                  { key: 'team_activity', label: 'Team Activity', desc: 'When team members make changes' },
                  { key: 'weekly_report', label: 'Weekly Report', desc: 'Summary of your social media performance' },
                  { key: 'email_notifications', label: 'Email Notifications', desc: 'Receive all alerts via email as well' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0">
                    <div>
                      <p className="text-slate-200 text-sm font-medium">{label}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{desc}</p>
                    </div>
                    <Toggle
                      value={notifications[key as keyof typeof notifications]}
                      onChange={v => setNotifications(prev => ({ ...prev, [key]: v }))}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-5">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-2">Current Plan</h3>
                <div className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 bg-teal-500/10 rounded-lg flex items-center justify-center">
                    <Zap size={18} className="text-teal-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold capitalize">{profile?.plan || 'Free'} Plan</p>
                    <p className="text-slate-400 text-sm">Resets monthly on the 1st</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map(plan => (
                  <div key={plan.id} className={`bg-slate-900 border rounded-xl p-5 ${
                    plan.id === 'pro' ? 'border-teal-500/40' : 'border-slate-800'
                  }`}>
                    {plan.id === 'pro' && (
                      <span className="text-xs bg-teal-500 text-white px-2 py-0.5 rounded-full font-semibold mb-3 block w-fit">Popular</span>
                    )}
                    <h4 className="text-white font-bold text-lg">{plan.label}</h4>
                    <p className="text-teal-400 font-bold text-2xl mt-1 mb-4">{plan.price}</p>
                    <ul className="space-y-2 mb-5">
                      {plan.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-slate-400 text-sm">
                          <Check size={12} className="text-teal-400 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-2.5 rounded-lg text-sm font-semibold transition ${
                      plan.id === (profile?.plan || 'free')
                        ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                        : 'bg-teal-500 hover:bg-teal-400 text-white'
                    }`}>
                      {plan.id === (profile?.plan || 'free') ? 'Current Plan' : `Upgrade to ${plan.label}`}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-4">
              {[
                { name: 'OpenAI', desc: 'AI caption generation and content suggestions', icon: Zap, color: 'text-teal-400', key: 'openai', placeholder: 'sk-...' },
                { name: 'Cloudinary', desc: 'Cloud media storage and optimization', icon: Key, color: 'text-amber-400', key: 'cloudinary', placeholder: 'cloudinary://...' },
              ].map(({ name, desc, icon: Icon, color, key, placeholder }) => (
                <div key={name} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className={color} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{name}</h4>
                      <p className="text-slate-400 text-sm">{desc}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      apiKeys[key as keyof typeof apiKeys]
                        ? 'bg-teal-500/10 text-teal-400 border-teal-500/20'
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}>
                      {apiKeys[key as keyof typeof apiKeys] ? 'Connected' : 'Not Connected'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={apiKeys[key as keyof typeof apiKeys]}
                      onChange={e => setApiKeys(prev => ({ ...prev, [key]: e.target.value }))}
                      placeholder={placeholder}
                      className="flex-1 bg-slate-800 border border-slate-700 text-white px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-600 font-mono"
                    />
                    <button className="bg-teal-500 hover:bg-teal-400 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition">
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-5">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-4">Change Password</h3>
                <div className="space-y-3 max-w-sm">
                  {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                    <div key={label}>
                      <label className="text-slate-300 text-sm font-medium block mb-2">{label}</label>
                      <input type="password" className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500" placeholder="••••••••" />
                    </div>
                  ))}
                  <button className="bg-teal-500 hover:bg-teal-400 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition">
                    Update Password
                  </button>
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-2">Two-Factor Authentication</h3>
                <p className="text-slate-400 text-sm mb-4">Add an extra layer of security to your account.</p>
                <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition">
                  Enable 2FA
                </button>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-5">Appearance</h3>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-3">Theme</label>
                <div className="flex gap-3">
                  {['Dark', 'Light', 'System'].map(theme => (
                    <button
                      key={theme}
                      className={`flex-1 py-3 rounded-xl border text-sm font-medium transition ${
                        theme === 'Dark'
                          ? 'border-teal-500/40 bg-teal-500/10 text-teal-400'
                          : 'border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
