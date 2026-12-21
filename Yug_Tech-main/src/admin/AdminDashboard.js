import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  BookOpen,
  Briefcase,
  CalendarCheck,
  Download,
  ExternalLink,
  Eye,
  Inbox,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  PhoneCall,
  RefreshCw,
  Search,
  Trash2,
  User,
  X,
} from 'lucide-react';
import AdminLayout from './AdminLayout';
import InquiryDetailModal from './InquiryDetailModal';
import {
  DEFAULT_STATUS_OPTIONS,
  formatAdminDate,
  getCategoryPillClass,
  getInquiryTopic,
  getStatusBadgeClass,
  getWhatsAppUrl,
  isInProgressStatus,
  isNewStatus,
  isResolvedStatus,
} from './adminTheme';
import { getCurrentAdmin, hasPermission } from './adminAuth';
import {
  INQUIRY_CATEGORIES,
  getSyncStatus,
  inquiryService,
  subscribeToInquiries,
  subscribeToSyncStatus,
} from '../services/inquiryService';

const resolveCategoryEntry = (item) => {
  switch (item?._type) {
    case 'Course':
      return INQUIRY_CATEGORIES.COURSE;
    case 'Contact':
      return INQUIRY_CATEGORIES.CONTACT;
    case 'Service':
      return INQUIRY_CATEGORIES.SERVICE;
    case 'Free Consult':
      return INQUIRY_CATEGORIES.FREE_CONSULT;
    case 'Team Consult':
      return INQUIRY_CATEGORIES.TEAM_CONSULT;
    case 'Internship':
    default:
      return INQUIRY_CATEGORIES.INTERNSHIP;
  }
};

