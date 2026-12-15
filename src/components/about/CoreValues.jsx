import React from "react";
import { motion } from "framer-motion";
import { RenderIcon } from "./IconHelper";
import { SectionHeader, Tilt3DCard } from "../ui";

export default function CoreValues({ values }) {
  if (!values || !values.length) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7FAFB] border-b border-[#CDE2E7]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="OUR CORE VALUES"
          title="The Principles That Drive Our Work"
          description="These foundational standards guide how we engineer software solutions and mentor learners."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {values.map((val, index) => (
            <motion.div
              key={val.id || index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Tilt3DCard maxTilt={6}>
                <div className="group h-full bg-white border border-[#CDE2E7] hover:border-[#AFEAE4] p-6 sm:p-8 rounded-[8px] hover:shadow-[0_14px_34px_rgba(14,41,50,0.09)] transition-shadow duration-200 space-y-4 preserve-3d">
                  <div className="w-12 h-12 rounded-[8px] bg-[#E0F1F4] border border-[#CDE2E7] text-[#024430] flex items-center justify-center group-hover:bg-[#024430] group-hover:text-[#FFE7BB] transition-colors duration-200 pop-3d-sm">
                    <RenderIcon name={val.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#024430]">
                    {val.title}
                  </h3>
                  <p className="text-[#4E6770] text-sm leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
