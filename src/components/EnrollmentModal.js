import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MessageCircle, User, Mail, Phone, Lock, Send, X } from "lucide-react";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import useModalA11y from "../hooks/useModalA11y";
import {
  digitsOnly,
  validateInquiryFields,
} from "../utils/formValidation";
import { trackLeadSubmission } from "../utils/tracking";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  course: "",
};

export default function EnrollmentModal({ course, isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
    course: course?.title || "",
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const firstFieldRef = useRef(null);

  const courses = [
    "Full Stack Development (MERN)",
    "Python Development",
    "Python With Django",
    "Java Full Stack",
    "UI/UX Design",
    "Data Science & AI/ML",
    "Mobile App Development",
    "Digital Marketing",
    "Cyber Security",
  ];

  const handleClose = () => {
    if (isSubmitting) return;
    setShowSuccess(false);
    setErrors({});
    setSubmitError("");
    setFormData({ ...EMPTY_FORM, course: course?.title || "" });
    setSubmittedData(null);
    onClose();
  };

  useModalA11y(isOpen, handleClose, { initialFocusRef: firstFieldRef });

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        course: course?.title || prev.course || "",
      }));
      setShowSuccess(false);
      setErrors({});
      setSubmitError("");
    }
  }, [isOpen, course?.title]);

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

    const nextErrors = validateInquiryFields(formData, { requireCourse: true });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setIsSubmitting(true);
    setSubmitError("");

    const newInquiry = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone,
      course: formData.course || course?.title || "Digital Marketing",
      status: "New",
    };

    try {
      const saved = await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.COURSE.storageKey,
        INQUIRY_CATEGORIES.COURSE.endpoint,
        newInquiry
      );
      trackLeadSubmission({
        eventName: "lead_form_submission",
        formName: "Course Enrollment Modal",
        serviceName: newInquiry.course,
      });
      setSubmittedData(saved);
      setShowSuccess(true);
      onSuccess?.(saved);
    } catch (err) {
      setSubmitError(
        "We couldn't submit your enrollment right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enrollment-modal-title"
            className="site-card relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl my-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 sm:top-4 sm:right-4 text-white/80 hover:text-white z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFEAE4] min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  className="p-5 sm:p-8 text-center text-slate-900"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="mx-auto mb-4 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2
                    id="enrollment-modal-title"
                    className="text-xl sm:text-2xl font-bold mb-2 text-slate-900"
                  >
                    Demo Registration Confirmed!
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm mb-1">
                    Thank you{" "}
                    <span className="font-bold text-[#024430]">
                      {submittedData?.name}
                    </span>
                  </p>
                  <p className="text-slate-500 text-xs mb-5 sm:mb-6">
                    Our training coordinator will contact you at{" "}
                    <span className="font-semibold text-slate-800">
                      +91 {submittedData?.phone}
                    </span>
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 mb-5 sm:mb-6">
                    <p className="text-xs text-slate-500 font-medium">
                      Selected Course
                    </p>
                    <p className="font-bold text-sm sm:text-base text-slate-900">
                      {submittedData?.course}
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/919054372690?text=${encodeURIComponent(
                      `Hello Yugantar Technologies, I submitted a Demo Class registration for ${submittedData?.course}. My Name is ${submittedData?.name}, Mobile: ${submittedData?.phone}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Connect on WhatsApp for Confirmation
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
                <>
                  <div className="bg-[#024430] border-b border-[#066A4C] p-5 sm:p-6 text-white pr-12">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#AFEAE4] block mb-0.5">
                      Training Program
                    </span>
                    <h2
                      id="enrollment-modal-title"
                      className="text-lg sm:text-xl font-bold text-[#FFE7BB]"
                    >
                      Course Enrollment
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                      Register for practical project-based training in Ahmedabad
                    </p>
                  </div>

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
                        id="enroll-name"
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
                        id="enroll-email"
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        icon={<Mail className="w-4 h-4" />}
                        required
                        error={errors.email}
                        autoComplete="email"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <Field
                        id="enroll-phone"
                        label="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10 digit number"
                        icon={<Phone className="w-4 h-4" />}
                        required
                        error={errors.phone}
                        inputMode="numeric"
                        autoComplete="tel"
                      />

                      <div>
                        <label
                          htmlFor="enroll-course"
                          className="block text-sm font-semibold text-slate-900 mb-2"
                        >
                          Select Course
                        </label>
                        <select
                          id="enroll-course"
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.course)}
                          aria-describedby={
                            errors.course ? "enroll-course-error" : undefined
                          }
                          className={`w-full bg-slate-50 border text-slate-900 font-semibold rounded-xl px-4 py-3 focus:outline-none focus:bg-white focus:border-[#024430] focus:ring-2 focus:ring-[#E0F1F4] min-h-[48px] ${
                            errors.course ? "border-rose-400" : "border-slate-300"
                          }`}
                          required
                        >
                          <option value="" className="text-slate-500 bg-white">
                            Choose your course
                          </option>
                          {courses.map((c) => (
                            <option key={c} value={c} className="text-slate-900 bg-white">
                              {c}
                            </option>
                          ))}
                        </select>
                        {errors.course && (
                          <p
                            id="enroll-course-error"
                            className="mt-1.5 text-xs text-rose-600"
                            role="alert"
                          >
                            {errors.course}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold flex justify-center items-center gap-2 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2 min-h-[48px] transition-colors cursor-pointer"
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
                          <span>Confirm Demo Enrollment</span>
                        </>
                      )}
                    </button>

                    <p className="text-center text-slate-500 text-xs flex items-center justify-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#066A4C]" aria-hidden="true" />
                      <span>Your contact details are kept confidential</span>
                    </p>
                  </form>
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  icon,
  error,
  inputRef,
  required,
  ...props
}) {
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
          className={`w-full bg-slate-50 focus:bg-white border text-slate-900 font-semibold placeholder:text-slate-400 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:border-[#024430] focus:ring-2 focus:ring-[#E0F1F4] min-h-[48px] ${
            error ? "border-rose-400" : "border-slate-300"
          }`}
          {...props}
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
          {icon}
        </div>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
