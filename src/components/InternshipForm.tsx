import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { apiFetch, trackConversion } from '../lib/api';
import type { InternshipDomain } from '../types';

export const InternshipForm: React.FC<{ domains: InternshipDomain[]; defaultDomain?: string }> = ({
  domains,
  defaultDomain = '',
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [selectedDomain, setSelectedDomain] = useState(defaultDomain || domains[0]?.title || '');
  const [preferredDuration, setPreferredDuration] = useState('3 Months');
  const [customDuration, setCustomDuration] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!selectedDomain && domains[0]?.title) {
      setSelectedDomain(defaultDomain || domains[0].title);
    }
  }, [domains, defaultDomain, selectedDomain]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    const finalDuration =
      preferredDuration === 'Other' ? customDuration.trim() : preferredDuration.trim();

    if (preferredDuration === 'Other' && !finalDuration) {
      setError('Please specify your preferred duration.');
      setSubmitting(false);
      return;
    }

    try {
      const res = await apiFetch<{ success: boolean; message: string }>('/api/internship-applications', {
        method: 'POST',
        body: JSON.stringify({
          full_name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          college: college.trim(),
          selected_domain: selectedDomain || domains[0]?.title || 'Web Development',
          preferred_duration: finalDuration,
          message: message.trim(),
        }),
      });
      setSuccess(res.message);
      trackConversion('internship_application_submit', { domain: selectedDomain });
      setFullName('');
      setPhone('');
      setEmail('');
      setCollege('');
      setCustomDuration('');
      setPreferredDuration('3 Months');
      setMessage('');
    } catch (err: any) {
      setError(err.message || 'Unable to submit your application.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl bg-white border border-[#032249]/20 text-[#032249] placeholder-[#7B92AE] text-sm focus:outline-none focus:border-[#0679CE] focus:ring-2 focus:ring-[#0679CE]/15 transition-all';
  const labelClass = 'block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#032249]/75 mb-2';

  if (success) {
    return (
      <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#032249]">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold">Application Submitted</h3>
            <p className="text-sm text-[#334B6B] leading-relaxed">{success}</p>
            <button type="button" onClick={() => setSuccess('')} className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0679CE] underline underline-offset-4">
              Submit another application
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm bg-red-50 border border-red-200 text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Phone Number *</label>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 9876543210" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Email Address *</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>College / Institute *</label>
          <input type="text" required value={college} onChange={(e) => setCollege(e.target.value)} placeholder="Your college or university" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Selected Domain *</label>
          <select required value={selectedDomain} onChange={(e) => setSelectedDomain(e.target.value)} className={inputClass}>
            {domains.map((d) => <option key={d.id} value={d.title}>{d.title}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Preferred Duration</label>
          <select value={preferredDuration} onChange={(e) => setPreferredDuration(e.target.value)} className={inputClass}>
            <option value="15 Days">15 Days (Short Track)</option>
            <option value="25 Days">25 Days (Short Track)</option>
            <option value="1 Month">1 Month (Short Term — Subject to Availability)</option>
            <option value="45 Days">45 Days (Project Track)</option>
            <option value="3 Months">3 Months (Standard Track)</option>
            <option value="6 Months">6 Months (Extended Project Track)</option>
            <option value="Other">Other (Specify Duration)</option>
          </select>
        </div>
      </div>

      {preferredDuration === 'Other' && (
        <div>
          <label className={labelClass}>Specify Preferred Duration *</label>
          <input
            type="text"
            required
            value={customDuration}
            onChange={(e) => setCustomDuration(e.target.value)}
            placeholder="e.g. 2 Months, 10 Weeks, 4 Months..."
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label className={labelClass}>Message / Background</label>
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share your current semester, skills, or preferred start month." className={`${inputClass} resize-y`} />
      </div>

      <button type="submit" disabled={submitting} className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 bg-[#032249] text-white text-sm font-semibold hover:bg-[#F29619] hover:text-[#02162E] transition-all disabled:opacity-60 shadow-md">
        {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting Application...</> : <>Submit Application <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" /></>}
      </button>
    </form>
  );
};
