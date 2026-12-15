import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Home as HomeIcon, Phone, Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "../components/ui";
import SITE_CONFIG from "../config/siteConfig";

export default function NotFound() {
  const quickLinks = [
    { label: "SEO Services Ahmedabad", path: "/seo-services-ahmedabad" },
    { label: "Website Development", path: "/website-development-ahmedabad" },
    { label: "Social Media Marketing", path: "/social-media-marketing-ahmedabad" },
    { label: "CRM Software Development", path: "/crm-development-ahmedabad" },
    { label: "ERP Software Development", path: "/erp-development-ahmedabad" },
    { label: "Contact Our Team", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFB] text-[#1E2F36] font-sans">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="max-w-3xl w-full bg-white border border-[#CDE2E7] rounded-2xl p-8 sm:p-12 text-center shadow-sm space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#E0F1F4] text-[#024430] text-xs font-bold">
            <Search className="w-3.5 h-3.5" />
            Error 404 — Page Not Found
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#024430] leading-tight">
            This Page Could Not Be Found
          </h1>

          <p className="text-sm sm:text-base text-[#4E6770] max-w-xl mx-auto leading-relaxed">
            The URL you requested may have been moved or updated. Explore our core digital marketing, SEO, web development, CRM, and ERP solutions below.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Button to="/" size="md">
              <HomeIcon className="w-4 h-4" />
              Go to Homepage
            </Button>
            <Button to="/services" variant="secondary" size="md">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Button>
            <a
              href={SITE_CONFIG.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[4px] border border-[#024430] text-[#024430] hover:bg-[#024430] hover:text-[#FFE7BB] text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.primaryPhoneDisplay}
            </a>
          </div>

          <div className="pt-6 border-t border-[#ECF1F2] text-left">
            <h2 className="font-display text-sm font-bold text-[#024430] mb-3">
              Popular Pages
            </h2>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {quickLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="px-4 py-2.5 rounded-[6px] bg-[#F7FAFB] hover:bg-[#E0F1F4] border border-[#CDE2E7] text-xs font-bold text-[#024430] flex items-center justify-between transition"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
