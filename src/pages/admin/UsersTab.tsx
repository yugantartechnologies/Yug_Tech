import React, { useEffect, useState } from 'react';
import { Plus, Trash2, KeyRound, ShieldCheck } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import type { AdminUser } from '../../types';
import { inputCls, labelCls, btnPrimary } from './AdminWidgets';

export const UsersTab: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'editor' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = () => apiFetch<AdminUser[]>('/api/admin/users').then(setUsers);
  useEffect(() => { load(); }, []);

  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    try {
      await apiFetch('/api/admin/users', { method: 'POST', body: JSON.stringify(newUser) });
      setNewUser({ name: '', email: '', password: '', role: 'editor' });
      setMsg('Admin user added successfully.');
      load();
    } catch (error: any) {
      setErr(error.message);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    try {
      await apiFetch('/api/auth/change-password', { method: 'POST', body: JSON.stringify(pwForm) });
      setPwForm({ currentPassword: '', newPassword: '' });
      setMsg('Your password has been updated.');
    } catch (error: any) {
      setErr(error.message);
    }
  };

  return (
    <div className="space-y-6">
      {msg && <p className="px-4 py-3 text-sm bg-emerald-50 border border-emerald-200 text-emerald-800">{msg}</p>}
      {err && <p className="px-4 py-3 text-sm bg-red-50 border border-red-200 text-red-700">{err}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent" />
            <h3 className="font-display text-base font-bold text-navy-900">Authorized Admin Accounts</h3>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-navy-900">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs uppercase text-accent">{u.role}</td>
                  <td className="px-5 py-3.5 text-right">
                    {currentUser?.role === 'super_admin' && currentUser.id !== u.id ? (
                      <button
                        type="button"
                        onClick={async () => {
                          await apiFetch(`/api/admin/users/${u.id}`, { method: 'DELETE' });
                          load();
                        }}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="text-xs text-slate-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={changePassword} className="bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-accent" />
              <h3 className="font-display text-base font-bold text-navy-900">Change My Password</h3>
            </div>
            <div>
              <label className={labelCls}>Current Password</label>
              <input type="password" required value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>New Password (8+ chars)</label>
              <input type="password" minLength={8} required value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} className={inputCls} />
            </div>
            <button type="submit" className={btnPrimary}>Update Password</button>
          </form>

          {currentUser?.role === 'super_admin' && (
            <form onSubmit={addUser} className="bg-white border border-slate-200 p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-navy-900">Add Admin User</h3>
              <input required placeholder="Full Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} className={inputCls} />
              <input required type="email" placeholder="Email Address" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} className={inputCls} />
              <input required type="password" minLength={8} placeholder="Initial Password (8+ chars)" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} className={inputCls} />
              <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })} className={inputCls}>
                <option value="editor">Editor</option>
                <option value="super_admin">Super Admin</option>
              </select>
              <button type="submit" className={btnPrimary}><Plus className="w-4 h-4" /> Create User</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
