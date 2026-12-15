import React, { useEffect, useRef, useState } from "react";
import { X, PhoneCall, CheckCircle, Send, Loader2 } from "lucide-react";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import useModalA11y from "../hooks/useModalA11y";
import { digitsOnly, validateInquiryFields } from "../utils/formValidation";
import { TextField, SelectField, TextAreaField } from "./ConsultationFormFields";

const INQUIRY_TYPE_OPTIONS = [
  "General Consultation",
  "IT Project / Web Development",
  "Digital Marketing & SEO",
  "Student Training / Internship",
  "Corporate Partnership",
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  inquiryType: INQUIRY_TYPE_OPTIONS[0],
  message: "",
};

export default function TeamConsultationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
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
    setFormData(EMPTY_FORM);
    onClose();
  };

  useModalA11y(isOpen, handleClose, { initialFocusRef: firstFieldRef });

  // Start from a clean state each time the modal opens.
  useEffect(() => {
    if (isOpen) {
      setSuccess(false);
      setErrors({});
      setSubmitError("");
    }
  }, [isOpen]);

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
      phone: formData.phone,
      email: formData.email.trim(),
      inquiryType: formData.inquiryType,
      message: formData.message.trim(),
      status: "New",
    };

    try {
      await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.TEAM_CONSULT.storageKey,
        INQUIRY_CATEGORIES.TEAM_CONSULT.endpoint,
        newConsultation
      );
      setSuccess(true);
    } catch (err) {
      setSubmitError("We couldn't submit your request right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 animate-fade-in overflow-y-auto"
      onClick={handleClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-consultation-modal-title"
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
              <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#AFEAE4]">
                Direct Consultation
              </span>
              <h2
                id="team-consultation-modal-title"
                className="text-lg sm:text-2xl font-bold text-[#FFE7BB] leading-tight"
              >
                Talk to Our Team
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
            Fill out the form below and our leadership team in Ahmedabad will get in touch with
            you shortly.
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
              <h3 className="text-2xl font-bold text-slate-900">Request Submitted!</h3>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Thank you for contacting Yugantar Technologies. Our team will review your inquiry
                and connect with you soon.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold min-h-[48px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2"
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
                id="team-consult-name"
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
                  id="team-consult-phone"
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
                  id="team-consult-email"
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

              <SelectField
                id="team-consult-type"
                label="Inquiry Purpose"
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleChange}
                options={INQUIRY_TYPE_OPTIONS}
              />

              <TextAreaField
                id="team-consult-message"
                label="Message / Details"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us briefly about your project or inquiry..."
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
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Consultation Request</span>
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
