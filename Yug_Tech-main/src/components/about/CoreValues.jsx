import React from "react";
import { motion } from "framer-motion";
import { RenderIcon } from "./IconHelper";
import { SectionHeader, Tilt3DCard } from "../ui";

export default function CoreValues({ values }) {
  if (!values || !values.length) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5F8FC] border-b border-[#CBDCEE]">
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
                <div className="group h-full bg-white border border-[#CBDCEE] hover:border-[#8CCAF7] p-6 sm:p-8 rounded-[8px] hover:shadow-[0_14px_34px_rgba(3,34,75,0.09)] transition-shadow duration-200 space-y-4 preserve-3d">
                  <div className="w-12 h-12 rounded-[8px] bg-[#EAF2FB] border border-[#CBDCEE] text-[#03224B] flex items-center justify-center group-hover:bg-[#03224B] group-hover:text-[#F7A414] transition-colors duration-200 pop-3d-sm">
                    <RenderIcon name={val.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#03224B]">
                    {val.title}
                  </h3>
                  <p className="text-[#4A627D] text-sm leading-relaxed">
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
