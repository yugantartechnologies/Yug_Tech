// Shared utilities, status badge styles, and formatting helpers for the Admin Panel

export const DEFAULT_STATUS_OPTIONS = [
  'New',
  'In Review',
  'Contacted',
  'Scheduled',
  'Completed',
  'Resolved',
  'Closed',
];

export const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'New':
    case 'Pending':
      return 'bg-[#E0F1F4] text-[#024430] border-[#024430]/20';
    case 'In Review':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    case 'Contacted':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Scheduled':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Enrolled':
    case 'Completed':
    case 'Resolved':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Cancelled':
    case 'Closed':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200';
  }
};

export const getCategoryPillClass = (typeLabel) => {
  switch (typeLabel) {
    case 'Service':
      return 'bg-[#E0F1F4] text-[#024430] border-[#024430]/20';
    case 'Free Consult':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Team Consult':
      return 'bg-teal-50 text-teal-800 border-teal-200';
    case 'Course':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Internship':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Contact':
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
};

export const isNewStatus = (status) => {
  const s = status || 'New';
  return s === 'New' || s === 'Pending';
};

export const isInProgressStatus = (status) => {
  return status === 'In Review' || status === 'Contacted' || status === 'Scheduled';
};

export const isResolvedStatus = (status) => {
  return status === 'Resolved' || status === 'Completed' || status === 'Enrolled';
};

export const formatAdminDate = (dateVal) => {
  if (!dateVal) return 'Recent';
  const parsed = new Date(dateVal);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const formatAdminDateTime = (dateVal) => {
  if (!dateVal) return 'Recent';
  const parsed = new Date(dateVal);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return parsed.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getWhatsAppUrl = (phone) => {
  if (!phone) return null;
  const digits = String(phone).replace(/[^0-9]/g, '');
  if (!digits) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}`;
};

export const getInquiryTopic = (item) => {
  if (!item) return 'General Inquiry';
  return (
    item.service ||
    item.course ||
    item.courseName ||
    item.subject ||
    item.inquiryType ||
    item.topic ||
    item.internship ||
    'General Inquiry'
  );
};
