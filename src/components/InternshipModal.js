import React, { useEffect, useRef, useState } from "react";
import { X, CheckCircle2, Lock, Send } from "lucide-react";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import useModalA11y from "../hooks/useModalA11y";
import { digitsOnly, validateInquiryFields } from "../utils/formValidation";
import { trackLeadSubmission } from "../utils/tracking";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  experience: "",
  message: "",
};

const INTERNSHIP_OPTIONS = [
  "Web Development Internship",
  "Python Development Internship",
  "Digital Marketing Internship",
  "UI/UX Design Internship",
  "Data Science Internship",
  "Java Development Internship",
];

const EXPERIENCE_OPTIONS = [
  { value: "beginner", label: "Fresher (No prior experience)" },
  { value: "intermediate", label: "Intermediate (1-2 years)" },
  { value: "advanced", label: "Advanced (2+ years)" },
];

const INPUT_BASE_CLASS =
  "w-full rounded-xl border px-3.5 py-2.5 sm:py-3 bg-slate-50 focus:bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:border-[#024430] focus:ring-2 focus:ring-[#E0F1F4] outline-none min-h-[44px]";

export default function InternshipModal({ internship, isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
    internship: internship?.title || "",
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const firstFieldRef = useRef(null);

  const handleClose = () => {
    if (isSubmitting) return;
    setShowSuccess(false);
    setErrors({});
    setSubmitError("");
    setFormData({ ...EMPTY_FORM, internship: internship?.title || "" });
    setSubmittedData(null);
    onClose();
  };

  useModalA11y(isOpen, handleClose, { initialFocusRef: firstFieldRef });

  // Sync the selected program into the form whenever the modal opens.
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        internship: internship?.title || prev.internship || "",
      }));
      setShowSuccess(false);
      setErrors({});
      setSubmitError("");
    }
  }, [isOpen, internship?.title]);

  const clearFieldError = (name) => {
    if (!errors[name]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "phone") value = digitsOnly(value, 10);
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateInquiryFields(formData, { requireInternship: true });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setIsSubmitting(true);
    setSubmitError("");

    const newApplication = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone,
      internship: formData.internship || internship?.title || "IT Internship",
      experience: formData.experience,
      message: formData.message.trim(),
      status: "New",
    };

    try {
      const saved = await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.INTERNSHIP.storageKey,
        INQUIRY_CATEGORIES.INTERNSHIP.endpoint,
        newApplication
      );
      trackLeadSubmission({
        eventName: "lead_form_submission",
        formName: "Internship Application Modal",
        serviceName: newApplication.internship,
      });
      setSubmittedData(saved);
      setShowSuccess(true);
      onSuccess?.(saved);
    } catch (err) {
      setSubmitError("We couldn't submit your application right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  // Keep a program passed in via props selectable even if it isn't in the default list.
  const programNames =
    formData.internship && !INTERNSHIP_OPTIONS.includes(formData.internship)
      ? [formData.internship, ...INTERNSHIP_OPTIONS]
      : INTERNSHIP_OPTIONS;
  const programOptions = programNames.map((option) => ({ value: option, label: option }));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-4 overflow-y-auto"
      onClick={handleClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="internship-modal-title"
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in max-h-[90vh] flex flex-col my-auto border border-[#CDE2E7]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center z-10 transition duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFEAE4]"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {showSuccess ? (
          <div className="p-6 sm:p-10 text-center overflow-y-auto">
            <div
              className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#E0F1F4] border border-[#CDE2E7] text-[#024430] flex items-center justify-center"
              aria-hidden="true"
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2
              id="internship-modal-title"
              className="text-xl sm:text-2xl font-black text-slate-900 mb-2 tracking-tight"
            >
              Application Submitted!
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mb-1">
              Thank you <b className="text-slate-900">{submittedData?.name}</b>
            </p>

            <p className="text-slate-600 text-sm sm:text-base mb-5">
              We'll contact you at{" "}
              <span className="font-semibold text-[#024430]">{submittedData?.phone}</span>
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6 text-left">
              <p className="text-xs text-slate-500 font-mono uppercase tracking-wider mb-1">
                Applied for Program
              </p>
              <p className="font-bold text-slate-900 text-base">
                {submittedData?.internship}
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 rounded-[6px] bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold transition-colors text-sm cursor-pointer min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <div className="bg-[#024430] border-b border-[#066A4C] p-5 sm:p-6 text-white shrink-0">
              <div className="flex items-center gap-3 sm:gap-4 pr-10">
                <div className="text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#AFEAE4] block mb-0.5">
                    Practical Program
                  </span>
                  <h2
                    id="internship-modal-title"
                    className="text-lg sm:text-xl font-bold text-[#FFE7BB] leading-snug"
                  >
                    Internship Application
                  </h2>
                  <p className="text-slate-200 text-xs sm:text-sm font-medium line-clamp-1">
                    {internship?.title || "IT & Technology Internship"}
                  </p>
                </div>
              </div>
            </div>

            {/* BODY */}
            <form
              onSubmit={handleSubmit}
              className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto text-left"
              noValidate
            >
              {submitError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm"
                >
                  {submitError}
                </div>
              )}

              {/* Personal Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Field
                  id="internship-name"
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  error={errors.name}
                  inputRef={firstFieldRef}
                  autoComplete="name"
                />

                <Field
                  id="internship-email"
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  error={errors.email}
                  autoComplete="email"
                />
              </div>

              {/* Contact & Program */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Field
                  id="internship-phone"
                  label="Phone Number"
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

                <SelectField
                  id="internship-program"
                  label="Select Program"
                  name="internship"
                  value={formData.internship}
                  onChange={handleChange}
                  required
                  error={errors.internship}
                  placeholder="Choose an internship"
                  options={programOptions}
                />
              </div>

              {/* Experience Level */}
              <SelectField
                id="internship-experience"
                label="Prior Experience Level"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Select experience level"
                options={EXPERIENCE_OPTIONS}
              />

              {/* Message */}
              <div>
                <label
                  htmlFor="internship-message"
                  className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Why do you want this internship? (Optional)
                </label>
                <textarea
                  id="internship-message"
                  name="message"
                  rows="2"
                  value={formData.message}
                  onChange={handleChange}
                  className={`${INPUT_BASE_CLASS} border-slate-300 resize-none`}
                  placeholder="Tell us about your goals and expectations"
                />
              </div>

              {/* CTA Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 sm:py-3.5 rounded-xl bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold transition-colors flex justify-center items-center gap-2 text-sm sm:text-base cursor-pointer min-h-[48px] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2"
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="w-4 h-4 border-2 border-[#FFE7BB] border-t-transparent rounded-full animate-spin"
                      aria-hidden="true"
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-slate-500 font-medium flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#066A4C]" aria-hidden="true" />
                <span>Your information is secure and confidential</span>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* Reusable accessible input with inline error */
function Field({ id, label, error, inputRef, required, ...props }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
      >
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={id}
        ref={inputRef}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${INPUT_BASE_CLASS} ${error ? "border-rose-400" : "border-slate-300"}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/* Reusable accessible select with inline error */
function SelectField({ id, label, error, required, placeholder, options, ...props }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs sm:text-sm font-semibold text-slate-900 mb-1.5"
      >
        {label}
        {required ? " *" : ""}
      </label>
      <select
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${INPUT_BASE_CLASS} ${error ? "border-rose-400" : "border-slate-300"}`}
        {...props}
      >
        <option value="" className="text-slate-500 bg-white">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-slate-900 bg-white">
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
