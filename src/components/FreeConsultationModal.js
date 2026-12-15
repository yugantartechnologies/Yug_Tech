import React, { useEffect, useRef, useState } from "react";
import { X, Calendar, CheckCircle, Send, Loader2, ShieldCheck } from "lucide-react";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import useModalA11y from "../hooks/useModalA11y";
import { digitsOnly, validateInquiryFields } from "../utils/formValidation";
import { TextField, SelectField, TextAreaField } from "./ConsultationFormFields";
import { trackLeadSubmission } from "../utils/tracking";

const DEFAULT_SERVICE = "General Consultation";

const SERVICE_OPTIONS = [
  "Website & Web App Development",
  "SEO & Search Engine Ranking",
  "Social Media & Performance Marketing",
  "Google Business Profile Optimization",
  "Custom CRM & Software Development",
  "IT Internship & Skill Training",
  "General Tech Consultation",
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  businessName: "",
  preferredDate: "",
  message: "",
};

const todayISO = () => new Date().toISOString().split("T")[0];

export default function FreeConsultationModal({
  isOpen,
  onClose,
  defaultService = DEFAULT_SERVICE,
}) {
  const initialService = defaultService || DEFAULT_SERVICE;

  const [formData, setFormData] = useState({ ...EMPTY_FORM, service: initialService });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const firstFieldRef = useRef(null);

  const handleClose = () => {
    if (isSubmitting) return;
    setSuccess(false);
    setErrors({});
    setSubmitError("");
    setFormData({ ...EMPTY_FORM, service: initialService });
    onClose();
  };

  useModalA11y(isOpen, handleClose, { initialFocusRef: firstFieldRef });

  // Sync the default service into the form whenever the modal opens.
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({ ...prev, service: initialService }));
      setSuccess(false);
      setErrors({});
      setSubmitError("");
    }
  }, [isOpen, initialService]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "phone") value = digitsOnly(value, 10);
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateInquiryFields(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setIsSubmitting(true);
    setSubmitError("");

    const newConsultation = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      businessName: formData.businessName.trim() || "N/A",
      service: formData.service || DEFAULT_SERVICE,
      preferredDate: formData.preferredDate || todayISO(),
      message: formData.message.trim() || "Free consultation request",
      status: "New",
    };

    try {
      await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.FREE_CONSULT.storageKey,
        INQUIRY_CATEGORIES.FREE_CONSULT.endpoint,
        newConsultation
      );
      trackLeadSubmission({
        eventName: "lead_form_submission",
        formName: "Free Consultation Modal",
        serviceName: newConsultation.service,
      });
      setSuccess(true);
    } catch (err) {
      setSubmitError("We couldn't book your consultation right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Keep a service passed in via props selectable even if it isn't in the default list.
  const serviceOptions = SERVICE_OPTIONS.includes(formData.service)
    ? SERVICE_OPTIONS
    : [formData.service, ...SERVICE_OPTIONS];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 animate-fade-in overflow-y-auto"
      onClick={handleClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="free-consultation-modal-title"
        className="relative w-full max-w-lg max-h-[92vh] flex flex-col my-auto bg-white rounded-2xl shadow-2xl border border-[#CDE2E7] overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#024430] text-white p-5 sm:p-7 relative shrink-0 border-b border-[#066A4C]">
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFEAE4]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3 mb-2 pr-10">
            <div className="p-2 sm:p-2.5 rounded-xl bg-[#AFEAE4] text-[#024430]">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#AFEAE4]">
                Free &amp; Direct Consultation
              </span>
              <h2
                id="free-consultation-modal-title"
                className="text-lg sm:text-2xl font-bold text-[#FFE7BB] leading-tight"
              >
                Book Free Consultation
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
            Schedule a 1-on-1 session with our tech &amp; marketing specialists in Ahmedabad.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-8 max-h-[75vh] overflow-y-auto">
          {success ? (
            <div className="py-8 text-center space-y-4 animate-scale-in" role="status">
              <div
                className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner"
                aria-hidden="true"
              >
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Consultation Booked!</h3>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Thank you! Your free consultation request has been registered. Our expert team
                will get in touch with you shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold min-h-[48px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2 cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
              {submitError && (
                <div
                  role="alert"
                  className="p-3 text-xs rounded-xl bg-rose-50 border border-rose-200 text-rose-700"
                >
                  {submitError}
                </div>
              )}

              <TextField
                id="free-consult-name"
                label="Full Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                required
                error={errors.name}
                inputRef={firstFieldRef}
                autoComplete="name"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  id="free-consult-phone"
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  inputMode="numeric"
                  required
                  error={errors.phone}
                  autoComplete="tel"
                />

                <TextField
                  id="free-consult-email"
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                  error={errors.email}
                  autoComplete="email"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  id="free-consult-business"
                  label="Company / Business Name"
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="e.g. TechCorp / Startup"
                  autoComplete="organization"
                />

                <TextField
                  id="free-consult-date"
                  label="Preferred Date"
                  labelIcon={
                    <Calendar className="w-3.5 h-3.5 text-[#024430]" aria-hidden="true" />
                  }
                  type="date"
                  name="preferredDate"
                  min={todayISO()}
                  value={formData.preferredDate}
                  onChange={handleChange}
                />
              </div>

              <SelectField
                id="free-consult-service"
                label="Interested Service / Topic"
                name="service"
                value={formData.service}
                onChange={handleChange}
                options={serviceOptions}
              />

              <TextAreaField
                id="free-consult-message"
                label="Project Details / Goal"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us briefly about your business goals or what you'd like to discuss..."
              />

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold py-3.5 px-6 rounded-xl shadow-md transition-colors duration-200 disabled:opacity-70 disabled:pointer-events-none cursor-pointer min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Confirm Free Consultation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
