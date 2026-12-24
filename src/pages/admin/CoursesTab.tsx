import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X, Save, Eye, EyeOff } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useSite } from '../../context/SiteContext';
import type { CourseItem } from '../../types';
import { ImageUploader, StringListEditor, ConfirmModal, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

const emptyCourse = (): Partial<CourseItem> => ({
  title: '',
  slug: '',
  category: 'Full Stack',
  short_desc: '',
  introduction: '',
  what_you_learn: [],
  syllabus: [],
  skills: [],
  practical_learning: '',
  duration: '',
  mode: 'Online / Offline',
  fees: '',
  faqs: [],
  image_url: '/images/service-software.jpg',
  sort_order: 10,
  is_published: true,
  seo_title: '',
  seo_description: '',
});

export const CoursesTab: React.FC = () => {
  const { refresh } = useSite();
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [editing, setEditing] = useState<Partial<CourseItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CourseItem | null>(null);

  const load = () => apiFetch<CourseItem[]>('/api/admin/courses').then(setCourses);
  useEffect(() => { load(); }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError('');
    try {
      if (editing.id) {
        await apiFetch(`/api/admin/courses/${editing.id}`, { method: 'PUT', body: JSON.stringify(editing) });
      } else {
        await apiFetch('/api/admin/courses', { method: 'POST', body: JSON.stringify(editing) });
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

  const togglePublish = async (c: CourseItem) => {
    await apiFetch(`/api/admin/courses/${c.id}`, { method: 'PUT', body: JSON.stringify({ is_published: !c.is_published }) });
    await load();
    refresh();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await apiFetch(`/api/admin/courses/${deleteTarget.id}`, { method: 'DELETE' });
    setDeleteTarget(null);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Add, edit, or unpublish training courses. Leave fees or duration blank if not yet verified.
        </p>
        <button type="button" onClick={() => { setError(''); setEditing(emptyCourse()); }} className={btnPrimary + ' shrink-0'}>
          <Plus className="w-4 h-4" /> Add Course
        </button>
      </div>

      <div className="bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Course</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Duration</th>
              <th className="px-5 py-3.5">Fees</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-semibold text-navy-900">{c.title}</td>
                <td className="px-5 py-3.5 text-xs text-slate-600">{c.category}</td>
                <td className="px-5 py-3.5 text-xs text-slate-600">{c.duration || '—'}</td>
                <td className="px-5 py-3.5 text-xs text-slate-600">{c.fees || 'Not set'}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2 py-0.5 text-[11px] font-semibold ${c.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                    {c.is_published ? 'Published' : 'Hidden'}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                  <button type="button" onClick={() => togglePublish(c)} className="p-1.5 border border-slate-200 text-slate-600 hover:text-navy-900" title="Toggle publish">
                    {c.is_published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button type="button" onClick={() => { setError(''); setEditing(c); }} className="p-1.5 border border-slate-200 text-navy-900 hover:border-navy-900" title="Edit">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(c)} className="p-1.5 border border-slate-200 text-slate-400 hover:text-red-600" title="Delete">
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
          <form onSubmit={handleSave} className="bg-white border border-slate-200 w-full max-w-3xl my-8 p-6 sm:p-8 shadow-elevated space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="font-display text-xl font-bold text-navy-900">
                {editing.id ? `Edit Course: ${editing.title}` : 'Create New Course'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1.5 text-slate-400 hover:text-navy-900">
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && <p className="p-3 text-sm bg-red-50 border border-red-200 text-red-700">{error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Course Title *</label>
                <input required value={editing.title || ''} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Slug</label>
                <input value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Category</label>
                <input value={editing.category || ''} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Mode</label>
                <input value={editing.mode || ''} onChange={(e) => setEditing({ ...editing, mode: e.target.value })} placeholder="Online / Offline" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Duration (optional)</label>
                <input value={editing.duration || ''} onChange={(e) => setEditing({ ...editing, duration: e.target.value })} placeholder="e.g. 3 Months" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Fees (leave blank if unverified)</label>
                <input value={editing.fees || ''} onChange={(e) => setEditing({ ...editing, fees: e.target.value })} placeholder="Optional" className={inputCls} />
              </div>
            </div>

            <ImageUploader label="Course Banner Image" value={editing.image_url || ''} onChange={(url) => setEditing({ ...editing, image_url: url })} />

            <div>
              <label className={labelCls}>Short Summary</label>
              <textarea rows={2} value={editing.short_desc || ''} onChange={(e) => setEditing({ ...editing, short_desc: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Full Introduction</label>
              <textarea rows={3} value={editing.introduction || ''} onChange={(e) => setEditing({ ...editing, introduction: e.target.value })} className={inputCls} />
            </div>

            <StringListEditor label="What Students Will Learn" items={editing.what_you_learn || []} onChange={(what_you_learn) => setEditing({ ...editing, what_you_learn })} />
            <StringListEditor label="Course Syllabus Modules" items={editing.syllabus || []} onChange={(syllabus) => setEditing({ ...editing, syllabus })} />
            <StringListEditor label="Skills Covered" items={editing.skills || []} onChange={(skills) => setEditing({ ...editing, skills })} />

            <div>
              <label className={labelCls}>Practical Learning Notes</label>
              <textarea rows={2} value={editing.practical_learning || ''} onChange={(e) => setEditing({ ...editing, practical_learning: e.target.value })} className={inputCls} />
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-medium text-navy-900">
              <input type="checkbox" checked={Boolean(editing.is_published)} onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })} />
              Published on public website
            </label>

            <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>Cancel</button>
              <button type="submit" disabled={saving} className={btnPrimary}>
                <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Course'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Course?"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};
