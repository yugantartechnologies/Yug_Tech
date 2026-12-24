import React, { useEffect, useState, useCallback } from 'react';
import {
  Download,
  Search,
  Trash2,
  Eye,
  X,
  Save,
  RefreshCw,
  AlertCircle,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { apiFetch, buildWhatsAppLink, getStoredToken } from '../../lib/api';
import type { InquiryItem, ServiceItem } from '../../types';
import { StatusBadge, inputCls, labelCls, btnPrimary, btnSecondary, ConfirmModal } from './AdminWidgets';

const STATUSES: InquiryItem['status'][] = ['New', 'Contacted', 'In Progress', 'Converted', 'Closed'];

export const InquiriesTab: React.FC<{ onCountUpdate: (n: number) => void }> = ({ onCountUpdate }) => {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const [selected, setSelected] = useState<InquiryItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<InquiryItem | null>(null);
  const [feedback, setFeedback] = useState('');

  const [editStatus, setEditStatus] = useState<InquiryItem['status']>('New');
  const [editFollowUp, setEditFollowUp] = useState('');
  const [editAssigned, setEditAssigned] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const loadSummary = useCallback(async () => {
    try {
      const s = await apiFetch<{ newInquiries: number }>('/api/admin/inquiries/summary');
      onCountUpdate(s.newInquiries);
    } catch {
      // handled by main load error
    }
  }, [onCountUpdate]);

  const load = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true);
      else setLoading(true);
      setError('');

      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (typeFilter !== 'All') params.set('type', typeFilter);
      if (serviceFilter !== 'All') params.set('service', serviceFilter);
      if (fromDate) params.set('from', fromDate);
      if (toDate) params.set('to', toDate);

      try {
        const rows = await apiFetch<InquiryItem[]>(`/api/admin/inquiries?${params.toString()}`);
        setInquiries(rows);
        setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        loadSummary();
      } catch (err: any) {
        setError(err.message || 'Unable to load inquiries from server. Please check your session and retry.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [search, statusFilter, typeFilter, serviceFilter, fromDate, toDate, loadSummary]
  );

  useEffect(() => {
    apiFetch<ServiceItem[]>('/api/admin/services').then(setServices).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(() => load(false), 180);
    return () => clearTimeout(t);
  }, [load]);

  // Live auto-refresh every 15 seconds so new website inquiries appear automatically
  useEffect(() => {
    const id = window.setInterval(() => load(true), 15000);
    return () => window.clearInterval(id);
  }, [load]);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    statusFilter !== 'All' ||
    typeFilter !== 'All' ||
    serviceFilter !== 'All' ||
    Boolean(fromDate) ||
    Boolean(toDate);

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setTypeFilter('All');
    setServiceFilter('All');
    setFromDate('');
    setToDate('');
  };

  const openDetail = (inq: InquiryItem) => {
    setSelected(inq);
    setEditStatus(inq.status);
    setEditFollowUp(inq.follow_up_date || '');
    setEditAssigned(inq.assigned_to || '');
    setEditNotes(inq.internal_notes || '');
    setFeedback('');
    setSaveError('');
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    setSaveError('');
    setFeedback('');
    try {
      const updated = await apiFetch<InquiryItem>(`/api/admin/inquiries/${selected.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          status: editStatus,
          follow_up_date: editFollowUp,
          assigned_to: editAssigned,
          internal_notes: editNotes,
        }),
      });
      setSelected(updated);
      setFeedback('Changes saved successfully.');
      load(true);
    } catch (err: any) {
      setSaveError(err.message || 'Failed to save updates.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiFetch(`/api/admin/inquiries/${deleteTarget.id}`, { method: 'DELETE' });
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      load(true);
    } catch (err: any) {
      setError(err.message || 'Failed to delete inquiry.');
      setDeleteTarget(null);
    }
  };

  const handleExport = async () => {
    try {
      const token = getStoredToken();
      const res = await fetch('/api/admin/inquiries/export', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Export failed.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `yugantar-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err.message || 'Unable to export CSV.');
    }
  };

  const quickTabs = [
    { label: 'All Leads', active: typeFilter === 'All' && statusFilter === 'All', onClick: () => { setTypeFilter('All'); setStatusFilter('All'); } },
    { label: 'New Only', active: statusFilter === 'New', onClick: () => setStatusFilter(statusFilter === 'New' ? 'All' : 'New') },
    { label: 'Contact', active: typeFilter === 'contact', onClick: () => setTypeFilter(typeFilter === 'contact' ? 'All' : 'contact') },
    { label: 'Service', active: typeFilter === 'service', onClick: () => setTypeFilter(typeFilter === 'service' ? 'All' : 'service') },
    { label: 'Course', active: typeFilter === 'course', onClick: () => setTypeFilter(typeFilter === 'course' ? 'All' : 'course') },
    { label: 'Internship', active: typeFilter === 'internship', onClick: () => setTypeFilter(typeFilter === 'internship' ? 'All' : 'internship') },
  ];

  return (
    <div className="space-y-5">
      {/* Error Banner */}
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 bg-red-50 border border-red-200 text-red-800 text-sm">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button type="button" onClick={() => load(false)} className="px-3 py-1 bg-white border border-red-300 text-xs font-semibold hover:bg-red-100">
            Retry
          </button>
        </div>
      )}

      {/* Toolbar & Filters */}
      <div className="bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, service..."
              className={`${inputCls} pl-9`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {lastUpdated && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live · {lastUpdated}
              </span>
            )}
            <button type="button" onClick={() => load(true)} className={btnSecondary} disabled={refreshing}>
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button type="button" onClick={handleExport} className={btnPrimary}>
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {quickTabs.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={t.onClick}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border transition-colors ${
                t.active
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-navy-900 hover:text-navy-900'
              }`}
            >
              {t.label}
            </button>
          ))}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={inputCls}>
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className={inputCls}>
            <option value="All">All Types</option>
            <option value="contact">Contact Form</option>
            <option value="service">Service Inquiry</option>
            <option value="course">Course Inquiry</option>
            <option value="internship">Internship App</option>
          </select>
          <select value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)} className={inputCls}>
            <option value="All">All Services</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className={inputCls} title="From date" />
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className={inputCls} title="To date" />
        </div>
      </div>

      {/* Count bar */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong className="text-navy-900">{inquiries.length}</strong>{' '}
          {inquiries.length === 1 ? 'inquiry' : 'inquiries'}
          {hasActiveFilters ? ' (filtered)' : ''}
        </span>
        <span className="font-mono">Auto-syncs every 15s</span>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">Loading inquiries...</div>
        ) : inquiries.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-sm font-semibold text-navy-900">
              {hasActiveFilters ? 'No inquiries match your current filters.' : 'No inquiries received yet.'}
            </p>
            <p className="text-xs text-slate-500">
              {hasActiveFilters
                ? 'Try clearing your filters or date range to see all inquiries.'
                : 'Every Contact, Service, Course, and Internship submission on the website appears here automatically.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Lead</th>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Type / Subject</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Follow-Up</th>
                  <th className="px-5 py-3.5">Submitted</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inquiries.map((inq) => (
                  <tr key={inq.id} className={inq.status === 'New' ? 'bg-blue-50/40 hover:bg-blue-50/70' : 'hover:bg-slate-50'}>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-navy-900">{inq.name}</p>
                      {(inq.company || inq.college) && (
                        <p className="text-xs text-slate-500">{inq.company || inq.college}</p>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <p className="text-slate-800 font-medium">{inq.phone}</p>
                      <p className="text-slate-500">{inq.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <span className="inline-block px-2 py-0.5 bg-slate-100 font-mono uppercase text-[10px] text-slate-600 mb-1">
                        {inq.type}
                      </span>
                      <p className="text-slate-800 font-medium">
                        {inq.service_name || inq.course_name || inq.domain || 'General Inquiry'}
                      </p>
                    </td>
                    <td className="px-5 py-3.5"><StatusBadge status={inq.status} /></td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {inq.follow_up_date || '—'}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {inq.created_at.slice(0, 16).replace('T', ' ')}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openDetail(inq)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-navy-900 border border-slate-200 hover:border-navy-900 mr-2"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(inq)}
                        className="inline-flex items-center p-1.5 text-slate-400 hover:text-red-600 border border-slate-200 hover:border-red-200"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-navy-950/50 flex justify-end">
          <div className="bg-white w-full max-w-lg h-full overflow-y-auto p-6 sm:p-8 shadow-elevated flex flex-col">
            <div className="flex items-start justify-between pb-5 border-b border-slate-200">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Inquiry #{selected.id} · {selected.type}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-navy-900">{selected.name}</h3>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 text-slate-400 hover:text-navy-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-5 flex-1">
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${selected.phone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-navy-900 text-white hover:bg-accent rounded-sm"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Lead
                </a>
                <a
                  href={buildWhatsAppLink(selected.phone, `Hello ${selected.name}, thank you for contacting Yugantar Technologies regarding ${selected.service_name || selected.course_name || selected.domain || 'your inquiry'}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 rounded-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Reply
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-slate-50 border border-slate-200 p-4">
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-400">Phone</p>
                  <a href={`tel:${selected.phone}`} className="font-semibold text-navy-900 hover:text-accent">{selected.phone}</a>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-400">Email</p>
                  <a href={`mailto:${selected.email}`} className="font-semibold text-navy-900 hover:text-accent break-all">{selected.email}</a>
                </div>
                {selected.company && (
                  <div>
                    <p className="text-[11px] font-mono uppercase text-slate-400">Company</p>
                    <p className="text-slate-800">{selected.company}</p>
                  </div>
                )}
                {selected.college && (
                  <div>
                    <p className="text-[11px] font-mono uppercase text-slate-400">College</p>
                    <p className="text-slate-800">{selected.college}</p>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Subject / Source</p>
                  <p className="text-slate-800 font-medium">
                    {selected.service_name || selected.course_name || selected.domain || 'General Inquiry'}{' '}
                    {selected.source_page && <span className="text-slate-400 font-normal">({selected.source_page})</span>}
                  </p>
                </div>
              </div>

              {selected.message && (
                <div>
                  <label className={labelCls}>Message</label>
                  <p className="p-4 bg-white border border-slate-200 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                    {selected.message}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Status</label>
                  <select value={editStatus} onChange={(e) => setEditStatus(e.target.value as any)} className={inputCls}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Follow-Up Date</label>
                  <input type="date" value={editFollowUp} onChange={(e) => setEditFollowUp(e.target.value)} className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Assigned Team Member</label>
                <input
                  type="text"
                  value={editAssigned}
                  onChange={(e) => setEditAssigned(e.target.value)}
                  placeholder="Enter team member name"
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Internal Notes</label>
                <textarea
                  rows={4}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Call summary, proposal status, or next steps..."
                  className={inputCls}
                />
              </div>

              {saveError && <p className="text-xs font-semibold text-red-600">{saveError}</p>}
              {feedback && <p className="text-xs font-semibold text-emerald-700">{feedback}</p>}
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(selected)}
                className="text-xs font-semibold text-red-600 hover:underline"
              >
                Delete Inquiry
              </button>
              <button type="button" onClick={handleSave} disabled={saving} className={btnPrimary}>
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Updates'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Inquiry?"
        description={`Are you sure you want to permanently remove the inquiry from ${deleteTarget?.name}? This action cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};
