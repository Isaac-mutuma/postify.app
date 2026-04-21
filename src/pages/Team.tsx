import { useState } from 'react';
import { Users, Plus, Mail, Crown, CreditCard as Edit2, Shield, Eye, Check, X, MoreHorizontal, Clock } from 'lucide-react';

interface Member {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'client' | 'viewer';
  status: 'active' | 'pending' | 'inactive';
  avatar: string;
  joinedAt: string;
  lastActive: string;
}

const mockMembers: Member[] = [
  { id: '1', email: 'alex@company.com', name: 'Alex Johnson', role: 'admin', status: 'active', avatar: 'AJ', joinedAt: '6 months ago', lastActive: '2 hours ago' },
  { id: '2', email: 'sarah@company.com', name: 'Sarah Chen', role: 'editor', status: 'active', avatar: 'SC', joinedAt: '3 months ago', lastActive: '1 day ago' },
  { id: '3', email: 'mike@company.com', name: 'Mike Torres', role: 'editor', status: 'active', avatar: 'MT', joinedAt: '2 months ago', lastActive: '3 hours ago' },
  { id: '4', email: 'client@brand.com', name: 'Brand Client', role: 'client', status: 'active', avatar: 'BC', joinedAt: '1 month ago', lastActive: '5 days ago' },
  { id: '5', email: 'newmember@company.com', name: 'Pending Invite', role: 'editor', status: 'pending', avatar: '?', joinedAt: '–', lastActive: '–' },
];

const roleConfig = {
  admin: { label: 'Admin', icon: Crown, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', desc: 'Full access to all features' },
  editor: { label: 'Editor', icon: Edit2, color: 'text-teal-400 bg-teal-500/10 border-teal-500/20', desc: 'Can create and schedule posts' },
  client: { label: 'Client', icon: Shield, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20', desc: 'Can view and approve content' },
  viewer: { label: 'Viewer', icon: Eye, color: 'text-slate-400 bg-slate-500/10 border-slate-500/20', desc: 'Read-only access' },
};

const rolePermissions = {
  admin: ['Create posts', 'Schedule posts', 'Delete posts', 'Manage team', 'Billing & settings', 'View analytics', 'Approve content'],
  editor: ['Create posts', 'Schedule posts', 'View analytics', 'Approve content (limited)'],
  client: ['View scheduled posts', 'Approve/reject content', 'View analytics'],
  viewer: ['View scheduled posts', 'View analytics (read-only)'],
};

export default function Team() {
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'editor' | 'client' | 'viewer'>('editor');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'editor' | 'client' | 'viewer'>('editor');

  function handleInvite() {
    if (!inviteEmail.trim()) return;
    setMembers(prev => [...prev, {
      id: Date.now().toString(),
      email: inviteEmail,
      name: inviteEmail.split('@')[0],
      role: inviteRole,
      status: 'pending',
      avatar: inviteEmail[0].toUpperCase(),
      joinedAt: '–',
      lastActive: '–',
    }]);
    setInviteEmail('');
    setShowInviteModal(false);
  }

  function removeMember(id: string) {
    setMembers(prev => prev.filter(m => m.id !== id));
    setActiveMenu(null);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Members', value: members.filter(m => m.status !== 'pending').length },
          { label: 'Pending Invites', value: members.filter(m => m.status === 'pending').length },
          { label: 'Editors', value: members.filter(m => m.role === 'editor').length },
          { label: 'Clients', value: members.filter(m => m.role === 'client').length },
        ].map(s => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-slate-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Members table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <Users size={16} className="text-teal-400" />
            Team Members
          </h3>
          <button
            onClick={() => setShowInviteModal(true)}
            className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={14} /> Invite Member
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500 text-xs uppercase tracking-wide">
              <th className="text-left px-5 py-3 font-medium">Member</th>
              <th className="text-left px-5 py-3 font-medium">Role</th>
              <th className="text-left px-5 py-3 font-medium">Status</th>
              <th className="text-left px-5 py-3 font-medium">Joined</th>
              <th className="text-left px-5 py-3 font-medium">Last Active</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {members.map(member => {
              const role = roleConfig[member.role];
              const RoleIcon = role.icon;
              return (
                <tr key={member.id} className="hover:bg-slate-800/30 transition relative">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{member.name}</p>
                        <p className="text-slate-500 text-xs">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border w-fit ${role.color}`}>
                      <RoleIcon size={11} />
                      {role.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {member.status === 'active' ? (
                      <span className="flex items-center gap-1 text-teal-400 text-xs">
                        <span className="w-1.5 h-1.5 bg-teal-400 rounded-full" /> Active
                      </span>
                    ) : member.status === 'pending' ? (
                      <span className="flex items-center gap-1 text-amber-400 text-xs">
                        <Clock size={11} /> Pending
                      </span>
                    ) : (
                      <span className="text-slate-600 text-xs">Inactive</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-400 text-sm">{member.joinedAt}</td>
                  <td className="px-5 py-4 text-slate-400 text-sm">{member.lastActive}</td>
                  <td className="px-5 py-4">
                    <div className="relative">
                      <button
                        onClick={() => setActiveMenu(activeMenu === member.id ? null : member.id)}
                        className="text-slate-500 hover:text-slate-300 transition"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                      {activeMenu === member.id && (
                        <div className="absolute right-0 top-6 bg-slate-800 border border-slate-700 rounded-lg py-1 z-10 min-w-[140px]">
                          <button className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 transition">
                            Change Role
                          </button>
                          <button
                            onClick={() => removeMember(member.id)}
                            className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-slate-700 transition"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Permissions overview */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Role Permissions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {(Object.keys(roleConfig) as Array<keyof typeof roleConfig>).map(role => {
            const cfg = roleConfig[role];
            const Icon = cfg.icon;
            return (
              <div key={role} className={`rounded-xl p-4 border ${cfg.color}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={14} />
                  <span className="font-semibold text-sm">{cfg.label}</span>
                </div>
                <p className="text-xs opacity-70 mb-3">{cfg.desc}</p>
                <ul className="space-y-1">
                  {rolePermissions[role].map(perm => (
                    <li key={perm} className="flex items-center gap-1.5 text-xs opacity-80">
                      <Check size={10} className="flex-shrink-0" />
                      {perm}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Invite modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white text-lg font-bold">Invite Team Member</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-slate-500 hover:text-slate-300 transition">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={e => setInviteEmail(e.target.value)}
                    placeholder="colleague@company.com"
                    className="w-full bg-slate-800 border border-slate-700 text-white pl-9 pr-4 py-3 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Role</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['editor', 'client', 'viewer'] as const).map(r => {
                    const cfg = roleConfig[r];
                    const Icon = cfg.icon;
                    return (
                      <button
                        key={r}
                        onClick={() => setInviteRole(r)}
                        className={`p-3 rounded-lg border text-left transition ${
                          inviteRole === r ? cfg.color : 'border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        <Icon size={14} className="mb-1" />
                        <p className="text-sm font-medium">{cfg.label}</p>
                        <p className="text-xs opacity-70">{cfg.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowInviteModal(false)}
                className="flex-1 py-2.5 border border-slate-700 text-slate-400 rounded-lg hover:border-slate-600 hover:text-white transition text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleInvite}
                disabled={!inviteEmail.trim()}
                className="flex-1 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition text-sm"
              >
                <Mail size={14} /> Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
