import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import FreeConsultationModal from "./FreeConsultationModal";
import { Reveal, ArchitecturalGridPattern, EditorialCornerGraphic } from "./ui";

export default function CTASection() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative bg-[#024430] rounded-[12px] overflow-hidden grid lg:grid-cols-12 items-center group shadow-[0_14px_34px_rgba(14,41,50,0.12)]">
            <div className="lg:col-span-6 h-full overflow-hidden">
              <img
                src="/images/services/seo_1.jpg"
                alt="Yugantar Technologies digital strategy and engineering team"
                className="w-full h-56 sm:h-80 lg:h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 text-white relative z-10 overflow-hidden">
              <ArchitecturalGridPattern className="absolute inset-0 text-[#AFEAE4]/[0.06]" />
              <EditorialCornerGraphic className="hidden sm:block absolute top-0 right-0 w-36 h-36 text-[#AFEAE4]/25 pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-block bg-[#AFEAE4] text-[#024430] text-xs font-bold px-3 py-1.5 rounded-[4px] mb-4">
                  Social Media Agency &amp; IT Studio
                </span>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFE7BB] leading-tight mb-4">
                  Growing brands with social media marketing, web, and software systems
                </h2>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7">
                  Partner with our Ahmedabad social media marketing agency and
                  engineering team—from Instagram Reels, Meta &amp; Google Ads, and
                  technical SEO to corporate websites and CRM/ERP software.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setIsConsultationOpen(true)}
                    className="bg-[#FFE7BB] hover:bg-white text-[#024430] font-bold text-sm px-5 py-3 rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                  >
                    <span>Schedule Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <Link
                    to="/services"
                    className="text-sm font-bold text-white hover:text-[#FFE7BB] inline-flex items-center justify-center sm:justify-start gap-1.5 py-2 transition-colors"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <FreeConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        defaultService="General IT Consultation"
      />
    </section>
  );
}
