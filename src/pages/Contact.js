import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import { Phone, Mail, MapPin, ExternalLink, Clock } from "lucide-react";
import { PageHero, SectionHeader, Button } from "../components/ui";
import { digitsOnly, validateInquiryFields } from "../utils/formValidation";
import { trackLeadSubmission } from "../utils/tracking";
import SITE_CONFIG from "../config/siteConfig";

const EMPTY_FORM = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
    if (!formData.message.trim()) {
      nextErrors.message = "Please tell us how we can help.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitted(false);

    const newInquiry = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone,
      message: formData.message.trim(),
      status: "New",
    };

    try {
      await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.CONTACT.storageKey,
        INQUIRY_CATEGORIES.CONTACT.endpoint,
        newInquiry
      );
      trackLeadSubmission({
        eventName: "contact_form_submission",
        formName: "Contact Page Form",
        serviceName: "General Business Inquiry",
      });
      setSubmitted(true);
      setFormData(EMPTY_FORM);
    } catch (err) {
      setSubmitError(
        "We couldn't send your message right now. Please try again or call us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-brand-surface px-4 py-3.5 text-sm text-brand-text placeholder:text-brand-muted outline-none transition min-h-[44px] focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus-visible:border-brand-blue focus-visible:ring-2 focus-visible:ring-brand-blue/40 ${
      errors[field] ? "border-rose-400" : "border-brand-border"
    }`;

  const fieldA11yProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    value: formData[field],
    onChange: handleChange,
    required: true,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  const renderError = (field) =>
    errors[field] ? (
      <p
        id={`contact-${field}-error`}
        role="alert"
        className="mt-1.5 text-xs text-rose-600"
      >
        {errors[field]}
      </p>
    ) : null;

  const labelClass = "block text-xs font-semibold text-brand-muted mb-1.5";

  return (
    <div className="bg-brand-surface text-brand-text min-h-screen font-sans flex flex-col">
      <Navbar />

      <PageHero
        title="Start a Conversation"
        subtitle="Contact"
        description="Whether you have a question or a project in mind, our team is ready to help."
      />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14">
          {[
            {
              title: "Call Directly",
              content: (
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:9054372690"
                    className="hover:text-brand-orange transition font-bold text-brand-navy"
                  >
                    +91 9054372690
                  </a>
                  <a
                    href="tel:7859982605"
                    className="hover:text-brand-orange transition font-bold text-brand-navy"
                  >
                    +91 7859982605
                  </a>
                </div>
              ),
              icon: Phone,
            },
            {
              title: "Inquiry Support",
              content: "Available Mon - Sat (9 AM - 7 PM)",
              icon: Clock,
            },
            {
              title: "Work with Us",
              content: (
                <a
                  href="mailto:info@yugantartechnologies.com"
                  className="hover:text-brand-orange transition font-semibold text-brand-navy break-all"
                >
                  info@yugantartechnologies.com
                </a>
              ),
              icon: Mail,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-brand-border hover:border-brand-blue/40 transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-50 border border-primary-100 text-brand-blue flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold mb-2 text-brand-navy">
                {item.title}
              </h3>
              <div className="text-brand-muted text-sm leading-relaxed">
                {item.content}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
          <div className="w-full lg:w-3/5 rounded-2xl sm:rounded-3xl bg-white border border-brand-border p-5 sm:p-8 md:p-10 shadow-sm">
            <SectionHeader
              eyebrow="Inquiry"
              title={
                <>
                  Send us a{" "}
                  <span className="text-brand-orange">Digital Brief</span>
                </>
              }
              align="left"
              size="sm"
              className="mb-6 sm:mb-8"
            />

            {submitted && (
              <div
                role="status"
                className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm"
              >
                Thank you! Your inquiry has been submitted successfully. Our
                team will get back to you shortly.
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-4 mb-6 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold text-sm"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Your Name
                  </label>
                  <input
                    {...fieldA11yProps("name")}
                    type="text"
                    className={inputClass("name")}
                    placeholder="Your Name"
                    autoComplete="name"
                  />
                  {renderError("name")}
                </div>
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Phone Number
                  </label>
                  <input
                    {...fieldA11yProps("phone")}
                    type="tel"
                    className={inputClass("phone")}
                    placeholder="10 digit number"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                  />
                  {renderError("phone")}
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email Address
                </label>
                <input
                  {...fieldA11yProps("email")}
                  type="email"
                  className={inputClass("email")}
                  placeholder="Email Address"
                  autoComplete="email"
                />
                {renderError("email")}
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  {...fieldA11yProps("message")}
                  rows="4"
                  className={`${inputClass("message")} resize-none`}
                  placeholder="Project details or questions..."
                />
                {renderError("message")}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="w-full sm:w-auto min-h-[44px]"
              >
                {isSubmitting ? "Sending your message..." : "Send Message"}
              </Button>
            </form>
          </div>

          <div className="w-full lg:w-2/5 space-y-5">
            <div className="rounded-[12px] p-5 sm:p-8 bg-[#024430] text-white border border-[#066A4C] flex flex-col justify-between relative overflow-hidden">
              <div className="relative">
                <span className="px-3 py-1 rounded-[4px] text-xs font-bold bg-[#AFEAE4] text-[#024430] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Official Office Address
                </span>
                <h2 className="font-display text-2xl font-bold mt-4 mb-3 text-[#FFE7BB]">
                  Visit Our Memnagar, Gurukul Road Office
                </h2>
                <p className="text-slate-200 text-sm sm:text-base font-semibold leading-relaxed">
                  {SITE_CONFIG.address.fullDisplay}
                </p>
                <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                  Our office has relocated from Vijay Cross Road to Gurukul Road,
                  Memnagar. Connect with our team for SEO, digital marketing,
                  website development, CRM, and ERP software consultations across{" "}
                  {SITE_CONFIG.serviceAreas.join(", ")}.
                </p>
              </div>

              <div className="relative mt-6 flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#FFE7BB] hover:bg-white text-[#024430] font-bold py-3.5 px-5 rounded-xl transition text-sm min-h-[48px] shadow-xs"
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href="tel:9054372690"
                    className="inline-flex items-center justify-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold py-3 px-4 rounded-xl transition text-xs min-h-[44px]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#AFEAE4]" />
                    +91 9054372690
                  </a>
                  <a
                    href="tel:7859982605"
                    className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold py-3 px-4 rounded-xl transition text-xs min-h-[44px]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#AFEAE4]" />
                    +91 7859982605
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-brand-border">
              <h3 className="font-display text-xl font-bold mb-5 text-brand-navy">
                Support Hours
              </h3>
              <div className="space-y-3">
                {[
                  { d: "Weekdays", t: "09:00 - 19:00" },
                  { d: "Saturday", t: "09:00 - 17:00" },
                  { d: "Sunday", t: "Emergency Only", highlight: true },
                ].map((row) => (
                  <div
                    key={row.d}
                    className="flex justify-between items-center border-b border-brand-border pb-2 last:border-0"
                  >
                    <span className="text-brand-muted text-sm">{row.d}</span>
                    <span
                      className={`font-mono font-bold text-sm ${
                        row.highlight ? "text-brand-orange" : "text-brand-navy"
                      }`}
                    >
                      {row.t}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="tel:+919054372690"
                  className="text-center py-3 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-orange/40 transition font-bold tracking-wider text-xs uppercase text-brand-orange min-h-[44px] flex items-center justify-center"
                >
                  Call: 9054372690
                </a>
                <a
                  href="tel:+917859982605"
                  className="text-center py-3 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-blue/40 transition font-bold tracking-wider text-xs uppercase text-brand-blue min-h-[44px] flex items-center justify-center"
                >
                  Call: 7859982605
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
