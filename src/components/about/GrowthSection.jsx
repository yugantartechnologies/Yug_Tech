import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Building2, ArrowRight, Check } from "lucide-react";
import { Button, SectionHeader } from "../ui";

/**
 * One pathway card (students / businesses). Shared layout to keep both DRY.
 */
function PathwayCard({
  data,
  icon: Icon,
  flowLabel,
  defaultLink,
  buttonVariant,
  delay = 0,
}) {
  return (
    <motion.div
      className="group relative bg-white border border-brand-border rounded-3xl p-6 sm:p-10 shadow-sm hover:shadow-brand hover:border-brand-cyan hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-blue bg-primary-50 px-3 py-1 rounded-full border border-primary-100">
            {data.eyebrow}
          </span>
          <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-primary-50 border border-primary-100 text-brand-blue flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
            <Icon className="w-6 h-6" />
          </div>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-brand-navy group-hover:text-brand-blue transition-colors">
          {data.title}
        </h3>

        <p className="text-brand-muted text-sm leading-relaxed">
          {data.description}
        </p>

        {/* Flow Pills */}
        {data.flow && (
          <div className="pt-2">
            <p className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-3">
              {flowLabel}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {data.flow.map((step, i) => (
                <React.Fragment key={i}>
                  <span className="px-3 py-1.5 rounded-xl bg-brand-surface border border-brand-border text-brand-navy text-xs font-bold flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-blue" />
                    {step}
                  </span>
                  {i < data.flow.length - 1 && (
                    <span className="text-slate-300 text-xs font-bold">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pt-8 mt-8 border-t border-brand-border">
        <Button
          to={data.buttonLink || defaultLink}
          variant={buttonVariant}
          size="lg"
          fullWidth
          className="min-h-[44px]"
        >
          {data.buttonText}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

export default function GrowthSection({ students, businesses }) {
  if (!students && !businesses) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-surface border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="DUAL IMPACT PIPELINE"
          title="Tailored Pathways for Talent & Enterprises"
        />

        <div className="grid md:grid-cols-2 gap-6 sm:gap-10">
          {students && (
            <PathwayCard
              data={students}
              icon={GraduationCap}
              flowLabel="Career Roadmap:"
              defaultLink="/courses"
              buttonVariant="primary"
            />
          )}

          {businesses && (
            <PathwayCard
              data={businesses}
              icon={Building2}
              flowLabel="Digital Growth Blueprint:"
              defaultLink="/services"
              buttonVariant="dark"
              delay={0.1}
            />
          )}
        </div>
      </div>
    </section>
  );
}
