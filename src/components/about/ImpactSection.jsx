import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../ui";

export default function ImpactSection({ stats }) {
  if (!stats || !stats.length) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-10 sm:mb-14"
          eyebrow="OUR IMPACT"
          title="Key Performance Metrics & Track Record"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="group relative text-center bg-[#F7FAFB] border border-[#CDE2E7] rounded-[8px] p-5 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#AFEAE4] hover:shadow-[0_0_30px_rgba(14,41,50,0.08)]"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#024430] mb-1">
                {s.number}
              </h3>
              <p className="font-display text-brand-navy font-bold text-sm sm:text-base">
                {s.label}
              </p>
              {s.sublabel && (
                <p className="text-brand-muted text-xs mt-1 font-medium">
                  {s.sublabel}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
