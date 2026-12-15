import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal, Tilt3DCard } from "../ui";

const EASE = [0.22, 1, 0.36, 1];

export default function CaseStudiesResultsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const reduceMotion = useReducedMotion();

  const caseStudies = [
    {
      id: "erp",
      category: "software",
      categoryLabel: "Custom Software / ERP",
      title: "Enterprise Inventory & Warehouse Automation System",
      client: "Industrial Equipment Manufacturer (Ahmedabad)",
      overview:
        "Transformed manual paperwork and multi-warehouse discrepancies into a centralized real-time cloud ERP with automated dispatch and tracking.",
      metrics: [
        { label: "Inventory Accuracy", value: "99.98%" },
        { label: "Time Saved", value: "40+ Hrs/Wk" },
        { label: "Dispatch Latency", value: "-65%" },
      ],
      technologies: ["React.js", "Node.js", "PostgreSQL", "Docker", "AWS"],
    },
    {
      id: "ecommerce",
      category: "web",
      categoryLabel: "E-Commerce Web Platform",
      title: "High-Volume Multi-Store Digital Commerce Platform",
      client: "Apparel & Lifestyle Retailer",
      overview:
        "Engineered an ultra-fast Next.js storefront integrated with payment gateways, dynamic discount engines, and real-time stock sync.",
      metrics: [
        { label: "Page Load Speed", value: "0.85s" },
        { label: "Checkout Lift", value: "+72%" },
        { label: "Monthly GMV", value: "₹2.4 Cr+" },
      ],
      technologies: ["Next.js", "Tailwind CSS", "Redis", "Razorpay", "Node.js"],
    },
    {
      id: "seo",
      category: "seo",
      categoryLabel: "SEO & Growth Marketing",
      title: "Google Search & Local Map Visibility Campaign",
      client: "Healthcare Clinic Network (Memnagar & Satellite)",
      overview:
        "Technical SEO overhaul, structured schema markup, and local citation building that drove steady regional organic inquiries.",
      metrics: [
        { label: "Top 3 Keywords", value: "24+" },
        { label: "Inbound Calls", value: "+340%" },
        { label: "Maps Actions", value: "12.8K/Mo" },
      ],
      technologies: ["Technical SEO", "Schema.org", "GMB Management", "Analytics"],
    },
    {
      id: "mobile",
      category: "mobile",
      categoryLabel: "Cross-Platform Mobile App",
      title: "On-Demand Delivery & Fleet Dispatch Application",
      client: "Regional Logistics & Express Delivery",
      overview:
        "Built an offline-first mobile application for delivery executives with live GPS tracking, barcode verification, and instant e-signatures.",
      metrics: [
        { label: "Trips Completed", value: "45,000+" },
        { label: "Store Rating", value: "4.9 ★" },
        { label: "Crash-Free", value: "99.94%" },
      ],
      technologies: ["React Native", "Maps SDK", "Node.js", "Firebase"],
    },
  ];

  const filtered =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((c) => c.category === activeFilter);

  return (
    <section className="py-14 sm:py-20 bg-[#F7FAFB] text-[#1E2F36] border-b border-[#CDE2E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-[#8EA4AC]" aria-hidden />
              <span className="text-sm font-medium text-[#4E6770]">
                Client Case Studies
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-bold text-[#024430] leading-tight">
              Featured Projects &amp; Outcomes
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Projects" },
              { id: "software", label: "ERP / Software" },
              { id: "web", label: "Web / E-Commerce" },
              { id: "seo", label: "SEO & Growth" },
              { id: "mobile", label: "Mobile Apps" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-2 rounded-[4px] text-xs font-bold transition-colors cursor-pointer ${
                  activeFilter === f.id
                    ? "bg-[#024430] text-[#FFE7BB]"
                    : "bg-white hover:bg-[#E0F1F4] text-[#024430] border border-[#CDE2E7]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((study) => (
              <Tilt3DCard key={study.id} maxTilt={5}>
                <article className="h-full bg-white border border-[#CDE2E7] hover:border-[#AFEAE4] rounded-[8px] p-6 sm:p-8 transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(14,41,50,0.09)] flex flex-col justify-between preserve-3d">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-[4px] bg-[#AFEAE4] text-[#024430]">
                        {study.categoryLabel}
                      </span>
                      <span className="text-xs text-[#4E6770] font-medium">
                        {study.client}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#024430] mb-3 leading-snug">
                      {study.title}
                    </h3>

                    <p className="text-sm text-[#4E6770] leading-relaxed mb-6">
                      {study.overview}
                    </p>

                    <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5 sm:gap-3 py-3.5 px-3 mb-5 bg-[#F7FAFB] rounded-[6px] border border-[#CDE2E7] pop-3d-sm">
                      {study.metrics.map((m) => (
                        <div key={m.label} className="text-center min-w-0">
                          <div className="font-display text-lg sm:text-xl font-bold text-[#024430] truncate">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#4E6770] mt-0.5 truncate">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#ECF1F2] flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#E0F1F4]/70 text-[#024430]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
