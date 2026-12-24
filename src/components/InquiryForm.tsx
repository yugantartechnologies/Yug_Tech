import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { apiFetch, trackConversion } from '../lib/api';
import { useSite } from '../context/SiteContext';

interface InquiryFormProps {
  type?: 'contact' | 'service' | 'course';
  serviceSlug?: string;
  serviceName?: string;
  courseSlug?: string;
  courseName?: string;
  sourcePage?: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  dark?: boolean;
  showServiceSelect?: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  type = 'contact',
  serviceSlug = '',
  serviceName = '',
  courseSlug = '',
  courseName = '',
  sourcePage = '',
  title,
  subtitle,
  submitLabel = 'Submit Inquiry',
  dark = false,
  showServiceSelect = false,
}) => {
  const { data } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [selectedService, setSelectedService] = useState(serviceSlug);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    const matchedService = data?.services?.find((s) => s.slug === selectedService);

    try {
      const payload = {
        type: selectedService && type === 'contact' ? 'service' : type,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim(),
        service_slug: matchedService?.slug || serviceSlug,
        service_name: matchedService?.title || serviceName,
        course_slug: courseSlug,
        course_name: courseName,
        message: message.trim(),
        source_page: sourcePage || window.location.pathname,
      };
      const res = await apiFetch<{ success: boolean; message: string }>('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setSuccessMsg(res.message);
      trackConversion(`${payload.type}_inquiry_submit`, {
        service: payload.service_name || undefined,
        course: payload.course_name || undefined,
      });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
      if (!serviceSlug) setSelectedService('');
    } catch (err: any) {
      setError(err.message || 'Unable to send your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = dark
    ? 'w-full px-4 py-3.5 rounded-xl bg-[#02162E] border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#F29619] transition-all'
    : 'w-full px-4 py-3.5 rounded-xl bg-white border border-[#032249]/20 text-[#032249] placeholder-[#7B92AE] text-sm focus:outline-none focus:border-[#0679CE] focus:ring-2 focus:ring-[#0679CE]/15 transition-all';

  const labelClass = dark
    ? 'block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-white/70 mb-2'
    : 'block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#032249]/75 mb-2';

  if (successMsg) {
    return (
      <div className={`p-8 rounded-2xl border ${dark ? 'bg-emerald-500/15 border-emerald-400/35 text-white' : 'bg-emerald-50 border-emerald-200 text-[#032249]'}`}>
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold">Inquiry Received</h3>
            <p className={`text-sm leading-relaxed ${dark ? 'text-white/80' : 'text-[#334B6B]'}`}>{successMsg}</p>
            <button type="button" onClick={() => setSuccessMsg('')} className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0679CE] underline underline-offset-4">
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight ${dark ? 'text-white' : 'text-[#032249]'}`}>{title}</h3>}
          {subtitle && <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-white/70' : 'text-[#4A6280]'}`}>{subtitle}</p>}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm bg-red-50 border border-red-200 text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Phone Number *</label>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 9054372690" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Email Address *</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>{type === 'course' ? 'College / Current Status' : 'Company / Organization'}</label>
          <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Optional" className={inputClass} />
        </div>
      </div>

      {showServiceSelect && data?.services && (
        <div>
          <label className={labelClass}>Service of Interest</label>
          <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className={inputClass}>
            <option value="">General Business Inquiry</option>
            {data.services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.title}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className={labelClass}>Message / Requirements</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={type === 'course' ? 'Tell us your preferred batch timing or questions about the syllabus.' : 'Briefly describe your project, goals, or requirements.'}
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 bg-[#032249] text-white text-sm font-semibold tracking-wide hover:bg-[#F29619] hover:text-[#02162E] transition-all disabled:opacity-60 shadow-md"
      >
        {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : <>{submitLabel} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" /></>}
      </button>
    </form>
  );
};
