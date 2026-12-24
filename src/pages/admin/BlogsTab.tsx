import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X, Save } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import type { BlogItem } from '../../types';
import { ImageUploader, ConfirmModal, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

export const BlogsTab: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [editing, setEditing] = useState<Partial<BlogItem> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BlogItem | null>(null);
  const [preview, setPreview] = useState(false);

  const load = () => apiFetch<BlogItem[]>('/api/admin/blogs').then(setBlogs);
  useEffect(() => { load(); }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing.id) {
      await apiFetch(`/api/admin/blogs/${editing.id}`, { method: 'PUT', body: JSON.stringify(editing) });
    } else {
      await apiFetch('/api/admin/blogs', { method: 'POST', body: JSON.stringify(editing) });
    }
    setEditing(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600">Create, edit, publish, and SEO-optimize blog articles.</p>
        <button
          type="button"
          onClick={() => {
            setPreview(false);
            setEditing({ title: '', slug: '', category: 'Digital Marketing', excerpt: '', content_html: '<h2>Section Heading</h2>\n<p>Write article content here...</p>', featured_image: '/images/service-seo.jpg', read_time: '5 min read', is_published: true });
          }}
          className={btnPrimary + ' shrink-0'}
        >
          <Plus className="w-4 h-4" /> New Article
        </button>
      </div>

      <div className="bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Title</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {blogs.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50">
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-navy-900">{b.title}</p>
                  <p className="text-xs font-mono text-slate-400">/blog/{b.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-600">{b.category}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2 py-0.5 text-[11px] font-semibold ${b.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                    {b.is_published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-500">{(b.published_at || '').slice(0, 10)}</td>
                <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                  <button type="button" onClick={() => { setPreview(false); setEditing(b); }} className="p-1.5 border border-slate-200 text-navy-900 hover:border-navy-900">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(b)} className="p-1.5 border border-slate-200 text-slate-400 hover:text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-start justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="bg-white w-full max-w-3xl my-8 border border-slate-200 p-6 sm:p-8 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-display text-xl font-bold text-navy-900">{editing.id ? 'Edit Article' : 'New Blog Article'}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Title *</label>
                <input required value={editing.title || ''} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>URL Slug</label>
                <input value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="auto-generated" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Category</label>
                <input value={editing.category || ''} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Read Time</label>
                <input value={editing.read_time || ''} onChange={(e) => setEditing({ ...editing, read_time: e.target.value })} className={inputCls} />
              </div>
            </div>
            <ImageUploader label="Featured Image" value={editing.featured_image || ''} onChange={(featured_image) => setEditing({ ...editing, featured_image })} />
            <div>
              <label className={labelCls}>Excerpt</label>
              <textarea rows={2} value={editing.excerpt || ''} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} className={inputCls} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={labelCls + ' mb-0'}>Article Content (HTML)</label>
                <button type="button" onClick={() => setPreview((p) => !p)} className="text-xs font-semibold text-accent hover:underline">
                  {preview ? 'Edit HTML' : 'Preview'}
                </button>
              </div>
              {preview ? (
                <div className="p-5 border border-slate-200 bg-slate-50 editorial-prose min-h-[200px]" dangerouslySetInnerHTML={{ __html: editing.content_html || '' }} />
              ) : (
                <textarea rows={9} value={editing.content_html || ''} onChange={(e) => setEditing({ ...editing, content_html: e.target.value })} className={`${inputCls} font-mono text-xs`} />
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              <div>
                <label className={labelCls}>SEO Title</label>
                <input value={editing.seo_title || ''} onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>SEO Description</label>
                <input value={editing.seo_description || ''} onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })} className={inputCls} />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(editing.is_published)} onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })} />
              Published on blog
            </label>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>Cancel</button>
              <button type="submit" className={btnPrimary}><Save className="w-4 h-4" /> Save Article</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Article?"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (deleteTarget) await apiFetch(`/api/admin/blogs/${deleteTarget.id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          load();
        }}
      />
    </div>
  );
};
