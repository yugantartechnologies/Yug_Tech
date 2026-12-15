import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceBookingModal from "../components/ServiceBookingModal";
import ServiceDetailModal from "../components/ServiceDetailModal";
import FreeConsultationModal from "../components/FreeConsultationModal";
import { Button, SectionHeader, Tilt3DCard, ArchitecturalGridPattern, EditorialCornerGraphic } from "../components/ui";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import FAQSection from "../components/FAQSection";
import useFaqByCategory from "../hooks/useFaqByCategory";
import { FAQ_CATEGORIES } from "../constants/faqDefaults";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Search,
  Megaphone,
  Target,
  Users,
  ShoppingCart,
  Smartphone,
  Gamepad2,
  MapPin,
  Check,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const serviceShowcases = [
  {
    title: "Full-Stack Web & E-Commerce Development",
    shortLabel: "Web Dev",
    category: "Custom Web Solutions",
    description: "Custom corporate portals, SaaS platforms, and fast, responsive storefronts.",
    image: "/images/services/web_1.jpg",
    backupImage: "/it_services_clean_showcase.jpg",
    tech: "Next.js 15 • React 19 • Tailwind",
    highlightPill: "Core Web Vitals Ready"
  },
  {
    title: "iOS & Android Mobile Applications",
    shortLabel: "Mobile Apps",
    category: "Mobile App Engineering",
    description: "Responsive cross-platform mobile apps built with React Native & Flutter with offline sync.",
    image: "/images/services/web_4.jpg",
    backupImage: "/it_services_hero.jpg",
    tech: "Flutter • React Native • Firebase",
    highlightPill: "Native Performance"
  },
  {
    title: "Technical SEO & Local Search Growth",
    shortLabel: "SEO Growth",
    category: "Search Engine Optimization",
    description: "Structured organic search audits, local Google Maps optimization, and authority building.",
    image: "/images/services/seo_1.jpg",
    backupImage: "/it_services_illustration.jpg",
    tech: "Technical SEO • GSC • Analytics",
    highlightPill: "Technical & Local SEO"
  },
  {
    title: "Enterprise Custom CRM & ERP Systems",
    shortLabel: "Enterprise ERP",
    category: "Business Software & Cloud",
    description: "Tailored business management software, automated pipelines, and scalable cloud APIs.",
    image: "/workspace.png",
    backupImage: "/images/services/web_3.jpg",
    tech: "Node.js • Python • PostgreSQL",
    highlightPill: "Role-Based Security"
  }
];

