import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeader } from "../ui";

export default function TestimonialsSection({ testimonials }) {
  if (!testimonials || !testimonials.length) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-surface border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="STUDENT TESTIMONIALS & REVIEWS"
          title="What Our Students & Learners Say"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white border border-brand-border rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-brand hover:border-brand-cyan transition-all duration-300 flex flex-col justify-between"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-brand-orange opacity-70" />
                <p className="text-brand-muted text-sm leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-brand-border flex items-center gap-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-primary-200"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary-100 border border-primary-200 text-brand-blue font-bold flex items-center justify-center text-sm">
                    {item.name ? item.name.charAt(0) : "U"}
                  </div>
                )}
                <div>
                  <h4 className="font-display font-bold text-brand-navy text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-brand-muted">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
