import React, { useEffect } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { Database, PackageCheck, FileSpreadsheet, ShieldCheck, Building2, Layers } from "lucide-react";

const erpFeatures = [
  {
    title: "Inventory & Multi-Warehouse Control",
    description:
      "Track raw materials, finished stock, batch numbers, reorder alerts, and inter-branch transfers in real time.",
    icon: <PackageCheck />,
    points: ["Live stock ledger", "Batch & SKU tracking", "Low-stock threshold alerts"],
  },
  {
    title: "Purchase, Vendor & Procurement Workflows",
    description:
      "Standardize purchase requisitions, vendor price comparisons, approval hierarchies, and goods receipt notes.",
    icon: <FileSpreadsheet />,
    points: ["Vendor rate histories", "Multi-level PO approvals", "GRN & quality logging"],
  },
  {
    title: "Sales Orders, Dispatch & GST Invoicing",
    description:
      "Connect customer quotations directly to production dispatch slips, delivery tracking, and GST billing workflows.",
    icon: <Building2 />,
    points: ["Automated tax invoices", "Dispatch challan records", "Receivable status tracking"],
  },
  {
    title: "Department Dashboards & Analytics",
    description:
      "Give directors and plant managers clear daily visibility across production output, pending orders, and cashflow metrics.",
    icon: <Database />,
    points: ["Role-specific KPI views", "Exportable Excel / PDF logs", "Branch performance audit"],
  },
  {
    title: "HR, Attendance & Role Governance",
    description:
      "Integrate employee rosters, attendance logs, and granular audit trails across every ERP action.",
    icon: <ShieldCheck />,
    points: ["Granular role permissions", "Action audit history", "Secure cloud hosting"],
  },
  {
    title: "CRM, E-Commerce & API Synchronization",
    description:
      "Bridge online orders, custom CRM deals, and logistics systems into one unified database.",
    icon: <Layers />,
    link: { to: "/crm-development-ahmedabad", label: "Explore Custom CRM Systems" },
  },
];

const processSteps = [
  {
    title: "Operational Workflow Audit",
    description:
      "We shadow your current purchase, inventory, dispatch, and accounting processes to map data bottlenecks.",
  },
  {
    title: "Database & Module Blueprint",
    description:
      "Architect relational schemas, permission matrices, and phased rollout milestones with zero ambiguity.",
  },
  {
    title: "Modular Full-Stack Engineering",
    description:
      "Build secure, fast web modules tested against real transaction volumes and GST edge cases.",
  },
  {
    title: "Data Migration & Staff Training",
    description:
      "Cleanly import legacy item masters and train department operators across Memnagar and your plant locations.",
  },
];

const faqItems = [
  {
    question: "Who benefits most from custom ERP software development?",
    answer:
      "Manufacturing units, wholesale distributors, trading firms, and multi-branch service businesses outgrowing disconnected spreadsheets or rigid off-the-shelf software benefit immediately from a tailored ERP.",
  },
  {
    question: "Can we roll out the ERP in phases instead of all at once?",
    answer:
      "Yes. We recommend modular deployment—starting with your highest-friction module such as inventory and order dispatch, then layering procurement, CRM, and billing seamlessly.",
  },
  {
    question: "Will our team be able to access the ERP from mobile or remote offices?",
    answer:
      "Yes. Our cloud web ERP interfaces are responsive across desktop, tablet, and mobile browsers with strict role-based security.",
  },
  {
    question: "Does Yugantar Technologies provide local ERP support in Ahmedabad?",
    answer:
      "Yes. Our engineering team operates from Gurukul Road, Memnagar, Ahmedabad and supports clients across Gujarat both on-site and remotely.",
  },
];

export default function ErpDevelopmentAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="ERP Software Development in Ahmedabad"
      subtitle="ENTERPRISE OPERATIONS, INVENTORY & GST BILLING"
      description="Unify multi-warehouse inventory, procurement, sales dispatch, GST billing, and department reporting with custom ERP software engineered in Ahmedabad by Yugantar Technologies."
      bookingService={{ title: "Custom ERP Software Development", icon: "⚙️" }}
      bookingMode="both"
      portfolioCategories={["software", "crm"]}
      heroCtaLabel="Schedule ERP Consultation"
      features={withBookingActions(erpFeatures, {
        prefix: "ERP",
        icon: "⚙️",
        actionLabel: "Request ERP Module",
      })}
      featuresHeading={{
        eyebrow: "Enterprise Architecture",
        title: "Custom ERP Modules Built Around Your Operations",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Delivery Methodology",
        title: "Phased ERP Engineering & Rollout Process",
      }}
      faqItems={faqItems}
      faqSchemaId="erp-development-faq-schema"
      ctaTitle="Ready to Streamline Multi-Department Operations?"
      ctaDescription="Book a requirement review with our Ahmedabad software architects at Gurukul Road, Memnagar to plan your custom ERP."
      ctaLabel="Request ERP Proposal"
    >
      <ServiceInternalLinks
        title="Connected Software & Digital Systems"
        description="Combine ERP software with customer acquisition and custom mobile workflows."
        links={[
          {
            to: "/crm-development-ahmedabad",
            title: "CRM Software Development",
            description: "Manage pre-sale inquiries and connect closed deals straight into ERP orders.",
          },
          {
            to: "/mobile-app-development-ahmedabad",
            title: "Mobile App Development",
            description: "Field executive and warehouse scanner companion apps synced with ERP.",
          },
          {
            to: "/ecommerce-development-ahmedabad",
            title: "E-Commerce Development",
            description: "Sync live ERP warehouse inventory directly with online storefronts.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
