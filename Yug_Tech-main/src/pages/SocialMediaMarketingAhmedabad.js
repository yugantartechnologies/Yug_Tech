import React from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import {
  HeroImageSlider,
  ServiceToolsGrid,
  ServiceBenefitsGrid,
  ServiceInternalLinks,
  withBookingActions,
} from "../components/ServiceLandingSections";
import {
  Megaphone,
  PenTool,
  Target,
  Video,
  Users,
  Shield,
  Send,
  MessageSquare,
} from "lucide-react";

const heroSlides = [
  { url: "/images/services/smm_1.jpg", alt: "Mobile Social Media Strategy & Interface" },
  { url: "/images/services/smm_2.jpg", alt: "Digital Marketing Campaign Planning" },
  { url: "/images/services/smm_3.jpg", alt: "Paid Advertising & Multi-Channel Marketing" },
  { url: "/images/services/smm_4.jpg", alt: "Content Creation & Campaign Optimization" },
  { url: "/images/services/smm_5.jpg", alt: "Creative Agency Brand Strategy" },
];

const offerings = [
  {
    title: "Social Media Management (SMM)",
    description:
      "Manage accounts on Instagram, Facebook, and LinkedIn with continuous visual scheduling, matching your brand layout guidelines.",
    icon: <Users />,
    points: ["Custom post planning", "Captions & hashtag audits", "Continuous content calendars", "Multi-profile synchronization"],
  },
  {
    title: "Creative Content Design & Copywriting",
    description:
      "Design premium corporate graphics, visual banners, and write brand copy that connects with your target audience.",
    icon: <PenTool />,
    points: ["Custom graphic grids", "Corporate branding templates", "High-conversion caption writing", "Carousel post structures"],
  },
  {
    title: "Targeted Paid Ad Campaigns",
    description:
      "Create and optimize Meta Ads (Facebook & Instagram) and LinkedIn ads, targeting relevant demographics and search profiles.",
    icon: <Target />,
    points: ["Demographic & location filters", "Lead capture forms setup", "Pixel tracking configuration", "Daily budget optimization"],
  },
  {
    title: "Vertical Reels & Video Marketing",
    description:
      "Script, storyboard, and edit viral short-form videos and vertical reels designed to capture organic reach.",
    icon: <Video />,
    points: ["Reels & Shorts editing", "Scriptboarding & hooks research", "Trending audio selection", "Call-to-action prompts"],
  },
  {
    title: "Customer Engagement & Support",
    description:
      "Monitor message requests, respond to comments, and manage brand sentiment to convert fans into direct buyers.",
    icon: <MessageSquare />,
    points: ["Comment reply scripts", "Direct message filters", "Review monitoring logs", "Customer feedback synchronization"],
  },
  {
    title: "Influencer Campaigns & Outreach",
    description:
      "Connect with local influencers in Ahmedabad to expand brand reach and run promotional events.",
    icon: <Megaphone />,
    points: ["Influencer selection audits", "Outreach & negotiations", "Content approval grids", "Campaign tracking logs"],
  },
];

const processSteps = [
  {
    title: "Competitor & Avatar Research",
    description:
      "We audit your social footprints, analyze competitive handles, and build a targeted buyer persona representing your prospects.",
  },
  {
    title: "Style & Calendar Drafting",
    description:
      "We design a custom visual theme layout, map typography schemes, and draft a 30-day post calendar detailing copy and visual concepts.",
  },
  {
    title: "Graphic & Video Editing",
    description:
      "Our creative designers build visual banners and compile short reels using professional transitions and sync audio tracks.",
  },
  {
    title: "Ad Setup & Deploying",
    description:
      "We map target audience parameters in Ads Manager, configure tracking pixels, set up lead forms, and deploy daily ad budgets.",
  },
  {
    title: "Weekly Review & Scale",
    description:
      "We monitor cost-per-lead (CPL) statistics, identify top-performing graphics, and optimize ad metrics to increase conversion rates.",
  },
];

const toolsets = {
  "Ad Dashboards": ["Meta Ads Manager", "LinkedIn Campaign Manager", "Google Ads Panel", "TikTok Ads Hub"],
  "Creative Tools": ["Canva Pro Platform", "Adobe Creative Cloud", "Figma Design Tool", "CapCut / Premiere Pro"],
  "Publish & Monitor": ["Buffer Scheduler", "Hootsuite Console", "Meta Business Suite", "Analytics Logs"],
};

