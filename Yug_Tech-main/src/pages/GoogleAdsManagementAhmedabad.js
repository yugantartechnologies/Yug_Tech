import React, { useEffect } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { Search, Target, LineChart, Layers, ShieldCheck, Repeat } from "lucide-react";

const googleAdsFeatures = [
  {
    title: "High-Intent Google Search Campaigns",
    description:
      "Target buyers actively searching your services across Ahmedabad and commercial B2B markets using tight match-type structure.",
    icon: <Search />,
    points: ["Commercial keyword grouping", "Exact & phrase match control", "Negative keyword lists"],
  },
  {
    title: "Google Tag Manager & Conversion Setup",
    description:
      "Configure clean GA4 events and Google Ads conversion tags that count verified form submissions rather than random page views.",
    icon: <ShieldCheck />,
    points: ["GTM event architecture", "GA4 & Ads linking", "Verified form conversion tags"],
  },
  {
    title: "Google Display & Remarketing Funnels",
    description:
      "Stay visible to website visitors who compared your services without inquiring on their first visit.",
    icon: <Repeat />,
    points: ["Website audience lists", "Service-specific retargeting", "Frequency capping"],
  },
  {
    title: "Ad Copy, Extensions & Quality Score Tuning",
    description:
      "Write relevant responsive search ads with callouts, sitelinks, and structured snippets to lower cost per click.",
    icon: <Target />,
    points: ["Call & location extensions", "Landing page relevance tuning", "CTR optimization"],
  },
  {
    title: "Dedicated Conversion Landing Pages",
    description:
      "Pair paid search clicks with fast mobile landing pages built around your exact offer rather than slow homepages.",
    icon: <Layers />,
    link: { to: "/website-development-ahmedabad", label: "Explore Landing Page Dev" },
  },
  {
    title: "Weekly Search Term & CPL Reporting",
    description:
      "Transparent campaign ownership where you retain full account access and clear cost-per-lead insights.",
    icon: <LineChart />,
  },
];

const processSteps = [
  {
    title: "Keyword & Account Audit",
    description:
      "Analyze commercial search terms, competitor landscape, and wasted ad spend in existing Google Ads accounts.",
  },
  {
    title: "Conversion Tag & Landing Alignment",
    description:
      "Set up GTM conversion tracking and align dedicated landing page headlines with ad groups.",
  },
  {
    title: "Structured Campaign Launch",
    description:
      "Deploy geo-targeted search and remarketing campaigns with tight daily budget and location guardrails.",
  },
  {
    title: "Ongoing Search Term Pruning",
    description:
      "Exclude irrelevant queries weekly and scale winning ad groups based on real CRM lead quality.",
  },
];

const faqItems = [
  {
    question: "Will I retain full ownership of my Google Ads account?",
    answer:
      "Yes. Your Google Ads account, billing, and historical campaign data remain 100% under your company's ownership at all times.",
  },
  {
    question: "Can Google Ads target specific areas around Ahmedabad?",
    answer:
      "Yes. We can run city-wide campaigns across Ahmedabad or tighten radius targeting around commercial hubs like Memnagar, Navrangpura, Vastrapur, Bodakdev, and Satellite.",
  },
  {
    question: "How do you avoid wasting budget on irrelevant searches?",
    answer:
      "We structure tight keyword ad groups, use match-type discipline, review search term reports weekly, and continuously expand negative keyword exclusions.",
  },
  {
    question: "Should I run Google Ads alongside SEO?",
    answer:
      "Yes. Google Ads delivers immediate search demand while technical SEO compounds long-term organic visibility—see our SEO vs Google Ads guide on our blog.",
  },
];

export default function GoogleAdsManagementAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="Google Ads Management Services in Ahmedabad"
      subtitle="SEARCH PPC, REMARKETING & CONVERSION TRACKING"
      description="Capture high-intent buyers actively searching on Google with structured Search campaigns, negative keyword discipline, and verified conversion tracking by Yugantar Technologies."
      bookingService={{ title: "Google Ads Management", icon: "📢" }}
      bookingMode="service"
      portfolioCategories={["seo", "web"]}
      heroCtaLabel="Request Google Ads Audit"
      themeColor="orange"
      features={withBookingActions(googleAdsFeatures, {
        prefix: "Google Ads",
        icon: "📢",
        actionLabel: "Inquire Google Ads",
      })}
      featuresHeading={{
        eyebrow: "PPC Capabilities",
        title: "Structured Google Ads Management Deliverables",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Campaign Process",
        title: "Disciplined Search Campaign Execution",
      }}
      faqItems={faqItems}
      faqSchemaId="google-ads-faq-schema"
      ctaTitle="Ready to Capture High-Intent Google Search Leads?"
      ctaDescription="Talk to our Ahmedabad PPC team at Gurukul Road, Memnagar for a practical Google Ads & tracking audit."
      ctaLabel="Get Google Ads Audit"
    >
      <ServiceInternalLinks
        title="Complementary Performance & Organic Channels"
        description="Strengthen Paid Search efficiency with fast landing pages and organic SEO."
        links={[
          {
            to: "/performance-marketing-ahmedabad",
            title: "Performance Marketing Agency",
            description: "Unified Google Ads, Meta Ads, and CRO growth management.",
          },
          {
            to: "/meta-ads-management-ahmedabad",
            title: "Meta Ads Management",
            description: "Expand demand generation and retargeting on Facebook and Instagram.",
          },
          {
            to: "/seo-services-ahmedabad",
            title: "SEO Services Ahmedabad",
            description: "Turn winning paid keywords into long-term organic search rankings.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
