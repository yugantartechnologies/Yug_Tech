import React from "react";
import ServicePageTemplate from "../components/ServicePageTemplate";

const highlights = [
  "Google Business Profile setup and optimization",
  "Category, service, and profile content optimization",
  "Review strategy and local trust improvements",
  "Map pack visibility enhancements for Ahmedabad searches",
];

const processSteps = [
  {
    title: "Profile Audit",
    description:
      "We review your Google Business Profile, categories, and listing details to find local visibility gaps.",
  },
  {
    title: "Profile Optimization",
    description:
      "We optimize categories, services, descriptions, and photos so your profile matches what Ahmedabad customers search for.",
  },
  {
    title: "Reviews & Local Trust",
    description:
      "We set up a review strategy and response routine that builds credibility with nearby customers.",
  },
  {
    title: "Map Visibility Growth",
    description:
      "We keep your profile active with regular updates and track map pack performance for local searches.",
  },
];

const faqItems = [
  {
    question: "Can you optimize my Google Maps presence?",
    answer:
      "Yes, we optimize your Google Business Profile to improve map visibility and local search reach.",
  },
  {
    question: "Is this useful for local Ahmedabad businesses?",
    answer:
      "Yes, this service is specifically designed to improve local discoverability for Ahmedabad-based businesses.",
  },
];

export default function GoogleBusinessProfileManagementAhmedabad() {
  return (
    <ServicePageTemplate
      title="Google Business Profile Management in Ahmedabad"
      subtitle="GBM | Maps Visibility | Local Leads"
      description="Improve your local visibility with Google Business Profile management in Ahmedabad. We optimize your profile, improve map rankings, and help customers find your business faster."
      bookingService={{ title: "Google Business Profile Management", icon: "📍" }}
      bookingMode="consultation"
      highlights={highlights}
      processSteps={processSteps}
      processHeading={{
        eyebrow: "How It Works",
        title: "Our Google Business Profile Process",
      }}
      faqItems={faqItems}
      faqSchemaId="faq-google-business-profile-management-in-ahmedabad"
      themeColor="blue"
      ctaTitle="Want More Local Customers from Google Maps?"
      ctaDescription="Talk to our team about Google Business Profile management in Ahmedabad and get found by nearby customers."
    />
  );
}
