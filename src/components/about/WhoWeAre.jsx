import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "../ui";

export default function WhoWeAre({ company }) {
  if (!company) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Image Card */}
        <motion.div
          className="lg:col-span-6 flex justify-center"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-full max-w-lg group">
            <div className="relative bg-brand-surface border border-[#CDE2E7] rounded-2xl p-2.5 shadow-sm overflow-hidden">
              <img
                src={company.image}
                alt={company.imageAlt || "Who We Are - Yugantar Technologies"}
                className="w-full h-[260px] sm:h-[420px] object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
              <div className="mt-2.5 sm:mt-0 sm:absolute sm:top-5 sm:left-5 max-w-full bg-[#024430] text-[#FFE7BB] px-3.5 py-2 rounded-[6px] text-xs font-semibold shadow-sm inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#06D6A0] flex-shrink-0" />
                Memnagar, Gurukul Road Office
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Content */}
        <motion.div
          className="lg:col-span-6 space-y-6 text-left"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            align="left"
            eyebrow={company.eyebrow}
            title={company.title}
          />

          <div className="space-y-4 text-brand-muted text-fluid-sm sm:text-base leading-relaxed">
            {company.paragraphs &&
              company.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
          </div>

          <div className="pt-2 grid sm:grid-cols-2 gap-4">
            {["Production-Ready Code", "Hands-on Mentorship"].map((label) => (
              <div
                key={label}
                className="flex items-center gap-3 p-3 rounded-xl bg-brand-surface border border-brand-border"
              >
                <CheckCircle2 className="w-5 h-5 text-brand-blue flex-shrink-0" />
                <span className="text-sm font-semibold text-brand-navy">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
