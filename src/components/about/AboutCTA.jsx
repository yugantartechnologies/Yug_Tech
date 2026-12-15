import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "../ui";

export default function AboutCTA({ cta, onOpenConsultation }) {
  if (!cta) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-brand-surface">
      <motion.div
        className="relative max-w-6xl mx-auto overflow-hidden bg-[#024430] rounded-[12px] p-6 sm:p-14 text-center border border-[#066A4C]"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45 }}
      >
        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <h2 className="font-display text-fluid-2xl sm:text-fluid-3xl font-bold text-[#FFE7BB] tracking-tight leading-tight">
            {cta.title}
          </h2>

          <p className="text-slate-300 text-fluid-sm sm:text-base leading-relaxed">
            {cta.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-3">
            {cta.primaryButton && (
              <Button
                size="lg"
                onClick={onOpenConsultation}
                className="min-h-[44px] w-full sm:w-auto"
              >
                <PhoneCall className="w-4 h-4" />
                {cta.primaryButton}
              </Button>
            )}

            {cta.secondaryButton && cta.secondaryLink && (
              <Button
                to={cta.secondaryLink}
                size="lg"
                variant="outline"
                className="min-h-[44px] w-full sm:w-auto !border-white/30 !text-white hover:!bg-white/10"
              >
                {cta.secondaryButton}
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