function ServicesHeroMockup() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % serviceShowcases.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = serviceShowcases[activeTab];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveTab((prev) => (prev === 0 ? serviceShowcases.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveTab((prev) => (prev + 1) % serviceShowcases.length);
  };

  return (
    <div className="w-full max-w-xl relative group text-left font-sans select-none">
      <div className="relative bg-white border border-[#CDE2E7] rounded-[12px] overflow-hidden shadow-[0_0_30px_rgba(14,41,50,0.08)]">
        <div className="relative h-72 sm:h-80 md:h-[340px] w-full overflow-hidden bg-[#F7FAFB]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={current.image}
                onError={(e) => {
                  if (current.backupImage && e.target.src !== current.backupImage) {
                    e.target.src = current.backupImage;
                  }
                }}
                alt={current.title}
                className="w-full h-full object-cover object-center"
                width={1280}
                height={720}
                loading={activeTab === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Service Image"
            className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] rounded-full bg-white/90 hover:bg-[#024430] text-[#024430] hover:text-[#FFE7BB] border border-[#CDE2E7] flex items-center justify-center transition-colors shadow-sm z-20"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Service Image"
            className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] rounded-full bg-white/90 hover:bg-[#024430] text-[#024430] hover:text-[#FFE7BB] border border-[#CDE2E7] flex items-center justify-center transition-colors shadow-sm z-20"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-2 bg-[#F7FAFB] border-t border-[#CDE2E7]">
          {serviceShowcases.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`min-h-[40px] py-2 px-2 rounded-[4px] text-[11px] sm:text-xs font-bold transition-colors text-center truncate cursor-pointer ${
                idx === activeTab
                  ? "bg-[#024430] text-[#FFE7BB]"
                  : "text-[#4E6770] hover:text-[#024430] hover:bg-[#E0F1F4]"
              }`}
              aria-pressed={idx === activeTab}
            >
              {s.shortLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [bookingModal, setBookingModal] = useState({ isOpen: false, service: null });
  const [detailModal, setDetailModal] = useState({ isOpen: false, service: null });
  const [freeConsultationOpen, setFreeConsultationOpen] = useState(false);
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });
  const faqItems = useFaqByCategory(FAQ_CATEGORIES.SERVICE);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBookService = (service) => setBookingModal({ isOpen: true, service });
  const handleCloseBookingModal = () => setBookingModal({ isOpen: false, service: null });

  const handleOpenDetailModal = (service) => setDetailModal({ isOpen: true, service });
  const handleCloseDetailModal = () => setDetailModal({ isOpen: false, service: null });

  const services = [
    {
      title: "Website Development",
      description: "Custom static, dynamic, landing page and e-commerce website development tailored for business growth.",
      icon: <Globe className="w-7 h-7" />,
      popular: true,
      features: [
        "High-conversion Landing Pages",
        "Dynamic & Static Web Apps",
        "Responsive Mobile & Desktop UI",
        "Fast Page Loading Speed",
        "Full Support & Maintenance"
      ],
      detailPath: "/website-development-ahmedabad"
    },
    {
      title: "SEO Services",
      description: "Complete search engine optimization to boost keyword rankings, organic traffic, and Google map visibility.",
      icon: <Search className="w-7 h-7" />,
      popular: true,
      features: [
        "Local Ahmedabad SEO Strategy",
        "Technical & On-Page SEO",
        "High-Authority Off-Page Backlinks",
        "Keyword Research & Competitor Analysis",
        "Monthly Ranking & Analytics Reports"
      ],
      detailPath: "/seo-services-ahmedabad"
    },
    {
      title: "Social Media Marketing Agency (SMM)",
      description: "Full-service social media marketing agency for Instagram Reels, Meta Ads, LinkedIn growth, and lead generation.",
      icon: <Megaphone className="w-7 h-7" />,
      popular: true,
      features: [
        "Instagram & Facebook Campaign Strategy",
        "Reels & Visual Content Creation",
        "Meta Ads & Audience Targeting",
        "Community & Lead Management",
        "Growth Tracking & ROI Reports"
      ],
      detailPath: "/social-media-marketing-ahmedabad"
    },
    {
      title: "Performance Marketing",
      description: "Data-driven Google Ads, Meta Ads, and PPC conversion campaigns engineered to maximize ROI and high-quality leads.",
      icon: <Target className="w-7 h-7" />,
      popular: true,
      features: [
        "Google Search & Display PPC Ads",
        "Meta Ads & Retargeting Funnels",
        "High-Converting Landing Page Setup",
        "Conversion Tracking & Pixel Setup",
        "Cost-Per-Lead (CPL) Optimization"
      ],
      detailPath: "/performance-marketing-ahmedabad"
    },
    {
      title: "Custom CRM & ERP Systems",
      description: "Custom Customer Relationship Management & ERP software to automate lead tracking, sales, and operations.",
      icon: <Users className="w-7 h-7" />,
      popular: true,
      features: [
        "Lead Management & Pipeline Tracking",
        "Automated Follow-ups & Reminders",
        "Sales Analytics & Custom Dashboards",
        "Client Communication History",
        "Team Access Control & Security"
      ],
      detailPath: "/crm-development-ahmedabad"
    },
    {
      title: "E-Commerce Development",
      description: "Secure, scalable online store development equipped with custom cart, payment gateways, and inventory management.",
      icon: <ShoppingCart className="w-7 h-7" />,
      popular: false,
      features: [
        "Custom Storefronts & Product Catalogs",
        "Razorpay & Stripe Payment Integration",
        "Order & Inventory Automation",
        "SEO-Optimized Product Pages",
        "Mobile-Friendly Shopping Cart"
      ],
      detailPath: "/ecommerce-development-ahmedabad"
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for Android and iOS engineered with modern UI/UX.",
      icon: <Smartphone className="w-7 h-7" />,
      popular: false,
      features: [
        "Android & iOS Apps (React Native / Flutter)",
        "Intuitive User Experience & Clean UI",
        "Push Notifications & API Backend",
        "Play Store & App Store Deployment",
        "Regular Updates & Maintenance"
      ],
      detailPath: "/mobile-app-development-ahmedabad"
    },
    {
      title: "Game Development",
      description: "Interactive 2D/3D games for web and mobile platforms with engaging graphics and multiplayer support.",
      icon: <Gamepad2 className="w-7 h-7" />,
      popular: false,
      features: [
        "2D & 3D Mobile & Web Games",
        "Unity & HTML5 Engine Development",
        "Custom Character & Level Design",
        "In-App Purchases & Monetization",
        "Performance Optimization"
      ]
    },
    {
      title: "Google Business Profile (GBP)",
      description: "Google Map ranking optimization and local profile management to drive direct calls and local inquiries.",
      icon: <MapPin className="w-7 h-7" />,
      popular: false,
      features: [
        "Google Maps Profile Setup & Audit",
        "Local Keyword & Bio Optimization",
        "Customer Review Management Support",
        "Weekly Business Posts & Gallery Updates",
        "Local Call & Lead Tracking"
      ],
      detailPath: "/google-business-profile-management-ahmedabad"
    }
  ];

  return (
    <div className="bg-brand-surface text-brand-text min-h-screen font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white pt-20 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6">
        <div className="relative overflow-hidden max-w-7xl mx-auto bg-[#E0F1F4] border border-[#CDE2E7] rounded-[18px] sm:rounded-[24px] lg:rounded-[32px] p-5 sm:p-10 lg:p-14 grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <ArchitecturalGridPattern className="absolute inset-0 text-[#024430]/[0.06]" />
          <EditorialCornerGraphic className="hidden lg:block absolute top-0 right-0 w-44 h-44 text-[#024430]/20 pointer-events-none" />
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5 text-left relative z-10">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-px bg-[#8EA4AC]" aria-hidden />
              <span className="text-xs sm:text-sm font-semibold text-[#4E6770]">
                IT &amp; Digital Solutions
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-display font-bold text-[#024430] tracking-tight leading-[1.14]">
              Transform your business with reliable IT &amp; digital services
            </h1>

            <p className="text-[#3D565F] text-sm sm:text-base max-w-2xl leading-relaxed">
              From web development and local SEO to custom CRM automation and
              mobile applications, Yugantar Technologies builds high-impact
              digital solutions for businesses in Ahmedabad.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                Book Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Button>

              <a
                href="tel:+919054372690"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#024430] bg-white hover:bg-[#024430] text-[#024430] hover:text-[#FFE7BB] px-5 py-3 rounded-[4px] font-bold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call: +91 9054372690</span>
              </a>
            </div>
          </div>

          {/* Right Image Frame */}
          <div className="lg:col-span-5 flex justify-center relative z-10">
            <Tilt3DCard>
              <ServicesHeroMockup />
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        
        <SectionHeader
          eyebrow="Our Complete Offerings"
          title="Explore Production-Grade IT Services"
          description="Comprehensive technology, marketing, and software engineering services designed to scale your business."
          className="mb-16"
        />

        {/* 3-Column Equal Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              style={{
                transitionDelay: `${index * 45}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(18px)",
              }}
              className="transition-all duration-500 ease-out"
            >
              <Tilt3DCard>
                <div className="group h-full relative overflow-hidden bg-white border border-[#CDE2E7] hover:border-[#024430]/35 rounded-[10px] p-7 shadow-none hover:shadow-[0_14px_30px_rgba(14,41,50,0.08)] flex flex-col justify-between cursor-pointer transition-all duration-200">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[#024430] transition-all duration-300 ease-out"
                  />
                  <div>
                    {/* Popular Badge & Icon Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-[8px] bg-[#E0F1F4] border border-[#CDE2E7] text-[#024430] flex items-center justify-center transition-all duration-200 group-hover:bg-[#024430] group-hover:text-[#FFE7BB] group-hover:scale-105 [&_svg]:w-6 [&_svg]:h-6">
                        {service.icon}
                      </div>

                      {service.popular && (
                        <span className="px-2.5 py-1 text-[11px] font-bold rounded-[4px] bg-[#AFEAE4] text-[#024430]">
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Service Title */}
                    <h3 className="font-display text-xl font-bold text-[#024430] tracking-tight mb-2.5">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[#4E6770] text-sm leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Feature Bullet List */}
                    <ul className="space-y-2.5 mb-7">
                      {service.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[#3D565F] text-xs sm:text-sm font-medium">
                          <Check className="w-4 h-4 text-[#066A4C] flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons - Rendered Uniformly on ALL Cards */}
                  <div className="space-y-2.5 pt-4 border-t border-[#ECF1F2] mt-auto">
                    <Button fullWidth onClick={() => handleBookService(service)}>
                      Book Service
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <button
                      onClick={() => handleOpenDetailModal(service)}
                      className="w-full inline-flex items-center justify-center gap-2 border border-[#CDE2E7] hover:border-[#024430] bg-[#F7FAFB] hover:bg-[#E0F1F4] text-[#024430] font-semibold py-2.5 px-4 rounded-[4px] transition-colors text-xs text-center cursor-pointer"
                    >
                      View Service Details
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="relative overflow-hidden bg-[#024430] rounded-[12px] p-6 sm:p-14 text-center border border-[#066A4C]">

          <div className="max-w-2xl mx-auto space-y-5 relative z-10">
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#FFE7BB] tracking-tight leading-tight">
              Ready to Accelerate Your Digital Growth?
            </h3>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Partner with Yugantar Technologies for custom web apps, SEO growth, and automated CRM solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => setFreeConsultationOpen(true)}
                className="bg-[#FFE7BB] hover:bg-white text-[#024430] font-bold text-sm px-6 py-3.5 rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+919054372690"
                className="border border-white/25 hover:border-[#FFE7BB] bg-transparent hover:bg-white/10 text-white font-semibold px-5 py-3.5 rounded-[4px] transition-colors inline-flex items-center justify-center gap-2 text-sm"
              >
                <PhoneCall className="w-4 h-4 text-[#AFEAE4]" />
                <span>Call: +91 9054372690</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <ServiceBookingModal
        service={bookingModal.service}
        isOpen={bookingModal.isOpen}
        onClose={handleCloseBookingModal}
      />

      {/* Free Consultation Modal */}
      <FreeConsultationModal
        isOpen={freeConsultationOpen}
        onClose={() => setFreeConsultationOpen(false)}
        defaultService="General Consultation"
      />

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={detailModal.service}
        isOpen={detailModal.isOpen}
        onClose={handleCloseDetailModal}
        onBookNow={(service) => handleBookService(service)}
      />

      {/* FAQ Accordion */}
      <FAQSection items={faqItems} schemaId="services-faq-schema" />

      <Footer />
    </div>
  );
}