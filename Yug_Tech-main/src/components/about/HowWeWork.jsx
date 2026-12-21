import React from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeader, StaggerList, StaggerCard, Tilt3DCard } from "../ui";

export default function HowWeWork({ process }) {
  if (!process || !process.length) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-surface border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          className="mb-12 sm:mb-16"
          eyebrow="HOW WE WORK"
          title="Our 5-Step Execution & Delivery Model"
          description="Structured workflow ensuring transparency, speed, and production quality at every stage."
        />

        <StaggerList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {process.map((item, index) => (
            <StaggerCard key={index}>
              <Tilt3DCard
                className="group relative bg-white border border-brand-border p-6 rounded-2xl hover:border-brand-navy/35 transition-colors duration-200 flex flex-col justify-between h-full preserve-3d"
                maxTilt={6}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pop-3d-sm">
                    <span className="text-xs font-bold text-brand-navy bg-[#D8ECFF] px-3 py-1 rounded-full">
                      {item.step}
                    </span>
                    {index < process.length - 1 && (
                      <ArrowRight className="hidden lg:block w-4 h-4 text-brand-muted group-hover:text-brand-navy transition-colors" />
                    )}
                  </div>

                  <h3 className="font-display font-bold text-lg text-brand-navy">
                    {item.title}
                  </h3>

                  <p className="text-brand-muted text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Tilt3DCard>
            </StaggerCard>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
