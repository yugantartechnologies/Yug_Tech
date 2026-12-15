import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../ui";

export default function PartnersSection({ partners }) {
  if (!partners || !partners.length) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto text-center space-y-10">
        <SectionHeader
          eyebrow="PARTNERS & CERTIFICATIONS"
          title="Trusted Industry Collaborations"
        />

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="p-4 bg-brand-surface border border-brand-border rounded-2xl flex items-center justify-center h-20 w-full max-w-[11rem] hover:shadow-brand hover:border-brand-cyan transition-all"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name || "Partner"}
                  className="max-h-12 max-w-full object-contain"
                  width={160}
                  height={48}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="font-display text-sm font-bold text-brand-navy">
                  {partner.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
