import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Save, Loader2, Key, Percent, Wallet, Shield, UserPlus, Trash2, X } from 'lucide-react';
import { defaultPlatformSettings, adminRoles as initialRoles } from '../../data/adminMockData';
import type { PlatformSettings, AdminRole } from '../../types/admin';

type SettingsTab = 'platform' | 'roles';

const PlatformSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('platform');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [roles, setRoles] = useState<AdminRole[]>(initialRoles);
  const [addRoleOpen, setAddRoleOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleEmail, setNewRoleEmail] = useState('');
  const [newRolePerms, setNewRolePerms] = useState<string[]>([]);
  const [deleteRole, setDeleteRole] = useState<AdminRole | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<PlatformSettings>({
    defaultValues: defaultPlatformSettings,
  });

  const onSubmit = (data: PlatformSettings) => {
    setSaving(true);
    setSaved(false);
    setTimeout(() => {
      localStorage.setItem('katalearn_platform_settings', JSON.stringify(data));
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1200);
  };

  const allPerms = ['moderation', 'content', 'users', 'financials', 'reports', 'settings'];

  const handleAddRole = () => {
    if (!newRoleName.trim() || !newRoleEmail.trim()) return;
    const newRole: AdminRole = {
      id: `admin${Date.now()}`,
      name: newRoleName,
      email: newRoleEmail,
      photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face',
      role: 'admin',
      permissions: newRolePerms,
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: '-',
    };
    setRoles(prev => [...prev, newRole]);
    setAddRoleOpen(false);
    setNewRoleName('');
    setNewRoleEmail('');
    setNewRolePerms([]);
  };

  const handleDeleteRole = (role: AdminRole) => {
    setRoles(prev => prev.filter(r => r.id !== role.id));
    setDeleteRole(null);
  };

  const togglePerm = (perm: string) => {
    setNewRolePerms(prev => prev.includes(perm) ? prev.filter(p => p !== perm) : [...prev, perm]);
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Tabs */}
      <div className="flex gap-1 bg-surface-input rounded-xl p-1 mb-6 max-w-md">
        <button
          onClick={() => setActiveTab('platform')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'platform' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-primary'
          }`}
        >
          <Shield size={16} /> Platform Settings
        </button>
        <button
          onClick={() => setActiveTab('roles')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'roles' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-primary'
          }`}
        >
          <Key size={16} /> Role Management
        </button>
      </div>

      {/* ===== Platform Settings Form ===== */}
      {activeTab === 'platform' && (
        <div className="animate-fade-in max-w-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Platform Fee */}
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Percent size={18} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-base font-heading font-bold text-text-primary">Platform Fee</h3>
                  <p className="text-xs text-text-muted">Percentage taken from each transaction</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">Fee Percentage (%)</label>
                <input
                  type="number"
                  {...register('platformFeePercent', { required: 'Required', min: { value: 0, message: 'Min 0' }, max: { value: 100, message: 'Max 100' } })}
                  className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
                {errors.platformFeePercent && <p className="text-xs text-error mt-1">{errors.platformFeePercent.message}</p>}
              </div>
            </div>

            {/* Minimum Payout */}
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Wallet size={18} className="text-success" />
                </div>
                <div>
                  <h3 className="text-base font-heading font-bold text-text-primary">Minimum Payout</h3>
                  <p className="text-xs text-text-muted">Minimum amount for instructor payout requests</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">Minimum Amount (IDR)</label>
                <input
                  type="number"
                  {...register('minimumPayout', { required: 'Required', min: { value: 10000, message: 'Min Rp 10.000' } })}
                  className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
                {errors.minimumPayout && <p className="text-xs text-error mt-1">{errors.minimumPayout.message}</p>}
              </div>
            </div>

            {/* API Keys */}
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Key size={18} className="text-purple-600" />
                </div>
                <div>
                  <h3 className="text-base font-heading font-bold text-text-primary">API Keys</h3>
                  <p className="text-xs text-text-muted">Payment gateway API credentials</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-text-primary mb-1.5 block">Stripe API Key</label>
                  <input
                    type="password"
                    {...register('apiKeyStripe', { required: 'Required' })}
                    className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-text-primary mb-1.5 block">Midtrans API Key</label>
                  <input
                    type="password"
                    {...register('apiKeyMidtrans', { required: 'Required' })}
                    className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dark text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-70 shadow-lg shadow-accent/20"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Settings'}
            </button>
          </form>
        </div>
      )}

      {/* ===== Role Management ===== */}
      {activeTab === 'roles' && (
        <div className="animate-fade-in">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-amber-700 font-medium flex items-center gap-2">
              <Shield size={16} />
              This section is restricted to Super Admin status only.
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              onClick={() => setAddRoleOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-dark text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-accent/20"
            >
              <UserPlus size={16} /> Add Admin
            </button>
          </div>

          <div className="space-y-3">
            {roles.map((role, i) => (
              <div
                key={role.id}
                className="bg-white rounded-2xl border border-border p-5 card-hover animate-fade-in"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center gap-4">
                  <img src={role.photoUrl} alt={role.name} className="w-11 h-11 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-text-primary">{role.name}</p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        role.role === 'super_admin' ? 'bg-accent/10 text-accent' : 'bg-purple-100 text-purple-700'
                      }`}>{role.role === 'super_admin' ? 'Super Admin' : 'Admin'}</span>
                    </div>
                    <p className="text-xs text-text-muted">{role.email}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {role.permissions.map(p => (
                        <span key={p} className="px-1.5 py-0.5 bg-surface-input rounded text-[10px] text-text-secondary font-medium capitalize">{p}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-text-muted mb-1">Last login: {role.lastLogin}</p>
                    {role.role !== 'super_admin' && (
                      <button
                        onClick={() => setDeleteRole(role)}
                        className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove admin"
                      >
                        <Trash2 size={14} className="text-error" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== Add Admin Modal ===== */}
      {addRoleOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setAddRoleOpen(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-heading font-bold text-text-primary">Add Admin Account</h3>
              <button onClick={() => setAddRoleOpen(false)} className="p-1 hover:bg-surface-input rounded-lg transition-colors">
                <X size={18} className="text-text-muted" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">Full Name <span className="text-error">*</span></label>
                <input
                  type="text"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder="e.g. Jane Smith"
                  className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">Email <span className="text-error">*</span></label>
                <input
                  type="email"
                  value={newRoleEmail}
                  onChange={(e) => setNewRoleEmail(e.target.value)}
                  placeholder="e.g. jane@katalearn.com"
                  className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">Permissions</label>
                <div className="flex flex-wrap gap-2">
                  {allPerms.map(perm => (
                    <button
                      key={perm}
                      type="button"
                      onClick={() => togglePerm(perm)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                        newRolePerms.includes(perm)
                          ? 'bg-primary text-white'
                          : 'bg-surface-input text-text-secondary hover:bg-border'
                      }`}
                    >
                      {perm}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setAddRoleOpen(false)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button
                onClick={handleAddRole}
                disabled={!newRoleName.trim() || !newRoleEmail.trim()}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Admin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Role Confirmation */}
      {deleteRole && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDeleteRole(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trash2 size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Remove Admin?</h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              Remove <strong>{deleteRole.name}</strong>'s admin access? They will lose all admin privileges.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteRole(null)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button onClick={() => handleDeleteRole(deleteRole)} className="flex-1 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors">Remove Admin</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformSettingsPage;
