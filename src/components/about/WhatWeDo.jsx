import React from "react";
import { motion } from "framer-motion";
import { RenderIcon } from "./IconHelper";
import { SectionHeader, Tilt3DCard } from "../ui";

export default function WhatWeDo({ services }) {
  if (!services || !services.length) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7FAFB] border-b border-[#CDE2E7]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="WHAT WE DO"
          title="Comprehensive IT Solutions & Training Capabilities"
          description="We empower businesses to scale digitally and help learners build production-level software skillsets."
        />

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <Tilt3DCard maxTilt={6}>
                <div className="group h-full bg-white border border-[#CDE2E7] hover:border-[#AFEAE4] p-6 sm:p-8 rounded-[8px] flex flex-col justify-between hover:shadow-[0_14px_34px_rgba(14,41,50,0.09)] transition-shadow duration-200 preserve-3d">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-[8px] bg-[#E0F1F4] border border-[#CDE2E7] text-[#024430] flex items-center justify-center group-hover:bg-[#024430] group-hover:text-[#FFE7BB] transition-colors duration-200 pop-3d-sm">
                      <RenderIcon name={service.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#024430]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#4E6770] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
