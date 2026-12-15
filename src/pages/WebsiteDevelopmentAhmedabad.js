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
  Globe,
  Code2,
  ShoppingBag,
  Zap,
  Shield,
  Smartphone,
  LayoutTemplate,
  Laptop,
} from "lucide-react";
import {
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaReact,
  FaNodeJs,
  FaPython,
  FaPhp,
  FaLaravel,
  FaWordpress,
  FaShopify,
  FaServer,
  FaJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";

const heroSlides = [
  { url: "/images/services/web_1.jpg", alt: "Modern Responsive Web Development" },
  { url: "/images/services/web_2.jpg", alt: "UI/UX Web Prototyping & Design" },
  { url: "/images/services/web_3.jpg", alt: "Full-Stack Web Application Code" },
  { url: "/images/services/web_4.jpg", alt: "Cross-Platform Web Engineering" },
  { url: "/images/services/web_5.jpg", alt: "Enterprise Digital Development" },
];

const offerings = [
  {
    title: "Landing Pages & Single-Page Apps (SPAs)",
    description:
      "High-converting, high-performance landing pages optimized for advertising campaigns and lead acquisition in Ahmedabad.",
    icon: <LayoutTemplate />,
    points: ["Conversion-focused layout", "A/B testing compatibility", "Lead capture forms", "Analytics integration"],
  },
  {
    title: "Custom Corporate Websites",
    description:
      "Elegant, multi-page business websites designed to showcase your corporate identity, services, and build trust with clients.",
    icon: <Globe />,
    points: ["Custom typography & design", "About, Services, Team structure", "Interactive Maps & Careers", "SEO optimized architecture"],
  },
  {
    title: "E-Commerce Portals & Online Stores",
    description:
      "Robust, secure, and scalable online storefronts equipped with seamless cart management, checkout flows, and payment pathways.",
    icon: <ShoppingBag />,
    points: ["Unlimited product catalogs", "Secure payment gateway integration", "Order & inventory tracking", "Client account dashboards"],
  },
  {
    title: "Custom Web Applications & Portals",
    description:
      "Complex cloud-based web applications, internal CRM/ERP software, and customized portals designed for your internal workflows.",
    icon: <Code2 />,
    points: ["Role-based access controls", "Robust databases (MongoDB/MySQL)", "Third-party API integrations", "Data export & reporting charts"],
  },
  {
    title: "CMS Website Development",
    description:
      "Manage your website content effortlessly with custom WordPress, Shopify, or Headless CMS setups.",
    icon: <Laptop />,
    points: ["No-code content management", "Custom theme creation", "Plugin/App integration", "Training & documentation support"],
  },
  {
    title: "Speed Tuning & Redesign Services",
    description:
      "Migrate legacy websites to modern framework architectures while upgrading Core Web Vitals page speed and technical SEO structure.",
    icon: <Zap />,
    points: ["Page speed optimization (Core Web Vitals)", "Framework modernizations", "Responsive design layout fix", "Security audits & HTTPS configuration"],
  },
];

const processSteps = [
  {
    title: "Discovery & Planning",
    description:
      "We coordinate on your design layout, analyze competitor landscapes in Ahmedabad, prepare comprehensive wireframes, and choose the ideal technology architecture for scalability.",
  },
  {
    title: "UI/UX Figma Design",
    description:
      "Our creative designers build interactive Figma mockups, establishing typography systems, colors, responsive guidelines, and interactive micro-animations.",
  },
  {
    title: "Frontend & Backend Coding",
    description:
      "Our engineers write semantic HTML, styled components, secure API integrations, and robust database queries matching production-ready specifications.",
  },
  {
    title: "Quality Assurance & Testing",
    description:
      "We test code compatibility across browsers, check speed metrics on Google PageSpeed, test checkout flows, search forms, and confirm security certificates are active.",
  },
  {
    title: "Launch & Support",
    description:
      "We deploy the website onto live servers, direct domain paths, index the pages on Google Search Console, and set up continuous monitoring scripts.",
  },
];

const techStack = {
  Frontend: [
    { name: "HTML5", icon: <FaHtml5 className="w-5 h-5 text-orange-500" /> },
    {
      name: "CSS3 / Sass",
      icon: (
        <span className="flex gap-1">
          <FaCss3Alt className="text-blue-500 w-5 h-5" />
          <FaSass className="text-pink-500 w-5 h-5" />
        </span>
      ),
    },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="w-5 h-5 text-cyan-500" /> },
    { name: "JavaScript", icon: <FaJs className="w-5 h-5 text-amber-500" /> },
    { name: "React.js", icon: <FaReact className="w-5 h-5 text-sky-500" /> },
    { name: "Next.js", icon: <SiNextdotjs className="w-5 h-5 text-slate-800" /> },
  ],
  Backend: [
    { name: "Node.js", icon: <FaNodeJs className="w-5 h-5 text-green-600" /> },
    { name: "Express.js", icon: <SiExpress className="w-5 h-5 text-slate-700" /> },
    { name: "Python", icon: <FaPython className="w-5 h-5 text-amber-500" /> },
    { name: "Django", icon: <SiDjango className="w-5 h-5 text-emerald-700" /> },
    {
      name: "PHP / Laravel",
      icon: (
        <span className="flex gap-1">
          <FaPhp className="text-indigo-500 w-5 h-5" />
          <FaLaravel className="text-red-500 w-5 h-5" />
        </span>
      ),
    },
  ],
  Databases: [
    { name: "MongoDB", icon: <SiMongodb className="w-5 h-5 text-emerald-600" /> },
    { name: "MySQL", icon: <SiMysql className="w-5 h-5 text-blue-600" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="w-5 h-5 text-sky-700" /> },
    { name: "Firebase", icon: <SiFirebase className="w-5 h-5 text-amber-500" /> },
  ],
  Platforms: [
    { name: "WordPress", icon: <FaWordpress className="w-5 h-5 text-blue-600" /> },
    { name: "Shopify", icon: <FaShopify className="w-5 h-5 text-emerald-600" /> },
    { name: "Headless CMS", icon: <FaServer className="w-5 h-5 text-indigo-600" /> },
  ],
};

