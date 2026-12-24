import React, { useEffect, useState } from 'react';
import { Download, Plus, Edit3, Trash2, X, Save, RefreshCw, AlertCircle } from 'lucide-react';
import { apiFetch, getStoredToken } from '../../lib/api';
import { useSite } from '../../context/SiteContext';
import type { InternshipApplicationItem, InternshipDomain } from '../../types';
import { StatusBadge, StringListEditor, ConfirmModal, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

const APP_STATUSES: InternshipApplicationItem['status'][] = ['New', 'Contacted', 'Shortlisted', 'In Progress', 'Accepted', 'Rejected', 'Closed'];

export const InternshipsTab: React.FC = () => {
  const { refresh } = useSite();
  const [view, setView] = useState<'applications' | 'domains'>('applications');
  const [apps, setApps] = useState<InternshipApplicationItem[]>([]);
  const [domains, setDomains] = useState<InternshipDomain[]>([]);
  const [editingApp, setEditingApp] = useState<InternshipApplicationItem | null>(null);
  const [editingDomain, setEditingDomain] = useState<Partial<InternshipDomain> | null>(null);
  const [deleteDomain, setDeleteDomain] = useState<InternshipDomain | null>(null);
  const [deleteApp, setDeleteApp] = useState<InternshipApplicationItem | null>(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadAll = async (silent = false) => {
    if (silent) setRefreshing(true);
    setError('');
    try {
      const [a, d] = await Promise.all([
        apiFetch<InternshipApplicationItem[]>('/api/admin/internship-applications'),
        apiFetch<InternshipDomain[]>('/api/admin/internship-domains'),
      ]);
      setApps(a);
      setDomains(d);
    } catch (err: any) {
      setError(err.message || 'Unable to load internship data. Please retry.');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAll(false);
    const id = window.setInterval(() => loadAll(true), 20000);
    return () => window.clearInterval(id);
  }, []);

  const exportCsv = async () => {
    const token = getStoredToken();
    const res = await fetch('/api/admin/internship-applications/export', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yugantar-internships-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveApp = async () => {
    if (!editingApp) return;
    await apiFetch(`/api/admin/internship-applications/${editingApp.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        status: editingApp.status,
        internal_notes: editingApp.internal_notes,
        assigned_to: editingApp.assigned_to,
      }),
    });
    setEditingApp(null);
    loadAll();
  };

  const saveDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDomain) return;
    if (editingDomain.id) {
      await apiFetch(`/api/admin/internship-domains/${editingDomain.id}`, { method: 'PUT', body: JSON.stringify(editingDomain) });
    } else {
      await apiFetch('/api/admin/internship-domains', { method: 'POST', body: JSON.stringify(editingDomain) });
    }
    setEditingDomain(null);
    await loadAll();
    refresh();
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-red-50 border border-red-200 text-red-800 text-sm">
          <span className="inline-flex items-center gap-2"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</span>
          <button type="button" onClick={() => loadAll(false)} className="px-3 py-1 bg-white border border-red-300 text-xs font-semibold hover:bg-red-100">Retry</button>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex border border-slate-300 bg-white">
          <button
            type="button"
            onClick={() => setView('applications')}
            className={`px-5 py-2.5 text-sm font-semibold ${view === 'applications' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'}`}
          >
            Applications ({apps.length})
          </button>
          <button
            type="button"
            onClick={() => setView('domains')}
            className={`px-5 py-2.5 text-sm font-semibold ${view === 'domains' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'}`}
          >
            Domains ({domains.length})
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button type="button" onClick={() => loadAll(true)} className={btnSecondary} disabled={refreshing}>
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
          </button>
          {view === 'applications' ? (
            <button type="button" onClick={exportCsv} className={btnPrimary}>
              <Download className="w-4 h-4" /> Export CSV
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEditingDomain({ title: '', summary: '', skills: [], duration: '3 Months', mode: 'Online / Offline', eligibility: '', is_published: true })}
              className={btnPrimary}
            >
              <Plus className="w-4 h-4" /> Add Domain
            </button>
          )}
        </div>
      </div>

      {view === 'applications' ? (
        <div className="bg-white border border-slate-200 overflow-x-auto">
          {apps.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">No internship applications yet.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Applicant</th>
                  <th className="px-5 py-3.5">College</th>
                  <th className="px-5 py-3.5">Domain</th>
                  <th className="px-5 py-3.5">Duration</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {apps.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-navy-900">{a.full_name}</p>
                      <p className="text-xs text-slate-500">{a.phone} · {a.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-700">{a.college}</td>
                    <td className="px-5 py-3.5 text-xs font-medium text-navy-900">{a.selected_domain}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">{a.preferred_duration}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={a.status} /></td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                      <button type="button" onClick={() => setEditingApp(a)} className="px-2.5 py-1.5 text-xs font-semibold border border-slate-200 hover:border-navy-900">
                        Review
                      </button>
                      <button type="button" onClick={() => setDeleteApp(a)} className="p-1.5 border border-slate-200 text-slate-400 hover:text-red-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {domains.map((d) => (
            <div key={d.id} className="bg-white border border-slate-200 p-6 flex flex-col">
              <div className="flex justify-between items-start gap-2">
                <h3 className="font-display font-bold text-lg text-navy-900">{d.title}</h3>
                <span className={`px-2 py-0.5 text-[10px] font-semibold ${d.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                  {d.is_published ? 'Published' : 'Hidden'}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 flex-1">{d.summary}</p>
              <p className="mt-3 text-xs text-slate-500"><strong>Duration:</strong> {d.duration} · <strong>Mode:</strong> {d.mode}</p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button type="button" onClick={() => setEditingDomain(d)} className="p-1.5 border border-slate-200 hover:border-navy-900 text-navy-900">
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => setDeleteDomain(d)} className="p-1.5 border border-slate-200 hover:border-red-300 text-slate-400 hover:text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review App Modal */}
      {editingApp && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg border border-slate-200 p-6 space-y-4">
            <div className="flex justify-between items-start pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-display text-lg font-bold text-navy-900">{editingApp.full_name}</h3>
                <p className="text-xs text-slate-500">{editingApp.college} · {editingApp.selected_domain}</p>
              </div>
              <button onClick={() => setEditingApp(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            {editingApp.message && (
              <p className="p-3 bg-slate-50 border border-slate-200 text-xs text-slate-700">{editingApp.message}</p>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Status</label>
                <select value={editingApp.status} onChange={(e) => setEditingApp({ ...editingApp, status: e.target.value as any })} className={inputCls}>
                  {APP_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Assigned Mentor</label>
                <input value={editingApp.assigned_to || ''} onChange={(e) => setEditingApp({ ...editingApp, assigned_to: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Internal Notes</label>
              <textarea rows={3} value={editingApp.internal_notes || ''} onChange={(e) => setEditingApp({ ...editingApp, internal_notes: e.target.value })} className={inputCls} />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setEditingApp(null)} className={btnSecondary}>Cancel</button>
              <button onClick={saveApp} className={btnPrimary}><Save className="w-4 h-4" /> Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Domain Editor Modal */}
      {editingDomain && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-start justify-center p-4 overflow-y-auto">
          <form onSubmit={saveDomain} className="bg-white w-full max-w-xl my-8 border border-slate-200 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-display text-lg font-bold text-navy-900">{editingDomain.id ? 'Edit Domain' : 'Add Internship Domain'}</h3>
              <button type="button" onClick={() => setEditingDomain(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div>
              <label className={labelCls}>Title *</label>
              <input required value={editingDomain.title || ''} onChange={(e) => setEditingDomain({ ...editingDomain, title: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Summary</label>
              <textarea rows={3} value={editingDomain.summary || ''} onChange={(e) => setEditingDomain({ ...editingDomain, summary: e.target.value })} className={inputCls} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Duration</label>
                <input value={editingDomain.duration || ''} onChange={(e) => setEditingDomain({ ...editingDomain, duration: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Mode</label>
                <input value={editingDomain.mode || ''} onChange={(e) => setEditingDomain({ ...editingDomain, mode: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Eligibility</label>
              <input value={editingDomain.eligibility || ''} onChange={(e) => setEditingDomain({ ...editingDomain, eligibility: e.target.value })} className={inputCls} />
            </div>
            <StringListEditor label="Skills" items={editingDomain.skills || []} onChange={(skills) => setEditingDomain({ ...editingDomain, skills })} />
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(editingDomain.is_published)} onChange={(e) => setEditingDomain({ ...editingDomain, is_published: e.target.checked })} />
              Published
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingDomain(null)} className={btnSecondary}>Cancel</button>
              <button type="submit" className={btnPrimary}><Save className="w-4 h-4" /> Save Domain</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteDomain)}
        title="Delete Domain?"
        description={`Remove "${deleteDomain?.title}"?`}
        onCancel={() => setDeleteDomain(null)}
        onConfirm={async () => {
          if (deleteDomain) await apiFetch(`/api/admin/internship-domains/${deleteDomain.id}`, { method: 'DELETE' });
          setDeleteDomain(null);
          await loadAll();
          refresh();
        }}
      />
      <ConfirmModal
        open={Boolean(deleteApp)}
        title="Delete Application?"
        description={`Delete application from ${deleteApp?.full_name}?`}
        onCancel={() => setDeleteApp(null)}
        onConfirm={async () => {
          if (deleteApp) await apiFetch(`/api/admin/internship-applications/${deleteApp.id}`, { method: 'DELETE' });
          setDeleteApp(null);
          loadAll();
        }}
      />
    </div>
  );
};
