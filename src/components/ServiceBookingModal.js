import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MessageCircle, User, Mail, Phone, Lock, Send, X } from "lucide-react";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import useModalA11y from "../hooks/useModalA11y";
import { digitsOnly, validateInquiryFields } from "../utils/formValidation";
import { trackLeadSubmission } from "../utils/tracking";

const DEFAULT_SERVICE = "IT Service Inquiry";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
};

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.3 } },
};

export default function ServiceBookingModal({ service, isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
    service: service?.title || DEFAULT_SERVICE,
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
    setFormData({ ...EMPTY_FORM, service: service?.title || DEFAULT_SERVICE });
    setSubmittedData(null);
    onClose();
  };

  useModalA11y(isOpen, handleClose, { initialFocusRef: firstFieldRef });

  // Sync the selected service into the form whenever the modal opens.
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: service?.title || prev.service || DEFAULT_SERVICE,
      }));
      setShowSuccess(false);
      setErrors({});
      setSubmitError("");
    }
  }, [isOpen, service?.title]);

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

    const newBooking = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone,
      service: formData.service || service?.title || "IT Solution",
      message: formData.message.trim(),
      status: "New",
    };

    try {
      const saved = await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.SERVICE.storageKey,
        INQUIRY_CATEGORIES.SERVICE.endpoint,
        newBooking
      );
      trackLeadSubmission({
        eventName: "quote_request",
        formName: "Service Booking Modal",
        serviceName: newBooking.service,
      });
      setSubmittedData(saved);
      setShowSuccess(true);
      onSuccess?.(saved);
    } catch (err) {
      setSubmitError("We couldn't submit your booking right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-booking-modal-title"
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto my-auto site-card rounded-2xl sm:rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 text-white/80 hover:text-white z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFEAE4] min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  className="p-5 sm:p-8 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="mx-auto mb-4 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner"
                    aria-hidden="true"
                  >
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <h2
                    id="service-booking-modal-title"
                    className="text-2xl font-bold text-slate-900 mb-2"
                  >
                    Service Booking Confirmed!
                  </h2>

                  <p className="text-slate-600 text-sm mb-1">
                    Thank you{" "}
                    <span className="font-bold text-sky-600">{submittedData?.name}</span>
                  </p>

                  <p className="text-slate-500 text-xs mb-6">
                    Our technical consultant will contact you at{" "}
                    <span className="font-semibold text-slate-800">
                      +91 {submittedData?.phone}
                    </span>
                  </p>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
                    <p className="text-xs text-slate-500 font-medium mb-1">Selected Service</p>
                    <p className="font-bold text-base text-slate-900">
                      {submittedData?.service}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/919054372690?text=${encodeURIComponent(
                      `Hello Yugantar Technologies, I submitted a service booking inquiry for ${submittedData?.service}. My Name is ${submittedData?.name}, Mobile: ${submittedData?.phone}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Connect on WhatsApp for Consultation
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-3 w-full py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl min-h-[44px]"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form" variants={formVariants} initial="hidden" animate="visible">
                  {/* HEADER */}
                  <div className="bg-[#024430] p-5 sm:p-7 text-white relative overflow-hidden border-b border-[#066A4C]">
                    <div className="relative flex items-center gap-4 pr-10">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#AFEAE4] block mb-1">
                          Project Consultation
                        </span>
                        <h2
                          id="service-booking-modal-title"
                          className="text-xl sm:text-2xl font-bold text-[#FFE7BB]"
                        >
                          Service Booking
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                          Schedule a discussion with our Ahmedabad engineering team
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* BODY */}
                  <form
                    onSubmit={handleSubmit}
                    className="p-4 sm:p-8 space-y-4 sm:space-y-6"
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <Field
                        id="service-booking-name"
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        icon={<User className="w-4 h-4" />}
                        required
                        error={errors.name}
                        inputRef={firstFieldRef}
                        autoComplete="name"
                      />

                      <Field
                        id="service-booking-email"
                        label="Email Address"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        icon={<Mail className="w-4 h-4" />}
                        required
                        error={errors.email}
                        autoComplete="email"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <Field
                        id="service-booking-phone"
                        label="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        inputMode="numeric"
                        icon={<Phone className="w-4 h-4" />}
                        required
                        error={errors.phone}
                        autoComplete="tel"
                      />

                      <div>
                        <p className="block text-sm font-semibold text-slate-900 mb-2">
                          Selected Service
                        </p>
                        <div className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-slate-50 text-slate-700 font-medium min-h-[48px] flex items-center">
                          {service?.title || "Service"}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service-booking-message"
                        className="block text-sm font-semibold text-slate-900 mb-2"
                      >
                        Additional Requirements (Optional)
                      </label>
                      <textarea
                        id="service-booking-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your requirements..."
                        rows="4"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-slate-50 focus:bg-white text-slate-900 font-semibold placeholder:text-slate-400 focus:border-[#024430] focus:ring-2 focus:ring-[#E0F1F4] transition-all resize-none outline-none"
                      />
                    </div>

                    {/* CTA */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold text-base flex justify-center items-center gap-2.5 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2 min-h-[48px] transition-colors cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <span
                            className="w-5 h-5 border-2 border-[#FFE7BB] border-t-transparent rounded-full animate-spin"
                            aria-hidden="true"
                          />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>Confirm Service Inquiry</span>
                        </>
                      )}
                    </button>

                    {/* TRUST */}
                    <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#066A4C]" aria-hidden="true" />
                      <span>Your contact details are kept confidential</span>
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Accessible input with inline error */
function Field({ id, label, icon, error, inputRef, required, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-900 mb-2">
        {label}
        {required ? " *" : ""}
      </label>
      <div className="relative">
        <input
          id={id}
          ref={inputRef}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-slate-50 focus:bg-white px-4 py-3 pl-12 text-slate-900 font-semibold placeholder:text-slate-400 focus:border-[#024430] focus:ring-2 focus:ring-[#E0F1F4] transition-all outline-none min-h-[48px] ${
            error ? "border-rose-400" : "border-slate-300"
          }`}
          {...props}
        />
        {icon && (
          <div
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
