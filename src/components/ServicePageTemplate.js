import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Send,
  Layers,
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FAQSection from "./FAQSection";
import FreeConsultationModal from "./FreeConsultationModal";
import ServiceBookingModal from "./ServiceBookingModal";
import {
  PageHero,
  SectionHeader,
  Button,
  StaggerList,
  StaggerCard,
  Tilt3DCard,
} from "./ui";
import SITE_CONFIG from "../config/siteConfig";
import { PROJECT_PORTFOLIO } from "../data/projectPortfolio";
import { inquiryService, INQUIRY_CATEGORIES } from "../services/inquiryService";
import { digitsOnly, validateInquiryFields } from "../utils/formValidation";
import { trackLeadSubmission } from "../utils/tracking";

const DEFAULT_RELATED = [
  { label: "SEO Services", path: "/seo-services-ahmedabad" },
  { label: "Social Media Marketing", path: "/social-media-marketing-ahmedabad" },
  { label: "Website Development", path: "/website-development-ahmedabad" },
  { label: "CRM Software Development", path: "/crm-development-ahmedabad" },
  { label: "ERP Software Development", path: "/erp-development-ahmedabad" },
  { label: "Performance Marketing", path: "/performance-marketing-ahmedabad" },
  { label: "Google Ads Management", path: "/google-ads-management-ahmedabad" },
  { label: "Meta Ads Management", path: "/meta-ads-management-ahmedabad" },
  { label: "E-Commerce Development", path: "/ecommerce-development-ahmedabad" },
  { label: "Mobile App Development", path: "/mobile-app-development-ahmedabad" },
  { label: "Digital Marketing", path: "/digital-marketing-ahmedabad" },
  { label: "Google Business Profile", path: "/google-business-profile-management-ahmedabad" },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Conversion & Tracking First",
    desc: "Clean GTM, GA4, and pixel setup so real inquiries are tracked accurately without counting empty clicks.",
  },
  {
    title: "Full-Stack + Growth Under One Roof",
    desc: "Seamless coordination between SEO, paid campaigns, fast web architecture, and backend CRM/ERP systems.",
  },
  {
    title: "Memnagar, Gurukul Road Team",
    desc: "Direct in-person consultations in Ahmedabad alongside responsive WhatsApp and phone collaboration.",
  },
  {
    title: "Transparent Scope & Deliverables",
    desc: "Practical timelines, clean ownership of your domains/ad accounts, and milestone-based delivery.",
  },
];

const PRIMARY_PHONE = {
  href: SITE_CONFIG.primaryPhoneHref,
  label: SITE_CONFIG.primaryPhoneDisplay,
};
const SECONDARY_PHONE = {
  href: SITE_CONFIG.secondaryPhoneHref,
  label: SITE_CONFIG.secondaryPhoneDisplay,
};

const ServicePageContext = createContext({
  openBooking: () => {},
  openConsultation: () => {},
});

export const useServicePage = () => useContext(ServicePageContext);

