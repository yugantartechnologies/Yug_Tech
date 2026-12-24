import React, { useEffect, useState } from 'react';
import {
  Inbox,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  BookOpen,
  GraduationCap,
  Activity,
  ArrowRight,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import type { InquiryItem } from '../../types';
import { StatusBadge } from './AdminWidgets';
import type { AdminTabKey } from './AdminLayout';

interface DashboardPayload {
  stats: {
    totalInquiries: number;
    newInquiries: number;
    contactedInquiries: number;
    inProgressInquiries: number;
    convertedInquiries: number;
    closedInquiries: number;
    courseInquiries: number;
    serviceInquiries: number;
    contactInquiries: number;
    internshipApplications: number;
    newInternshipApps: number;
    publishedServices: number;
    publishedCourses: number;
    publishedBlogs: number;
    publishedClients: number;
  };
  recentInquiries: InquiryItem[];
  recentActivity: Array<{
    id: number;
    user_name: string;
    action: string;
    entity_type: string;
    summary: string;
    created_at: string;
  }>;
}

export const DashboardTab: React.FC<{ onNavigate: (tab: AdminTabKey) => void; onCountUpdate: (n: number) => void }> = ({
  onNavigate,
  onCountUpdate,
}) => {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = React.useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError('');
    try {
      const res = await apiFetch<DashboardPayload>('/api/admin/dashboard');
      setData(res);
      onCountUpdate(res.stats.newInquiries);
    } catch (err: any) {
      setError(err.message || 'Unable to load dashboard metrics. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [onCountUpdate]);

  useEffect(() => {
    load(false);
    const id = window.setInterval(() => load(true), 15000);
    return () => window.clearInterval(id);
  }, [load]);

  if (loading && !data) {
    return <div className="py-12 text-center text-sm text-slate-500">Loading real-time dashboard metrics...</div>;
  }

  if (error && !data) {
    return (
      <div className="bg-red-50 border border-red-200 p-6 flex flex-wrap items-center justify-between gap-4 text-red-800 text-sm">
        <div className="flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
        <button type="button" onClick={() => load(false)} className="px-4 py-2 bg-white border border-red-300 font-semibold text-xs hover:bg-red-100">
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  const s = data.stats;
  const kpis = [
    { label: 'Total Inquiries', value: s.totalInquiries, Icon: Inbox, accent: 'text-navy-900', bg: 'bg-slate-100', target: 'inquiries' as AdminTabKey },
    { label: 'New Inquiries', value: s.newInquiries, Icon: Sparkles, accent: 'text-blue-700', bg: 'bg-blue-50', target: 'inquiries' as AdminTabKey },
    { label: 'Contacted', value: s.contactedInquiries, Icon: PhoneCall, accent: 'text-amber-700', bg: 'bg-amber-50', target: 'inquiries' as AdminTabKey },
    { label: 'Converted', value: s.convertedInquiries, Icon: CheckCircle2, accent: 'text-emerald-700', bg: 'bg-emerald-50', target: 'inquiries' as AdminTabKey },
    { label: 'Course Inquiries', value: s.courseInquiries, Icon: BookOpen, accent: 'text-indigo-700', bg: 'bg-indigo-50', target: 'inquiries' as AdminTabKey },
    { label: 'Internship Apps', value: s.internshipApplications, Icon: GraduationCap, accent: 'text-purple-700', bg: 'bg-purple-50', target: 'internships' as AdminTabKey },
  ];

  const maxStatus = Math.max(s.newInquiries, s.contactedInquiries, s.inProgressInquiries, s.convertedInquiries, s.closedInquiries, 1);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Live database sync (auto-refreshes every 15s)
        </span>
        <button type="button" onClick={() => load(true)} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 text-xs font-semibold text-navy-900 hover:border-navy-900 rounded-sm">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {/* Real KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map(({ label, value, Icon, accent, bg, target }) => (
          <button
            key={label}
            type="button"
            onClick={() => onNavigate(target)}
            className="bg-white border border-slate-200 hover:border-accent p-5 text-left transition-colors"
          >
            <div className={`w-9 h-9 ${bg} ${accent} flex items-center justify-center mb-4`}>
              <Icon className="w-4 h-4" />
            </div>
            <p className="font-display text-3xl font-bold text-navy-900">{value}</p>
            <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
          </button>
        ))}
      </div>

      {/* Status Breakdown + Published Content Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-base font-bold text-navy-900">Inquiry Pipeline (Database Live)</h2>
            <button onClick={() => onNavigate('inquiries')} className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1">
              Manage all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-4">
            {[
              { label: 'New', val: s.newInquiries, color: 'bg-blue-600' },
              { label: 'Contacted', val: s.contactedInquiries, color: 'bg-amber-500' },
              { label: 'In Progress', val: s.inProgressInquiries, color: 'bg-purple-600' },
              { label: 'Converted', val: s.convertedInquiries, color: 'bg-emerald-600' },
              { label: 'Closed', val: s.closedInquiries, color: 'bg-slate-400' },
            ].map((row) => (
              <div key={row.label} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-700">{row.label}</span>
                  <span className="font-mono text-navy-900">{row.val}</span>
                </div>
                <div className="h-2 bg-slate-100 w-full overflow-hidden">
                  <div
                    className={`h-full ${row.color} transition-all`}
                    style={{ width: `${Math.round((row.val / maxStatus) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 p-6">
          <h2 className="font-display text-base font-bold text-navy-900 mb-5">Published Website Modules</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Services', count: s.publishedServices, tab: 'services' as AdminTabKey },
              { label: 'Courses', count: s.publishedCourses, tab: 'courses' as AdminTabKey },
              { label: 'Clients', count: s.publishedClients, tab: 'clients' as AdminTabKey },
              { label: 'Blog Articles', count: s.publishedBlogs, tab: 'blogs' as AdminTabKey },
            ].map((m) => (
              <button
                key={m.label}
                type="button"
                onClick={() => onNavigate(m.tab)}
                className="p-4 border border-slate-200 bg-slate-50/60 hover:border-navy-900 text-left transition-colors"
              >
                <p className="font-display text-2xl font-bold text-navy-900">{m.count}</p>
                <p className="text-xs font-medium text-slate-600 mt-1">{m.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Inquiries + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-navy-900">Recent Inquiries</h2>
            <button onClick={() => onNavigate('inquiries')} className="text-xs font-semibold text-accent hover:underline">
              Open Inquiry Manager
            </button>
          </div>
          {data.recentInquiries.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No inquiries yet. Submissions from Contact, Service, Course, and Internship forms will appear here immediately.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Type</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.recentInquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-navy-900">{inq.name}</p>
                        <p className="text-xs text-slate-500">{inq.service_name || inq.course_name || inq.domain || inq.email}</p>
                      </td>
                      <td className="px-5 py-3 capitalize text-xs font-mono text-slate-600">{inq.type}</td>
                      <td className="px-5 py-3"><StatusBadge status={inq.status} /></td>
                      <td className="px-5 py-3 text-xs text-slate-500 whitespace-nowrap">{inq.created_at.slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent" />
            <h2 className="font-display text-base font-bold text-navy-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
            {data.recentActivity.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">No recent activity logged yet.</p>
            ) : (
              data.recentActivity.map((act) => (
                <div key={act.id} className="px-5 py-3.5 text-sm">
                  <p className="text-navy-900 leading-snug">{act.summary}</p>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">
                    {act.user_name} · {act.created_at.slice(0, 16).replace('T', ' ')}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
