import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Search,
  TrendingUp,
  Cpu,
  Megaphone,
  ArrowRight,
} from "lucide-react";
import { Reveal, StaggerList, StaggerCard, Tilt3DCard } from "../ui";

export default function HomeServicesSection() {
  const services = [
    {
      icon: Megaphone,
      title: "Social Media Marketing Agency",
      description:
        "Grow brand recall and qualified local leads with Instagram Reels, creative post calendars, LinkedIn strategy, and Meta paid campaigns.",
      link: "/social-media-marketing-ahmedabad",
    },
    {
      icon: Cpu,
      title: "Custom CRM & ERP Software",
      description:
        "Streamline company operations, inventory, and client pipelines with custom-built CRM, ERP software, and automated workflow systems.",
      link: "/crm-development-ahmedabad",
    },
    {
      icon: Globe,
      title: "Web & E-Commerce Development",
      description:
        "Build modern, fast, and scalable corporate websites, e-commerce storefronts, and SaaS portals engineered on React, Next.js, and Node.js.",
      link: "/website-development-ahmedabad",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Develop high-performance iOS and Android applications using React Native and Flutter with reliable offline sync and smooth UX.",
      link: "/mobile-app-development-ahmedabad",
    },
    {
      icon: Search,
      title: "SEO & Search Ranking",
      description:
        "Improve organic Google visibility with technical site audits, Google Business Profile optimization, and white-hat authority building.",
      link: "/seo-services-ahmedabad",
    },
    {
      icon: TrendingUp,
      title: "Performance Marketing",
      description:
        "Run targeted Google Ads, Meta Ads, and conversion-focused campaigns engineered for measurable leads and consistent ROI.",
      link: "/performance-marketing-ahmedabad",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white text-[#13263E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#03224B] leading-tight mb-3">
              What We Offer
            </h2>
            <p className="text-sm sm:text-base text-[#4A627D] leading-relaxed">
              Full-service social media marketing agency, technical SEO, custom
              websites, and enterprise software engineered in Ahmedabad.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#03224B] hover:text-[#0862B1] transition-colors shrink-0 group"
          >
            <span>View More</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <StaggerCard key={service.title}>
                <Tilt3DCard>
                  <article className="relative overflow-hidden h-full bg-white border border-[#CBDCEE] hover:border-[#03224B]/35 rounded-[10px] p-7 sm:p-8 transition-all duration-200 hover:shadow-[0_14px_30px_rgba(3,34,75,0.08)] flex flex-col justify-between group">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-gradient-to-r from-[#03224B] via-[#0862B1] to-[#EF8921] transition-all duration-300 ease-out"
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-13 h-13 p-3 rounded-[8px] bg-[#EAF2FB] border border-[#CBDCEE] text-[#03224B] flex items-center justify-center group-hover:bg-[#03224B] group-hover:text-[#F7A414] group-hover:scale-105 transition-all duration-200">
                          <Icon className="w-6 h-6" aria-hidden />
                        </div>
                        <span className="text-xs font-mono font-bold text-[#7C95B0] group-hover:text-[#03224B] transition-colors">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#03224B] mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#4A627D] leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div>
                      <Link
                        to={service.link}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#03224B] hover:text-[#0862B1] transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                </Tilt3DCard>
              </StaggerCard>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
