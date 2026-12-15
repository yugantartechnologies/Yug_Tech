import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { inquiryService, INQUIRY_CATEGORIES } from "../../services/inquiryService";
import { Button, Reveal } from "../ui";
import { trackLeadSubmission } from "../../utils/tracking";

const inputClass =
  "w-full bg-white border border-[#CDE2E7] focus:border-[#024430] rounded-[4px] px-3.5 py-2.5 text-sm text-[#1E2F36] placeholder-[#8EA4AC] outline-none transition focus-visible:ring-2 focus-visible:ring-[#024430]/20";

export default function HomeConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Website Development",
    budget: "₹25,000 - ₹50,000",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage("Please enter both your name and phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim() || "client@yugantartechnologies.com",
        phone: formData.phone.trim(),
        service: formData.service,
        topic: `${formData.service} (${formData.budget})`,
        requirements: formData.message.trim() || "No detailed message provided.",
        message: formData.message.trim()
          ? `${formData.message.trim()} [Budget: ${formData.budget}]`
          : `Consultation request for ${formData.service} [Budget: ${formData.budget}]`,
        budget: formData.budget,
        businessName: "Direct Website Inquiry",
        preferredDate: new Date().toISOString().split("T")[0],
        status: "New",
        source: "Homepage Inline Consultation Form",
        submittedAt: new Date().toISOString(),
      };

      await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.FREE_CONSULT.storageKey,
        INQUIRY_CATEGORIES.FREE_CONSULT.endpoint,
        payload
      );

      trackLeadSubmission({
        eventName: "quote_request",
        formName: "Homepage Consultation Form",
        serviceName: formData.service,
      });

      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "Website Development",
        budget: "₹25,000 - ₹50,000",
        message: "",
      });
    } catch (err) {
      console.error("Consultation form submission error:", err);
      setErrorMessage(
        "Failed to submit inquiry. Please try calling us directly at +91 9054372690."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="consultation-form" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden bg-[#CDE2E7] rounded-[8px] p-5 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
            {/* Left Editorial Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-3 mb-3">
                  <span className="w-10 h-px bg-[#4E6770]" aria-hidden />
                  <span className="text-sm font-medium text-[#3D565F]">
                    Get In Touch
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-[36px] font-bold text-[#024430] leading-tight">
                  Ready to build your next project?
                </h2>
                <p className="mt-3 text-[#3D565F] text-sm sm:text-base leading-relaxed">
                  Speak with our team in Ahmedabad. Share your goals and we will
                  reply with a clear roadmap, timeline, and quote.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: "Free 30-Min Consultation",
                    desc: "Practical technical review and scope guidance.",
                  },
                  {
                    title: "NDA & Data Confidentiality",
                    desc: "Your ideas and business data stay protected.",
                  },
                  {
                    title: "Same-Day Response",
                    desc: "Our desk responds promptly Monday to Saturday.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 bg-white/80 border border-[#CDE2E7] p-3.5 rounded-[6px]"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#024430] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#024430]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4E6770] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#024430] text-white p-5 rounded-[8px] space-y-2.5">
                <p className="text-xs font-bold text-[#AFEAE4] uppercase tracking-wider">
                  Direct Office Desk
                </p>
                <div className="flex items-center gap-2.5 text-sm font-bold">
                  <Phone className="w-4 h-4 text-[#FFE7BB] shrink-0" />
                  <a href="tel:9054372690" className="hover:text-[#FFE7BB]">
                    +91 9054372690
                  </a>
                  <span className="text-white/30">•</span>
                  <a href="tel:7859982605" className="hover:text-[#FFE7BB]">
                    +91 7859982605
                  </a>
                </div>
                <a
                  href="mailto:info@yugantartechnologies.com"
                  className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 hover:text-[#FFE7BB]"
                >
                  <Mail className="w-4 h-4 text-[#AFEAE4] shrink-0" />
                  <span>info@yugantartechnologies.com</span>
                </a>
                <div className="flex items-start gap-2.5 text-xs text-slate-200">
                  <MapPin className="w-4 h-4 text-[#FFE7BB] shrink-0 mt-0.5" />
                  <span>
                    A-604, Sanskrit Galleria, Gurukul Road, Memnagar, Ahmedabad
                  </span>
                </div>
              </div>
            </div>

            {/* Right Clean White Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#CDE2E7] rounded-[8px] p-6 sm:p-8 shadow-[0_0_30px_rgba(14,41,50,0.06)]">
                {isSubmitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#E0F1F4] text-[#024430] border border-[#CDE2E7] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#024430]">
                      Inquiry Received Successfully
                    </h3>
                    <p className="text-[#4E6770] text-sm max-w-md mx-auto">
                      Thank you for contacting Yugantar Technologies. Our team
                      has received your request and will get back to you
                      shortly.
                    </p>
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="border-b border-[#ECF1F2] pb-3">
                      <h3 className="font-display text-xl font-bold text-[#024430]">
                        Request a Free Consultation &amp; Quote
                      </h3>
                      <p className="text-xs text-[#4E6770] mt-1">
                        Fill out the form below and receive your tailored scope.
                      </p>
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="p-3 rounded-[4px] bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="consult-name"
                          className="block text-xs font-bold text-[#024430] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-phone"
                          className="block text-xs font-bold text-[#024430] mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="consult-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 98765 43210"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="consult-email"
                          className="block text-xs font-bold text-[#024430] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="consult-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-service"
                          className="block text-xs font-bold text-[#024430] mb-1.5"
                        >
                          Service Needed
                        </label>
                        <select
                          id="consult-service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`${inputClass} cursor-pointer`}
                        >
                          <option value="Website Development">
                            Website Development
                          </option>
                          <option value="Mobile App Development">
                            Mobile App Development
                          </option>
                          <option value="SEO & Google Ranking">
                            SEO &amp; Google Maps Ranking
                          </option>
                          <option value="Performance Marketing">
                            Performance &amp; Social Media Ads
                          </option>
                          <option value="Custom CRM/ERP Software">
                            Custom CRM / ERP Software
                          </option>
                          <option value="UI/UX Design">
                            UI/UX Design &amp; Prototyping
                          </option>
                          <option value="Professional IT Training">
                            IT Training / Internship
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-budget"
                        className="block text-xs font-bold text-[#024430] mb-1.5"
                      >
                        Approximate Budget
                      </label>
                      <select
                        id="consult-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="Under ₹25,000">
                          Under ₹25,000 (Starter / Landing Website)
                        </option>
                        <option value="₹25,000 - ₹50,000">
                          ₹25,000 - ₹50,000 (Corporate Website)
                        </option>
                        <option value="₹50,000 - ₹1,00,000">
                          ₹50,000 - ₹1,00,000 (Custom Web App / E-Commerce)
                        </option>
                        <option value="₹1,00,000+">
                          ₹1,00,000+ (Mobile App / Enterprise Platform)
                        </option>
                        <option value="IT Course Training">
                          IT Course / Career Training
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-message"
                        className="block text-xs font-bold text-[#024430] mb-1.5"
                      >
                        Project Details / Message
                      </label>
                      <textarea
                        id="consult-message"
                        name="message"
                        rows="3"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-[#FFE7BB]/30 border-t-[#FFE7BB] rounded-full animate-spin" />
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Consultation Request</span>
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-[#4E6770] text-center flex items-center justify-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#066A4C]" />
                      <span>
                        Response within 2 business hours • No spam
                      </span>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
