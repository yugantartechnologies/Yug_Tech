import React from "react";
import { ArrowRight } from "lucide-react";
import { Button, Reveal, ProcessOrbitGraphic, Tilt3DCard, ParallaxDepthFrame } from "../ui";

export default function AboutHero({ hero, onOpenConsultation }) {
  if (!hero) return null;

  return (
    <section className="bg-white pt-24 sm:pt-28 pb-8 px-4 sm:px-6">
      <div className="relative overflow-hidden max-w-7xl mx-auto bg-[#E0F1F4] border border-[#CDE2E7] rounded-[24px] lg:rounded-[32px] p-6 sm:p-10 lg:p-14">
        <ProcessOrbitGraphic className="hidden sm:block absolute -top-10 -right-10 w-48 h-48 text-[#024430]/25 pointer-events-none" />
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          <Reveal className="lg:col-span-7 flex flex-col gap-5 text-left items-start" x={-16} y={0}>
            {hero.eyebrow && (
              <div className="inline-flex items-center gap-3">
                <span className="w-10 h-px bg-[#8EA4AC]" aria-hidden />
                <span className="text-xs sm:text-sm font-semibold text-[#4E6770]">
                  {hero.eyebrow}
                </span>
              </div>
            )}

            {hero.title && (
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.14] tracking-tight text-[#024430]">
                {hero.title}
              </h1>
            )}

            {hero.description && (
              <p className="text-[#3D565F] text-sm sm:text-base leading-relaxed max-w-2xl">
                {hero.description}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-1 w-full sm:w-auto">
              {hero.primaryButton && (
                <Button
                  size="lg"
                  onClick={onOpenConsultation}
                  className="w-full sm:w-auto"
                >
                  {hero.primaryButton}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}

              {hero.secondaryButton && hero.secondaryLink && (
                <Button
                  to={hero.secondaryLink}
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  {hero.secondaryButton}
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 flex justify-center" x={16} y={0} delay={0.08}>
            <ParallaxDepthFrame offset={12} className="w-full max-w-lg">
              <Tilt3DCard maxTilt={5} scale={1.015}>
                <div className="w-full bg-white border border-[#CDE2E7] rounded-[12px] p-2.5 shadow-[0_0_30px_rgba(14,41,50,0.08)]">
                  <img
                    src={hero.image}
                    alt={hero.imageAlt || "Yugantar Technologies Team"}
                    className="w-full h-64 sm:h-80 object-cover rounded-[8px]"
                    width={1200}
                    height={800}
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </Tilt3DCard>
            </ParallaxDepthFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
