import React, { useEffect } from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";
import { ServiceInternalLinks, withBookingActions } from "../components/ServiceLandingSections";
import { Smartphone, Layers, WifiOff, Lock, Bell, Rocket } from "lucide-react";

const mobileAppFeatures = [
  {
    title: "Cross-Platform iOS & Android Apps",
    description:
      "Build crisp, responsive mobile applications for Android and iOS using React Native and Flutter from a unified codebase.",
    icon: <Smartphone />,
    points: ["Native 60 FPS interactions", "Unified iOS & Android delivery", "Responsive tablet & phone UI"],
  },
  {
    title: "Field Force & Operations Apps",
    description:
      "Equip delivery executives, service technicians, and field sales teams with check-ins, route tasks, and digital signatures.",
    icon: <WifiOff />,
    points: ["Offline-capable syncing", "Task status updates", "Custom admin portal sync"],
  },
  {
    title: "Customer Portals & Commerce Apps",
    description:
      "Give your customers dedicated booking, order tracking, loyalty, and in-app support experiences.",
    icon: <Layers />,
    points: ["Secure OTP / JWT login", "Razorpay & UPI checkout", "Order timeline tracking"],
  },
  {
    title: "Scalable REST & Cloud APIs",
    description:
      "Back every mobile app with reliable Node.js or Python backend APIs connected to PostgreSQL, MongoDB, or your ERP.",
    icon: <Lock />,
    points: ["Role-based API security", "Automated backups", "Web admin synchronization"],
  },
  {
    title: "Push Notifications & Deep Linking",
    description:
      "Keep users engaged with order alerts, appointment reminders, and clean deep links back into your app screens.",
    icon: <Bell />,
    points: ["Firebase Cloud Messaging", "Targeted alert topics", "Deferred deep links"],
  },
  {
    title: "Play Store & App Store Publishing",
    description:
      "End-to-end compliance packaging, store screenshot prep, and ongoing OS version maintenance.",
    icon: <Rocket />,
  },
];

const processSteps = [
  {
    title: "Product Scope & Wireframes",
    description:
      "Map user journeys, API contracts, and clickable UI/UX prototypes before writing production code.",
  },
  {
    title: "Mobile App & API Engineering",
    description:
      "Develop clean frontend screens alongside backend databases and role-secured endpoints.",
  },
  {
    title: "Device QA & Performance Testing",
    description:
      "Validate layout responsiveness, offline handling, and network security across real Android and iOS devices.",
  },
  {
    title: "Store Launch & Support",
    description:
      "Publish builds to Google Play and Apple App Store with post-launch monitoring and updates.",
  },
];

const faqItems = [
  {
    question: "Do you build both Android and iOS mobile apps?",
    answer:
      "Yes. Using React Native and Flutter, we deliver high-performance Android and iOS apps efficiently while integrating with custom Node.js or Python backends.",
  },
  {
    question: "Can a mobile app connect directly to our existing website or ERP/CRM?",
    answer:
      "Yes. We engineer REST APIs that synchronize customer orders, inventory, and inquiries seamlessly between your website, CRM/ERP database, and mobile app.",
  },
  {
    question: "Do you handle Google Play Store and Apple App Store submission?",
    answer:
      "Yes. Our team assists with store listing preparation, privacy manifests, signed builds, and review submission.",
  },
  {
    question: "Can we discuss our app architecture in person in Ahmedabad?",
    answer:
      "Yes, visit us at A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad or call +91 9054372690.",
  },
];

export default function MobileAppDevelopmentAhmedabad() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServicePageTemplate
      title="Mobile App Development Company in Ahmedabad"
      subtitle="ANDROID, IOS, REACT NATIVE & FLUTTER APPS"
      description="Engineer reliable Android and iOS applications tailored for customer commerce, bookings, and field operations—backed by scalable APIs from Yugantar Technologies in Ahmedabad."
      bookingService={{ title: "Mobile Application Development" }}
      bookingMode="both"
      portfolioCategories={["mobile", "software"]}
      heroCtaLabel="Discuss Your Mobile App"
      features={withBookingActions(mobileAppFeatures, {
        prefix: "Mobile App",
        actionLabel: "Request App Scope",
      })}
      featuresHeading={{
        eyebrow: "Mobile Engineering",
        title: "End-to-End Mobile App Development Services",
      }}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "Delivery Lifecycle",
        title: "How We Ship Production Mobile Apps",
      }}
      faqItems={faqItems}
      faqSchemaId="mobile-app-dev-faq-schema"
      ctaTitle="Ready to Build Your Android & iOS Application?"
      ctaDescription="Meet our Memnagar, Gurukul Road app engineering team to turn your concept into a reliable production mobile app."
      ctaLabel="Get App Development Quote"
    >
      <ServiceInternalLinks
        title="Full-Stack Systems Built Around Your App"
        description="Connect your mobile app with web storefronts, CRM pipelines, and ERP databases."
        links={[
          {
            to: "/website-development-ahmedabad",
            title: "Website Development",
            description: "Responsive web portals and app marketing landing pages.",
          },
          {
            to: "/crm-development-ahmedabad",
            title: "CRM Software Development",
            description: "Sync in-app leads and customer requests directly to sales teams.",
          },
          {
            to: "/erp-development-ahmedabad",
            title: "ERP Software Development",
            description: "Connect field dispatch apps cleanly with warehouse inventory.",
          },
        ]}
      />
    </ServicePageTemplate>
  );
}