export default function AdminDashboard() {
  const [adminState] = useState(() => getCurrentAdmin());
  const [allInquiries, setAllInquiries] = useState([]);
  const [counts, setCounts] = useState({
    total: 0,
    course: 0,
    contact: 0,
    service: 0,
    freeConsult: 0,
    teamConsult: 0,
    internship: 0,
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState(() => getSyncStatus());
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [activeTab, setActiveTab] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  }, []);

  const fetchAllData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const [courses, contacts, services, freeConsults, teamConsults, internships] =
        await Promise.all([
          inquiryService.fetchCategory(
            INQUIRY_CATEGORIES.COURSE.storageKey,
            INQUIRY_CATEGORIES.COURSE.endpoint,
            INQUIRY_CATEGORIES.COURSE.typeLabel,
            INQUIRY_CATEGORIES.COURSE.badgeColor,
            INQUIRY_CATEGORIES.COURSE.linkPath
          ),
          inquiryService.fetchCategory(
            INQUIRY_CATEGORIES.CONTACT.storageKey,
            INQUIRY_CATEGORIES.CONTACT.endpoint,
            INQUIRY_CATEGORIES.CONTACT.typeLabel,
            INQUIRY_CATEGORIES.CONTACT.badgeColor,
            INQUIRY_CATEGORIES.CONTACT.linkPath
          ),
          inquiryService.fetchCategory(
            INQUIRY_CATEGORIES.SERVICE.storageKey,
            INQUIRY_CATEGORIES.SERVICE.endpoint,
            INQUIRY_CATEGORIES.SERVICE.typeLabel,
            INQUIRY_CATEGORIES.SERVICE.badgeColor,
            INQUIRY_CATEGORIES.SERVICE.linkPath
          ),
          inquiryService.fetchCategory(
            INQUIRY_CATEGORIES.FREE_CONSULT.storageKey,
            INQUIRY_CATEGORIES.FREE_CONSULT.endpoint,
            INQUIRY_CATEGORIES.FREE_CONSULT.typeLabel,
            INQUIRY_CATEGORIES.FREE_CONSULT.badgeColor,
            INQUIRY_CATEGORIES.FREE_CONSULT.linkPath
          ),
          inquiryService.fetchCategory(
            INQUIRY_CATEGORIES.TEAM_CONSULT.storageKey,
            INQUIRY_CATEGORIES.TEAM_CONSULT.endpoint,
            INQUIRY_CATEGORIES.TEAM_CONSULT.typeLabel,
            INQUIRY_CATEGORIES.TEAM_CONSULT.badgeColor,
            INQUIRY_CATEGORIES.TEAM_CONSULT.linkPath
          ),
          inquiryService.fetchCategory(
            INQUIRY_CATEGORIES.INTERNSHIP.storageKey,
            INQUIRY_CATEGORIES.INTERNSHIP.endpoint,
            INQUIRY_CATEGORIES.INTERNSHIP.typeLabel,
            INQUIRY_CATEGORIES.INTERNSHIP.badgeColor,
            INQUIRY_CATEGORIES.INTERNSHIP.linkPath
          ),
        ]);

      const combined = [
        ...services,
        ...freeConsults,
        ...teamConsults,
        ...contacts,
        ...courses,
        ...internships,
      ].sort((a, b) => {
        const timeA = new Date(a.createdAt || a.submittedAt || 0).getTime();
        const timeB = new Date(b.createdAt || b.submittedAt || 0).getTime();
        return timeB - timeA;
      });

      setAllInquiries(combined);
      setCounts({
        total: combined.length,
        course: courses.length,
        contact: contacts.length,
        service: services.length,
        freeConsult: freeConsults.length,
        teamConsult: teamConsults.length,
        internship: internships.length,
      });
      setLastSyncedAt(new Date());
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
    const unsubscribe = subscribeToInquiries(() => fetchAllData());
    const unsubStatus = subscribeToSyncStatus((next) => setSyncStatus(next));
    const interval = setInterval(fetchAllData, 8000);
    return () => {
      unsubscribe();
      unsubStatus();
      clearInterval(interval);
    };
  }, [fetchAllData]);

  const handleStatusChange = async (item, newStatus) => {
    if (!hasPermission('canEditInquiries')) {
      alert('Your role does not have permission to edit statuses.');
      return;
    }

    const cat = resolveCategoryEntry(item);
    const id = item._id || item.id;
    await inquiryService.updateStatus(cat.storageKey, cat.endpoint, id, newStatus);

    setAllInquiries((prev) =>
      prev.map((row) =>
        (row._id || row.id) === id && row._type === item._type
          ? { ...row, status: newStatus }
          : row
      )
    );
    setSelectedItem((prev) =>
      prev && (prev._id || prev.id) === id && prev._type === item._type
        ? { ...prev, status: newStatus }
        : prev
    );
    showToast(`Status updated to ${newStatus}`);
  };

  const handleDeleteInquiry = async (item) => {
    if (!hasPermission('canDeleteInquiries')) {
      alert('Your role does not have permission to delete inquiries.');
      return;
    }

    if (
      !window.confirm(
        `Delete inquiry from ${item.name || 'this user'}? This cannot be undone.`
      )
    ) {
      return;
    }

    const cat = resolveCategoryEntry(item);
    const id = item._id || item.id;
    await inquiryService.deleteInquiry(cat.storageKey, cat.endpoint, id);

    setAllInquiries((prev) =>
      prev.filter((row) => !((row._id || row.id) === id && row._type === item._type))
    );
    setSelectedItem((prev) =>
      prev && (prev._id || prev.id) === id && prev._type === item._type ? null : prev
    );
    showToast('Inquiry deleted permanently');
    fetchAllData();
  };

  const filteredInquiries = useMemo(() => {
    return allInquiries.filter((item) => {
      const matchesTab = activeTab === 'All' || item._type === activeTab;
      if (!matchesTab) return false;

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
        topic.includes(term) ||
        (item.message && item.message.toLowerCase().includes(term))
      );
    });
  }, [allInquiries, activeTab, statusFilter, searchTerm]);

  const handleExportAll = () => {
    if (!hasPermission('canExportData')) {
      alert('Please sign in as Admin to export data.');
      return;
    }
    inquiryService.exportToCSV(filteredInquiries, 'yugantar_all_inquiries.csv');
  };

  const newLeadCount = allInquiries.filter((i) => isNewStatus(i.status)).length;
  const inProgressCount = allInquiries.filter((i) => isInProgressStatus(i.status)).length;
  const resolvedCount = allInquiries.filter((i) => isResolvedStatus(i.status)).length;

  const newCountByType = (typeLabel) =>
    allInquiries.filter((i) => i._type === typeLabel && isNewStatus(i.status)).length;

  const channelCards = [
    {
      label: 'Service Requests',
      typeLabel: 'Service',
      count: counts.service,
      icon: Briefcase,
      link: '/admin/service-inquiries',
    },
    {
      label: 'Free Consultations',
      typeLabel: 'Free Consult',
      count: counts.freeConsult,
      icon: CalendarCheck,
      link: '/admin/free-consultations',
    },
    {
      label: 'Team Callbacks',
      typeLabel: 'Team Consult',
      count: counts.teamConsult,
      icon: PhoneCall,
      link: '/admin/team-consultations',
    },
    {
      label: 'General Contact',
      typeLabel: 'Contact',
      count: counts.contact,
      icon: MessageSquare,
      link: '/admin/general-inquiries',
    },
    {
      label: 'Course Leads',
      typeLabel: 'Course',
      count: counts.course,
      icon: BookOpen,
      link: '/admin/course-inquiries',
    },
    {
      label: 'Internships',
      typeLabel: 'Internship',
      count: counts.internship,
      icon: Award,
      link: '/admin/internships',
    },
  ];

  const categoryTabs = [
    { key: 'All', label: 'All Channels', count: counts.total },
    { key: 'Service', label: 'Services', count: counts.service },
    { key: 'Free Consult', label: 'Free Consults', count: counts.freeConsult },
    { key: 'Team Consult', label: 'Callbacks', count: counts.teamConsult },
    { key: 'Contact', label: 'General', count: counts.contact },
    { key: 'Course', label: 'Courses', count: counts.course },
    { key: 'Internship', label: 'Internships', count: counts.internship },
  ];

  return (
    <AdminLayout
      title="Control Center"
      toastMsg={toastMsg}
      sidebarCounts={counts}
    >
      {/* Top Workspace Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Super Admin Control Center
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full border font-bold ${
                syncStatus.serverOnline === true
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : syncStatus.serverOnline === false
                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                    : 'bg-[#EAF2FB] text-[#03224B] border-[#03224B]/15'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>
                {syncStatus.serverOnline === true
                  ? 'Shared DB Live (All Gmail / Devices)'
                  : syncStatus.serverOnline === false
                    ? 'Local Browser Only'
                    : 'Checking Sync...'}
              </span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Signed in as{' '}
            <span className="font-semibold text-slate-800">
              {adminState?.user?.name || 'Super Admin'}
            </span>
            {lastSyncedAt && (
              <span className="text-slate-400">
                {' '}
                · Last synced at{' '}
                {lastSyncedAt.toLocaleTimeString('en-IN', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportAll}
            className="min-h-[42px] bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#03224B]" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={fetchAllData}
            disabled={isSyncing}
            className="min-h-[42px] bg-[#03224B] hover:bg-[#021B3D] text-white px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs cursor-pointer disabled:opacity-70"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>
      </div>

      {/* Executive KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Total Website Inquiries
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1.5">
            {counts.total}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Across 6 lead channels</p>
        </div>

        <div className="bg-white border border-[#03224B]/20 rounded-2xl p-4 sm:p-5 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#03224B]">
            New / Action Needed
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#03224B] mt-1.5">
            {newLeadCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Awaiting initial follow-up</p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
            In Progress
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1.5">
            {inProgressCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Contacted, reviewed or scheduled
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Completed / Resolved
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1.5">
            {resolvedCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Closed with outcome</p>
        </div>
      </div>

      {/* Lead Channel Quick Breakdown Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-7">
        {channelCards.map((card) => {
          const Icon = card.icon;
          const pendingNew = newCountByType(card.typeLabel);
          return (
            <Link
              key={card.label}
              to={card.link}
              className="group bg-white border border-slate-200/90 hover:border-[#03224B]/35 rounded-2xl p-3.5 transition shadow-2xs hover:shadow-sm flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#03224B] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#03224B] transition" />
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-1">
                  <span className="text-xl font-extrabold text-slate-900">
                    {card.count}
                  </span>
                  {pendingNew > 0 && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#EAF2FB] text-[#03224B]">
                      {pendingNew} new
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 block mt-0.5 truncate">
                  {card.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Unified Inquiries Table Section */}
      <section className="bg-white border border-slate-200/90 rounded-2xl shadow-2xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Unified Inquiries Stream
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Showing {filteredInquiries.length} of {allInquiries.length} total
                submissions
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="min-h-[40px] bg-slate-50 border border-slate-300 text-slate-700 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-[#03224B] cursor-pointer"
              >
                <option value="All">All Statuses</option>
                {DEFAULT_STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search name, phone, service..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full min-h-[40px] bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 pl-10 pr-9 py-2 rounded-xl text-xs outline-none focus:border-[#03224B] focus:bg-white focus:ring-2 focus:ring-[#EAF2FB] transition"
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
          </div>

          {/* Channel Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categoryTabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#03224B] text-white'
                      : 'bg-slate-100/80 text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredInquiries.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Inbox className="w-11 h-11 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-800">
              No Matching Inquiries Found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {allInquiries.length === 0
                ? 'New leads submitted via website forms will appear here automatically.'
                : 'Try adjusting your active channel, status filter, or search term.'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Channel
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Visitor / Client
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Contact Info
                    </th>
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Topic & Summary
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
                    const id = item._id || item.id || idx;
                    const topic = getInquiryTopic(item);
                    const waHref = getWhatsAppUrl(item.phone);
                    const currentStatus = item.status || 'New';

                    return (
                      <tr
                        key={`${item._type}_${id}`}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="px-5 py-4 align-top">
                          <span
                            className={`inline-block px-2.5 py-1 text-[11px] font-bold rounded-lg border ${getCategoryPillClass(
                              item._type
                            )}`}
                          >
                            {item._type}
                          </span>
                          <span className="text-[11px] text-slate-400 block mt-1">
                            {formatAdminDate(item.createdAt || item.submittedAt)}
                          </span>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{item.name || 'Visitor'}</span>
                          </div>
                          {item.businessName && item.businessName !== 'N/A' && (
                            <span className="text-xs text-slate-500 block ml-5 mt-0.5">
                              {item.businessName}
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-4 align-top">
                          <div className="space-y-1">
                            {item.phone && (
                              <div className="flex items-center gap-1.5">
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
                                    className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/15 font-bold hover:bg-[#D5E5F5]"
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
                                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 break-all"
                              >
                                <Mail className="w-3 h-3 shrink-0" />
                                <span>{item.email}</span>
                              </a>
                            )}
                          </div>
                        </td>

                        <td className="px-5 py-4 align-top max-w-xs">
                          <p className="text-xs font-bold text-slate-800 truncate">
                            {topic}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                            {item.message || item._detail || 'No message notes'}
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
                            {DEFAULT_STATUS_OPTIONS.map((st) => (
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
                              onClick={() => handleDeleteInquiry(item)}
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

            {/* Mobile & Tablet Cards */}
            <div className="lg:hidden divide-y divide-slate-100">
              {filteredInquiries.map((item, idx) => {
                const id = item._id || item.id || idx;
                const topic = getInquiryTopic(item);
                const waHref = getWhatsAppUrl(item.phone);
                const currentStatus = item.status || 'New';

                return (
                  <div key={`${item._type}_${id}`} className="p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2.5">
                      <div className="min-w-0">
                        <span
                          className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded border mb-1 ${getCategoryPillClass(
                            item._type
                          )}`}
                        >
                          {item._type}
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm truncate">
                          {item.name || 'Visitor'}
                        </h3>
                        <p className="text-xs font-semibold text-[#03224B] truncate">
                          {topic}
                        </p>
                      </div>

                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(item, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border outline-none cursor-pointer shrink-0 ${getStatusBadgeClass(
                          currentStatus
                        )}`}
                      >
                        {DEFAULT_STATUS_OPTIONS.map((st) => (
                          <option
                            key={st}
                            value={st}
                            className="bg-white text-slate-900"
                          >
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2">
                      {item.message || item._detail || 'No message notes'}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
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
                          className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#EAF2FB] text-[#03224B] font-bold"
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
                        {formatAdminDate(item.createdAt || item.submittedAt)}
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
                          onClick={() => handleDeleteInquiry(item)}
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
      </section>

      <InquiryDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onStatusChange={handleStatusChange}
        onDelete={handleDeleteInquiry}
      />
    </AdminLayout>
  );
}
