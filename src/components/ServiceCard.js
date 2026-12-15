import React from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

export default function ServiceCard({ service, onBook }) {
  const getServiceSlug = (title) => {
    if (title.includes("Website")) return "/website-development-ahmedabad";
    if (title.includes("SEO")) return "/seo-services-ahmedabad";
    if (title.includes("Social Media") || title.includes("SMM")) return "/social-media-marketing-ahmedabad";
    if (title.includes("Performance")) return "/performance-marketing-ahmedabad";
    if (title.includes("Google Business")) return "/google-business-profile-management-ahmedabad";
    if (title.includes("Digital Marketing")) return "/digital-marketing-ahmedabad";
    return "/services";
  };

  return (
    <article className="relative overflow-hidden group bg-white border border-[#CDE2E7] hover:border-[#024430]/35 rounded-[10px] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(14,41,50,0.08)] flex flex-col h-full">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[#024430] transition-all duration-300 ease-out"
      />
      <div className="flex items-center justify-between mb-5">
        <div className="w-12 h-12 rounded-[8px] bg-[#E0F1F4] border border-[#CDE2E7] text-[#024430] flex items-center justify-center group-hover:bg-[#024430] group-hover:text-[#FFE7BB] group-hover:scale-105 transition-all duration-200 [&_svg]:w-6 [&_svg]:h-6">
          {service.icon}
        </div>
        {service.popular && (
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-[4px] bg-[#AFEAE4] text-[#024430]">
            Popular
          </span>
        )}
      </div>

      <h3 className="font-display text-xl font-bold text-[#024430] mb-2.5">
        {service.title}
      </h3>

      <p className="text-sm text-[#4E6770] mb-5 leading-relaxed">
        {service.description}
      </p>

      <ul className="space-y-2.5 mb-6 flex-grow">
        {service.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3D565F]">
            <Check className="w-4 h-4 text-[#066A4C] shrink-0 mt-0.5" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="pt-4 border-t border-[#ECF1F2] space-y-2.5 mt-auto">
        <button
          type="button"
          onClick={() => onBook && onBook(service)}
          className="w-full py-3 bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold text-xs sm:text-sm rounded-[4px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Request Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <Link
          to={service.detailPath || getServiceSlug(service.title)}
          className="w-full py-2.5 border border-[#CDE2E7] hover:border-[#024430] text-[#024430] font-semibold text-xs rounded-[4px] hover:bg-[#E0F1F4]/60 transition-colors flex items-center justify-center gap-1.5"
        >
          <span>View Service Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
