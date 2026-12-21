import React, { useEffect } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { ShoppingCart, CreditCard, Search, Package, Zap, ShieldCheck } from "lucide-react";

const ecommerceFeatures = [
  {
    title: "Custom Storefronts & Catalog UX",
    description:
      "Fast, mobile-first product discovery with smart category filters, variant selectors, and intuitive cart drawers.",
    icon: <ShoppingCart />,
    points: ["Faceted category filters", "Product variant & SKU control", "Mobile-first checkout UX"],
  },
  {
    title: "Payment Gateway & GST Checkout",
    description:
      "Seamless Razorpay, Stripe, UPI, card checkout, and automated GST invoice generation.",
    icon: <CreditCard />,
    points: ["UPI, Cards & NetBanking", "Coupon & tier pricing logic", "GST breakdown invoices"],
  },
  {
    title: "SEO-Ready Product Architecture",
    description:
      "Clean canonical URLs, structured product schema, optimized product images, and fast page load speeds.",
    icon: <Search />,
    link: { to: "/seo-services-ahmedabad", label: "Explore E-Commerce SEO" },
  },
  {
    title: "Order, Shipping & Inventory Sync",
    description:
      "Real-time stock tracking, courier webhook integration, and centralized order fulfillment dashboards.",
    icon: <Package />,
    link: { to: "/erp-development-ahmedabad", label: "Connect Store to ERP Inventory" },
  },
  {
    title: "Core Web Vitals Speed Optimization",
    description:
      "Engineered with compressed WebP media, lazy loading, and lean JS bundles so shoppers convert smoothly on mobile.",
    icon: <Zap />,
    points: ["Fast LCP & low CLS", "Optimized mobile checkout", "Caching & asset compression"],
  },
  {
    title: "Custom React/Next.js or Shopify Builds",
    description:
      "Choose between custom-engineered headless storefronts for full control or streamlined Shopify setups.",
    icon: <ShieldCheck />,
  },
];

const processSteps = [
  {
    title: "Catalog & Checkout Blueprint",
    description:
      "Map SKUs, shipping zones, tax rules, payment methods, and customer journey flows.",
  },
  {
    title: "UI/UX & Store Engineering",
    description:
      "Design high-trust product pages and build custom or Shopify/Next.js store architecture.",
  },
  {
    title: "Payment, Shipping & Analytics QA",
    description:
      "Test live payment sandbox flows, order emails, GA4 e-commerce events, and mobile speed.",
  },
  {
    title: "Launch & Traffic Growth",
    description:
      "Deploy securely on HTTPS and connect SEO, Google Shopping, and Meta retargeting campaigns.",
  },
];

const faqItems = [
  {
    question: "Should we build a custom e-commerce site or use Shopify?",
    answer:
      "Shopify works fast for standard D2C catalogs, while custom React/Next.js + Node.js e-commerce is ideal when you need bespoke B2B pricing tiers, ERP inventory integration, or zero recurring app bloat.",
  },
  {
    question: "Which Indian payment gateways do you integrate?",
    answer:
      "We integrate Razorpay, Cashfree, PayU, Stripe, and UPI payment options along with automated order confirmation and invoice generation.",
  },
  {
    question: "Do you optimize the store for Google Search and Meta Ads?",
    answer:
      "Yes. Every store we build includes technical SEO foundations, clean URLs, compressed images, and clean GA4/Pixel event readiness.",
  },
  {
    question: "Where is Yugantar Technologies located?",
    answer:
      "Our office is at A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat, India.",
  },
];

export default function EcommerceDevelopmentAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="E-Commerce Website Development in Ahmedabad"
      subtitle="ONLINE STORES, PAYMENTS & INVENTORY SYNC"
      description="Launch a fast, secure, SEO-ready online store with seamless UPI/card checkout, inventory automation, and conversion-focused UI engineered by Yugantar Technologies."
      bookingService={{ title: "E-Commerce Website Development", icon: "🛒" }}
      bookingMode="both"
      portfolioCategories={["web", "software"]}
      heroCtaLabel="Get E-Commerce Store Quote"
      features={withBookingActions(ecommerceFeatures, {
        prefix: "E-Commerce",
        icon: "🛒",
        actionLabel: "Inquire Store Build",
      })}
      featuresHeading={{
        eyebrow: "Commerce Engineering",
        title: "Complete E-Commerce Development Deliverables",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Launch Roadmap",
        title: "From Product Catalog to Live Online Sales",
      }}
      faqItems={faqItems}
      faqSchemaId="ecommerce-dev-faq-schema"
      ctaTitle="Ready to Launch or Upgrade Your Online Store?"
      ctaDescription="Discuss your catalog size, payment gateways, and ERP sync needs with our Memnagar, Gurukul Road team."
      ctaLabel="Request E-Commerce Proposal"
    >
      <ServiceInternalLinks
        title="Scale Store Traffic & Backend Operations"
        description="Combine your online storefront with marketing acquisition and inventory software."
        links={[
          {
            to: "/seo-services-ahmedabad",
            title: "SEO Services Ahmedabad",
            description: "Rank category and product pages for high-intent buyer searches.",
          },
          {
            to: "/meta-ads-management-ahmedabad",
            title: "Meta Ads Management",
            description: "Drive D2C product discovery and dynamic catalog retargeting.",
          },
          {
            to: "/erp-development-ahmedabad",
            title: "ERP Software Development",
            description: "Keep multi-warehouse stock and GST billing synced automatically.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
