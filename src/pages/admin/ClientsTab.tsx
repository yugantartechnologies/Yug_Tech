import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X, Save, Building2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useSite } from '../../context/SiteContext';
import type { ClientItem } from '../../types';
import { ImageUploader, ConfirmModal, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

export const ClientsTab: React.FC = () => {
  const { refresh } = useSite();
  const [clients, setClients] = useState<ClientItem[]>([]);
  const [editing, setEditing] = useState<Partial<ClientItem> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ClientItem | null>(null);

  const load = () => apiFetch<ClientItem[]>('/api/admin/clients').then(setClients);
  useEffect(() => { load(); }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing.id) {
      await apiFetch(`/api/admin/clients/${editing.id}`, { method: 'PUT', body: JSON.stringify(editing) });
    } else {
      await apiFetch('/api/admin/clients', { method: 'POST', body: JSON.stringify(editing) });
    }
    setEditing(null);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Upload original client logos (such as the client-supplied Bright Start Foundation Center logo) and manage published clients.
        </p>
        <button
          type="button"
          onClick={() => setEditing({ name: '', subtitle: '', category: 'Preschool & Education', branches_count: null, description: '', logo_url: '', website_url: '', sort_order: 10, is_published: true })}
          className={btnPrimary + ' shrink-0'}
        >
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {clients.map((c) => (
          <div key={c.id} className="bg-white border border-slate-200 p-6 flex flex-col">
            <div className="h-16 mb-4 flex items-center justify-between">
              {c.logo_url ? (
                <img src={c.logo_url} alt={c.name} className="max-h-14 max-w-[180px] object-contain" />
              ) : (
                <span className="inline-flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 px-3 py-2">
                  <Building2 className="w-4 h-4" /> No logo uploaded
                </span>
              )}
              <span className={`px-2 py-0.5 text-[10px] font-semibold ${c.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                {c.is_published ? 'Published' : 'Hidden'}
              </span>
            </div>
            <h3 className="font-display font-bold text-lg text-navy-900">{c.name}</h3>
            {c.subtitle && <p className="text-xs font-medium text-accent mt-0.5">{c.subtitle}</p>}
            <p className="mt-2 text-xs text-slate-500">
              {c.category} {c.branches_count ? `· ${c.branches_count} Branch${c.branches_count === 1 ? '' : 'es'}` : ''}
            </p>
            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(c)} className="px-3 py-1.5 text-xs font-semibold border border-slate-200 hover:border-navy-900 inline-flex items-center gap-1">
                <Edit3 className="w-3.5 h-3.5" /> Edit / Logo
              </button>
              <button type="button" onClick={() => setDeleteTarget(c)} className="p-1.5 border border-slate-200 text-slate-400 hover:text-red-600">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white w-full max-w-lg border border-slate-200 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-display text-lg font-bold text-navy-900">{editing.id ? 'Edit Client' : 'Add Client'}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div>
              <label className={labelCls}>Client Name *</label>
              <input required value={editing.name || ''} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Subtitle (Optional)</label>
              <input value={editing.subtitle || ''} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} placeholder="e.g. An Udhgamverse Preschool" className={inputCls} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Category</label>
                <input value={editing.category || ''} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Branches Count (Optional)</label>
                <input type="number" min={0} value={editing.branches_count ?? ''} onChange={(e) => setEditing({ ...editing, branches_count: e.target.value === '' ? null : Number(e.target.value) })} className={inputCls} />
              </div>
            </div>
            <ImageUploader label="Original Client Logo" value={editing.logo_url || ''} onChange={(logo_url) => setEditing({ ...editing, logo_url })} />
            <div>
              <label className={labelCls}>Description (Internal / Optional)</label>
              <textarea rows={2} value={editing.description || ''} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className={inputCls} />
            </div>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(editing.is_published)} onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })} />
              Published on website
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>Cancel</button>
              <button type="submit" className={btnPrimary}><Save className="w-4 h-4" /> Save Client</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Client?"
        description={`Remove "${deleteTarget?.name}" permanently?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (deleteTarget) await apiFetch(`/api/admin/clients/${deleteTarget.id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          await load();
          refresh();
        }}
      />
    </div>
  );
};