const benefits = [
  { title: "Targeted Paid Lead Ads", desc: "We design conversion-optimized forms that capture active sales prospects on Meta and LinkedIn.", icon: <Send /> },
  { title: "Brand Cohesive Aesthetics", desc: "Our graphic designers maintain consistent colors, layouts, and typography across all post grids.", icon: <PenTool /> },
  { title: "Cost-Per-Lead Audits", desc: "We review CTR and CPL stats weekly to ensure maximum return on advertising budgets.", icon: <Megaphone /> },
  { title: "Content Verification", desc: "We share draft calendar proposals so you can review copy and visual updates before launch.", icon: <Shield /> },
];

const internalLinks = [
  {
    to: "/seo-services-ahmedabad",
    title: "SEO Services Ahmedabad",
    description: "Capture high-intent searchers actively looking for your products or services on Google search.",
  },
  {
    to: "/website-development-ahmedabad",
    title: "Website Development",
    description: "Direct your social followers to a fast, responsive corporate website built on modern architecture.",
  },
  {
    to: "/digital-marketing-ahmedabad",
    title: "Digital Marketing Agency",
    description: "Coordinate full-funnel digital campaigns with unified analytics, creative messaging, and clear reporting.",
  },
];

const faqItems = [
  {
    question: "Which social media platforms are ideal for my business?",
    answer:
      "B2C operations (such as fashion, food, retail, and academy courses) generate higher engagement on Instagram and Facebook. B2B systems (like IT services, logistics, and manufacturing) benefit from LinkedIn updates, structured posts, and B2B paid campaigns.",
  },
  {
    question: "How often will you publish posts on our profiles?",
    answer:
      "Usually, we publish 3 to 5 custom posts per week, featuring single images, carousels, and vertical reels. We customize posting frequencies based on your package structure and target reach goals.",
  },
  {
    question: "What is the difference between organic updates and paid ads?",
    answer:
      "Organic updates build brand credibility, share corporate values, and engage your current audience. Paid ad campaigns bypass algorithmic delays, projecting your services directly to target demographics to capture active inquiries.",
  },
  {
    question: "Do you create scripts and edit videos for Instagram Reels?",
    answer:
      "Yes, absolutely. We research viral hooks, write video scripts, select matching sounds, and edit reels to ensure maximum retention and engagement.",
  },
  {
    question: "Do you provide monthly reports on ad performance and lead generation?",
    answer:
      "Yes. We track key performance indicators such as total impressions, click-through rates (CTR), cost-per-click (CPC), and cost-per-lead (CPL). These details are compiled into a simple PDF report every month.",
  },
];

export default function SocialMediaMarketingAhmedabad() {
  return (
    <ServicePageTemplate
      title="Social Media Marketing Agency in Ahmedabad"
      subtitle="Social Media Agency Ahmedabad"
      description="Build your brand's online presence with social media marketing services from Yugantar Technologies in Ahmedabad. We design custom graphic post grids, develop audience-focused content calendars, manage social accounts across Meta and LinkedIn, and analyze campaign performance to drive genuine business awareness."
      bookingService={{ title: "Social Media Marketing" }}
      bookingMode="service"
      heroCtaLabel="Discuss Social Media Strategy"
      heroVisual={<HeroImageSlider slides={heroSlides} />}
      features={withBookingActions(offerings, {
        prefix: "SMM",
        actionLabel: "Request Consultation",
      })}
      featuresHeading={{
        eyebrow: "Our Offerings",
        title: "Professional Social Media Campaigns",
        description:
          "We manage all dimensions of brand storytelling, graphic grids, and paid target advertising formats.",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Our Execution Flow",
        title: "Social Media Strategy Roadmap",
        description:
          "We translate conceptual goals into active engagements following a structured calendar roadmap.",
      }}
      faqItems={faqItems}
      faqSchemaId="smm-services-faq-schema"
      themeColor="blue"
      ctaTitle="Ready to Accelerate Your Social Channels?"
      ctaDescription="Connect with social media marketing strategists in Ahmedabad. Let us deploy paid campaigns and creative content assets to build active leads."
      ctaLabel="Request Custom Campaign Plan"
    >
      <ServiceToolsGrid title="Our Marketing & Design Platforms" groups={toolsets} />
      <ServiceBenefitsGrid
        title="Why Partner with Yugantar for SMM"
        description="We design target social campaigns that increase visibility and conversions."
        benefits={benefits}
      />
      <ServiceInternalLinks
        title="Integrated Digital Growth Channels"
        description="Social media engagement converts even higher when paired with high-intent search visibility and a modern corporate website:"
        links={internalLinks}
      />
    </ServicePageTemplate>
  );
}
