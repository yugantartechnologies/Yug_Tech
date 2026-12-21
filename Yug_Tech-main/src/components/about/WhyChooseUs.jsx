import React from "react";
import { RenderIcon } from "./IconHelper";
import { SectionHeader, StaggerList, StaggerCard, Tilt3DCard } from "../ui";

export default function WhyChooseUs({ whyChooseUs }) {
  if (!whyChooseUs || !whyChooseUs.benefits) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.title || "Why Partner with Yugantar Technologies"}
        />

        <StaggerList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {whyChooseUs.benefits.map((benefit, i) => (
            <StaggerCard key={i}>
              <Tilt3DCard
                className="group relative bg-brand-surface border border-brand-border p-6 sm:p-7 rounded-2xl transition-colors duration-200 hover:border-brand-navy/35 hover:bg-white space-y-4 h-full preserve-3d"
                maxTilt={7}
              >
                <div className="p-3.5 bg-white border border-brand-border rounded-xl w-fit text-brand-navy group-hover:bg-brand-navy group-hover:text-brand-orange group-hover:border-brand-navy transition-colors duration-200 pop-3d-sm">
                  <RenderIcon name={benefit.icon} className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-brand-navy text-lg">
                  {benefit.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </Tilt3DCard>
            </StaggerCard>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
