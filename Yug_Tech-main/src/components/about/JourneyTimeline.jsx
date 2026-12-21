import React from "react";
import { motion } from "framer-motion";
import { Milestone } from "lucide-react";
import { SectionHeader } from "../ui";

export default function JourneyTimeline({ journey }) {
  if (!journey || !journey.length) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-surface border-b border-brand-border">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="OUR JOURNEY"
          title="How Yugantar Technologies Evolved"
          description="From humble beginnings in Ahmedabad to a full-scale IT solutions & training platform."
        />

        {/* Timeline Items */}
        <div className="relative border-l-2 border-primary-200 ml-4 sm:ml-32 space-y-10 sm:space-y-12 pl-6 sm:pl-10">
          {journey.map((item, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-brand-blue shadow-md group-hover:scale-125 group-hover:border-brand-orange transition-all duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue group-hover:bg-brand-orange transition-colors" />
              </div>

              {/* Year/Phase Label */}
              <div className="sm:absolute sm:-left-36 sm:top-1 text-xs font-bold text-brand-blue bg-primary-50 border border-primary-200 px-3 py-1 rounded-full w-fit mb-2 sm:mb-0">
                {item.year}
              </div>

              {/* Timeline Card */}
              <div className="bg-white border border-brand-border rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-brand hover:border-brand-cyan hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Milestone className="w-5 h-5 text-brand-blue flex-shrink-0" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-brand-navy">
                    {item.title}
                  </h3>
                </div>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
