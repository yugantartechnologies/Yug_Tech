import React, { useEffect, useState } from 'react';
import { ExternalLink, Plus, Save, X, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useSite } from '../../context/SiteContext';
import type { SeoMetaItem } from '../../types';
import { ImageUploader, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

interface AuditResult {
  totalPages: number;
  issues: Array<{ path: string; level: 'error' | 'warn'; message: string }>;
}

export const SeoTab: React.FC = () => {
  const { refresh } = useSite();
  const [rows, setRows] = useState<SeoMetaItem[]>([]);
  const [audit, setAudit] = useState<AuditResult | null>(null);
  const [editing, setEditing] = useState<Partial<SeoMetaItem> | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const [r, a] = await Promise.all([
      apiFetch<SeoMetaItem[]>('/api/admin/seo'),
      apiFetch<AuditResult>('/api/admin/seo/audit'),
    ]);
    setRows(r);
    setAudit(a);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError('');
    setSaving(true);
    try {
      await apiFetch('/api/admin/seo', { method: 'POST', body: JSON.stringify(editing) });
      setEditing(null);
      await load();
      refresh();
    } catch (err: any) {
      setError(err.message || 'Unable to save SEO settings.');
    } finally {
      setSaving(false);
    }
  };

  const titleLen = (editing?.page_title || '').trim().length;
  const descLen = (editing?.meta_description || '').trim().length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-300 font-semibold text-navy-900 hover:border-navy-900">
            <ExternalLink className="w-3.5 h-3.5 text-accent" /> Live Sitemap XML
          </a>
          <a href="/robots.txt" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-300 font-semibold text-navy-900 hover:border-navy-900">
            <ExternalLink className="w-3.5 h-3.5 text-accent" /> Live Robots.txt
          </a>
          <button type="button" onClick={load} className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-300 font-semibold text-navy-900 hover:border-navy-900">
            <RefreshCw className="w-3.5 h-3.5" /> Re-Run Audit
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setError('');
            setEditing({
              route_path: '/',
              page_title: '',
              meta_description: '',
              canonical_url: '',
              og_title: '',
              og_description: '',
              og_image: '/images/hero-agency.jpg',
              image_alt: '',
              robots: 'index, follow',
              schema_type: 'WebPage',
            });
          }}
          className={btnPrimary}
        >
          <Plus className="w-4 h-4" /> Add / Override Route SEO
        </button>
      </div>

      {/* Live Automated SEO Audit Summary */}
      {audit && (
        <div className={`p-5 border ${audit.issues.length === 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {audit.issues.length === 0 ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-display font-bold text-sm text-navy-900">
                  {audit.issues.length === 0
                    ? `All ${audit.totalPages} indexable pages pass title, description & duplicate checks.`
                    : `${audit.issues.length} SEO recommendation${audit.issues.length === 1 ? '' : 's'} across ${audit.totalPages} pages`}
                </p>
                {audit.issues.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-slate-700">
                    {audit.issues.slice(0, 8).map((iss, idx) => (
                      <li key={idx}>
                        <span className="font-mono font-semibold text-navy-900">{iss.path}</span> — {iss.message}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Route</th>
              <th className="px-5 py-3.5">Meta Title &amp; Length</th>
              <th className="px-5 py-3.5">Robots</th>
              <th className="px-5 py-3.5 text-right">Edit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-mono text-xs text-accent font-semibold">{r.route_path}</td>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-navy-900">
                    {r.page_title}{' '}
                    <span className={`font-mono text-[10px] ml-1.5 ${r.page_title.length > 68 ? 'text-amber-700' : 'text-slate-400'}`}>
                      ({r.page_title.length}c)
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {r.meta_description}{' '}
                    <span className={`font-mono text-[10px] ml-1 ${r.meta_description.length > 165 || r.meta_description.length < 110 ? 'text-amber-700' : 'text-slate-400'}`}>
                      ({r.meta_description.length}c)
                    </span>
                  </p>
                </td>
                <td className="px-5 py-3.5 text-xs font-mono text-slate-600">{r.robots}</td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setEditing(r);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold border border-slate-200 hover:border-navy-900"
                  >
                    Edit Meta
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-start justify-center p-4 overflow-y-auto">
          <form onSubmit={save} className="bg-white w-full max-w-2xl my-8 border border-slate-200 p-6 sm:p-8 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-display text-lg font-bold text-navy-900">Edit Route SEO Metadata</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            {error && <p className="p-3 text-sm bg-red-50 border border-red-200 text-red-700">{error}</p>}

            <div>
              <label className={labelCls}>Route Path *</label>
              <input required value={editing.route_path || ''} onChange={(e) => setEditing({ ...editing, route_path: e.target.value })} placeholder="/about" className={inputCls} />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className={labelCls + ' mb-0'}>Page SEO Title *</label>
                <span className={`font-mono text-[11px] ${titleLen > 68 || (titleLen > 0 && titleLen < 30) ? 'text-amber-700 font-semibold' : 'text-emerald-700'}`}>
                  {titleLen} / 65 chars
                </span>
              </div>
              <input required value={editing.page_title || ''} onChange={(e) => setEditing({ ...editing, page_title: e.target.value })} className={inputCls} />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className={labelCls + ' mb-0'}>Meta Description *</label>
                <span className={`font-mono text-[11px] ${descLen > 165 || (descLen > 0 && descLen < 110) ? 'text-amber-700 font-semibold' : 'text-emerald-700'}`}>
                  {descLen} / 160 chars
                </span>
              </div>
              <textarea rows={3} required value={editing.meta_description || ''} onChange={(e) => setEditing({ ...editing, meta_description: e.target.value })} className={inputCls} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Canonical URL</label>
                <input value={editing.canonical_url || ''} onChange={(e) => setEditing({ ...editing, canonical_url: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Meta Robots Directive</label>
                <select value={editing.robots || 'index, follow'} onChange={(e) => setEditing({ ...editing, robots: e.target.value })} className={inputCls}>
                  <option value="index, follow">index, follow</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              <div>
                <label className={labelCls}>Open Graph Title (optional)</label>
                <input value={editing.og_title || ''} onChange={(e) => setEditing({ ...editing, og_title: e.target.value })} placeholder="Defaults to Page SEO Title" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Image Alt Text (optional)</label>
                <input value={editing.image_alt || ''} onChange={(e) => setEditing({ ...editing, image_alt: e.target.value })} placeholder="Descriptive image alt text" className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Open Graph Description (optional)</label>
              <textarea rows={2} value={editing.og_description || ''} onChange={(e) => setEditing({ ...editing, og_description: e.target.value })} placeholder="Defaults to Meta Description" className={inputCls} />
            </div>

            <ImageUploader label="Social Sharing (Open Graph) Image" value={editing.og_image || ''} onChange={(og_image) => setEditing({ ...editing, og_image })} />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>Cancel</button>
              <button type="submit" disabled={saving} className={btnPrimary}><Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save SEO'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
