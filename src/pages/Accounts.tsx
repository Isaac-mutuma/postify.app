import { useState, useEffect } from 'react';
import {
  Instagram, Linkedin, Plus, RefreshCw, Trash2, Settings,
  CheckCircle, AlertCircle, TrendingUp, Users, FileText, ExternalLink
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuthContext } from '../context/AuthContext';
import { ConnectedAccount } from '../types';

const mockAccounts: ConnectedAccount[] = [
  {
    id: '1', user_id: '', platform: 'instagram', account_name: 'Studio Creative',
    account_handle: '@studio_creative', account_id: 'ig_123', avatar_url: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=100&h=100&fit=crop',
    is_active: true, followers_count: 12400, following_count: 892, posts_count: 342,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    access_token: '', refresh_token: '', token_expires_at: null,
  },
  {
    id: '2', user_id: '', platform: 'linkedin', account_name: 'Studio Creative Co.',
    account_handle: 'studio-creative-co', account_id: 'li_456', avatar_url: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?w=100&h=100&fit=crop',
    is_active: true, followers_count: 3200, following_count: 410, posts_count: 128,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    access_token: '', refresh_token: '', token_expires_at: null,
  },
];

function AccountCard({ account, onDelete }: { account: ConnectedAccount; onDelete: (id: string) => void }) {
  const isInstagram = account.platform === 'instagram';
  const PlatformIcon = isInstagram ? Instagram : Linkedin;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={account.avatar_url}
              alt={account.account_name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${
              isInstagram ? 'bg-gradient-to-br from-pink-500 to-orange-500' : 'bg-sky-600'
            }`}>
              <PlatformIcon size={10} className="text-white" />
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold">{account.account_name}</h3>
            <p className="text-slate-400 text-sm">{account.account_handle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {account.is_active ? (
            <span className="flex items-center gap-1 text-teal-400 text-xs bg-teal-500/10 px-2 py-1 rounded-full border border-teal-500/20">
              <CheckCircle size={11} /> Connected
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-400 text-xs bg-red-500/10 px-2 py-1 rounded-full border border-red-500/20">
              <AlertCircle size={11} /> Disconnected
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Followers', value: account.followers_count.toLocaleString(), icon: Users },
          { label: 'Following', value: account.following_count.toLocaleString(), icon: TrendingUp },
          { label: 'Posts', value: account.posts_count.toLocaleString(), icon: FileText },
        ].map(stat => (
          <div key={stat.label} className="bg-slate-800 rounded-lg p-3 text-center">
            <p className="text-white font-bold text-sm">{stat.value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
        <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm py-2 rounded-lg flex items-center justify-center gap-2 transition">
          <RefreshCw size={14} /> Sync
        </button>
        <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm py-2 rounded-lg flex items-center justify-center gap-2 transition">
          <Settings size={14} /> Settings
        </button>
        <button
          onClick={() => onDelete(account.id)}
          className="w-9 h-9 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-lg flex items-center justify-center transition"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

function ConnectModal({ platform, onClose }: { platform: 'instagram' | 'linkedin'; onClose: () => void }) {
  const isInstagram = platform === 'instagram';
  const Icon = isInstagram ? Instagram : Linkedin;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full">
        <div className="text-center mb-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
            isInstagram ? 'bg-gradient-to-br from-pink-500/20 to-orange-500/20' : 'bg-sky-500/20'
          }`}>
            <Icon size={28} className={isInstagram ? 'text-pink-400' : 'text-sky-400'} />
          </div>
          <h3 className="text-white text-xl font-bold mb-2">Connect {isInstagram ? 'Instagram' : 'LinkedIn'}</h3>
          <p className="text-slate-400 text-sm">
            {isInstagram
              ? 'Connect your Instagram Business or Creator account to start scheduling posts.'
              : 'Connect your LinkedIn personal profile or company page to publish content.'}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {[
            'Authorize Postify to manage your content',
            'We never post without your approval',
            isInstagram ? 'Requires Instagram Business/Creator account' : 'Works with personal and company pages',
          ].map(step => (
            <div key={step} className="flex items-start gap-2 text-sm text-slate-400">
              <CheckCircle size={14} className="text-teal-400 flex-shrink-0 mt-0.5" />
              {step}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <button className={`w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition ${
            isInstagram
              ? 'bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-400 hover:to-orange-400'
              : 'bg-sky-600 hover:bg-sky-500'
          }`}>
            <ExternalLink size={16} />
            Connect with {isInstagram ? 'Instagram' : 'LinkedIn'}
          </button>
          <button
            onClick={onClose}
            className="w-full py-2.5 text-slate-400 hover:text-white text-sm transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Accounts() {
  const { user } = useAuthContext();
  const [accounts, setAccounts] = useState<ConnectedAccount[]>(mockAccounts);
  const [connectModal, setConnectModal] = useState<'instagram' | 'linkedin' | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase.from('connected_accounts').select('*').eq('user_id', user.id).then(({ data }) => {
      if (data && data.length > 0) setAccounts(data as ConnectedAccount[]);
    });
  }, [user]);

  function handleDelete(id: string) {
    setAccounts(prev => prev.filter(a => a.id !== id));
  }

  const totalFollowers = accounts.reduce((a, b) => a + b.followers_count, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Stats banner */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Connected Accounts', value: accounts.length },
          { label: 'Total Followers', value: totalFollowers.toLocaleString() },
          { label: 'Posts Scheduled', value: '24' },
        ].map(stat => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Connected accounts */}
      <div>
        <h2 className="text-white font-semibold mb-4">Connected Accounts ({accounts.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accounts.map(account => (
            <AccountCard key={account.id} account={account} onDelete={handleDelete} />
          ))}

          {/* Add account cards */}
          {!accounts.find(a => a.platform === 'instagram') && (
            <button
              onClick={() => setConnectModal('instagram')}
              className="border-2 border-dashed border-slate-800 hover:border-pink-500/40 rounded-xl p-8 flex flex-col items-center justify-center gap-3 group transition"
            >
              <div className="w-12 h-12 bg-pink-500/10 group-hover:bg-pink-500/20 rounded-xl flex items-center justify-center transition">
                <Instagram size={20} className="text-pink-400" />
              </div>
              <div className="text-center">
                <p className="text-slate-300 font-medium">Add Instagram</p>
                <p className="text-slate-500 text-sm">Business or Creator account</p>
              </div>
              <div className="flex items-center gap-1 text-pink-400 text-sm font-medium">
                <Plus size={14} /> Connect
              </div>
            </button>
          )}

          {!accounts.find(a => a.platform === 'linkedin') && (
            <button
              onClick={() => setConnectModal('linkedin')}
              className="border-2 border-dashed border-slate-800 hover:border-sky-500/40 rounded-xl p-8 flex flex-col items-center justify-center gap-3 group transition"
            >
              <div className="w-12 h-12 bg-sky-500/10 group-hover:bg-sky-500/20 rounded-xl flex items-center justify-center transition">
                <Linkedin size={20} className="text-sky-400" />
              </div>
              <div className="text-center">
                <p className="text-slate-300 font-medium">Add LinkedIn</p>
                <p className="text-slate-500 text-sm">Personal profile or company page</p>
              </div>
              <div className="flex items-center gap-1 text-sky-400 text-sm font-medium">
                <Plus size={14} /> Connect
              </div>
            </button>
          )}

          {accounts.length >= 2 && (
            <button
              onClick={() => setConnectModal('instagram')}
              className="border-2 border-dashed border-slate-800 hover:border-teal-500/40 rounded-xl p-8 flex flex-col items-center justify-center gap-3 group transition"
            >
              <div className="w-12 h-12 bg-teal-500/10 group-hover:bg-teal-500/20 rounded-xl flex items-center justify-center transition">
                <Plus size={20} className="text-teal-400" />
              </div>
              <div className="text-center">
                <p className="text-slate-300 font-medium">Add Another Account</p>
                <p className="text-slate-500 text-sm">Connect additional profiles</p>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* API permissions info */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-3">Required Permissions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Instagram size={14} className="text-pink-400" />
              <span className="text-slate-300 font-medium">Instagram Graph API</span>
            </div>
            <ul className="space-y-1 text-slate-500 text-xs pl-5">
              <li>• instagram_basic — Read profile info</li>
              <li>• instagram_content_publish — Post content</li>
              <li>• instagram_manage_insights — Analytics</li>
              <li>• pages_read_engagement — Page data</li>
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Linkedin size={14} className="text-sky-400" />
              <span className="text-slate-300 font-medium">LinkedIn API</span>
            </div>
            <ul className="space-y-1 text-slate-500 text-xs pl-5">
              <li>• r_liteprofile — Basic profile data</li>
              <li>• w_member_social — Post content</li>
              <li>• r_organization_social — Company pages</li>
              <li>• rw_organization_admin — Manage pages</li>
            </ul>
          </div>
        </div>
      </div>

      {connectModal && (
        <ConnectModal platform={connectModal} onClose={() => setConnectModal(null)} />
      )}
    </div>
  );
}