const benefits = [
  { title: "SEO-Friendly Structures", desc: "Correct header hierarchy and structured metadata help search bots catalog pages quickly.", icon: <Code2 /> },
  { title: "Responsive Layouts", desc: "Webpages adapt cleanly to wide desktop monitors, tablet layouts, and smartphone screens.", icon: <Smartphone /> },
  { title: "Optimized Performance", desc: "We audit core web vitals, bundle Javascript modules, and compress media parameters for loading speed.", icon: <Zap /> },
  { title: "Reliability & Security", desc: "We implement standard SSL path mappings, input cleaning validations, and secure database structures.", icon: <Shield /> },
];

const internalLinks = [
  {
    to: "/seo-services-ahmedabad",
    title: "SEO Services Ahmedabad",
    description: "Rank your new website for high-intent keywords and capture organic search traffic from Google.",
  },
  {
    to: "/social-media-marketing-ahmedabad",
    title: "Social Media Marketing",
    description: "Drive referral traffic, build brand authority, and connect with your audience across Instagram & LinkedIn.",
  },
  {
    to: "/digital-marketing-ahmedabad",
    title: "Digital Marketing Agency",
    description: "End-to-end digital marketing solutions combining development, SEO, and paid performance campaigns.",
  },
];

const faqItems = [
  {
    question: "How long does it take to develop a standard business website?",
    answer:
      "A custom high-converting landing page takes 4 to 7 days, multi-page business websites typically take 2 to 3 weeks, and advanced custom web applications or e-commerce portals can take 4 to 8 weeks depending on custom features and database scopes.",
  },
  {
    question: "Will my website display correctly on tablets and mobile screens?",
    answer:
      "Yes, 100%. All website platforms developed by Yugantar Technologies are built with mobile-first CSS grids. We test responsiveness across various viewport widths, ensuring excellent usability on smartphones, tablets, and wide monitors.",
  },
  {
    question: "Which technologies do you recommend for custom development?",
    answer:
      "We strongly recommend the MERN stack (MongoDB, Express, React, Node.js) or Next.js for high-speed dynamic applications because of their secure architecture, quick rendering, and SEO performance. For content-focused platforms, WordPress or Headless CMS integrations are suggested.",
  },
  {
    question: "Do you offer post-launch support and database maintenance?",
    answer:
      "Yes, we provide flexible support packages covering monthly backups, security patches, content amendments, database optimizations, speed checks, and technical server migrations.",
  },
  {
    question: "Is search engine optimization (SEO) included in your code?",
    answer:
      "Yes. We implement technical on-page SEO. This includes semantic HTML layouts, meta tag headers, robot files, sitemap generation, structured schema markup, and image optimization to ensure search indexers read your site quickly.",
  },
];

export default function WebsiteDevelopmentAhmedabad() {
  return (
    <ServicePageTemplate
      title="Website Development Services in Ahmedabad"
      subtitle="Web Development Company Ahmedabad"
      description="Looking for website development in Ahmedabad? Yugantar Technologies helps businesses build fast, responsive, and custom websites tailored to their needs — establishing credibility, driving customer enquiries, and providing solid technical SEO foundations."
      bookingService={{ title: "Website Development", icon: "🌐" }}
      bookingMode="service"
      heroCtaLabel="Discuss Your Website Project"
      heroVisual={<HeroImageSlider slides={heroSlides} />}
      features={withBookingActions(offerings, {
        prefix: "Website",
        icon: "🌐",
        actionLabel: "Inquire For Details",
      })}
      featuresHeading={{
        eyebrow: "Our Offerings",
        title: "Website Solutions Built for Modern Business",
        description:
          "We cover all scopes of website and application engineering, ensuring high performance, responsive layout, and absolute security standards.",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Our Method",
        title: "Website Development Process",
        description:
          "We translate conceptual parameters into high-performing websites following standard pipeline steps.",
      }}
      faqItems={faqItems}
      faqSchemaId="web-development-faq-schema"
      themeColor="blue"
      ctaTitle="Ready to Launch Your New Web Platform?"
      ctaDescription="Contact our web development consultants in Ahmedabad. Let's build a fast, responsive, and secure website that drives conversions."
      ctaLabel="Request Free Consultation"
    >
      <ServiceToolsGrid title="Our Technology Stack" groups={techStack} columns={4} />
      <ServiceBenefitsGrid
        title="Why Partner with Yugantar Technologies"
        description="We design web platforms focusing on speed metrics, organic indexing, and user experience."
        benefits={benefits}
      />
      <ServiceInternalLinks
        title="Complete Digital Growth Ecosystem"
        description="A high-performance website is the central hub of your marketing. Amplify its reach with our SEO and social media solutions:"
        links={internalLinks}
      />
    </ServicePageTemplate>
  );
}
