import React from "react";
import { motion } from "framer-motion";
import { RenderIcon } from "./IconHelper";
import { SectionHeader } from "../ui";

export default function MissionVision({ mission, vision }) {
  if (!mission && !vision) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="GUIDING PRINCIPLES"
          title="Our Purpose & Future Blueprint"
        />

        <div className="grid md:grid-cols-2 gap-6 sm:gap-10">
          {/* Mission Card */}
          {mission && (
            <motion.div
              className="group relative bg-gradient-to-br from-white to-primary-50 border border-brand-border rounded-3xl p-6 sm:p-10 shadow-sm hover:shadow-brand hover:border-brand-cyan hover:-translate-y-1.5 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 border border-primary-200 text-brand-blue transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white group-hover:shadow-brand">
                <RenderIcon name={mission.icon || "Target"} className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-extrabold mb-4 text-brand-navy group-hover:text-brand-blue transition-colors">
                {mission.title || "Our Mission"}
              </h3>
              <p className="text-brand-muted leading-relaxed text-base sm:text-lg">
                {mission.description}
              </p>
            </motion.div>
          )}

          {/* Vision Card */}
          {vision && (
            <motion.div
              className="group relative bg-[#024430] border border-[#066A4C] rounded-[8px] p-6 sm:p-10 text-white hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <div className="relative z-10 mb-6 flex items-center justify-center w-14 h-14 rounded-[8px] bg-white/10 border border-[#AFEAE4]/30 text-[#FFE7BB] transition-transform duration-300 group-hover:scale-105">
                <RenderIcon name={vision.icon || "Rocket"} className="w-7 h-7" />
              </div>
              <h3 className="relative z-10 font-display text-2xl font-bold mb-4 text-[#FFE7BB]">
                {vision.title || "Our Vision"}
              </h3>
              <p className="relative z-10 text-slate-300 leading-relaxed text-base sm:text-lg">
                {vision.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