const normalizeService = (service, fallbackTitle) => {
  if (service && typeof service === "object") return service;
  return { title: service || fallbackTitle };
};

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  bgImage,
  highlights = [],
  features = [],
  featuresHeading = {},
  processSteps = [],
  processHeading = {},
  images = [],
  relatedServices,
  faqItems = [],
  faqSchemaId,
  ctaTitle,
  ctaDescription,
  ctaLabel = "Book Free Consultation",
  ctaSecondaryLink,
  heroCtaLabel = "Get Free Quote",
  bookingService,
  bookingMode = "consultation",
  portfolioCategories,
  showInlineLeadForm = true,
  showLocalCoverage = true,
  heroVisual = null,
  children = null,
  themeColor = "blue",
}) {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [bookingModal, setBookingModal] = useState({ isOpen: false, service: null });
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [leadErrors, setLeadErrors] = useState({});
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadSubmitError, setLeadSubmitError] = useState("");

  const defaultService = useMemo(
    () => normalizeService(bookingService, title),
    [bookingService, title]
  );
  const consultationService = defaultService.title || title || "General Consultation";
  const usesServiceBooking = bookingMode === "service" || bookingMode === "both";

  const openBooking = useCallback(
    (service) => setBookingModal({ isOpen: true, service: service || defaultService }),
    [defaultService]
  );
  const openConsultation = useCallback(() => setIsConsultationOpen(true), []);
  const closeBooking = useCallback(
    () => setBookingModal((prev) => ({ ...prev, isOpen: false })),
    []
  );

  const openPrimaryBooking = () => (usesServiceBooking ? openBooking() : openConsultation());

  const contextValue = useMemo(
    () => ({ openBooking, openConsultation }),
    [openBooking, openConsultation]
  );

  const related = (relatedServices || DEFAULT_RELATED)
    .filter((s) => s.label !== title && !title?.includes?.(s.label.split(" ")[0]))
    .slice(0, 6);

  const portfolioProjects = useMemo(() => {
    if (Array.isArray(portfolioCategories) && portfolioCategories.length > 0) {
      const matched = PROJECT_PORTFOLIO.filter((p) =>
        portfolioCategories.includes(p.category)
      );
      if (matched.length > 0) return matched;
    }
    return PROJECT_PORTFOLIO.slice(0, 3);
  }, [portfolioCategories]);

  const schemaId =
    faqSchemaId ||
    `faq-${(title || "service").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Yugantar Technologies, I would like a consultation for ${consultationService}.`
  )}`;

  const handleLeadChange = (e) => {
    let { name, value } = e.target;
    if (name === "phone") value = digitsOnly(value, 10);
    setLeadForm((prev) => ({ ...prev, [name]: value }));
    if (leadErrors[name]) {
      setLeadErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (leadSubmitError) setLeadSubmitError("");
  };

  const handleInlineLeadSubmit = async (e) => {
    e.preventDefault();
    if (leadSubmitting) return;

    const nextErrors = validateInquiryFields({
      ...leadForm,
      email: leadForm.email || "client@yugantartechnologies.com",
    });
    if (!leadForm.email.trim()) {
      nextErrors.email = "Please enter your work or personal email address.";
    }
    setLeadErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLeadSubmitting(true);
    setLeadSubmitError("");
    setLeadSubmitted(false);

    const payload = {
      name: leadForm.name.trim(),
      email: leadForm.email.trim(),
      phone: leadForm.phone.trim(),
      service: consultationService,
      message:
        leadForm.message.trim() ||
        `Service page consultation request for ${consultationService}`,
      status: "New",
      source: `Service Page: ${consultationService}`,
    };

    try {
      await inquiryService.submitInquiry(
        INQUIRY_CATEGORIES.SERVICE.storageKey,
        INQUIRY_CATEGORIES.SERVICE.endpoint,
        payload
      );
      trackLeadSubmission({
        eventName: "lead_form_submission",
        formName: "Service Landing Page Form",
        serviceName: consultationService,
      });
      setLeadSubmitted(true);
      setLeadForm({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      setLeadSubmitError(
        `Could not submit right now. Please call ${SITE_CONFIG.primaryPhoneDisplay} or message on WhatsApp.`
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  const heroActions = heroCtaLabel && (
    <div
      className={`flex flex-wrap gap-3 mt-3 w-full ${
        heroVisual ? "sm:items-center" : "sm:justify-center sm:items-center"
      }`}
    >
      <Button
        type="button"
        variant="primary"
        size="lg"
        className="w-full sm:w-auto"
        onClick={openPrimaryBooking}
      >
        {heroCtaLabel}
        <ArrowRight className="w-4 h-4" />
      </Button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[4px] bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-sm transition min-h-[48px] w-full sm:w-auto"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp Us
      </a>
      <a
        href={PRIMARY_PHONE.href}
        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[4px] border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition min-h-[48px] w-full sm:w-auto"
      >
        <Phone className="w-4 h-4 text-[#AFEAE4]" />
        {PRIMARY_PHONE.label}
      </a>
    </div>
  );

  return (
    <ServicePageContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col bg-white text-brand-text font-sans">
        <Navbar />

        <PageHero
          title={title}
          subtitle={subtitle}
          description={description}
          bgImage={bgImage}
          align={heroVisual ? "left" : "center"}
          className={heroVisual ? "lg:[&>div:last-child]:pr-[44%]" : ""}
        >
          {heroActions}
          {heroVisual && (
            <div className="hidden lg:block lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2 lg:w-[42%] pointer-events-auto">
              {heroVisual}
            </div>
          )}
        </PageHero>

        {heroVisual && (
          <section className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 mt-8 mb-4 w-full">
            <div className="flex justify-center">{heroVisual}</div>
          </section>
        )}

        <main className="flex-grow">
          {highlights.length > 0 && (
            <section className="py-14 sm:py-20 bg-brand-surface border-b border-brand-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <SectionHeader
                  eyebrow="What We Offer"
                  title="Service Benefits & Deliverables"
                  description="Structured scope engineered for Ahmedabad businesses seeking measurable visibility and reliable software systems."
                  className="mb-10"
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  {highlights.map((item) => (
                    <div
                      key={typeof item === "string" ? item : item.title}
                      className="flex items-start gap-3 p-5 rounded-2xl bg-white border border-brand-border hover:border-brand-navy/35 transition"
                    >
                      <CheckCircle className="w-5 h-5 text-[#066A4C] shrink-0 mt-0.5" />
                      <div>
                        {typeof item === "string" ? (
                          <p className="text-sm text-brand-text font-medium leading-relaxed">
                            {item}
                          </p>
                        ) : (
                          <>
                            <h3 className="font-display font-bold text-brand-navy mb-1">
                              {item.title}
                            </h3>
                            <p className="text-sm text-brand-muted leading-relaxed">
                              {item.description}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {features.length > 0 && (
            <section className="py-14 sm:py-20 bg-white border-b border-brand-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <SectionHeader
                  eyebrow={featuresHeading.eyebrow || "Capabilities"}
                  title={featuresHeading.title || "Features & Deliverables"}
                  description={featuresHeading.description}
                  className="mb-10"
                />
                <StaggerList className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {features.map((feature) => (
                    <StaggerCard key={feature.title || feature}>
                      <Tilt3DCard
                        className="p-5 sm:p-6 rounded-2xl bg-brand-surface border border-brand-border hover:border-brand-navy/35 transition-colors flex flex-col h-full preserve-3d"
                        maxTilt={7}
                      >
                        {feature.icon && (
                          <div className="w-11 h-11 rounded-xl bg-primary-50 border border-primary-100 text-brand-blue flex items-center justify-center mb-4 [&_svg]:w-5 [&_svg]:h-5 pop-3d-sm">
                            {feature.icon}
                          </div>
                        )}
                        <h3 className="font-display font-bold text-brand-navy mb-2">
                          {feature.title || feature}
                        </h3>
                        {feature.description && (
                          <p className="text-sm text-brand-muted leading-relaxed">
                            {feature.description}
                          </p>
                        )}
                        {feature.points?.length > 0 && (
                          <ul className="mt-4 space-y-2">
                            {feature.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-xs font-medium text-brand-text"
                              >
                                <CheckCircle className="w-4 h-4 text-[#066A4C] shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {feature.link && (
                          <Link
                            to={feature.link.to}
                            className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#024430] hover:underline"
                          >
                            {feature.link.label}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                        {feature.actionLabel && (
                          <button
                            type="button"
                            onClick={() => openBooking(feature.actionService)}
                            className="mt-auto pt-5 w-full"
                          >
                            <span className="inline-flex items-center justify-between w-full text-xs text-[#024430] font-bold bg-white hover:bg-[#E0F1F4] px-4 py-2.5 rounded-xl border border-brand-border hover:border-[#024430]/35 transition min-h-[44px]">
                              {feature.actionLabel}
                              <ArrowRight className="w-3.5 h-3.5 text-[#066A4C]" />
                            </span>
                          </button>
                        )}
                      </Tilt3DCard>
                    </StaggerCard>
                  ))}
                </StaggerList>
              </div>
            </section>
          )}

          {images.length > 0 && (
            <section className="py-14 sm:py-20 bg-brand-surface border-b border-brand-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <SectionHeader
                  eyebrow="Visual Proof"
                  title="Service Delivery Gallery"
                  size="sm"
                  className="mb-8"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {images.map((img) => (
                    <div
                      key={img.src || img}
                      className="rounded-2xl overflow-hidden border border-brand-border bg-white aspect-[4/3]"
                    >
                      <img
                        src={img.src || img}
                        alt={img.alt || `${title} service delivery visual`}
                        className="w-full h-full object-cover"
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {processSteps.length > 0 && (
            <section className="py-14 sm:py-20 bg-white border-b border-brand-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <SectionHeader
                  eyebrow={processHeading.eyebrow || "Methodology"}
                  title={processHeading.title || "Our Execution Process"}
                  description={processHeading.description}
                  className="mb-10"
                />
                <ol
                  className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
                    processSteps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"
                  }`}
                >
                  {processSteps.map((step, idx) => (
                    <li
                      key={step.title || step}
                      className="p-5 rounded-2xl bg-brand-surface border border-brand-border"
                    >
                      <span className="text-2xl font-black font-mono text-[#024430]/35">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display font-bold text-brand-navy mt-2 mb-2">
                        {step.title || step}
                      </h3>
                      {step.description && (
                        <p className="text-xs text-brand-muted leading-relaxed">
                          {step.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {children}

          {/* Project Portfolio Section using genuine existing portfolio items */}
          <section className="py-14 sm:py-16 bg-[#F7FAFB] border-b border-[#CDE2E7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <SectionHeader
                eyebrow="Project Portfolio"
                title="Representative Solutions Delivered"
                description="Real software, web commerce, and search systems engineered by Yugantar Technologies for growing businesses."
                size="sm"
                className="mb-8"
              />
              <div className="grid md:grid-cols-3 gap-5">
                {portfolioProjects.map((project) => (
                  <article
                    key={project.id}
                    className="bg-white border border-[#CDE2E7] rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-[4px] bg-[#AFEAE4] text-[#024430]">
                          {project.categoryLabel}
                        </span>
                        <Layers className="w-4 h-4 text-[#4E6770]" aria-hidden />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#024430] mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#4E6770] mb-2">
                        {project.client}
                      </p>
                      <p className="text-sm text-[#4E6770] leading-relaxed mb-4">
                        {project.overview}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#ECF1F2]">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#E0F1F4]/70 text-[#024430]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Yugantar + Local Ahmedabad Coverage */}
          {showLocalCoverage && (
            <section className="py-14 sm:py-16 bg-white border-b border-[#CDE2E7]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#024430] mb-6">
                    Why Choose Yugantar Technologies
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {WHY_CHOOSE_ITEMS.map((item) => (
                      <div
                        key={item.title}
                        className="p-5 rounded-xl bg-[#F7FAFB] border border-[#CDE2E7]"
                      >
                        <div className="flex items-center gap-2 mb-2 text-[#024430]">
                          <ShieldCheck className="w-4 h-4 text-[#06D6A0]" />
                          <h3 className="font-display font-bold text-sm">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[#4E6770] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#E0F1F4] border border-[#CDE2E7] rounded-2xl p-6 sm:p-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#024430] bg-white px-3 py-1 rounded-[4px] border border-[#CDE2E7] mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    Memnagar &amp; Gurukul Road Headquarters
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#024430] mb-2">
                    Serving Businesses Across Ahmedabad
                  </h2>
                  <p className="text-xs sm:text-sm text-[#3D565F] leading-relaxed mb-4">
                    Located at{" "}
                    <strong className="text-[#024430]">
                      {SITE_CONFIG.address.shortDisplay}
                    </strong>{" "}
                    (relocated from Vijay Cross Road), we collaborate closely
                    with organizations across West and Central Ahmedabad:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SITE_CONFIG.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="text-xs font-semibold px-2.5 py-1 rounded bg-white text-[#024430] border border-[#CDE2E7]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Inline Conversion Contact Form */}
          {showInlineLeadForm && (
            <section
              id="service-inquiry-form"
              className="py-14 sm:py-16 bg-[#F7FAFB] border-b border-[#CDE2E7]"
            >
              <div className="max-w-5xl mx-auto px-4 sm:px-6">
                <div className="bg-white border border-[#CDE2E7] rounded-2xl p-6 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <span className="inline-block px-3 py-1 rounded-[4px] bg-[#AFEAE4] text-[#024430] text-xs font-bold">
                      Request Proposal
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#024430] leading-tight">
                      Discuss Your {consultationService} Project
                    </h2>
                    <p className="text-sm text-[#4E6770] leading-relaxed">
                      Share your requirements to receive a tailored roadmap,
                      deliverables checklist, and realistic timeline from our
                      Gurukul Road, Memnagar team.
                    </p>
                    <div className="pt-2 space-y-2.5 text-sm">
                      <a
                        href={PRIMARY_PHONE.href}
                        className="flex items-center gap-2 font-bold text-[#024430] hover:underline"
                      >
                        <Phone className="w-4 h-4 text-[#066A4C]" />
                        {PRIMARY_PHONE.label}
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-bold text-[#066A4C] hover:underline"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    {leadSubmitted && (
                      <div
                        role="status"
                        className="p-4 mb-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                      >
                        Thank you! Your consultation request for{" "}
                        <strong>{consultationService}</strong> has been
                        received. Our team will reach out shortly.
                      </div>
                    )}
                    {leadSubmitError && (
                      <div
                        role="alert"
                        className="p-4 mb-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold"
                      >
                        {leadSubmitError}
                      </div>
                    )}
                    <form onSubmit={handleInlineLeadSubmit} className="space-y-4" noValidate>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="service-lead-name"
                            className="block text-xs font-bold text-[#024430] mb-1"
                          >
                            Full Name *
                          </label>
                          <input
                            id="service-lead-name"
                            name="name"
                            type="text"
                            value={leadForm.name}
                            onChange={handleLeadChange}
                            placeholder="Your Name"
                            required
                            className="w-full rounded-[6px] border border-[#CDE2E7] bg-[#F7FAFB] px-3.5 py-2.5 text-sm outline-none focus:border-[#024430]"
                          />
                          {leadErrors.name && (
                            <p className="mt-1 text-xs text-rose-600">{leadErrors.name}</p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="service-lead-phone"
                            className="block text-xs font-bold text-[#024430] mb-1"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="service-lead-phone"
                            name="phone"
                            type="tel"
                            value={leadForm.phone}
                            onChange={handleLeadChange}
                            placeholder="10-digit mobile number"
                            maxLength={10}
                            inputMode="numeric"
                            required
                            className="w-full rounded-[6px] border border-[#CDE2E7] bg-[#F7FAFB] px-3.5 py-2.5 text-sm outline-none focus:border-[#024430]"
                          />
                          {leadErrors.phone && (
                            <p className="mt-1 text-xs text-rose-600">{leadErrors.phone}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="service-lead-email"
                          className="block text-xs font-bold text-[#024430] mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="service-lead-email"
                          name="email"
                          type="email"
                          value={leadForm.email}
                          onChange={handleLeadChange}
                          placeholder="you@company.com"
                          required
                          className="w-full rounded-[6px] border border-[#CDE2E7] bg-[#F7FAFB] px-3.5 py-2.5 text-sm outline-none focus:border-[#024430]"
                        />
                        {leadErrors.email && (
                          <p className="mt-1 text-xs text-rose-600">{leadErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="service-lead-message"
                          className="block text-xs font-bold text-[#024430] mb-1"
                        >
                          Project Goals / Scope
                        </label>
                        <textarea
                          id="service-lead-message"
                          name="message"
                          rows={3}
                          value={leadForm.message}
                          onChange={handleLeadChange}
                          placeholder={`Tell us about your ${consultationService.toLowerCase()} requirements...`}
                          className="w-full rounded-[6px] border border-[#CDE2E7] bg-[#F7FAFB] px-3.5 py-2.5 text-sm outline-none focus:border-[#024430] resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={leadSubmitting}
                        className="w-full sm:w-auto"
                      >
                        <Send className="w-4 h-4" />
                        {leadSubmitting ? "Submitting..." : "Get Free Quote"}
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="py-12 sm:py-16 bg-brand-surface border-b border-brand-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <h2 className="font-display text-lg sm:text-xl font-bold text-brand-navy mb-5">
                  Explore Related Services in Ahmedabad
                </h2>
                <div className="flex flex-wrap gap-3">
                  {related.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="px-4 py-2.5 rounded-xl bg-white border border-brand-border text-sm font-semibold text-brand-navy hover:text-[#024430] hover:border-[#024430]/40 transition min-h-[44px] inline-flex items-center"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Direct CTA Band */}
          <section className="py-14 sm:py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
              <div className="relative overflow-hidden rounded-[12px] bg-[#024430] text-white p-8 sm:p-12 text-center border border-[#066A4C]">
                <h2 className="relative font-display text-2xl sm:text-3xl font-bold text-[#FFE7BB] mb-3">
                  {ctaTitle || "Need This Service in Ahmedabad?"}
                </h2>
                <p className="relative text-slate-300 mb-8 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                  {ctaDescription ||
                    "Talk to our team at Gurukul Road, Memnagar for a practical consultation and custom project quote."}
                </p>
                <div className="relative flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-stretch sm:items-center">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                    onClick={openPrimaryBooking}
                  >
                    {ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-sm transition min-h-[48px]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Consultation
                  </a>
                  {bookingMode === "both" && (
                    <button
                      type="button"
                      onClick={openConsultation}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition min-h-[48px]"
                    >
                      Free Consultation
                    </button>
                  )}
                  {ctaSecondaryLink && (
                    <Link
                      to={ctaSecondaryLink.to}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition min-h-[48px]"
                    >
                      {ctaSecondaryLink.label}
                    </Link>
                  )}
                  <a
                    href={PRIMARY_PHONE.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition min-h-[48px]"
                  >
                    <Phone className="w-4 h-4 text-[#AFEAE4]" />
                    Call {PRIMARY_PHONE.label}
                  </a>
                  <a
                    href={SECONDARY_PHONE.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition min-h-[48px]"
                  >
                    {SECONDARY_PHONE.label}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {faqItems.length > 0 && (
            <div className="py-10 sm:py-14 bg-brand-surface border-t border-brand-border">
              <FAQSection
                items={faqItems}
                schemaId={schemaId}
                isLight
                themeColor={themeColor === "orange" ? "orange" : "blue"}
              />
            </div>
          )}
        </main>

        <FreeConsultationModal
          isOpen={isConsultationOpen}
          onClose={() => setIsConsultationOpen(false)}
          defaultService={consultationService}
        />

        <ServiceBookingModal
          service={bookingModal.service || defaultService}
          isOpen={bookingModal.isOpen}
          onClose={closeBooking}
        />

        <Footer />
      </div>
    </ServicePageContext.Provider>
  );
}
