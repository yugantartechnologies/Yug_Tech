import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatsSection from "../components/StatsSection";
import AssociatedCompanies from "../components/AssociatedCompanies";
import HomeServicesSection from "../components/home/HomeServicesSection";
import CTASection from "../components/CTASection";
import HomeProcessSection from "../components/home/HomeProcessSection";
import CaseStudiesResultsSection from "../components/home/CaseStudiesResultsSection";
import CourseHighlights from "../components/CourseHighlights";
import Testimonials from "../components/Testimonials";
import HomeConsultationForm from "../components/home/HomeConsultationForm";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import useFaqByCategory from "../hooks/useFaqByCategory";
import { FAQ_CATEGORIES } from "../constants/faqDefaults";

export default function Home() {
  const faqItems = useFaqByCategory(FAQ_CATEGORIES.HOME);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#13263E] font-sans antialiased">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <StatsSection />
        <AssociatedCompanies />
        <HomeServicesSection />
        <CTASection />
        <HomeProcessSection />
        <CaseStudiesResultsSection />
        <CourseHighlights />
        <Testimonials />
        <HomeConsultationForm />

        <div className="py-14 sm:py-20 bg-[#F5F8FC] border-t border-[#CBDCEE] px-4 sm:px-6">
          <FAQSection
            items={faqItems}
            schemaId="home-faq-schema"
            isLight={true}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
