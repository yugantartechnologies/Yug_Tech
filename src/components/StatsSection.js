import React from "react";
import { Check, ArrowRight } from "lucide-react";
import {
  Button,
  Reveal,
  AnimatedNumber,
  ParallaxDepthFrame,
  EditorialCornerGraphic,
} from "./ui";

export default function StatsSection() {
  const highlights = [
    "Scalable web & software solutions",
    "Result-focused SEO & digital growth",
    "Custom CRM & business automation",
    "Hands-on IT internships & training",
    "Core Web Vitals performance build",
    "Continuous support & optimization",
  ];

  return (
    <section className="py-12 sm:py-20 bg-white text-[#1E2F36] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy & 2-col Checkmark List */}
          <Reveal className="lg:col-span-5" x={-14} y={0}>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 sm:w-12 h-px bg-[#8EA4AC]" aria-hidden />
              <span className="text-xs sm:text-sm font-medium text-[#4E6770]">
                Integrated Technology Solutions
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#024430] leading-[1.18] tracking-tight mb-4">
              Building secure, scalable digital systems
            </h2>

            <p className="text-sm sm:text-base text-[#4E6770] leading-relaxed mb-7">
              Design, develop, and grow your business with reliable software
              engineering. Alongside corporate digital marketing, CRM, and ERP
              systems, we mentor developers through live industry projects in Ahmedabad.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-5 mb-8">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#3D565F]"
                >
                  <Check
                    className="w-5 h-5 text-[#066A4C] shrink-0 mt-0.5"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="#consultation-form" variant="primary" size="md">
                Get Started
              </Button>
              <Button to="/about" variant="ghost" size="md">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </Reveal>

          {/* Right Clean Editorial Image & Stats Row */}
          <Reveal className="lg:col-span-7 relative space-y-4" x={14} y={0} delay={0.08}>
            <EditorialCornerGraphic className="hidden sm:block absolute -top-8 -right-6 w-36 h-36 text-[#024430]/20 pointer-events-none z-0" />
            <ParallaxDepthFrame offset={14} className="relative z-10">
              <div className="relative rounded-[12px] overflow-hidden border border-[#CDE2E7] bg-[#F7FAFB] shadow-[0_12px_30px_rgba(14,41,50,0.08)]">
                <img
                  src="/it_services_clean_showcase.jpg"
                  alt="Yugantar Technologies engineering and delivery workflow"
                  className="w-full h-[240px] sm:h-[380px] object-cover"
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ParallaxDepthFrame>

            {/* Clean Mobile-Responsive Counter Bar */}
            <div className="sm:absolute sm:bottom-5 sm:left-5 sm:right-auto z-20 bg-white border border-[#CDE2E7] rounded-[8px] px-4 sm:px-6 py-4 shadow-[0_12px_28px_rgba(14,41,50,0.09)] grid grid-cols-3 gap-3 sm:flex sm:items-center sm:gap-6">
              <div>
                <p className="font-display text-lg sm:text-2xl font-bold text-[#024430]">
                  <AnimatedNumber value={50} suffix="+" />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-[#4E6770]">
                  Business Projects
                </p>
              </div>
              <div className="hidden sm:block w-px h-9 bg-[#CDE2E7]" aria-hidden />
              <div>
                <p className="font-display text-lg sm:text-2xl font-bold text-[#024430]">
                  <AnimatedNumber value={2000} suffix="+" />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-[#4E6770]">
                  Students Trained
                </p>
              </div>
              <div className="hidden sm:block w-px h-9 bg-[#CDE2E7]" aria-hidden />
              <div>
                <p className="font-display text-lg sm:text-2xl font-bold text-[#024430]">
                  <AnimatedNumber value={10} suffix="+" />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-[#4E6770]">
                  Core IT Services
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
