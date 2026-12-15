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
  Search,
  Compass,
  Link as LinkIcon,
  MapPin,
  LineChart,
  Cpu,
  Zap,
  Shield,
  Smartphone,
  Activity,
} from "lucide-react";

const heroSlides = [
  { url: "/images/services/seo_1.jpg", alt: "Data Analytics & Search Growth Dashboard" },
  { url: "/images/services/seo_2.jpg", alt: "Search Performance Metrics & Keyword Visibility" },
  { url: "/images/services/seo_3.jpg", alt: "Organic Keyword Growth Tracking" },
  { url: "/images/services/seo_4.jpg", alt: "Google Local Search Strategy & Audits" },
  { url: "/images/services/seo_5.jpg", alt: "Technical Search Performance Optimization" },
];

const offerings = [
  {
    title: "Keyword Research & Content Strategy",
    description:
      "Map search terms with high purchase intent, analyze competitor rankings, and estimate search volumes to structure your roadmap.",
    icon: <Compass />,
    points: ["Search intent grouping", "Competitor gap audits", "Local term optimization", "Search volume analysis"],
  },
  {
    title: "Technical SEO Audits & Fixes",
    description:
      "Repair crawl errors, clean site redirection paths, configure sitemaps, and structure metadata tags so search engine crawlers index your domain correctly.",
    icon: <Cpu />,
    points: ["Sitemap & robots file mapping", "Crawl budget optimizations", "SSL & canonical setups", "Structured schema markup"],
  },
  {
    title: "On-Page Content Optimization",
    description:
      "Optimize title headings, page header layouts, semantic elements, image sizes, and internal linking grids for organic search performance.",
    icon: <Search />,
    points: ["Title & Meta description tags", "H1-H6 structural layouts", "Keyword density balance", "Image alt attribute adjustments"],
  },
  {
    title: "High-Quality Link Building",
    description:
      "Acquire authority backlinks from verified domains to boost your domain authority, ranking capability, and referral traffic metrics.",
    icon: <LinkIcon />,
    points: ["Niche guest post placement", "High-authority citations", "Broken link restorations", "Clean white-hat sourcing"],
  },
  {
    title: "Local SEO & Google Maps Marketing",
    description:
      "Optimize your Google Business Profile (GBP) listing, manage customer reviews, and strengthen local map visibility across the Ahmedabad region.",
    icon: <MapPin />,
    points: ["GBP optimization sheet", "Local citation synchronization", "Regional review management", "Surrounding area target map"],
  },
  {
    title: "SEO Analytics & Search Console Audits",
    description:
      "Configure Google Analytics GA4, monitor key search queries, audit conversion pathways, and receive weekly keyword rank logs.",
    icon: <LineChart />,
    points: ["GA4 custom event logs", "Search Console tracking", "Monthly performance report", "Keyword position audit"],
  },
];

const processSteps = [
  {
    title: "Audit & Domain Research",
    description:
      "We audit your domain ranking health, check indexation issues, compile competitors' keyword logs, and review overall site speed parameters.",
  },
  {
    title: "Technical Fix Execution",
    description:
      "Our technical experts resolve redirect chains, fix sitemap structures, resolve duplicate meta tags, and configure structured schema scripts.",
  },
  {
    title: "On-Page Copy Optimizing",
    description:
      "We coordinate with writers to adjust page titles, heading structures, keyword density, internal links, and format content for readability.",
  },
  {
    title: "Citation & Backlink Sourcing",
    description:
      "We establish citations in regional business sheets, request backlink shares on authority sites, and build high-quality context redirects.",
  },
  {
    title: "Rank Monitoring & Iteration",
    description:
      "We check rank position shifts in Search Console, analyze monthly organic pageviews, and optimize metadata based on actual search updates.",
  },
];

const toolsSuite = {
  "Search Platforms": ["Google Search Console", "Google Analytics GA4", "Google Keyword Planner", "Google Business Profile"],
  "Analysis Tools": ["Ahrefs Suite", "SEMrush Platform", "Moz Pro Analytics", "Screaming Frog Crawler"],
  "On-Page Metrics": ["Google PageSpeed Insights", "Schema Validator Tool", "Structured Data Test", "Yoast / RankMath API"],
};

const benefits = [
  { title: "Ethical White-Hat Practice", desc: "No spam techniques or link manipulation. We align with Google guidelines for lasting index presence.", icon: <Shield /> },
  { title: "Mobile & Core Vitals Audit", desc: "We coordinate with code specialists to ensure page rendering meets search standards.", icon: <Smartphone /> },
  { title: "Transparent Position Logs", desc: "Access comprehensive rank updates, search impression histories, and referral logs monthly.", icon: <Activity /> },
  { title: "Lead-Focused Keywords", desc: "We prioritize transactional phrases that connect directly with prospective inquiries.", icon: <Zap /> },
];

