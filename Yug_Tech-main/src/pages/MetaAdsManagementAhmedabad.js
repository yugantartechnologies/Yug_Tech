import React, { useEffect } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { Target, Video, Users, MessageCircle, BarChart3, ShieldCheck } from "lucide-react";

const metaAdsFeatures = [
  {
    title: "Facebook & Instagram Lead Campaigns",
    description:
      "Reach local decision-makers and consumers in Ahmedabad using geo-targeted feed, Reels, and Stories placements.",
    icon: <Target />,
    points: ["Local radius targeting", "Instant form & website flows", "Intent qualification questions"],
  },
  {
    title: "Meta Pixel & Event Attribution",
    description:
      "Configure Meta Pixel PageView and Lead conversion events accurately on validated form submissions.",
    icon: <ShieldCheck />,
    points: ["Clean Pixel initialization", "Lead conversion optimization", "Audience event segmentation"],
  },
  {
    title: "Ad Creatives, Carousels & Reels Hooks",
    description:
      "Design clear static banners, carousels, and short vertical video creatives built to stop scrolling.",
    icon: <Video />,
    points: ["Offer-led visual hierarchy", "Multiple headline & creative hooks", "Consistent brand guidelines"],
  },
  {
    title: "Full-Funnel Retargeting Sequences",
    description:
      "Re-engage Instagram engagers, video viewers, and website visitors with proof-driven consultation ads.",
    icon: <Users />,
    points: ["Website custom audiences", "Video & IG engager pools", "Lookalike expansion testing"],
  },
  {
    title: "Click-to-WhatsApp & CRM Flows",
    description:
      "Route inquiries directly to WhatsApp conversations or automated CRM lead pipelines for faster callbacks.",
    icon: <MessageCircle />,
    link: { to: "/crm-development-ahmedabad", label: "Explore Lead CRM Integration" },
  },
  {
    title: "Creative Fatigue & Lead Quality Reviews",
    description:
      "Monitor cost-per-lead trends alongside actual inquiry quality to refresh creatives before fatigue sets in.",
    icon: <BarChart3 />,
  },
];

const processSteps = [
  {
    title: "Offer & Audience Blueprint",
    description:
      "Define ideal customer personas, geographic zones across Ahmedabad, and compelling consultation or product hooks.",
  },
  {
    title: "Pixel & Funnel Integration",
    description:
      "Configure Meta Pixel lead events, UTMs, and landing pages so every inquiry attributes cleanly.",
  },
  {
    title: "Creative Production & Split Tests",
    description:
      "Launch controlled creative and audience tests across Instagram and Facebook placements.",
  },
  {
    title: "Qualification & Retargeting Scale",
    description:
      "Scale top-performing creatives and refine lead forms using real sales qualification feedback.",
  },
];

const faqItems = [
  {
    question: "Should we use Meta Instant Forms or send traffic to our website?",
    answer:
      "Website landing pages often yield higher-intent inquiries when load speed is fast, whereas Meta Instant Forms work well for quick mobile capture with qualifying questions. We test both based on your offer.",
  },
  {
    question: "Can we target only Memnagar, Vastrapur, Bodakdev, or specific Ahmedabad zones?",
    answer:
      "Yes. Meta Ads Manager supports city-wide and pin-drop radius targeting so local clinics, institutes, showrooms, and service providers focus spend strictly on serviceable neighborhoods.",
  },
  {
    question: "How is Meta Pixel connected to lead tracking?",
    answer:
      "We configure Meta Pixel via environment configuration so only confirmed form submissions fire the Lead conversion event.",
  },
  {
    question: "Who manages ad creatives and copywriting?",
    answer:
      "Our creative and performance marketing team at Gurukul Road, Memnagar handles ad copy, graphic layouts, and testing cycles aligned with your brand.",
  },
];

export default function MetaAdsManagementAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="Meta Ads Management in Ahmedabad"
      subtitle="INSTAGRAM & FACEBOOK LEAD GENERATION ADS"
      description="Generate consistent local and B2B inquiries across Instagram and Facebook with structured creative testing, geo-targeting, and Meta Pixel conversion tracking."
      bookingService={{ title: "Meta Ads Management" }}
      bookingMode="service"
      portfolioCategories={["seo", "web"]}
      heroCtaLabel="Plan Your Meta Ad Funnel"
      themeColor="orange"
      features={withBookingActions(metaAdsFeatures, {
        prefix: "Meta Ads",
        actionLabel: "Request Meta Strategy",
      })}
      featuresHeading={{
        eyebrow: "Paid Social Growth",
        title: "Meta Ads Campaign & Creative Deliverables",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Campaign Framework",
        title: "How We Build Profitable Meta Ad Funnels",
      }}
      faqItems={faqItems}
      faqSchemaId="meta-ads-faq-schema"
      ctaTitle="Ready to Scale Local Inquiries on Instagram & Facebook?"
      ctaDescription="Connect with our Gurukul Road, Memnagar team to audit your creatives, Pixel tracking, and lead funnel."
      ctaLabel="Launch Meta Ads Consultation"
    >
      <ServiceInternalLinks
        title="Pair Meta Ads with Organic & Search Systems"
        description="Turn paid social awareness into long-term brand authority and captured search demand."
        links={[
          {
            to: "/social-media-marketing-ahmedabad",
            title: "Social Media Marketing",
            description: "Organic content calendars, Reels production, and brand management.",
          },
          {
            to: "/google-ads-management-ahmedabad",
            title: "Google Ads Management",
            description: "Capture bottom-of-funnel searchers actively looking for your solution.",
          },
          {
            to: "/performance-marketing-ahmedabad",
            title: "Performance Marketing Agency",
            description: "Full-funnel Google + Meta paid acquisition strategy.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
