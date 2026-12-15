import React, { useEffect, useState } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { BarChart3, Zap, DollarSign, Filter, CheckCircle2 } from "lucide-react";
import { FaGoogle, FaMeta } from "react-icons/fa6";

function PerformanceArchitectureVisual() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 2);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-md relative group text-left font-sans select-none">
      <div className="bg-[#024430] border border-[#066A4C] rounded-2xl p-5 shadow-xl text-white">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/15">
          <span className="text-xs font-bold uppercase tracking-wider text-[#AFEAE4]">
            Conversion Framework
          </span>
          <div className="flex gap-1.5">
            {["Google Ads", "Meta Funnel"].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition ${
                  activeTab === idx
                    ? "bg-[#FFE7BB] text-[#024430]"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 0 ? (
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#FFE7BB]">
              High-Intent Search Capture
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              Structured Search &amp; Performance Max campaigns mapped to
              dedicated landing pages with clean GTM conversion events.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-100">
              {[
                "Exact & phrase-match keyword segmentation",
                "Weekly negative keyword budget hygiene",
                "Form & call conversion tracking (GA4 + Ads)",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#AFEAE4] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#FFE7BB]">
              Meta Discovery &amp; Remarketing
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              Geo-targeted Facebook &amp; Instagram campaigns built for local
              Ahmedabad lead quality and full-funnel retargeting.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-100">
              {[
                "Hyper-local radius targeting across Ahmedabad",
                "Creative hook & offer variation testing",
                "Confirmed lead submission Pixel tracking",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#AFEAE4] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

const performanceFeatures = [
  {
    title: "Google Search & PPC Ads",
    description:
      "Capture high-intent search queries across Ahmedabad and Gujarat with structured keyword ad groups.",
    icon: <FaGoogle />,
    link: { to: "/google-ads-management-ahmedabad", label: "Explore Google Ads Services" },
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    description:
      "Run location-targeted lead campaigns, visual creatives, and retargeting sequences across Instagram and Facebook.",
    icon: <FaMeta />,
    link: { to: "/meta-ads-management-ahmedabad", label: "Explore Meta Ads Services" },
  },
  {
    title: "Conversion Landing Pages",
    description:
      "Fast, mobile-first landing pages engineered with persuasive offers and instant inquiry capture.",
    icon: <Zap />,
    link: { to: "/website-development-ahmedabad", label: "Website & Landing Page Dev" },
  },
  {
    title: "GTM, GA4 & Pixel Tracking",
    description:
      "Accurate event attribution firing confirmed conversions only on validated lead submissions.",
    icon: <BarChart3 />,
  },
  {
    title: "Lead Cost & Quality Optimization",
    description:
      "Continuous creative testing, search-term pruning, and bidding refinement focused on qualified sales inquiries.",
    icon: <DollarSign />,
  },
  {
    title: "CRM Pipeline & Remarketing Sync",
    description:
      "Connect ad leads cleanly with your sales follow-up CRM and re-engage non-converting visitors.",
    icon: <Filter />,
    link: { to: "/crm-development-ahmedabad", label: "Custom CRM Development" },
  },
];

const processSteps = [
  {
    title: "Offer & Funnel Audit",
    description:
      "Review historical ad accounts, landing page speed, analytics tags, and sales qualification criteria.",
  },
  {
    title: "Tracking & Landing Setup",
    description:
      "Implement GTM, GA4, Google Ads conversion tags, Meta Pixel, and dedicated fast-loading landing pages.",
  },
  {
    title: "Campaign Architecture",
    description:
      "Launch segmented Google Search and Meta Ads campaigns targeting Memnagar, Ahmedabad, and priority markets.",
  },
  {
    title: "Search Term & Creative Tuning",
    description:
      "Optimize ads weekly using lead quality feedback rather than vanity click metrics.",
  },
];

const faqItems = [
  {
    question: "What is Performance Marketing?",
    answer:
      "Performance marketing focuses on measurable customer acquisition such as qualified lead submissions, consultation bookings, and sales rather than unmeasured brand impressions.",
  },
  {
    question: "Which platforms do you manage for performance ads?",
    answer:
      "We manage Google Search Ads, Performance Max, Google Display remarketing, Meta Ads (Instagram Reels, Stories, Facebook Feed), and connected landing pages.",
  },
  {
    question: "How do you avoid counting accidental clicks as conversions?",
    answer:
      "We configure tracking so only completed inquiry forms trigger primary lead conversions, while button taps (WhatsApp or phone) are tracked separately as engagement events.",
  },
  {
    question: "Where is Yugantar Technologies located in Ahmedabad?",
    answer:
      "Our office is at A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat, India. Call or WhatsApp us at +91 9054372690.",
  },
];

export default function PerformanceMarketingAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="Performance Marketing Agency in Ahmedabad"
      subtitle="GOOGLE ADS, META ADS & CONVERSION TRACKING"
      description="Scale predictable business leads with structured Google Ads, Meta Paid Campaigns, conversion landing pages, and clean analytics tracking managed by Yugantar Technologies."
      bookingService={{ title: "Performance Marketing Services" }}
      bookingMode="service"
      portfolioCategories={["seo", "crm", "web"]}
      heroCtaLabel="Get Free Campaign Audit"
      heroVisual={<PerformanceArchitectureVisual />}
      features={withBookingActions(performanceFeatures, {
        prefix: "Performance",
        actionLabel: "Request Campaign Audit",
      })}
      featuresHeading={{
        eyebrow: "Paid Growth Channels",
        title: "Performance Marketing Capabilities",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Execution Workflow",
        title: "How We Launch & Optimize Campaigns",
      }}
      faqItems={faqItems}
      faqSchemaId="performance-faq-schema"
      themeColor="orange"
      ctaTitle="Ready to Scale Qualified Business Leads?"
      ctaDescription="Schedule a campaign and tracking review with our Memnagar, Gurukul Road team to align ad spend with measurable inquiries."
      ctaLabel="Get Free Campaign Audit"
    >
      <ServiceInternalLinks
        title="Connect Paid Campaigns with Full-Funnel Channels"
        description="Pair performance ads with specialized organic search and CRM systems."
        links={[
          {
            to: "/google-ads-management-ahmedabad",
            title: "Google Ads Management",
            description: "High-intent Search, Display, and remarketing campaign management in Ahmedabad.",
          },
          {
            to: "/meta-ads-management-ahmedabad",
            title: "Meta Ads Management",
            description: "Targeted Instagram and Facebook creative campaigns paired with Pixel tracking.",
          },
          {
            to: "/seo-services-ahmedabad",
            title: "SEO Services Ahmedabad",
            description: "Build compounding organic Google visibility alongside paid acquisition.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
