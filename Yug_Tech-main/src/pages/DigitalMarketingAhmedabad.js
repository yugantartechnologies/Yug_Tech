import React from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { Megaphone, Search, Globe, MapPin, Layers } from "lucide-react";

const corePillars = [
  {
    title: "Search Engine Optimization (SEO)",
    slug: "/seo-services-ahmedabad",
    description:
      "Improve organic visibility on Google for commercial and local searches without recurring ad costs.",
    icon: <Search className="w-6 h-6" />,
    features: [
      "Technical website audits & crawl fixes",
      "High-intent keyword research",
      "On-page content optimization",
      "Local SEO & Google Maps optimization",
    ],
  },
  {
    title: "Custom Website Development",
    slug: "/website-development-ahmedabad",
    description:
      "A fast, responsive, and trustworthy digital storefront engineered to convert visitors into qualified inquiries.",
    icon: <Globe className="w-6 h-6" />,
    features: [
      "Mobile-first responsive design",
      "Fast loading times & clean code",
      "Conversion-focused landing pages",
      "Technical SEO foundations built-in",
    ],
  },
  {
    title: "Social Media Marketing (SMM)",
    slug: "/social-media-marketing-ahmedabad",
    description:
      "Build authentic brand awareness, community trust, and multi-channel engagement across Meta, Instagram, and LinkedIn.",
    icon: <Megaphone className="w-6 h-6" />,
    features: [
      "Content calendar & monthly planning",
      "High-quality graphic design & creatives",
      "Audience-focused brand messaging",
      "Multi-platform campaign analysis",
    ],
  },
  {
    title: "Google Business Profile & Local Growth",
    slug: "/google-business-profile-management-ahmedabad",
    description:
      "Strengthen local map pack visibility in Ahmedabad and help nearby customers discover and contact your business.",
    icon: <MapPin className="w-6 h-6" />,
    features: [
      "Profile setup & complete audit",
      "Localized category & bio optimization",
      "Review management strategies",
      "Regular local posts & photo updates",
    ],
  },
];

const methodologySteps = [
  {
    title: "Discovery & Market Research",
    description:
      "We analyze your business model, target market in Ahmedabad and beyond, key competitors, and historical website performance.",
  },
  {
    title: "Channel & Funnel Strategy",
    description:
      "Rather than treating channels in silos, we architect an integrated pipeline where SEO, website design, and social media reinforce each other.",
  },
  {
    title: "Implementation & Execution",
    description:
      "Our team implements technical website enhancements, on-page optimization, content production schedules, and localized profile signals.",
  },
  {
    title: "Performance Monitoring & Reporting",
    description:
      "We monitor Search Console impressions, organic positions, and user inquiries, delivering transparent monthly insights without jargon.",
  },
];

const faqItems = [
  {
    question: "Why should my business invest in an integrated digital marketing strategy?",
    answer:
      "Digital channels work best in synergy. SEO drives high-intent organic visitors, your website provides the speed and credibility needed to convert them into inquiries, and social media builds the continuous brand proof and trust that shortens decision cycles.",
  },
  {
    question: "How long does digital marketing take to produce measurable results?",
    answer:
      "Website improvements and local profile optimizations can drive enhanced engagement within weeks. Sustainable SEO rankings generally mature over 3 to 6 months of steady optimization. We establish realistic benchmarks from day one.",
  },
  {
    question: "Does Yugantar Technologies handle both B2B and B2C digital marketing?",
    answer:
      "Yes. We tailor our strategy to your audience. For B2B businesses, we emphasize technical SEO, high-value service pages, and LinkedIn positioning. For consumer-facing businesses, we emphasize local SEO, Google Maps presence, and visual social campaigns.",
  },
  {
    question: "How do we get started with your digital marketing services?",
    answer:
      "Reach out through our inquiry form or call +91 9054372690. We will schedule a direct consultation, review your current digital assets, and propose a transparent scope of work aligned with your commercial goals.",
  },
];

const engineChannels = [
  { code: "SEO", title: "Organic Search Discovery", subtitle: "High-intent client searchers", tag: "Inbound" },
  { code: "WEB", title: "Corporate Website Conversion", subtitle: "Fast, credible digital experience", tag: "Conversion" },
  { code: "SMM", title: "Brand Social Authority", subtitle: "Active community engagement", tag: "Retention" },
];

/** Static "unified marketing engine" card shown beside the hero text. */
function MarketingEngineVisual() {
  return (
    <div className="w-full max-w-md bg-brand-deepnavy text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-brand-cyan" />
          <span className="font-bold text-sm">Unified Marketing Engine</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Active Ecosystem
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {engineChannels.map((channel) => (
          <div
            key={channel.code}
            className="p-3.5 rounded-xl bg-brand-navy border border-white/10 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-orange/20 text-brand-orange flex items-center justify-center font-bold text-xs">
                {channel.code}
              </div>
              <div>
                <p className="text-xs font-bold text-white">{channel.title}</p>
                <p className="text-[11px] text-slate-400">{channel.subtitle}</p>
              </div>
            </div>
            <span className="text-xs text-brand-cyan font-bold">{channel.tag}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 text-center">
        <p className="text-xs text-slate-400">
          Data-backed strategies crafted in{" "}
          <span className="text-white font-semibold">Ahmedabad, Gujarat</span>
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingAhmedabad() {
  return (
    <ServicePageTemplate
      title="Digital Marketing Services for Growing Businesses"
      subtitle="Digital Marketing Solutions Ahmedabad"
      description="Explore digital marketing solutions from Yugantar Technologies, including SEO, website development, and social media marketing in Ahmedabad. We build unified digital strategies designed to attract target audiences, improve online visibility, and generate qualified commercial enquiries."
      bookingService={{ title: "Digital Marketing Strategy" }}
      bookingMode="service"
      heroCtaLabel="Discuss Your Marketing Goals"
      heroVisual={<MarketingEngineVisual />}
      features={corePillars.map(({ title, slug, description, icon, features }) => ({
        title,
        description,
        icon,
        points: features,
        link: { to: slug, label: "Explore Service Page" },
        actionLabel: "Get Consultation",
        actionService: { title },
      }))}
      featuresHeading={{
        eyebrow: "Core Capabilities",
        title: "Our Core Digital Marketing Pillars",
        description:
          "We focus on the essential pillars that genuinely build commercial value, discoverability, and sales pipeline for your business.",
      }}
      processSteps={methodologySteps}
      processHeading={{
        eyebrow: "Execution Process",
        title: "How We Work with Clients",
        description:
          "Our structured approach ensures complete alignment from initial audit through ongoing iteration.",
      }}
      faqItems={faqItems}
      faqSchemaId="digital-marketing-faq-schema"
      themeColor="blue"
      ctaTitle="Ready to Accelerate Your Digital Growth?"
      ctaDescription="Connect with Yugantar Technologies in Memnagar, Ahmedabad. Let us evaluate your current presence and map a strategy that produces tangible commercial enquiries."
      ctaLabel="Book Strategy Consultation"
      ctaSecondaryLink={{ label: "Contact Our Team", to: "/contact" }}
    />
  );
}