const internalLinks = [
  {
    to: "/website-development-ahmedabad",
    title: "Website Development",
    description: "Build fast, mobile-responsive web platforms designed to convert search traffic into customer inquiries.",
  },
  {
    to: "/social-media-marketing-ahmedabad",
    title: "Social Media Marketing",
    description: "Build multi-channel brand credibility, audience trust, and referral traffic across Instagram, LinkedIn, and Meta.",
  },
  {
    to: "/digital-marketing-ahmedabad",
    title: "Digital Marketing Agency",
    description: "Unified digital growth strategies that combine SEO, website architecture, and paid performance campaigns.",
  },
];

const faqItems = [
  {
    question: "How long does it take to see positive ranking results from SEO?",
    answer:
      "Usually, noticeable ranking shifts appear within 3 to 6 months. Low-competition local search keywords can show results faster (within 60 days), while highly competitive national search phrases require continuous optimization, link building, and content audits.",
  },
  {
    question: "Do you guarantee #1 rankings on Google search pages?",
    answer:
      "No reputable agency guarantees a specific #1 rank due to constant search algorithm updates and competitive maneuvers. However, we guarantee standard white-hat optimization practices, increase in domain health score, and solid growth in relevant search impressions and leads.",
  },
  {
    question: "What is the difference between On-Page and Off-Page SEO?",
    answer:
      "On-Page SEO involves changes made directly on your website (such as speed tuning, title metadata edits, heading optimizations, and content updates). Off-Page SEO focuses on building signals outside your site (like guest posting, maps citations, brand shares, and backlinks).",
  },
  {
    question: "Do you configure Google Business Profile (Maps) for local SEO?",
    answer:
      "Yes, absolutely. Local SEO is a core part of our packages. We claim and configure your GBP profile, align address details, synchronize localized citations, and optimize map tags to ensure you rank when customers search in Ahmedabad.",
  },
  {
    question: "Is blog post creation and copywriting included in your SEO service?",
    answer:
      "Yes. Our packages feature content marketing plans. Our SEO copywriters research high-interest blog subjects, write structured search-friendly pages, and incorporate meta headers mapped to target search traffic.",
  },
];

export default function SeoServicesAhmedabad() {
  return (
    <ServicePageTemplate
      title="SEO Services in Ahmedabad for Business Growth"
      subtitle="Search Engine Optimization Ahmedabad"
      description="Improve your website's search visibility with SEO services from Yugantar Technologies in Ahmedabad. We implement comprehensive technical SEO, on-page optimization, high-intent keyword targeting, Google Business Profile local SEO, and Search Console monitoring to generate qualified business enquiries."
      bookingService={{ title: "SEO Services", icon: "🔍" }}
      bookingMode="service"
      heroCtaLabel="Get a Free SEO Consultation"
      heroVisual={<HeroImageSlider slides={heroSlides} />}
      features={withBookingActions(offerings, {
        prefix: "SEO",
        icon: "🔍",
        actionLabel: "Request Audit Review",
      })}
      featuresHeading={{
        eyebrow: "Our Scope",
        title: "Data-Driven SEO Offerings",
        description: "We manage your entire SEO pipeline to ensure rankings translate into inquiries and sales.",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Our Pipeline",
        title: "Our 5-Stage SEO Process",
        description: "We follow a strict, data-supported optimization loop to scale organic positions month-over-month.",
      }}
      faqItems={faqItems}
      faqSchemaId="seo-services-faq-schema"
      themeColor="orange"
      ctaTitle="Ready to Grow Local Search Visibility?"
      ctaDescription="Connect with SEO professionals in Ahmedabad. Let us construct an optimization pipeline that channels rankings into active prospects."
      ctaLabel="Request Free Audit Proposal"
    >
      <ServiceToolsGrid title="Our Optimization Tools Suite" groups={toolsSuite} />
      <ServiceBenefitsGrid
        title="Why Partner with Yugantar for SEO"
        description="We focus on building search prominence that drives organic phone inquiries and business leads."
        benefits={benefits}
      />
      <ServiceInternalLinks
        title="Integrated Digital Services for Total Growth"
        description="SEO performs best when supported by a fast, responsive website and engaging social media presence. Explore our complementary services:"
        links={internalLinks}
      />
    </ServicePageTemplate>
  );
}
