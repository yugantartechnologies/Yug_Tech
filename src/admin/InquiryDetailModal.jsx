import React, { useEffect } from 'react';
import {
  X,
  Phone,
  Mail,
  MessageCircle,
  Calendar,
  Building2,
  Clock,
  Briefcase,
  Trash2,
  Award,
  Tag,
} from 'lucide-react';
import {
  DEFAULT_STATUS_OPTIONS,
  formatAdminDateTime,
  getCategoryPillClass,
  getInquiryTopic,
  getStatusBadgeClass,
  getWhatsAppUrl,
} from './adminTheme';

export default function InquiryDetailModal({
  item,
  onClose,
  onStatusChange,
  onDelete,
  statusOptions = DEFAULT_STATUS_OPTIONS,
  canEdit = true,
  canDelete = true,
}) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const recordId = item._id || item.id;
  const currentStatus = item.status || 'New';
  const topic = getInquiryTopic(item);
  const waHref = getWhatsAppUrl(item.phone);
  const submittedAt = item.createdAt || item.submittedAt;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#024430] text-white flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              {item._type && (
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getCategoryPillClass(
                    item._type
                  )}`}
                >
                  {item._type}
                </span>
              )}
              <span className="text-[11px] text-[#E0F1F4]/80 font-mono">
                ID: {String(recordId || '').slice(0, 22)}
              </span>
            </div>
            <h2
              id="inquiry-modal-title"
              className="text-lg sm:text-xl font-bold text-white truncate"
            >
              {item.name || 'Website Visitor'}
            </h2>
            {item.businessName && item.businessName !== 'N/A' && (
              <p className="text-xs text-[#E0F1F4]/90 flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>{item.businessName}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry details"
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Quick Contact Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Phone / WhatsApp
              </span>
              {item.phone ? (
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${item.phone}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#024430] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{item.phone}</span>
                  </a>
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#E0F1F4] text-[#024430] border border-[#024430]/20 hover:bg-[#d2eaee] transition"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              ) : (
                <span className="text-xs text-slate-400">Not provided</span>
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Email Address
              </span>
              {item.email ? (
                <a
                  href={`mailto:${item.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-[#024430] hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                  <span>{item.email}</span>
                </a>
              ) : (
                <span className="text-xs text-slate-400">Not provided</span>
              )}
            </div>
          </div>

          {/* Metadata Attributes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white">
              <Briefcase className="w-4 h-4 text-[#024430] mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Requested Service / Topic
                </span>
                <span className="font-semibold text-slate-900 mt-0.5 block">
                  {topic}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white">
              <Clock className="w-4 h-4 text-[#024430] mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Submitted On
                </span>
                <span className="font-semibold text-slate-900 mt-0.5 block">
                  {formatAdminDateTime(submittedAt)}
                </span>
              </div>
            </div>

            {item.preferredDate && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white">
                <Calendar className="w-4 h-4 text-[#024430] mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Preferred Date
                  </span>
                  <span className="font-semibold text-slate-900 mt-0.5 block">
                    {item.preferredDate}
                  </span>
                </div>
              </div>
            )}

            {item.experience && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white">
                <Award className="w-4 h-4 text-[#024430] mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Experience Level
                  </span>
                  <span className="font-semibold text-slate-900 mt-0.5 block">
                    {item.experience}
                  </span>
                </div>
              </div>
            )}

            {(item.budget || item.source) && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white sm:col-span-2">
                <Tag className="w-4 h-4 text-[#024430] mt-0.5 shrink-0" />
                <div className="flex flex-wrap gap-x-6 gap-y-1">
                  {item.budget && (
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
                        Budget:
                      </span>
                      <span className="font-semibold text-slate-900">{item.budget}</span>
                    </div>
                  )}
                  {item.source && (
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
                        Source Page:
                      </span>
                      <span className="font-semibold text-slate-900">{item.source}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Full Message Content */}
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Full Inquiry Message & Requirements
            </span>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap break-words min-h-[84px]">
              {item.message || 'No additional message was provided by the visitor.'}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {onStatusChange ? (
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="modal-status-select"
                className="text-xs font-bold text-slate-600 uppercase tracking-wider"
              >
                Status:
              </label>
              <select
                id="modal-status-select"
                value={currentStatus}
                disabled={!canEdit}
                onChange={(e) => onStatusChange(item, e.target.value)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border outline-none cursor-pointer transition ${getStatusBadgeClass(
                  currentStatus
                )} ${!canEdit ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                {statusOptions.map((st) => (
                  <option key={st} value={st} className="bg-white text-slate-900">
                    {st}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div />
          )}

          <div className="flex items-center justify-end gap-2.5">
            {onDelete && canDelete && (
              <button
                type="button"
                onClick={() => onDelete(item)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Inquiry</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-5 py-2 rounded-xl bg-[#024430] hover:bg-[#013324] text-white text-xs font-bold transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
