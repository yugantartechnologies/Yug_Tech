import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Button,
  Reveal,
  ParallaxDepthFrame,
  IsometricTechGraphic,
  ProcessOrbitGraphic,
  EditorialCornerGraphic,
} from "../ui";

const EXECUTION_PHASES = [
  { step: "01", title: "Discovery & Audit", desc: "Market, audience & technical baseline" },
  { step: "02", title: "UX & Campaign System", desc: "Architecture, wireframes & content plan" },
  { step: "03", title: "Engineering & Launch", desc: "Clean code, GTM tracking & QA checks" },
  { step: "04", title: "Scale & Optimize", desc: "Conversion tuning, SEO & ROI reporting" },
];

export default function HomeProcessSection() {
  const reduceMotion = useReducedMotion();
  const techChecklist = [
    "Scalable web development",
    "Custom CRM & automation",
    "Secure cloud infrastructure",
    "User-focused UI/UX design",
    "Direct API integrations",
    "Technical SEO & analytics",
  ];

  const processChecklist = [
    "Requirement analysis & planning",
    "Transparent client collaboration",
    "Agile sprints & rapid iteration",
    "Quality assurance & testing",
    "Secure production deployment",
    "Continuous support & optimization",
  ];

  return (
    <section className="py-14 sm:py-20 bg-white text-[#1E2F36] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#024430] leading-[1.18]">
            Delivering high-quality digital solutions trusted by growing
            businesses.
          </h2>
        </Reveal>

        {/* Row 1: Technology & Digital Presence */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 sm:mb-24">
          <Reveal className="lg:col-span-6 relative" x={-18} y={0}>
            <ProcessOrbitGraphic className="hidden sm:block absolute -top-10 -left-10 w-36 h-36 text-[#024430]/35 pointer-events-none z-0" />
            <ParallaxDepthFrame offset={14} className="relative z-10">
              <div className="rounded-[12px] overflow-hidden border border-[#CDE2E7] bg-[#F7FAFB] shadow-[0_12px_32px_rgba(14,41,50,0.08)]">
                <img
                  src="/images/services/web_2.jpg"
                  alt="Digital architecture and development showcase"
                  className="w-full h-[260px] sm:h-[360px] object-cover"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 right-4 z-20 bg-white border border-[#CDE2E7] rounded-[10px] px-4 py-2.5 shadow-[0_12px_28px_rgba(14,41,50,0.1)] max-w-[275px]">
                <IsometricTechGraphic className="w-20 h-14 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#024430] leading-tight">
                    Scalable Stack
                  </p>
                  <p className="text-[11px] text-[#4E6770] mt-0.5 leading-snug">
                    Web, CRM, Cloud &amp; Growth Systems
                  </p>
                </div>
              </div>
            </ParallaxDepthFrame>
          </Reveal>

          <Reveal className="lg:col-span-6" x={18} y={0} delay={0.08}>
            <span className="inline-block bg-[#AFEAE4] text-[#024430] text-xs font-bold px-3 py-1.5 rounded-[4px] mb-4">
              Technology
            </span>

            <h3 className="font-display text-2xl sm:text-[32px] font-bold text-[#024430] leading-tight mb-4">
              Build your digital presence with confidence
            </h3>

            <p className="text-sm sm:text-base text-[#4E6770] leading-relaxed mb-7">
              We help businesses establish a strong digital foundation through
              clean design, scalable engineering, and search-ready performance.
              From user experience to backend architecture, every system is
              built to grow with you.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-5 mb-8">
              {techChecklist.map((item) => (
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

            <div className="flex flex-wrap items-center gap-4">
              <Button href="#consultation-form" variant="primary" size="md">
                Get Started
              </Button>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#024430] hover:text-[#066A4C] transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Our Approach */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-14 border-b border-[#CDE2E7] relative">
          <Reveal className="lg:col-span-6 order-2 lg:order-1" x={-18} y={0}>
            <span className="inline-block bg-[#AFEAE4] text-[#024430] text-xs font-bold px-3 py-1.5 rounded-[4px] mb-4">
              Our Approach
            </span>

            <h3 className="font-display text-2xl sm:text-[32px] font-bold text-[#024430] leading-tight mb-4">
              Built on a structured and scalable process
            </h3>

            <p className="text-sm sm:text-base text-[#4E6770] leading-relaxed mb-7">
              We follow a clear, milestone-driven delivery framework to ensure
              every project ships on schedule with clean code and measurable
              business outcomes.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-5 mb-8">
              {processChecklist.map((item) => (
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

            <div className="flex flex-wrap items-center gap-4">
              <Button to="/courses" variant="primary" size="md">
                Explore Training
              </Button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#024430] hover:text-[#066A4C] transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 order-1 lg:order-2 relative" x={18} y={0} delay={0.08}>
            <EditorialCornerGraphic className="hidden sm:block absolute -top-8 -right-8 w-36 h-36 text-[#024430]/20 pointer-events-none z-0" />
            <ParallaxDepthFrame offset={14} className="relative z-10">
              <div className="rounded-[12px] overflow-hidden border border-[#CDE2E7] bg-[#F7FAFB] shadow-[0_12px_32px_rgba(14,41,50,0.08)]">
                <img
                  src="/images/services/smm_1.jpg"
                  alt="Structured digital marketing and software collaboration"
                  className="w-full h-[260px] sm:h-[360px] object-cover"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ParallaxDepthFrame>
          </Reveal>
        </div>

        {/* Interactive Animated 4-Phase Delivery Strip */}
        <div className="pt-12 sm:pt-14 relative">
          <div className="hidden md:block absolute top-[72px] left-10 right-10 h-[2px] bg-[#CDE2E7] overflow-hidden">
            <motion.div
              className="h-full bg-[#024430] origin-left"
              initial={reduceMotion ? undefined : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {EXECUTION_PHASES.map((phase, idx) => (
              <Reveal key={phase.step} delay={idx * 0.08}>
                <div className="bg-[#F7FAFB] hover:bg-white border border-[#CDE2E7] hover:border-[#024430]/35 rounded-[10px] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(14,41,50,0.07)] h-full">
                  <div className="w-9 h-9 rounded-full bg-[#024430] text-[#FFE7BB] text-xs font-mono font-bold flex items-center justify-center mb-3.5 shadow-xs">
                    {phase.step}
                  </div>
                  <h4 className="font-display text-base font-bold text-[#024430] mb-1">
                    {phase.title}
                  </h4>
                  <p className="text-xs text-[#4E6770] leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
