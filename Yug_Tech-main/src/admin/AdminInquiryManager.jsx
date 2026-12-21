import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Search,
  Trash2,
  Mail,
  Phone,
  User,
  RefreshCw,
  Download,
  MessageCircle,
  Eye,
  X,
  Building2,
  Calendar,
} from 'lucide-react';
import AdminLayout from './AdminLayout';
import InquiryDetailModal from './InquiryDetailModal';
import {
  DEFAULT_STATUS_OPTIONS,
  formatAdminDate,
  getInquiryTopic,
  getStatusBadgeClass,
  getWhatsAppUrl,
  isInProgressStatus,
  isNewStatus,
  isResolvedStatus,
} from './adminTheme';
import { hasPermission } from './adminAuth';
import { inquiryService, subscribeToInquiries } from '../services/inquiryService';

export default function AdminInquiryManager({
  categoryConfig,
  title,
  subtitle,
  icon: HeaderIcon,
  entityHeader = 'Client / Visitor',
  topicHeader = 'Topic / Service',
  detailsHeader = 'Message & Details',
  searchPlaceholder = 'Search by name, phone, email, topic...',
  emptyTitle = 'No Inquiries Found',
  emptySubtitle = 'Incoming submissions from the website will appear here automatically.',
  statusOptions = DEFAULT_STATUS_OPTIONS,
  csvFilename = 'yugantar_inquiries.csv',
  confirmDeleteMessage = 'Are you sure you want to permanently delete this inquiry record?',
}) {
  const [inquiries, setInquiries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isSyncing, setIsSyncing] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  }, []);

  const loadInquiries = useCallback(async () => {
    setIsSyncing(true);
    const list = await inquiryService.fetchCategory(
      categoryConfig.storageKey,
      categoryConfig.endpoint,
      categoryConfig.typeLabel,
      categoryConfig.badgeColor,
      categoryConfig.linkPath
    );
    setInquiries(list);
    setIsSyncing(false);
  }, [categoryConfig]);

  useEffect(() => {
    loadInquiries();
    const unsubscribe = subscribeToInquiries(() => loadInquiries());
    const interval = setInterval(loadInquiries, 8000);
    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, [loadInquiries]);

  const handleStatusChange = async (item, newStatus) => {
    if (!hasPermission('canEditInquiries')) {
      alert('Your role does not have permission to update inquiry status.');
      return;
    }

    const recordId = item._id || item.id;
    await inquiryService.updateStatus(
      categoryConfig.storageKey,
      categoryConfig.endpoint,
      recordId,
      newStatus
    );

    setInquiries((prev) =>
      prev.map((row) =>
        (row._id || row.id) === recordId ? { ...row, status: newStatus } : row
      )
    );
    setSelectedItem((prev) =>
      prev && (prev._id || prev.id) === recordId ? { ...prev, status: newStatus } : prev
    );
    showToast(`Status updated to ${newStatus}`);
  };

  const handleDelete = async (item) => {
    if (!hasPermission('canDeleteInquiries')) {
      alert('Your role does not have permission to delete inquiries.');
      return;
    }

    if (!window.confirm(confirmDeleteMessage)) return;

    const recordId = item._id || item.id;
    await inquiryService.deleteInquiry(
      categoryConfig.storageKey,
      categoryConfig.endpoint,
      recordId
    );

    setInquiries((prev) => prev.filter((row) => (row._id || row.id) !== recordId));
    setSelectedItem((prev) =>
      prev && (prev._id || prev.id) === recordId ? null : prev
    );
    showToast('Record deleted permanently');
  };

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((item) => {
      const currentStatus = item.status || 'New';
      if (statusFilter !== 'All' && currentStatus !== statusFilter) return false;

      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase().trim();
      const topic = getInquiryTopic(item).toLowerCase();
      return (
        (item.name && item.name.toLowerCase().includes(term)) ||
        (item.email && item.email.toLowerCase().includes(term)) ||
        (item.phone && item.phone.toLowerCase().includes(term)) ||
        (item.businessName && item.businessName.toLowerCase().includes(term)) ||
        (item.experience && item.experience.toLowerCase().includes(term)) ||
        topic.includes(term) ||
        (item.message && item.message.toLowerCase().includes(term))
      );
    });
  }, [inquiries, statusFilter, searchTerm]);

  const handleExport = () => {
    if (!hasPermission('canExportData')) {
      alert('Please sign in as Admin to export data.');
      return;
    }
    inquiryService.exportToCSV(filteredInquiries, csvFilename);
  };

  const totalCount = inquiries.length;
  const newCount = inquiries.filter((i) => isNewStatus(i.status)).length;
  const inProgressCount = inquiries.filter((i) => isInProgressStatus(i.status)).length;
  const resolvedCount = inquiries.filter((i) => isResolvedStatus(i.status)).length;

  return (
    <AdminLayout title={title} toastMsg={toastMsg}>
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-start sm:items-center gap-3.5">
          {HeaderIcon && (
            <div className="p-3 rounded-2xl bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/15 shrink-0">
              <HeaderIcon className="w-6 h-6" />
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {title}
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/20 font-mono font-bold">
                {totalCount}
              </span>
            </div>
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-500 mt-1">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[40px] bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#03224B]" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={loadInquiries}
            disabled={isSyncing}
            className="min-h-[40px] bg-[#03224B] hover:bg-[#021B3D] text-white px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs cursor-pointer disabled:opacity-70"
            title="Sync latest inquiries"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Category Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
        <div className="bg-white border border-slate-200/90 p-4 rounded-2xl shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Total Records
          </p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalCount}</p>
        </div>
        <div className="bg-white border border-slate-200/90 p-4 rounded-2xl shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#03224B]">
            New / Unread
          </p>
          <p className="text-2xl font-extrabold text-[#03224B] mt-1">{newCount}</p>
        </div>
        <div className="bg-white border border-slate-200/90 p-4 rounded-2xl shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
            In Progress
          </p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">
            {inProgressCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200/90 p-4 rounded-2xl shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Completed / Resolved
          </p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">
            {resolvedCount}
          </p>
        </div>
      </div>

      {/* Status Filter Tabs & Search */}
      <div className="flex flex-col lg:flex-row gap-3.5 justify-between items-stretch lg:items-center mb-6">
        <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200/90 shadow-2xs">
          {['All', ...statusOptions].map((status) => {
            const count =
              status === 'All'
                ? inquiries.length
                : inquiries.filter((i) => (i.status || 'New') === status).length;
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#03224B] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{status}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full min-h-[42px] bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 pl-10 pr-9 py-2 rounded-xl text-xs outline-none focus:border-[#03224B] focus:ring-2 focus:ring-[#EAF2FB] transition shadow-2xs"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Empty State vs Data Views */}
      {filteredInquiries.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center text-slate-500 shadow-2xs">
          {HeaderIcon && (
            <HeaderIcon className="w-11 h-11 text-slate-300 mx-auto mb-3" />
          )}
          <p className="text-base font-bold text-slate-800">{emptyTitle}</p>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
            {searchTerm || statusFilter !== 'All'
              ? 'No matching inquiries for your active search or status filter.'
              : emptySubtitle}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50/90">
                  <tr>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {entityHeader}
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Contact Details
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {topicHeader}
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {detailsHeader}
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-5 py-3.5 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {filteredInquiries.map((item, idx) => {
                    const recordId = item._id || item.id || idx;
                    const topic = getInquiryTopic(item);
                    const waHref = getWhatsAppUrl(item.phone);
                    const dateStr = item.createdAt || item.submittedAt;
                    const currentStatus = item.status || 'New';

                    return (
                      <tr
                        key={recordId}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="px-5 py-4 align-top">
                          <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>{item.name || 'Visitor'}</span>
                          </div>
                          {item.businessName && item.businessName !== 'N/A' && (
                            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 ml-6">
                              <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>{item.businessName}</span>
                            </div>
                          )}
                          <span className="text-[11px] text-slate-400 block ml-6 mt-0.5">
                            {formatAdminDate(dateStr)}
                          </span>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <div className="space-y-1.5">
                            {item.phone && (
                              <div className="flex flex-wrap items-center gap-1.5">
                                <a
                                  href={`tel:${item.phone}`}
                                  className="inline-flex items-center gap-1 text-xs font-bold text-[#03224B] hover:underline"
                                >
                                  <Phone className="w-3 h-3" />
                                  <span>{item.phone}</span>
                                </a>
                                {waHref && (
                                  <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/15 font-bold hover:bg-[#D5E5F5] transition"
                                    title="Open in WhatsApp"
                                  >
                                    <MessageCircle className="w-2.5 h-2.5" />
                                    <span>WA</span>
                                  </a>
                                )}
                              </div>
                            )}
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 break-all"
                              >
                                <Mail className="w-3 h-3 shrink-0" />
                                <span>{item.email}</span>
                              </a>
                            )}
                          </div>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/15">
                            {topic}
                          </span>
                          {item.preferredDate && (
                            <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1.5">
                              <Calendar className="w-3 h-3 text-slate-400" />
                              <span>Pref: {item.preferredDate}</span>
                            </div>
                          )}
                          {item.experience && (
                            <div className="text-[11px] text-slate-500 mt-1">
                              Exp: <span className="font-semibold">{item.experience}</span>
                            </div>
                          )}
                        </td>

                        <td className="px-5 py-4 align-top max-w-xs">
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {item.message || 'No additional notes provided.'}
                          </p>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <select
                            value={currentStatus}
                            onChange={(e) => handleStatusChange(item, e.target.value)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border outline-none cursor-pointer transition ${getStatusBadgeClass(
                              currentStatus
                            )}`}
                          >
                            {statusOptions.map((st) => (
                              <option
                                key={st}
                                value={st}
                                className="bg-white text-slate-900"
                              >
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-5 py-4 align-top text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#EAF2FB] text-slate-700 hover:text-[#03224B] border border-slate-200 transition cursor-pointer"
                              title="View Full Inquiry"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(item)}
                              className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition cursor-pointer"
                              title="Delete Inquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile & Tablet Card Stack View */}
          <div className="lg:hidden space-y-3.5">
            {filteredInquiries.map((item, idx) => {
              const recordId = item._id || item.id || idx;
              const topic = getInquiryTopic(item);
              const waHref = getWhatsAppUrl(item.phone);
              const dateStr = item.createdAt || item.submittedAt;
              const currentStatus = item.status || 'New';

              return (
                <div
                  key={recordId}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs space-y-3"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-sm truncate">
                        {item.name || 'Visitor'}
                      </h3>
                      {item.businessName && item.businessName !== 'N/A' && (
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {item.businessName}
                        </p>
                      )}
                      <span className="inline-block mt-1.5 px-2 py-0.5 text-[11px] font-semibold rounded-md bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/15">
                        {topic}
                      </span>
                    </div>

                    <select
                      value={currentStatus}
                      onChange={(e) => handleStatusChange(item, e.target.value)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border outline-none cursor-pointer shrink-0 ${getStatusBadgeClass(
                        currentStatus
                      )}`}
                    >
                      {statusOptions.map((st) => (
                        <option key={st} value={st} className="bg-white text-slate-900">
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.message || 'No additional notes provided.'}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
                    {item.phone && (
                      <a
                        href={`tel:${item.phone}`}
                        className="inline-flex items-center gap-1 font-bold text-[#03224B]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{item.phone}</span>
                      </a>
                    )}
                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-[#EAF2FB] text-[#03224B] font-bold"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    {item.email && (
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1 text-slate-500 truncate max-w-full"
                      >
                        <Mail className="w-3 h-3 shrink-0" />
                        <span className="truncate">{item.email}</span>
                      </a>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-[11px] text-slate-400">
                      {formatAdminDate(dateStr)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#EAF2FB] text-[#03224B] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <InquiryDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
        statusOptions={statusOptions}
      />
    </AdminLayout>
  );
}
