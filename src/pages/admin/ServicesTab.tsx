import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X, Save, Eye, EyeOff } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useSite } from '../../context/SiteContext';
import type { ServiceItem } from '../../types';
import { ImageUploader, StringListEditor, ConfirmModal, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

const emptyService = (): Partial<ServiceItem> => ({
  title: '',
  slug: '',
  category: 'Digital Marketing',
  icon_key: 'Layers',
  image_url: '/images/service-software.jpg',
  short_desc: '',
  hero_subtitle: '',
  introduction: '',
  offers: [],
  features: [],
  benefits: [],
  process: [],
  faqs: [],
  sort_order: 10,
  is_featured: true,
  is_published: true,
  seo_title: '',
  seo_description: '',
});

export const ServicesTab: React.FC = () => {
  const { refresh } = useSite();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [editing, setEditing] = useState<Partial<ServiceItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ServiceItem | null>(null);

  const load = () => apiFetch<ServiceItem[]>('/api/admin/services').then(setServices);
  useEffect(() => { load(); }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError('');
    try {
      if (editing.id) {
        await apiFetch(`/api/admin/services/${editing.id}`, { method: 'PUT', body: JSON.stringify(editing) });
      } else {
        await apiFetch('/api/admin/services', { method: 'POST', body: JSON.stringify(editing) });
      }
      setEditing(null);
      await load();
      refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (s: ServiceItem) => {
    await apiFetch(`/api/admin/services/${s.id}`, {
      method: 'PUT',
      body: JSON.stringify({ is_published: !s.is_published }),
    });
    await load();
    refresh();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await apiFetch(`/api/admin/services/${deleteTarget.id}`, { method: 'DELETE' });
    setDeleteTarget(null);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Manage all service categories, images, features, SEO metadata, and publish states. Changes reflect immediately on the live website.
        </p>
        <button type="button" onClick={() => { setError(''); setEditing(emptyService()); }} className={btnPrimary + ' shrink-0'}>
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => (
          <div key={s.id} className="bg-white border border-slate-200 flex flex-col">
            {s.image_url && (
              <div className="h-32 overflow-hidden bg-navy-900">
                <img src={s.image_url} alt={s.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">{s.category}</span>
                <span className={`px-2 py-0.5 text-[10px] font-semibold ${s.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                  {s.is_published ? 'Published' : 'Hidden'}
                </span>
              </div>
              <h3 className="font-display font-bold text-navy-900 text-base">{s.title}</h3>
              <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 flex-1">{s.short_desc}</p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button type="button" onClick={() => togglePublish(s)} className="text-xs font-medium text-slate-600 hover:text-navy-900 inline-flex items-center gap-1">
                  {s.is_published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {s.is_published ? 'Unpublish' : 'Publish'}
                </button>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => { setError(''); setEditing(s); }} className="p-1.5 border border-slate-200 hover:border-navy-900 text-navy-900" title="Edit">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(s)} className="p-1.5 border border-slate-200 hover:border-red-300 text-slate-400 hover:text-red-600" title="Delete">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Create Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-start justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="bg-white border border-slate-200 w-full max-w-3xl my-8 p-6 sm:p-8 shadow-elevated space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="font-display text-xl font-bold text-navy-900">
                {editing.id ? `Edit Service: ${editing.title}` : 'Create New Service'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1.5 text-slate-400 hover:text-navy-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && <p className="p-3 text-sm bg-red-50 border border-red-200 text-red-700">{error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Service Title *</label>
                <input required value={editing.title || ''} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>URL Slug</label>
                <input value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="auto-generated-from-title" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Category</label>
                <select value={editing.category || 'Digital Marketing'} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputCls}>
                  <option>Digital Marketing</option>
                  <option>Creative Production</option>
                  <option>Engineering</option>
                  <option>Enterprise Software</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Sort Order</label>
                <input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} className={inputCls} />
              </div>
            </div>

            <ImageUploader label="Service Image" value={editing.image_url || ''} onChange={(url) => setEditing({ ...editing, image_url: url })} />

            <div>
              <label className={labelCls}>Short Description (Card & Meta Summary)</label>
              <textarea rows={2} value={editing.short_desc || ''} onChange={(e) => setEditing({ ...editing, short_desc: e.target.value })} className={inputCls} />
            </div>

            <div>
              <label className={labelCls}>Hero Subtitle</label>
              <input value={editing.hero_subtitle || ''} onChange={(e) => setEditing({ ...editing, hero_subtitle: e.target.value })} className={inputCls} />
            </div>

            <div>
              <label className={labelCls}>Full Introduction</label>
              <textarea rows={4} value={editing.introduction || ''} onChange={(e) => setEditing({ ...editing, introduction: e.target.value })} className={inputCls} />
            </div>

            <StringListEditor label="What We Offer" items={editing.offers || []} onChange={(offers) => setEditing({ ...editing, offers })} />
            <StringListEditor label="Key Features" items={editing.features || []} onChange={(features) => setEditing({ ...editing, features })} />
            <StringListEditor label="Business Benefits" items={editing.benefits || []} onChange={(benefits) => setEditing({ ...editing, benefits })} />

            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>SEO Title</label>
                <input value={editing.seo_title || ''} onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>SEO Description</label>
                <input value={editing.seo_description || ''} onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })} className={inputCls} />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-medium text-navy-900">
              <input type="checkbox" checked={Boolean(editing.is_published)} onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })} />
              Published on public website
            </label>

            <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>Cancel</button>
              <button type="submit" disabled={saving} className={btnPrimary}>
                <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Service?"
        description={`Delete "${deleteTarget?.title}" permanently from the website?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};
