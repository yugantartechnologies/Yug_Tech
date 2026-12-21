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
    <article className="relative overflow-hidden group bg-white border border-[#CBDCEE] hover:border-[#03224B]/35 rounded-[10px] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(3,34,75,0.08)] flex flex-col h-full">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[#03224B] transition-all duration-300 ease-out"
      />
      <div className="flex items-center justify-between mb-5">
        <div className="w-12 h-12 rounded-[8px] bg-[#EAF2FB] border border-[#CBDCEE] text-[#03224B] flex items-center justify-center group-hover:bg-[#03224B] group-hover:text-[#F7A414] group-hover:scale-105 transition-all duration-200 [&_svg]:w-6 [&_svg]:h-6">
          {service.icon}
        </div>
        {service.popular && (
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-[4px] bg-[#D8ECFF] text-[#03224B]">
            Popular
          </span>
        )}
      </div>

      <h3 className="font-display text-xl font-bold text-[#03224B] mb-2.5">
        {service.title}
      </h3>

      <p className="text-sm text-[#4A627D] mb-5 leading-relaxed">
        {service.description}
      </p>

      <ul className="space-y-2.5 mb-6 flex-grow">
        {service.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2F4866]">
            <Check className="w-4 h-4 text-[#0862B1] shrink-0 mt-0.5" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="pt-4 border-t border-[#E6EEF7] space-y-2.5 mt-auto">
        <button
          type="button"
          onClick={() => onBook && onBook(service)}
          className="w-full py-3 bg-[#03224B] hover:bg-[#0862B1] text-white font-bold text-xs sm:text-sm rounded-[4px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Request Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <Link
          to={service.detailPath || getServiceSlug(service.title)}
          className="w-full py-2.5 border border-[#CBDCEE] hover:border-[#03224B] text-[#03224B] font-semibold text-xs rounded-[4px] hover:bg-[#EAF2FB]/60 transition-colors flex items-center justify-center gap-1.5"
        >
          <span>View Service Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
