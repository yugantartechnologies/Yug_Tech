import React, { useEffect } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { Users, Workflow, BellRing, ShieldCheck, BarChart3, Webhook } from "lucide-react";

const crmFeatures = [
  {
    title: "Multi-Source Lead Capture & Routing",
    description:
      "Automatically sync website inquiry forms, landing pages, Google Ads leads, and WhatsApp inquiries into one organized pipeline.",
    icon: <Users />,
    points: ["Instant lead assignment", "Source & campaign attribution", "Duplicate detection"],
  },
  {
    title: "Custom Sales Pipeline Stages",
    description:
      "Design pipeline stages tailored to your actual quotation, discovery call, demo, and closure workflow.",
    icon: <Workflow />,
    points: ["Visual Kanban pipeline", "Custom status workflows", "Deal value forecasting"],
  },
  {
    title: "Automated Follow-Up Reminders",
    description:
      "Never miss a qualified callback with scheduled follow-up alerts, task queues, and interaction timelines.",
    icon: <BellRing />,
    points: ["Daily callback queues", "Call & meeting notes", "Escalation triggers"],
  },
  {
    title: "Role-Based Access & Data Security",
    description:
      "Protect customer phone numbers and deal records with strict role permissions for executives, managers, and admin.",
    icon: <ShieldCheck />,
    points: ["Admin & sales permissions", "Export audit controls", "Encrypted authentication"],
  },
  {
    title: "Management & Conversion Reports",
    description:
      "Track team response times, stage drop-offs, and marketing channel ROI in real-time dashboards.",
    icon: <BarChart3 />,
    points: ["Channel ROI breakdown", "Sales rep productivity", "Excel / CSV reporting"],
  },
  {
    title: "WhatsApp, Email & ERP Integrations",
    description:
      "Connect CRM deals cleanly with invoicing, ERP inventory modules, payment notifications, and third-party APIs.",
    icon: <Webhook />,
    link: { to: "/erp-development-ahmedabad", label: "Explore ERP Software Development" },
  },
];

const processSteps = [
  {
    title: "Sales Process Mapping",
    description:
      "We document how leads enter your business across Memnagar, Ahmedabad and nationwide, including follow-up bottlenecks.",
  },
  {
    title: "Architecture & UI Design",
    description:
      "We design intuitive role dashboards, lead profiles, and custom fields around your team's daily habits.",
  },
  {
    title: "Development & API Hooks",
    description:
      "Build full-stack CRM modules integrated with website forms, Google/Meta lead endpoints, and email alerts.",
  },
  {
    title: "Team Onboarding & Support",
    description:
      "Migrate existing client spreadsheets safely and train your sales team at your office or remotely.",
  },
];

const faqItems = [
  {
    question: "Why choose custom CRM development instead of paying monthly per-user SaaS licenses?",
    answer:
      "Generic SaaS CRMs charge recurring fees per employee while adding complex features your team rarely uses. A custom CRM matches your exact inquiry stages, quotes, and permissions with predictable ownership cost.",
  },
  {
    question: "Can you connect our existing website forms and ad campaigns to the CRM?",
    answer:
      "Yes. We integrate website contact forms, landing pages, Meta Lead Ads, and Google Ads inquiries directly into your CRM dashboard with UTM/source attribution.",
  },
  {
    question: "Can our CRM expand into billing or ERP inventory later?",
    answer:
      "Yes. Because we engineer modular full-stack web architectures, your CRM can connect directly with inventory, quotation, GST invoicing, and ERP modules as your business grows.",
  },
  {
    question: "Where do you offer CRM consulting in Ahmedabad?",
    answer:
      "From our office at A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, we meet businesses across Navrangpura, Satellite, Vastrapur, Bodakdev, and all Ahmedabad industrial estates.",
  },
];

export default function CrmDevelopmentAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="CRM Software Development in Ahmedabad"
      subtitle="CUSTOM SALES CRM & LEAD AUTOMATION"
      description="Centralize every website, WhatsApp, and ad inquiry in a fast custom CRM engineered by Yugantar Technologies for sales teams in Ahmedabad and across India."
      bookingService={{ title: "Custom CRM Software Development", icon: "🗂️" }}
      bookingMode="both"
      portfolioCategories={["crm", "software"]}
      heroCtaLabel="Request CRM Architecture Call"
      features={withBookingActions(crmFeatures, {
        prefix: "CRM",
        icon: "🗂️",
        actionLabel: "Request CRM Module",
      })}
      featuresHeading={{
        eyebrow: "CRM Capabilities",
        title: "Tailored CRM Software Features for Growing Teams",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Implementation Model",
        title: "From Scattered Spreadsheets to Structured Pipeline",
      }}
      faqItems={faqItems}
      faqSchemaId="crm-development-faq-schema"
      ctaTitle="Ready to Eliminate Leaked Sales Leads?"
      ctaDescription="Schedule a CRM discovery session with our Gurukul Road, Memnagar engineering team and get a scoped development roadmap."
      ctaLabel="Book CRM Consultation"
    >
      <ServiceInternalLinks
        title="Pair Your CRM with Acquisition & Operations"
        description="Connect lead generation, custom web portals, and ERP workflows cleanly."
        links={[
          {
            to: "/erp-development-ahmedabad",
            title: "ERP Software Development",
            description: "Unify post-sale orders, warehouse inventory, procurement, and billing.",
          },
          {
            to: "/website-development-ahmedabad",
            title: "Website & Landing Page Dev",
            description: "High-converting digital storefronts connected straight into your CRM.",
          },
          {
            to: "/performance-marketing-ahmedabad",
            title: "Performance Marketing",
            description: "Feed qualified Google Ads and Meta Ads inquiries into your pipeline.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
